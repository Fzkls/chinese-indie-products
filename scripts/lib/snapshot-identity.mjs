import { readFile } from 'node:fs/promises'
import { canonicalizeUrl } from './parser.mjs'

// Only explicit, evidenced URL changes are aliases; never join on name alone.
export function buildProductAliases(entries) {
  const aliases = new Map()
  for (const entry of entries) {
    const from = canonicalizeUrl(entry.currentUrl)
    const to = canonicalizeUrl(entry.identityUrl)
    if (!from || !to || from === to || !entry.evidence || aliases.has(from)) {
      throw new Error('Invalid or duplicate reviewed product alias: ' + JSON.stringify(entry))
    }
    aliases.set(from, to)
  }
  for (const to of aliases.values()) {
    if (aliases.has(to)) throw new Error('Chained or cyclic product alias: ' + to)
  }
  return aliases
}

export async function readProductAliases() {
  const data = JSON.parse(await readFile('data/product-identity-aliases.json', 'utf8'))
  return buildProductAliases(data.aliases)
}

export function assertNoUnexpectedLoss(dataset, previousPayload, nextRecords, fixtureMode, env = process.env) {
  if (fixtureMode || env.ALLOW_DATASET_SHRINK === '1') return
  const previous = previousPayload.records || []
  if (previous.length < 100) return
  const nextIds = new Set(nextRecords.map((record) => record.id))
  const removed = previous.filter((record) => !nextIds.has(record.id)).length
  const limit = Number(env.MAX_DATASET_SHRINK_RATIO || 0.15)
  if (!Number.isFinite(limit) || limit < 0 || limit > 1) throw new Error('Invalid MAX_DATASET_SHRINK_RATIO')
  if (removed / previous.length > limit) {
    throw new Error(dataset + ' lost ' + removed + '/' + previous.length +
      ' previous identities despite ' + nextRecords.length + ' current records; review source coverage and identity changes before publishing.')
  }
}

function recordFingerprint(record, dataset) {
  const fields = dataset === 'products'
    ? ['productName', 'productUrl', 'description', 'developerName', 'city', 'date', 'status']
    : ['toolName', 'toolUrl', 'description', 'category', 'pricing']
  return JSON.stringify(Object.fromEntries(fields.map((field) => [field, record[field] ?? null])))
}

function compactChangeRecord(record, dataset) {
  return dataset === 'products'
    ? {
        id: record.id, name: record.productName, url: record.productUrl || null, description: record.description || null,
        developerName: record.developerName || null, category: record.category, status: record.status, date: record.date || null
      }
    : {
        id: record.id, name: record.toolName, url: record.toolUrl || null, description: record.description || null,
        category: record.category, pricing: record.pricing || 'unknown'
      }
}

export function buildDatasetChanges(previousPayload, nextRecords, dataset) {
  const previousRecords = previousPayload.records || []
  const previousById = new Map(previousRecords.map((record) => [record.id, record]))
  const nextById = new Map(nextRecords.map((record) => [record.id, record]))
  const added = nextRecords.filter((record) => !previousById.has(record.id))
  const removed = previousRecords.filter((record) => !nextById.has(record.id))
  const changed = nextRecords.filter((record) => {
    const previous = previousById.get(record.id)
    return previous && recordFingerprint(previous, dataset) !== recordFingerprint(record, dataset)
  })
  const baseline = Date.parse(previousPayload.metadata?.generatedAt)
  const cutoff = Number.isFinite(baseline) ? new Date(baseline + 8 * 3600 * 1000).toISOString().slice(0, 10) : null
  const addedBySourceDate = dataset === 'products' && cutoff ? {
    cutoff,
    onOrBeforeBaseline: added.filter(record => record.date && record.date <= cutoff).length,
    afterBaseline: added.filter(record => record.date && record.date > cutoff).length,
    undated: added.filter(record => !record.date).length
  } : null
  return {
    addedIds: added.map(record => record.id),
    ...(addedBySourceDate ? { addedBySourceDate } : {}),
    previousCount: previousRecords.length,
    currentCount: nextRecords.length,
    addedCount: added.length,
    removedCount: removed.length,
    changedCount: changed.length,
    added: added.slice(0, 100).map((record) => compactChangeRecord(record, dataset)),
    removed: removed.slice(0, 100).map((record) => compactChangeRecord(record, dataset)),
    changed: changed.slice(0, 100).map((record) => compactChangeRecord(record, dataset))
  }
}


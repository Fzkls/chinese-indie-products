import { mkdir, readFile, writeFile } from 'node:fs/promises'
import {
  parseMarkdown,
  parseProjectTable,
  parseToolDirectory,
  mergeAndDedupe,
  findCrossDatasetOverlaps,
  buildQualityReport
} from './lib/parser.mjs'
import { assertNoUnexpectedLoss, readProductAliases, buildDatasetChanges } from './lib/snapshot-identity.mjs'

const PRODUCT_REMOTE_SOURCES = [
  {
    repository: '1c7/chinese-independent-developer',
    repositoryUrl: 'https://github.com/1c7/chinese-independent-developer',
    ref: 'master', sourceFile: 'README.md', category: 'product', parser: 'markdown',
    url: 'https://raw.githubusercontent.com/1c7/chinese-independent-developer/master/README.md'
  },
  {
    repository: '1c7/chinese-independent-developer',
    repositoryUrl: 'https://github.com/1c7/chinese-independent-developer',
    ref: 'master', sourceFile: '.github/pages/README-Programmer-Edition.md', category: 'developer-tool', parser: 'markdown',
    url: 'https://raw.githubusercontent.com/1c7/chinese-independent-developer/master/.github/pages/README-Programmer-Edition.md'
  },
  {
    repository: '1c7/chinese-independent-developer',
    repositoryUrl: 'https://github.com/1c7/chinese-independent-developer',
    ref: 'master', sourceFile: '.github/pages/README-Game.md', category: 'game', parser: 'markdown',
    url: 'https://raw.githubusercontent.com/1c7/chinese-independent-developer/master/.github/pages/README-Game.md'
  },
  {
    repository: '1c7/chinese-independent-developer',
    repositoryUrl: 'https://github.com/1c7/chinese-independent-developer',
    ref: 'master', sourceFile: '.github/pages/README-Earlier-Projects.md', category: 'archive', parser: 'markdown',
    url: 'https://raw.githubusercontent.com/1c7/chinese-independent-developer/master/.github/pages/README-Earlier-Projects.md'
  },
  {
    repository: 'XiaomingX/1000-chinese-independent-developer-plus',
    repositoryUrl: 'https://github.com/XiaomingX/1000-chinese-independent-developer-plus',
    ref: 'main', sourceFile: 'README.md', parser: 'project-table',
    url: 'https://raw.githubusercontent.com/XiaomingX/1000-chinese-independent-developer-plus/main/README.md'
  }
]

const TOOL_REMOTE_SOURCES = [
  {
    repository: 'yaolifeng0629/Awesome-independent-tools',
    repositoryUrl: 'https://github.com/yaolifeng0629/Awesome-independent-tools',
    ref: 'main', sourceFile: 'README.md', parser: 'tool-directory',
    url: 'https://raw.githubusercontent.com/yaolifeng0629/Awesome-independent-tools/main/README.md'
  }
]

const PRODUCT_LOCAL_SOURCES = [
  { ...PRODUCT_REMOTE_SOURCES[0], path: 'fixtures/upstream-sample.md' },
  { ...PRODUCT_REMOTE_SOURCES[1], path: 'fixtures/programmer-sample.md' },
  { ...PRODUCT_REMOTE_SOURCES[2], path: 'fixtures/game-sample.md' },
  { ...PRODUCT_REMOTE_SOURCES[3], path: 'fixtures/archive-sample.md' },
  { ...PRODUCT_REMOTE_SOURCES[4], path: 'fixtures/plus-sample.md' }
]

const TOOL_LOCAL_SOURCES = [
  { ...TOOL_REMOTE_SOURCES[0], path: 'fixtures/awesome-tools-sample.md' }
]

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function fetchText(url, attempts = 3) {
  let lastError
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { 'user-agent': 'indiebase-cn/0.4' },
        signal: AbortSignal.timeout(30_000)
      })
      if (response.ok) return response.text()
      const error = new Error('Fetch failed: ' + response.status + ' ' + url)
      error.status = response.status
      if (response.status === 404 || (response.status < 500 && response.status !== 429)) throw error
      lastError = error
    } catch (error) {
      lastError = error
      if (error.status === 404 || (error.status && error.status < 500 && error.status !== 429)) throw error
    }
    if (attempt < attempts) await sleep(500 * 2 ** (attempt - 1))
  }
  throw lastError
}

async function readSources(remoteSources, localSources, useFixtures) {
  if (useFixtures) {
    const sources = await Promise.all(localSources.map(async (source) => ({ ...source, text: await readFile(source.path, 'utf8') })))
    return {
      sources,
      health: sources.map((source) => ({
        repository: source.repository, sourceFile: source.sourceFile, url: source.url, status: 'fixture-preview', required: true
      }))
    }
  }

  const results = await Promise.all(remoteSources.map(async (source) => {
    try {
      return {
        source: { ...source, text: await fetchText(source.url) },
        health: { repository: source.repository, sourceFile: source.sourceFile, url: source.url, status: 'ok', required: true }
      }
    } catch (error) {
      return {
        source: null,
        error,
        health: { repository: source.repository, sourceFile: source.sourceFile, url: source.url, status: 'failed', required: true, error: error.message }
      }
    }
  }))

  const failures = results.filter((result) => result.error)
  if (failures.length) {
    const message = failures.map((result) => result.health.repository + '/' + result.health.sourceFile + ': ' + result.error.message).join('\n')
    if (process.env.CI) throw new Error('Required upstream source failures:\n' + message)
    console.warn('Remote sync unavailable; using checked-in fixtures.\n' + message)
    const sources = await Promise.all(localSources.map(async (source) => ({ ...source, text: await readFile(source.path, 'utf8') })))
    return {
      sources,
      health: sources.map((source) => ({
        repository: source.repository, sourceFile: source.sourceFile, url: source.url, status: 'fixture-fallback', required: true
      }))
    }
  }

  return {
    sources: results.map((result) => result.source).filter(Boolean),
    health: results.map((result) => result.health)
  }
}

async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return fallback
    throw error
  }
}

function parseSource(source) {
  if (source.parser === 'project-table') return parseProjectTable(source.text, source)
  if (source.parser === 'tool-directory') return parseToolDirectory(source.text, source)
  return parseMarkdown(source.text, source)
}

function buildMetadata(dataset, sources, fixtureMode) {
  return {
    dataset,
    snapshotMode: fixtureMode ? 'fixture-preview' : 'full-upstream',
    sourceRepositories: [...new Set(sources.map((source) => source.repository))],
    sources: sources.map((source) => ({
      repository: source.repository,
      repositoryUrl: source.repositoryUrl,
      ref: source.ref,
      sourceFile: source.sourceFile,
      parser: source.parser
    })),
    dedupeStrategy: dataset === 'products'
      ? 'canonical URL with reviewed URL aliases, falling back to normalized product name + developer; merge sources only within products'
      : 'canonical URL, falling back to normalized tool name; merge sources only within tools'
  }
}

const useFixtures = process.argv.includes('--fixtures')
const [previousProducts, previousTools] = await Promise.all([
  readJson('data/products.json', { metadata: {}, records: [] }),
  readJson('data/tools.json', { metadata: {}, records: [] })
])
const [productResult, toolResult] = await Promise.all([
  readSources(PRODUCT_REMOTE_SOURCES, PRODUCT_LOCAL_SOURCES, useFixtures),
  readSources(TOOL_REMOTE_SOURCES, TOOL_LOCAL_SOURCES, useFixtures)
])
const productSources = productResult.sources
const toolSources = toolResult.sources
const fixtureMode = [...productSources, ...toolSources].some((source) => source.path)
const productParsed = productSources.map(parseSource)
const toolParsed = toolSources.map(parseSource)
const aliases = await readProductAliases()
const products = mergeAndDedupe(productParsed, { dataset: 'products', aliases })
const tools = mergeAndDedupe(toolParsed, { dataset: 'tools' })

assertNoUnexpectedLoss('products', previousProducts, products.records, fixtureMode)
assertNoUnexpectedLoss('tools', previousTools, tools.records, fixtureMode)

const productMetadata = buildMetadata('products', productSources, fixtureMode)
const toolMetadata = buildMetadata('tools', toolSources, fixtureMode)
const productQuality = buildQualityReport(products.records, products.warnings, productMetadata)
const toolQuality = buildQualityReport(tools.records, tools.warnings, toolMetadata)
const generatedAt = new Date().toISOString()
const crossDatasetOverlaps = findCrossDatasetOverlaps(products.records, tools.records)
const sourceHealth = [...productResult.health, ...toolResult.health]
const weeklyChanges = {
  generatedAt,
  baselineGeneratedAt: previousProducts.metadata?.generatedAt || null,
  mode: previousProducts.records?.length ? 'since-previous-snapshot' : 'initial-snapshot',
  products: buildDatasetChanges(previousProducts, products.records, 'products'),
  tools: buildDatasetChanges(previousTools, tools.records, 'tools')
}

await mkdir('data', { recursive: true })
await writeFile('data/products.json', JSON.stringify({
  metadata: { ...productMetadata, generatedAt },
  records: products.records
}, null, 2) + '\n')
await writeFile('data/tools.json', JSON.stringify({
  metadata: { ...toolMetadata, generatedAt },
  records: tools.records
}, null, 2) + '\n')
await writeFile('data/weekly-changes.json', JSON.stringify(weeklyChanges, null, 2) + '\n')
await writeFile('data/quality-report.json', JSON.stringify({
  generatedAt,
  products: productQuality,
  tools: toolQuality,
  sourceHealth,
  safety: {
    maxDatasetShrinkRatio: Number(process.env.MAX_DATASET_SHRINK_RATIO || 0.15),
    lossMetric: 'gross previous identity removals / previous count',
    overrideEnv: 'ALLOW_DATASET_SHRINK=1'
  },
  crossDatasetOverlapCount: crossDatasetOverlaps.length,
  crossDatasetOverlaps,
  separationRule: 'Products and tools are separate datasets. Cross-dataset overlaps are reported but never merged.'
}, null, 2) + '\n')

console.log('Generated ' + products.records.length + ' product records and ' + tools.records.length + ' tool records (' + productMetadata.snapshotMode + ').')
console.log('Weekly changes: products +' + weeklyChanges.products.addedCount + '/-' + weeklyChanges.products.removedCount + ', tools +' + weeklyChanges.tools.addedCount + '/-' + weeklyChanges.tools.removedCount + '.')
console.log('Source health: ' + sourceHealth.map((item) => item.sourceFile + '=' + item.status).join(', '))
console.log('Warnings: products=' + products.warnings.length + ', tools=' + tools.warnings.length + '; cross-dataset overlaps=' + crossDatasetOverlaps.length + '.')

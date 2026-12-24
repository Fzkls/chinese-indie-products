import test from 'node:test'
import assert from 'node:assert/strict'
import { parseMarkdown, mergeAndDedupe } from '../scripts/lib/parser.mjs'
import { buildProductAliases, assertNoUnexpectedLoss } from '../scripts/lib/snapshot-identity.mjs'
import { analyzeTaxonomyOverrides } from '../scripts/taxonomy-maintenance.mjs'

const opts = { repository: '1c7/chinese-independent-developer', ref: 'master' }
const parse = (url, sourceFile, category = 'product') => parseMarkdown(
  `### 2026 年 7 月 15 号添加\n#### Dev\n* :white_check_mark: [Demo](${url})：Example`,
  { ...opts, sourceFile, category }
)
const records = (...parsed) => mergeAndDedupe(parsed, {dataset:'products'}).records

test('moving a listing into Earlier Projects preserves identity and review but updates provenance', () => {
  const before = records(parse('https://example.org/app/', 'README.md'))
  const after = records(parse('https://example.org/app/', '.github/pages/README-Earlier-Projects.md', 'archive'))
  assert.equal(after[0].id, before[0].id)
  assert.equal(after[0].sourceFile, '.github/pages/README-Earlier-Projects.md')
  assert.equal(analyzeTaxonomyOverrides({records:after}, {categories:{utilities:[before[0].id]}}).staleCount, 0)
  assert.equal(records(parse('https://example.org/app/', 'README.md'),parse('https://example.org/app/', '.github/pages/README-Earlier-Projects.md')).length, 1)
})

test('only explicitly reviewed URL changes link identities; aliases work across refreshes and duplicate sources', () => {
  const old = parse('https://example.org/old', 'README.md')
  const next = parse('https://example.org/new', '.github/pages/README-Earlier-Projects.md')
  const aliases = buildProductAliases([{currentUrl:'https://example.org/new',identityUrl:'https://example.org/old',evidence:'Verified'}])
  assert.notEqual(records(old)[0].id, records(next)[0].id)
  const result = mergeAndDedupe([next], {aliases}).records
  assert.equal(result[0].id, records(old)[0].id)
  assert.equal(result[0].productUrl, 'https://example.org/new')
  const merged = mergeAndDedupe([next,old], {aliases}).records
  assert.equal(merged.length, 1)
  assert.equal(merged[0].sources.length, 2)
  assert.equal(merged[0].id, records(old)[0].id)
  assert.throws(() => buildProductAliases([{currentUrl:'https://example.org/new',identityUrl:'https://example.org/old',evidence:'Verified'},{currentUrl:'https://example.org/old',identityUrl:'https://example.org/new',evidence:'Verified'}]), /cyclic/)
})

test('gross identity loss blocks publishing even if new projects hide net shrink', () => {
  const prev = Array.from({length:100}, (_,i)=>({id:'old'+i}))
  const next = [...prev.slice(0,75), ...Array.from({length:50}, (_,i)=>({id:'new'+i}))]
  assert.throws(()=>assertNoUnexpectedLoss('products',{records:prev},next,false,{}), /lost 25\/100/)
  assert.doesNotThrow(()=>assertNoUnexpectedLoss('products',{records:prev},[...prev.slice(1),...next.slice(75)],false,{}))
})

test('snapshot changes include all added identities, distinguish old source dates and ignore source-only moves', async () => {
  const { buildDatasetChanges } = await import('../scripts/lib/snapshot-identity.mjs')
  const before = records(parse('https://example.org/app/', 'README.md'))
  const moved = records(parse('https://example.org/app/', '.github/pages/README-Earlier-Projects.md', 'archive'))
  const additions = Array.from({length: 120}, (_,i) => ({ ...moved[0], id: 'new'+i, date: i < 20 ? '2026-07-15' : '2026-12-15'}))
  const changes = buildDatasetChanges({records:before,metadata:{generatedAt:'2026-11-02T09:30:00Z'}}, [...moved,...additions], 'products')
  assert.equal(changes.addedCount,120)
  assert.equal(changes.addedIds.length,120)
  assert.equal(changes.added.length,100)
  assert.equal(changes.removedCount,0)
  assert.equal(changes.changedCount,0)
  assert.deepEqual(changes.addedBySourceDate,{cutoff:'2026-11-02',onOrBeforeBaseline:20,afterBaseline:100,undated:0})
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {signals} from './signals/index.mjs'
test("deduplicate",async()=>{
  assert.ok((r=>r.items.length===1&&r.duplicates===1)(await signals({"xml":"<rss><channel><item><title>Bank update</title><link>https://example.com/a</link><pubDate>2026-01-01</pubDate></item><item><title>Bank update</title><link>https://example.com/a</link><pubDate>2026-01-01</pubDate></item></channel></rss>"})))
})
test("exclude old",async()=>{
  assert.ok((r=>!r.items.length)(await signals({"xml":"<rss><channel><item><title>Bank update</title><link>https://example.com/a</link><pubDate>2026-01-01</pubDate></item><item><title>Bank update</title><link>https://example.com/a</link><pubDate>2026-01-01</pubDate></item></channel></rss>","since":"2026-01-02"})))
})
test("whole company name",async()=>{
  assert.ok((r=>!r.items.length)(await signals({"xml":"<rss><channel><item><title>Bank update</title><link>https://example.com/a</link><pubDate>2026-01-01</pubDate></item><item><title>Bank update</title><link>https://example.com/a</link><pubDate>2026-01-01</pubDate></item></channel></rss>","company":"Ban"})))
})

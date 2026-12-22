# Ores Tech · Signals

Filter RSS items by date and company and remove duplicates.

## Local tests

Use Node.js 24 and npm.

```sh
npm ci
npm test
```

Run this example from the repository root in an ES module.

```js
import {signals} from './signals/index.mjs'
console.log(await signals({
  "xml": "<rss><channel><item><title>Bank update</title><link>https://example.com/a</link><pubDate>2026-01-01</pubDate></item><item><title>Bank update</title><link>https://example.com/a</link><pubDate>2026-01-01</pubDate></item></channel></rss>"
}))
```

---
Built by **Ores Tech** · Agent Services

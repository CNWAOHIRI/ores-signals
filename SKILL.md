---
name: ores-signals
description: Filter RSS headlines by company and date and remove duplicate links. Use when this task is requested.
---

# Ores Tech · ores-signals

Supply xml and optional company, since and limit. Keep source URLs and publication dates.

Use Node.js 24 from the repository root. Review the code and run npm ci and npm test before use. Adapt this ES module example to the requested input.

```js
import {signals} from './signals/index.mjs'
console.log(await signals({
  "xml": "<rss><channel><item><title>Bank update</title><link>https://example.com/a</link><pubDate>2026-01-01</pubDate></item><item><title>Bank update</title><link>https://example.com/a</link><pubDate>2026-01-01</pubDate></item></channel></rss>"
}))
```

Source: https://github.com/CNWAOHIRI/ores-signals

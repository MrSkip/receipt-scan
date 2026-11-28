# receipt-scan

Small TypeScript CLI: receipt text in, CSV rows out (merchant, date, total, currency).

- `npm test` (vitest), `npm run lint`, `npm run build` (tsc to dist/)
- Parsing lives in `src/parse.ts`; keep it regex-based, no OCR here.
- Dates come out as ISO `yyyy-mm-dd`, amounts as numbers with a dot.
- Test receipts are in `examples/`. The dm one from 03.11. still gets skipped:
  its total line is `Gesamt EUR 6,35`.
- Don't add dependencies without asking.

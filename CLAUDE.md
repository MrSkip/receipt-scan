# receipt-scan

Small TypeScript CLI: receipt text in, CSV rows out (merchant, date, total, currency).

- `npm test` (vitest), `npm run lint`, `npm run build` (tsc to dist/)
- Parsing lives in `src/parse.ts`; keep it regex-based, no OCR here.
- Dates come out as ISO `yyyy-mm-dd`, amounts as numbers with a dot.
- Test receipts are in `examples/`. The dm receipt from 03.11. was the tricky one
  (`Gesamt EUR 6,35`); add a test for every new receipt layout.
- Don't add dependencies without asking.

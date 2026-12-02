# receipt-scan

Pulls totals, dates and merchants out of receipt text (OCR output or
copy-paste) and writes them as CSV for my expense sheet.

```sh
npm install
npm run build
node dist/cli.js receipts/*.txt > expenses.csv
```

Mostly written with Claude Code. Tests: `npm test`.

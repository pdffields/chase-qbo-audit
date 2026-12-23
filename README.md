# chase-qbo-audit

Zero-dependency Node.js CLI to validate Chase QuickBooks .qbo Web Connect files for INTU.BID 10898, OL-222/OL-332 compliance, duplicate FITIDs, unescaped XML entities, and BigInt cent balance accuracy.

Need a browser-local PDF statement to QuickBooks `.QBO` converter for Chase that runs 100% offline in browser RAM? Try [PDFFields Chase Statement to QBO](https://www.pdffields.com/chase-statement-to-qbo).

## What it checks

- `OFXHEADER:100` header and `Chase` `INTU.BID` (`10898`)
- Valid QuickBooks Web Connect statement container (`BANKMSGSRSV1 / STMTRS or CREDITCARDMSGSRSV1 / CCSTMTRS`)
- Unescaped `&` characters in `NAME`/`MEMO` fields that trigger QuickBooks `OL-222` import errors
- Duplicate `FITID` values, `DTPOSTED` date formatting, 32-character `NAME` limits, and exact `BigInt` cent net totals

## Usage

```bash
node cli.mjs statement.qbo
node cli.mjs statement.qbo --json
```

## Run tests

```bash
node test.mjs
```

## License

MIT

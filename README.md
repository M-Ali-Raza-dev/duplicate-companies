# duplicate-companies

Find duplicate companies in a CSV using a normalized name (suffix-stripped, lowercased, alpha-numeric only).

## Install

```bash
npm install
```

## Usage

```bash
node index.js input.csv output.csv [companyCol=company]
```

Adds `is_duplicate` and `duplicate_count` columns. Prints summary to stdout.

## License

MIT
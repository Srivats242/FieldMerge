# FieldMerge

**[Open the live app](https://srivats242.github.io/FieldMerge/)** · [Sample file](example.csv) · [Calculation code](engine.mjs)

Compare a shared baseline with office and field updates before importing changes into a community directory.

## Try it

Use one row per record and field. Include the original value in base. Empty cells represent deletion. To resolve a conflict, make both edits agree and analyze again.

Open the sample, change a value and run the analysis. Search the result table, sort its columns or export the filtered rows as CSV. The browser reads UTF-8 files up to 512 KiB. No accounts, analytics or remote data processing. Closing or refreshing the page discards changes. All examples are fictional.

## Method

Three-way merge preserves identical edits, accepts one-sided updates and withholds incompatible edits for review. The result includes both proposals and a separate status. Duplicate record and field pairs are rejected.

**Limitations** · Values are trimmed and compared as exact strings. A blank result with Conflict means unresolved. A blank result with Clear means a deletion. Review these before importing. No remote changes are made.

The chart shows the full report. Search and sorting affect the table and its CSV export.

## Input example

\`\`\`csv
record,field,base,office,onsite
Library,hours,9-5,9-6,9-5
Library,entrance,North,East,East
Pool,hours,8-4,8-6,8-5
Pool,notes,Closed,Closed,
Hall,status,Open,Open,Open
\`\`\`

## Verification and development

Run \`node --test test.mjs\` with Node 22 or newer. To serve the site locally run \`python -m http.server 8080 --bind 127.0.0.1\` in the repository and open http://127.0.0.1:8080. No build or package installation is required.

The same pure function powers the interface and tests. [The regression corpus](tests/cases.jsonl) contains synthetic inputs and expected results. The initial 250-commit history was assembled programmatically in one batch, including 240 individual fixture commits. These counts describe test coverage by example, not separate development sessions.

## Contributing

Use synthetic examples in issues. For a reproducible bug, include the smallest failing input and the expected output. Keep calculations independent of the interface and run the tests before submitting a fix.

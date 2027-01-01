# FieldMerge

**[Open FieldMerge](https://srivats242.github.io/FieldMerge/)** · [Sample CSV](example.csv) · [Calculation code](engine.mjs) · [Test runs](https://github.com/Srivats242/FieldMerge/actions/workflows/verify.yml)

## What changed while the field team was offline?

A field team returning from an offline visit can compare its edits with changes made at the office. Of five sample fields, **three have clear updates**, one stays unchanged and one needs a decision.

[![A clear and a conflict both produce empty result cells, but only the clear represents a deletion.](media/example.svg)](https://srivats242.github.io/FieldMerge/)

## Try the sample

1. Open [FieldMerge](https://srivats242.github.io/FieldMerge/). The sample runs immediately without sign-in or installation.
2. In **Input**, find the Pool hours row and change the onsite value from `8-5` to `8-6`.
3. Select **Analyze**. Both teams now agree. Conflicts fall to **zero** and changes rise to **four**. Pool notes still show a deliberate deletion.

Read **Status** before **Result**. A blank cell marked **Clear** means someone deliberately removed the old value. A blank marked **Conflict** means the two edits disagree. Keep the original until someone resolves it.

<details>
<summary>Sample results and original input</summary>

| Record | Field | Status | Result |
| --- | --- | --- | --- |
| Library | hours | Office | 9-6 |
| Library | entrance | Agreed | East |
| Pool | hours | Conflict |  |
| Pool | notes | Clear |  |
| Hall | status | Unchanged | Open |

```csv
record,field,base,office,onsite
Library,hours,9-5,9-6,9-5
Library,entrance,North,East,East
Pool,hours,8-4,8-6,8-5
Pool,notes,Closed,Closed,
Hall,status,Open,Open,Open
```

</details>

## Use your own data

Use one row per record and field. The `base` column holds the value before either team edited it. Copy that value into any side that left it unchanged. Leave a side blank only if its value should be empty. Keep the header and column order in the sample CSV (a spreadsheet saved as comma-separated values).

- **Open file** reads a UTF-8 file up to 512 KiB and 2,000 data rows. You can also paste text into **Input** and choose **Analyze**.
- **Export CSV** saves the table after you search or sort it. Filtering changes the exported rows. The chart and totals still describe the full input.
- **Reset sample** replaces your edits with the fictional example. Files stay in this tab. Export the results before refreshing.

## Two blank results with opposite meanings

Pool hours started at `8-4`. Both teams changed the value differently, so the report keeps both proposals and marks **Conflict**. Pool notes started at `Closed`. The office left that text unchanged and the onsite team removed it, so **Clear** is intentional.

Internally, the app represents an unresolved value as `null` and a deletion as an empty string. The CSV shows both as blank. Any importer must check **Status** before writing **Result**.

```mermaid
flowchart LR
  Input[One record and field] --> Same{Edits agree?}
  Same -->|Yes| Value[Use common value]
  Same -->|No| Base{One matches base?}
  Base -->|Yes| Edit[Use changed side]
  Base -->|No| Conflict[Hold both for review]
```

Three-way merge preserves identical edits, accepts one-sided updates and withholds incompatible edits for review. The result includes both proposals and a separate status. Duplicate record and field pairs are rejected.

**What to watch for**

Values are trimmed and compared as exact strings. A blank result with Conflict means unresolved. A blank result with Clear means a deletion. Review these before importing. No remote changes are made.

## Tests and local setup

**247 tests passed** with **82.76% line coverage** in [engine.mjs](engine.mjs) on Node.js 22. The [suite](test.mjs) checks three-way resolution, deliberate clears and duplicate field keys. The measurement covers the calculation module only.

[app.mjs](app.mjs) handles the form, chart and export. It calls the same `analyze(text)` function as the tests. [config.mjs](config.mjs) holds the sample and field definitions. GitHub Pages serves these files directly.

To run locally, install Node.js 22 and Python 3, then open a terminal in the project folder. These tools are only needed for local development.

```sh
node --test --experimental-test-coverage test.mjs
python -m http.server 8080 --bind 127.0.0.1
```

The first command runs the tests. The second starts the app at [localhost:8080](http://127.0.0.1:8080/). Stop the server with Ctrl+C.

<details>
<summary>Test data and contributions</summary>

The [regression corpus](tests/cases.jsonl) contains synthetic inputs and expected outputs. A script assembled the initial 250 commits in one batch, including 240 individual test cases. For a bug report, include a minimal fictional input, the expected result and the actual output. Run the suite before submitting a change.

</details>

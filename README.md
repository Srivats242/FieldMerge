# FieldMerge

**[Open FieldMerge](https://srivats242.github.io/FieldMerge/)** · [Sample CSV](example.csv) · [Calculation code](engine.mjs) · [Test runs](https://github.com/Srivats242/FieldMerge/actions/workflows/verify.yml)

## What changed while the field team was offline?

FieldMerge compares office and onsite edits with their shared original. In the five-field sample, **three updates can be applied**, one field stays unchanged and one needs a person to decide.

[![A clear and a conflict both produce empty result cells, but only the clear represents a deletion.](media/example.svg)](https://srivats242.github.io/FieldMerge/)

## Try a change

The app opens with fictional data. In the Pool hours row, change the onsite value from `8-5` to `8-6` and select **Analyze**. The two edits now agree. Conflicts fall to zero and changes rise to four. The cleared Pool notes stay empty.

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

## Two blank results with opposite meanings

Pool hours started at `8-4`. Both teams changed the value differently, so the report keeps both proposals and marks **Conflict**. Pool notes started at `Closed`. The office left that text unchanged and the onsite team removed it, so **Clear** is intentional.

The engine represents an unresolved value as `null` and a deletion as an empty string. The CSV shows both as blank. Any importer must check **Status** before writing **Result**.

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

## Use your own data

Use one row per record and field. Include the original value in base. Empty cells represent deletion. To resolve a conflict, make both edits agree and analyze again. Keep the sample header and column order.

Open a UTF-8 CSV file up to 512 KiB and 2,000 data rows, or paste the contents into **Input**. Search and sort the table, then select **Export CSV** to save the visible rows. The chart continues to show the full analysis.

Files stay in this tab. Refreshing discards edits. No account or installation is required.

## Reproduce the results

**247 tests passed** with **82.76% line coverage** in [engine.mjs](engine.mjs) on Node.js 22. The [suite](test.mjs) checks three-way resolution, deliberate clears and duplicate field keys. The measurement covers the calculation module only.

[app.mjs](app.mjs) handles the form, chart and export. It calls the same `analyze(text)` function as the tests. [config.mjs](config.mjs) holds the sample and field definitions. GitHub Pages serves these files directly.

```sh
node --test --experimental-test-coverage test.mjs
python -m http.server 8080 --bind 127.0.0.1
```

Run these commands from the repository root, then open [localhost:8080](http://127.0.0.1:8080/). No build step is required.

<details>
<summary>Test data and contributions</summary>

The [regression corpus](tests/cases.jsonl) contains synthetic inputs and expected outputs. A script assembled the initial 250 commits in one batch, including 240 individual test cases. For a bug report, include a minimal fictional input, the expected result and the actual output. Run the suite before submitting a change.

</details>

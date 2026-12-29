<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Sources and review

The public catalog merges openly licensed inputs before Prism3D builds. Maker sheets take precedence, with store pages used when no sheet exists. Preserve source credits and reasons for rejected values. Workshop stock and prices are not inputs.

```mermaid
flowchart TB
  n_ofdb["Open Filament Database"]
  n_openPrintTag["OpenPrintTag"]
  n_makers["Makers"]
  n_collect["Catalog collection"]
  n_reviewData["Checked pull request"]
  n_reference["catalog.db"]
  n_errata["Published errata"]
  n_ofdb -->|"Base products"| n_collect
  n_openPrintTag -->|"Gaps and colors"| n_collect
  n_makers -->|"Sheets or store facts"| n_collect
  n_collect -->|"Merged data and sources"| n_reviewData
  n_reviewData -->|"Git revision"| n_reference
  n_reviewData -->|"Withheld values and reasons"| n_errata
```

[All views](../../README.md)

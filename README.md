# CSV Column Count Scanner

![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/amjoice/csv-column-count-3d3d3f78/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/amjoice/csv-column-count-3d3d3f78/reward.svg)

Entry for the make.fun bounty [First to pass: CSV column count](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).

`main.ts` is a single-pass byte scanner: a double-quote toggles the
quoted flag (a doubled double-quote inside a quoted section is one
literal quote and leaves the flag on), a comma outside quotes starts
a new field, and an LF ends the line and resets the flag. It reads
the one `.in` file from the input directory and writes one field
count per line to the matching `.out` file. Working on raw bytes
keeps every other character — Unicode separators, NUL, a BOM —
inert, exactly as the brief specifies.

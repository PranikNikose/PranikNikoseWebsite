# Project instructions

Before making ANY change to `index.html` — or to anything in `scripts/`
(`extract_data.py`, `clear_data.py`, `add_sheets.py`, `smart_sync.py`),
the Excel-sync tooling those changes ultimately feed — read
**[docs/RULES.md](docs/RULES.md)** and follow it strictly. It captures
every established decision (embedded-data file structure, Excel
extraction fidelity, desktop/mobile layout, filtering behavior, Interview
Mode, theme system, visual style, deployment target, project hierarchy,
and the standalone sync scripts in section 12).

Do not violate a rule in RULES.md unless the user's current prompt
explicitly asks for that specific change. If a request conflicts with a
rule, say so before proceeding, don't silently override it.

When a change alters something RULES.md documents (layout, field order,
filter behavior, style direction, etc.), update RULES.md in the same turn
so it stays accurate.

**Always keep this CLAUDE.md up to date.** Whenever a change adds or alters
a workflow, a file the project depends on, or a standing rule, update this
file in the same turn (keep it short).

Standing rules:
- Never put the user's real personal values (experience, CTC, company,
  city) in Excel or `index.html`. Use `{{yoe}}` / `{{currentCTC}}` /
  `{{expectedCTC}}` tags; real values live only in the browser (RULES.md §6).
- Duplicates are a per-sheet Excel `Duplicate` column (Yes/No) read by the
  sync scripts; there are no "duplicate of" references.
- Sheets are ordered by Excel tab order, not alphabetically.
- `manage.bat` is the menu for all tooling; option 13 is Git Auto Push
  (commit, rebase, push). There is no separate `AutoPush.bat`.
- [TODO_IMPROVEMENTS.md](TODO_IMPROVEMENTS.md) holds parked ideas only.
  Don't start any of them without the user's explicit go-ahead.
- When asked for a proposal first, don't change files until approved.

If the user asks to "run SYNC_EXCEL.md" (or similarly asks to sync/
regenerate from the Excel workbook), follow
**[docs/SYNC_EXCEL.md](docs/SYNC_EXCEL.md)** exactly — it's the full
Excel → `index.html` data-refresh procedure. That run is itself the
user's explicit go-ahead to pull the full dataset (not the testing-phase
sample); it is not license to change any other rule in RULES.md.

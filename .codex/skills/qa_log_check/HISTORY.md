# qa_log_check: why its rules exist

- **Scope question and QA ticks (user, 2026-12-23).** The tester picks the scope before each platform's test:
  (1) only what QA has not ticked, with the passing rows ticked in the sheet afterwards, or (2) everything, ticks
  untouched. This replaced the 2026-12-14 rule that the agent never ticks the QA columns. Ticks come only from
  `log-check.ts ticks` on the run's own log (a row whose event had any finding is held), so a tick always has a log
  line behind it.
  Same day: scope 1 tests only rows RD ticked; rows with no RD tick, tabs without the columns included, are out of it.

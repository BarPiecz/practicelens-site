# PracticeLens website (GitHub Pages)

Static site in `docs/`. Before launch, replace these placeholders (search for `[[` and `practicelens.example`):

| Placeholder | Where | What |
|---|---|---|
| `[[OPERATOR_NAME]]` | privacy, terms | Full name (and business name if registered) |
| `[[OPERATOR_ADDRESS]]` | privacy, terms | Postal/correspondence address in Poland |
| `[[EFFECTIVE_DATE]]` | privacy, terms | Date the documents take effect |
| `[[PAYMENT_PROVIDER]]` | privacy, terms | e.g. Polar (polar.sh) as merchant of record |
| `GC_CODE` | js/analytics.js | GoatCounter site code |
| `[[DOMAIN]]` | index.html canonical | Real domain |
| `hello@practicelens.example` | all pages | Real contact email |
| `#install` button | index.html | Google Workspace Marketplace URL |

Also in the add-on (`practicelens` repo, `Code.gs`): `USER_AGENT` must contain the real contact email (Cliniko requirement).

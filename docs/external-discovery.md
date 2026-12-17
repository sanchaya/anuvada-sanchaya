# External discovery
External search is explicitly separate from the verified catalogue, its language/direction filters and its fictional demo records. A search hit is a bibliographic lead, not a confirmed translation. Results are never written to the catalogue or published by this UI. The source and source identifier (where available) accompany each result.

Queries run only on explicit form submission, with a 150-character limit, up to eight matches per API, a 12-second deadline per provider, no credentials, and per-source error/empty states. Source links remain available if cross-origin calls fail. Search terms are sent to selected external services; no AI calls or keys are used.

| Provider | Mode | Evidence/limitations |
|---|---|---|
| Wikidata | Entity search | https://www.mediawiki.org/wiki/Wikibase/API/en ; entities may not be books |
| Open Library | Work search | https://openlibrary.org/dev/docs/api/search ; languages may describe multiple editions |
| Internet Archive | Title/creator text search | https://archive.org/advancedsearch.php ; rights and translation relation require review |
| UNESCO | Index Translationum sample API | https://data.unesco.org/explore/dataset/tran001/api/ ; sampled data and variable fields, no inferred translation relation; dataset CC BY-SA 4.0 |
| ISBN Sanchaya | Exact checksum-valid ISBN lookup | https://github.com/sanchaya/isbn-kannada/blob/main/server/bookRouter.js ; not title search |
| Pustaka Sanchaya | Public search link | https://github.com/sanchaya/pustakasanchaya/blob/master/app/controllers/books_controller.rb ; HTML route supports search, no documented public result JSON API |

PR #1 remains a separate ingestion workstream. It stages candidates for human review and is not a dependency of this feature. Scheduled weekly/manual GitHub Actions smoke checks exercise the API response shape without AI tokens, writes or catalogue publication. The offline fixture tests run on every PR. A successful runner request alone does not establish browser CORS compatibility; the frontend has a source-link fallback. Full live API/browser and licensing validation remains necessary before any bulk ingestion or publication. Pustaka result ingestion requires an agreed public API or export.

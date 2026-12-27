# Working rules

## Safeguards (added 2026-12-27)

These rules apply to any AI assistant or agent working in this repository, including Claude Code and Muse:

- Never commit secrets, credentials, API keys, passwords, tokens, or `.env` files. Secrets live in environment settings (e.g. Vercel/host settings or a local `.env` that is never committed), never in code, commits, or chat.
- Never push directly to `main`. Work on a branch and open a pull request to `main` for review.
- Never merge your own pull request, and never deploy, without Callan's explicit approval in the moment for that specific action. A general go-ahead does not count.
- Run the relevant tests and/or build before pushing, where the project has them, and report honestly what was and was not checked.
- Ask Callan before anything destructive (deleting data, files, branches, or records; force pushes; history rewrites) or anything that spends money.
- Keep changes scoped to what was asked; do not refactor or reformat unrelated code in the same change.

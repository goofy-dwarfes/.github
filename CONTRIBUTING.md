# Contributing

Thanks for helping the forge.

1. Open an issue first for big changes, so we can talk about it.
2. Branch from `main`. Keep pull requests small.
3. Use [conventional commits](https://www.conventionalcommits.org) for commit messages and PR titles, for example `feat(leaderboards): add weekly reset`.
4. Run the checks of the repo before you push (most repos: `pnpm typecheck && pnpm test`).
5. Never commit secrets. Use `.env.example` files and SOPS for real values.

We use pnpm for all JavaScript and TypeScript work.

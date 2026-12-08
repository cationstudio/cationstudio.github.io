# cation.studio website

This is the repo for the [cation.studio website](https://cation.studio). The markdown stored in this repo is published to the website using hugo, a static website generation tool.


## Deployment

The site is hosted on Cloudflare Pages (project `cation-studio`) and built with `scripts/cloudflare-build.sh`.

| Branch | Environment | URL                                                       | Access                       |
| ------ | ----------- | --------------------------------------------------------- | ---------------------------- |
| `main` | Production  | [cation.studio](https://cation.studio)                    | public                       |
| `test` | Preview     | [test.cation.studio](https://test.cation.studio)          | login with a `@cation.studio` email |
| any other branch | Preview | `https://<branch>.cation-studio.pages.dev` (branch name lowercased, `/` and other special characters replaced by `-`) | login with a `@cation.studio` email |

- Every push to any branch triggers a build.
- Preview builds are marked `noindex` (header and `robots.txt`), so search engines skip them.
- Workflow: push to `test`, check on test.cation.studio, then merge into `main`.
- Local build: `CF_PAGES_BRANCH=test bash scripts/cloudflare-build.sh` (or `main`).

Full setup and settings (Cloudflare Pages, DNS, Access): [Notion – Deployment mit Cloudflare Pages](https://app.notion.com/p/42fd58a4c31181f8b904c221e6b71b2a)

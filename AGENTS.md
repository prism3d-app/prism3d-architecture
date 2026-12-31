# Working in Prism3D Architecture

- Verify the repository, branch and working tree. Start new work from
  `origin/main` and use a PR. Do not deploy, publish, merge, or change
  implementation repositories as a side effect of an architecture change.
- Read [CONTRIBUTING.md](CONTRIBUTING.md), the [decision index](docs/adr/README.md)
  and [shared principles](docs/principles.md). Keep cross-repository decisions
  here and link to product-specific contracts and evidence.
- Use the organization [Project](https://github.com/orgs/prism3d-app/projects/1).
  Keep issue and Project status aligned, including affected parents. Do not
  duplicate progress in the model. Respect paused work.
- Edit `architecture/` rather than generated blocks. Run `bun install --frozen-lockfile --ignore-scripts`,
  `bun run generate`, `bun run check` and `bun run build`. Inspect the rendered
  changes and commit only intentional model, documentation and tooling changes.
- Keep public views self-contained. Do not include secrets, private repository
  contents, workshop data or agent credits. Follow [NOTICE.md](NOTICE.md).
- Before pushing, fetch `origin/main` and run
  `repowise health check origin/main...HEAD --fail-on introduced --fail-at medium`
  with Repowise 0.66.0 on the exact candidate commit. It is advisory, not
  a gate: weigh its findings and record the version and result. Neither a
  finding nor a check that cannot run blocks a push.

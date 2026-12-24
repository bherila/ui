# Releasing

A `vX.Y.Z` tag releases `bherila/ui` and `bwh-ui`. A `bwh-auth-vX.Y.Z` tag releases `bwh-auth`.

## `bherila/ui` and `bwh-ui`

One tag releases both with the same version: `bherila/ui` on Packagist, and `bwh-ui` as a `.tgz`
attached to the GitHub release.

1. Open a PR that sets `version` in `package.json` and changes `## Unreleased` in `CHANGELOG.md` to
   `## vX.Y.Z - YYYY-MM-DD`. Use a minor version for a change to a component's props, a class name
   or a CSS variable. Squash-merge it on green CI.
2. Once it is merged, tag that commit on `main` with a signed, annotated tag. The `grep` stops the
   tag when `main` does not have the version yet, because Packagist publishes any tag at once:

   ```sh
   git switch main && git pull --ff-only origin main
   grep '"version": "X.Y.Z"' package.json && git tag -s vX.Y.Z -m vX.Y.Z && git tag -v vX.Y.Z
   git push origin vX.Y.Z
   ```

3. The Release workflow verifies the signature, packs `bwh-ui` and creates the GitHub release.
   Packagist picks the tag up through its GitHub hook. Check that
   `https://repo.packagist.org/p2/bherila/ui.json` lists the version.

## `bwh-auth`

1. Open a PR that sets `version` in `packages/auth/package.json` and changes `## Unreleased` in
   `packages/auth/CHANGELOG.md` to `## X.Y.Z`. Squash-merge it on green CI.
2. Tag that commit on `main` with a signed, annotated tag:

   ```sh
   git switch main && git pull --ff-only origin main
   grep '"version": "X.Y.Z"' packages/auth/package.json &&
     git tag -s bwh-auth-vX.Y.Z -m bwh-auth-vX.Y.Z && git tag -v bwh-auth-vX.Y.Z
   git push origin bwh-auth-vX.Y.Z
   ```

3. The Release bwh-auth workflow verifies the signature, builds and checks the package, publishes
   that same file to npm, and attaches it to a GitHub release. If a later job fails, re-run only
   the failed jobs. Packagist ignores these tags.

npm accepts the package only from the workflow file `release-auth.yml` and the `prod` environment
of this repository, so changing either name also needs a change to the trusted publisher on
npmjs.com. The publish job pins an exact Node version for its bundled npm; update both version
numbers there together.

Never move or reuse a published tag.

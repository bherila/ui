# Releasing

One tag releases both packages with the same version: `bherila/ui` on Packagist, and `bwh-ui` as a
`.tgz` attached to the GitHub release.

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

Never move or reuse a published tag.

# Pixel & Paper website

| Version | Branch | Saved copy |
| --- | --- | --- |
| **2**, the new dark look with the showreel | `main` | `v2` |
| **1**, the original pixel-font site | `version-1` | `v1` |

Both are complete. Switching never deletes anything.

## Switch on your computer

```
git switch version-1     # go back to version 1
git switch main          # return to version 2
```

## Switch the live website

Once this repository is connected to the Vercel project, open the project's
Settings > Environments > Production and set the branch to `main` for version 2
or `version-1` for version 1, then redeploy.

## Run it

- Version 2: `node serve.mjs`, then open http://localhost:8138
- Version 1: `npm install`, then `npm run dev`

## Change version 2

Edit the files in `src/`, then run `python build.py` to rebuild `public/index.html`.

Before launch, fill in `FORM_ENDPOINT` and `SITE_URL` at the top of `build.py`.
Until both are set, the contact form tells visitors it isn't connected and the
site asks Google not to list it.

`showreel/` is the editable source of the showreel video (HyperFrames).

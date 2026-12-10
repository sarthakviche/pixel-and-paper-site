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

## The live website

https://pixel8paper.vercel.app is the Vercel project `pnp-portolio-web`. From this folder:

```
vercel rollback dpl_G5AwpKYkJk5fLSCajCjgR2QM4YjW    # put version 1 live again
vercel deploy --prod                                # put the current branch live
```

## Run it

- Version 2: `node serve.mjs`, then open http://localhost:8138
- Version 1: `npm install`, then `npm run dev`

## Change version 2

Edit the files in `src/`, then run `python build.py` to rebuild `public/index.html`.

To connect the contact form, set `FORM_ENDPOINT` at the top of `build.py`, rebuild and
deploy. Until then the form tells visitors nothing was sent.

`showreel/` is the editable source of the showreel video (HyperFrames).

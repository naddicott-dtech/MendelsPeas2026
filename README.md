# Mendel’s Peas 2026

A self-contained inheritance investigation after Pigeonetics: predict, grow, cross, compare actual offspring, and explain the genetic information hidden in the starting peas.

**Status, 2026-12-04:** working local prototype with regular and honors routes, original SVG garden, saved individual offspring, ancestry, autosave, keep/revise checkpoints, an honors testcross pairing puzzle before RF, an integrated evidence debrief with contribution tracing and recorded help/retries, and copy/download reports. Implementation and virtual testing authorized. Source repository: [MendelsPeas2026](https://github.com/naddicott-dtech/MendelsPeas2026). No hosted deployment yet.

- [SPEC.md](SPEC.md): current teacher decisions and implementation contract.
- [TESTING.md](TESTING.md): checks, limitations, and student-visible DOM guide.
- [SOURCE-REVIEW.md](SOURCE-REVIEW.md): verified observations from Scratch, Pigeonetics, and the Osmosis reference.
- [PLAN.md](PLAN.md): earlier design history; current corrections live in SPEC.md.

## Run locally

Use Node 22.14 or a compatible supported release.

```sh
npm ci
npm run dev
```

Open the printed loopback URL. For an isolated synthetic trial, add a name such as `?trial=review-regular`; this changes only the browser storage namespace. Normal students do not need that parameter.

```sh
npm test
npm run build
npm run preview
```

`dist/` is static, with relative asset paths ready for a future GitHub Pages deployment. Keep the live preview during teacher review; no hosted backend is required.

## Repository boundaries

This folder is an independent Git repository. The parent Biology curriculum folder was not a Git repository when checked on 2026-12-02; its `.gitignore` nevertheless excludes this child for future use. Originals and Scratch projects remain unchanged. Do not import student responses or private curriculum files.

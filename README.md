# Canvas lab

GitHub Actions renders canvas animations to MP4 with
[Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar).

- `films/<name>/index.html`: the animation, drawn in a browser canvas (`window.render(t)`).
- `films/<name>/mix.flac`: the finished audio mix.
- Run it: Actions tab, **Render film**, **Run workflow**. The MP4 appears under the run's Artifacts and on the `renders-<name>` branch.

Fonts: Inter Display (SIL Open Font License, see `films/sun-disappeared/fonts/LICENSE-Inter.txt`).

# What If renders

Private test repo. GitHub Actions renders animated What If films with
[Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar), so no home PC has to stay on.

- `films/<name>/index.html`: the film, drawn in a browser canvas (`window.render(t)`).
- `films/<name>/mix.flac`: the finished voice, music and sound-effect mix.
- Run it: Actions tab, **Render film**, **Run workflow**. The MP4 appears under the run's Artifacts and on the `renders` branch (newest render only).

Fonts: Inter Display (SIL Open Font License, see `films/sun-disappeared/fonts/LICENSE-Inter.txt`).
Nothing here posts or uploads anywhere.

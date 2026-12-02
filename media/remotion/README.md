# Sunflour Motion Studio

An isolated Remotion production workspace for Sunflour Bakery's social films. First composition: SeasonGreetings, 1080×1920, 30 fps, 45 seconds, five scenes, original piano/celesta score. The composition code and scene artwork are reusable. No website runtime changes.

## Run locally
From `media/remotion` (or the downloaded standalone source directory):

```sh
pnpm install
pnpm studio
pnpm render
```

The preparation script copies the existing repository `public/logo.png` into the isolated public directory when no local logo is present, and synthesizes an original 45-second stereo WAV. The standalone source archive includes the supplied logo. Install Noto Serif Display and Lato locally for typography fidelity. Output is `out/season-greetings.mp4`.

To override the duration and wording, pass a JSON props file to Remotion CLI with `--props=props.json` (duration in seconds, 15–120; copy array with five blocks of `eyebrow`, `title` and `body`). Inspect all text lengths in Studio before rendering. The score follows the duration using playback rate; create a fresh arrangement for a substantially different length. Add separate compositions for future campaigns rather than duplicating the renderer.

## Asset rights and validation
Original SVG artwork, original synthesized music, and Sunflour's supplied or repository logo; no external music or stock assets. Do not reuse the reference video's audio or branding. Check Remotion licensing for your actual use. Generated assets and MP4s are ignored. The local preview was produced from the same scene artwork using a fallback raster/FFmpeg pipeline because this environment could not install Remotion; Remotion dependency resolution, Studio and final Remotion rendering remain unverified.

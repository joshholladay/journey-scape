# journey-scape: how to install

A Claude Code skill that builds scroll-driven landing pages.

1. Unzip this file.
2. Move the `journey-scape` folder into `~/.claude/skills/`
   (so you end up with `~/.claude/skills/journey-scape/SKILL.md`).
3. Start a new Claude Code session and say something like
   "build me a scroll site for my business" or "use journey-scape".

Optional:
- Node.js is needed for the scripts (preview server, screenshots, checks).
  Run `node ~/.claude/skills/journey-scape/scripts/doctor.mjs` to check your setup.
- Image/video generation uses kie.ai. Put your own key in a `.env` file as
  `KIE_AI_API_KEY=...`. Without it, the skill builds from your own photos and footage.
- ffmpeg is needed only if you want video scrubbing from your own footage.

## Download

Click the green **Code** button above, then **Download ZIP**. Or:

```bash
git clone https://github.com/joshholladay/journey-scape ~/.claude/skills/journey-scape
```

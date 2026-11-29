# Contributing to RiverWatch Atlas TH

Thank you for helping! RiverWatch Atlas TH maps where mine and industry-sourced arsenic and heavy-metal contamination can reach
people, food and water in Thailand. Contributions in Thai or English are welcome.

## Many Ways to help us !

- **Report a problem or a data error** open an issue with the layer, the location, what looks wrong and (optional) how it should be. 
- **Suggest a dataset** open an issue with its source link and license/terms. A layer should help trace a
  contamination pathway
  
  <img width="989" height="173" alt="overview-flow" src="https://github.com/user-attachments/assets/a3a2e17e-623d-4871-bfb2-d330b9b29b10" />
  
- **Improve the code or docs** open a pull request.

## Pull requests

1. Fork and create a branch `feature/…`, `fix/…`, `docs/…` or `data/…`.
2. `npm install`, `npm run dev`, make your change, check it in the browser.
3. `npm run format`, then `npm run lint && npm run build && npm run check:size` must pass (CI runs the same, plus
   `npm run format:check`).
4. Describe what changed and why. For data don't forget to fill in the layer's `cite` (creator, title, publication year,
   source URL, license, date retrieved) and `methodology`, see [docs/adding-a-layer.md](docs/adding-a-layer.md#citations).

## Data rules

1. Every dataset "needs" a source and known terms, cited in APA 7, see [docs/data-sources.md](docs/data-sources.md).
   Don't guess publication years, titles or licenses: leave them empty until confirmed.
2. **No personal data in `public/`** drop names of private individuals, company (if not widely confirm yet) and exact home addresses before publishing! 
3. Each deployed file must stay under 25 MiB. Large layers become PMTiles, see [docs/data-pipeline.md](docs/data-pipeline.md).
4. Raw downloads stay in `data/` (git-ignored); commit only what the map serves.

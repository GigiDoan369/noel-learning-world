# Cell Quest 3D – V1.0
KHTN 6 · Vietnamese · Noel Learning World. No build step. Serve the `khtn/` folder on GitHub Pages. Uses native WebGL, with Canvas 3D projected meshes as fallback. Firebase is optional for play, required for online leaderboard/Google. See installation instructions in package root.

## Source and scope
Original practice based on four KHTN 6 revision papers in https://drive.google.com/drive/folders/1dnNFrEvPVS26ZnByNjEkFoGyoaTTwKsp (IMG_7069–7076; personal/schoolwork images not distributed). `questions.js` stores topic-level source mapping. Missing figure questions and ambiguous original question numbering are not reproduced. Models are illustrative and simplified, not scale models. Organelles beyond core lesson (e.g. ER and Golgi) are marked enrichment.

## Microscopy external reference links
- Living cells of onion epidermis (33605021164).jpg — Berkshire Community College Bioscience Image Library, Wikimedia Commons, CC0; magnification 120× recorded by source: https://commons.wikimedia.org/wiki/File:Living_cells_of_onion_epidermis_(33605021164).jpg
- Human epithelial cells stained with methylene blue dye.jpg — Daliasalloum, Wikimedia Commons, CC BY 4.0: https://commons.wikimedia.org/wiki/File:Human_epithelial_cells_stained_with_methylene_blue_dye.jpg
- Escherichia coli Gram.jpg — Y_tambe, Wikimedia Commons, CC BY-SA 3.0; 1,000× recorded by source: https://commons.wikimedia.org/wiki/File:Escherichia_coli_Gram.jpg
Links only, not bundled image files. Built-in simulated slides are labeled as simulations. All game meshes are procedural originals.

## Implementation
- renderer.js: WebGL shader and mesh primitives, Canvas painter fallback.
- models.js: plant, animal, bacterial cells; selectable structures, cutaway, rotate/zoom, compare.
- world.js: six station plaza, avatar, overview/follow, input, minimap.
- questions.js: stable IDs, 92 auto-graded items, four written prompts/rubrics.
- game.js: local profiles, UI, scoring, checkpoint, equipment, journal, local board.
- cloud.js: optional separate named Firebase apps and collections (`cq_players`, `cq_boards`, `cq_runs`), transactional writes, outbox retry. Rules additive; not tested against live project.

## Limitations
The game is a functional V1, not the high-fidelity concept artwork. The microscope uses schematic simulations plus external real photo links; other zones use simpler visual interactions. Equipment is earned on milestone completion; only some items visibly change avatar. No gem shop, no speed bonus, no campaign-wide leaderboard, no daily filter. One active checkpoint per profile. Competition scores are first-response results, guided attempts excluded. Client scores are not tamper-proof. No server-side grading of writing. Need production verification on target Safari/iPad and live Firebase before sharing broadly.

# Ord-Rigets Helte 3D

A 3D adventure in Danish and English for 2nd–4th grade (2.–4. klasse). It is a 3D remake of the 2D game *Ord-Rigets Helte*, built on the same engine as *Tal-Rigets Helte 3D*. It uses the same question bank, the same monsters and the same save format as the 2D game.

## What's in the game

- **Two subjects**, chosen when you create your hero. You can switch under ⚙ Indstillinger at any time:
  - Dansk grammatik: rhymes, letters, word classes, inflection, spelling and the present-tense *-r*.
  - Engelsk: words, grammar and sentences, explained in Danish.
- The questions come from the original game's question bank, unchanged. They follow the grade level (2.–4. klasse). Each boss asks questions from its own topic, and the game gives more practice in the areas where the child makes mistakes.
- **🔊 Read aloud**: every question has a speaker button. It reads the question in Danish and the English word in an English voice. You can also press **L**, or turn on automatic read-aloud in the settings.
- **Heroes** from the 2D game:
  - 😈 Dæmon, with a trident
  - 🧙‍♀️ Heks, with a magic wand
  - 🐺 Varulv, with claws
- **30 zones** with 91 monsters and 30 bosses. The zones run from Grønningen, Ordskoven and Rim-Mosen up to Ord-Rigets Tinde, where Ord-Titanen Nulpunkt waits.
- The story follows the 2D game. Dragen Stave-Rex has split Rigets Sprogstav into three Ord-Krystaller.
- Everything else works as in Tal-Rigets Helte 3D:
  - camps, shops and enchanting
  - zone quests and the Fejl-Spøgelse
  - the hero book, with statistics per topic and a weekly report
- **Saves** are kept in the browser automatically. If the 2D game has been played on the same site (`…/ordriget/`), the title screen offers to continue with that hero. Level, gold, gear and statistics carry over. You can also load a save file exported from the 2D game.

## Deploying

The game lives in the `3d/` folder of the `ordriget` repository. It is live at `https://<username>.github.io/ordriget/3d/`. There is no build step: Three.js r128 loads from cdnjs/jsdelivr. If you change a JS file, bump `CACHE` in `sw.js`.

## Code layout

| File | What it does |
|---|---|
| `js/wordgen.js` | The original game's question bank and question generator (unchanged), plus read-aloud |
| `js/gamedata.js` | Zones, monsters, gear and materials with the names from Ord-Rigets Helte |
| `js/core.js` … `js/game.js` | The 3D engine from Tal-Rigets Helte 3D, adapted for words, two subjects and the Dæmon/Heks/Varulv heroes |

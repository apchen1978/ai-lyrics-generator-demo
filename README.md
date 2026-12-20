# Lyrics Generator 2.0

The featured adaptation 《最初的那個夢》 from 《十二月的依依》 has a dedicated illustration and a complete seven-section lyric download, independent of the editable draft.

Open `index.html` for the studio. Twelve original themes each include three takes with a verse, chorus and bridge. Six themes offer Chinese, English and mixed-language takes side by side. Select lines or sections across songs, edit the draft and save versions in browser storage or export UTF-8 text. The library also includes the 14 original demos. Cover art is from Paul's Tradecraft Gallery.

## Classic demo (`classic.html`)

A static demonstration of songwriting, critique, scoring, rewriting, hooks and A/B comparison. Eight prepared Chinese songs and six original English songs cover the seaside, a quiet crush, a solo journey, gospel, late-night insomnia, platform farewells, home cooking, the last train home and graduation summer. The songs and feedback are written in advance and every output is labelled as a prepared demo.

For the topic, emotion and genre fields, the dominant script selects Chinese or English and updates the language selector when needed. If those fields contain no Chinese or Latin letters, the selected language is used. Songs are selected by highest keyword hit count within the active language (ties follow file order); unmatched inputs rotate through that language's prepared songs and note that the result is the closest prepared demo rather than generated for the topic.

Open `index.html` through any static file server. No server-side component, API key or live-generation call is required for the public demo.

Run `node verify-samples.mjs` to check the prepared songs and language selection.

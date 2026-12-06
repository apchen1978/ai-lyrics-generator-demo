# AI Lyrics Generator — prepared demo

A static demonstration of songwriting, critique, scoring, rewriting, hooks and A/B comparison. Four prepared Chinese songs and three original English songs cover the seaside, a quiet crush and a solo journey. The songs and feedback are written in advance and every output is labelled as a prepared demo.

For the topic, emotion and genre fields, the dominant script selects Chinese or English and updates the language selector when needed. If those fields contain no Chinese or Latin letters, the selected language is used. English keywords select a matching song; unmatched English inputs rotate through the English songs. Existing Chinese selection behavior is retained.

Open `index.html` through any static file server. No server-side component, API key or live-generation call is required for the public demo.

Run `node verify-samples.mjs` to check the prepared songs and language selection.

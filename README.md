# Mahmoud Gado: portfolio

Source of [mahmouddgado.github.io](https://mahmouddgado.github.io). A static Next.js site, published to GitHub Pages by the workflow in `.github/workflows/deploy.yml` on every push to `main`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Change the content

- `src/data/site.ts`: every project, service, role, skill, lab link and contact detail.
- `src/data/knowledge.ts`: what the chatbot knows. Each entry has the terms that trigger it, the answer and its sources.
- `public/portrait-ai.jpg`, `public/Mahmoud-Gado-CV.pdf`: the portrait and the CV download.

## Contact form

Without configuration the form opens the visitor's email app with the message filled in. To make it send directly, create a free access key at web3forms.com and add it as a repository variable named `WEB3FORMS_KEY` (Settings → Secrets and variables → Actions → Variables), then re-run the deploy.

## Chatbot

The chat runs in the browser. `src/lib/agent.ts` matches a question against the entries in `knowledge.ts` and answers "I don't have that in my notes" when nothing matches. It is not an LLM.

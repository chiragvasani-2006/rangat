# RANGAT Digital: final kit

## Before you start
Install Node.js LTS (20.9+) and Git.

## Start
1. Extract the zip and open the `rangat` folder in Antigravity (Ctrl+H shows hidden files).
2. Antigravity > Customizations > Rules: check project-rules is on. If missing, add it as a
   Workspace rule from .agents/rules/project-rules.md, Always On.
3. Paste MASTER_PROMPT.md, then send the Phase 1 prompt from PHASES.md.

## Firebase console (do before Phase 10)
1. Firestore > Rules: paste firestore.rules > Publish.
2. Authentication: enable Email/Password, then add your user.
3. Project settings > Service accounts > Generate new private key. Put client_email and
   private_key into .env.local. Keep the JSON outside this folder.
4. Put your WhatsApp number in .env.local (country code, digits only).
5. After Phase 1, run:
   node --env-file=.env.local scripts/test-firebase.mjs
   node --env-file=.env.local scripts/make-admin.mjs your@email.com
6. Before Phase 12: upgrade to Blaze, set a budget alert, enable Storage, publish storage.rules.

## Daily use
Build one phase, test, `git add . && git commit -m "phase N"`, next phase.
New chat: "Read AGENTS.md and PROGRESS.md, then do Phase N from PHASES.md."
Error: "Fix only this error: <error>. Change nothing else."
Indexes: if a query fails, open the link in the error and click Create.

# ticket-builder

A personal learning project: paste a chunk of PRD or rough notes, get out FAML-style YouTrack tickets.

## Why this exists

I'm a PM at First AML learning to ship code end-to-end. This repo is the playground — small, useful, and an excuse to work through the full dev workflow (ticket → branch → PR → review → merge) before I touch any FAML repos.

## Scope

This is being built in three stages:

- **v0.1** — Single HTML page. Paste a baby task description in, click a button, get a FAML-style ticket out (via a Claude API call). No persistence.
- **v0.2** — Tickets get pushed onto a board (likely GitHub Projects or a hosted Kanban) instead of just being shown on screen.
- **v0.3** — Claude Code reads the tickets and implements them, closing the loop: PRD → tickets → working code.

## Status

v0.1 in progress. This README being written is itself the first ticket (`LRN-001`).
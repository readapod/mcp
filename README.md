# Readapod MCP Server

[![npm](https://img.shields.io/npm/v/readapod-mcp)](https://www.npmjs.com/package/readapod-mcp)

Official Model Context Protocol (MCP) server and zero-dependency stdio bridge for [Readapod](https://readapod.com). Connect your podcast and YouTube transcripts, close readings, Studio mind maps, highlights, saved vocabulary and Markdown notes directly to **Claude, Cursor, Codex and ChatGPT**.

- **Remote MCP (Streamable HTTP):** `https://readapod.com/api/mcp`
- **Local stdio bridge:** `npx -y readapod-mcp`
- **Companion CLI & Obsidian sync:** [readapod/cli](https://github.com/readapod/cli) (`npx -y readapod`)
- **Agent Skill:** [readapod/skill](https://github.com/readapod/skill) (`npx skills add readapod/skill`)
- **Zero runtime dependencies · Node.js >= 20 · MIT License · Free account included**

> Documentation: [readapod.com/docs/mcp](https://readapod.com/docs/mcp) · Create a token: [readapod.com/account#api](https://readapod.com/account#api)

## Connect via Remote MCP (Recommended)

For Cursor, Claude, ChatGPT and clients supporting Streamable HTTP:

```json
{
  "mcpServers": {
    "readapod": {
      "url": "https://readapod.com/api/mcp",
      "headers": {
        "Authorization": "Bearer rp_live_YOUR_TOKEN"
      }
    }
  }
}
```

## Connect via Local stdio (`readapod-mcp`)

For Claude Desktop, Codex CLI and local-only MCP clients:

```json
{
  "mcpServers": {
    "readapod": {
      "command": "npx",
      "args": ["-y", "readapod-mcp"],
      "env": {
        "READAPOD_API_KEY": "rp_live_YOUR_TOKEN"
      }
    }
  }
}
```

## Available Tools (18 Tools · 4 Prompts · 3 Resources)

| Tool | Scope | What it does |
| --- | --- | --- |
| `resolve_link` | Public | Resolve Apple Podcasts, Spotify, RSS, YouTube or Vimeo links |
| `cite_episode` | Public | Generate APA 7, MLA 9 and Chicago 17 citations with optional timestamp |
| `list_library` | `read` | List and filter library episodes, folders and tags |
| `search_library` | `read` | Search across transcripts (with timestamped quotes) and Markdown notes |
| `get_episode` | `read` | Summary, chapters, close reading, speakers, notes, highlights and metadata |
| `get_transcript` | `read` | Bounded timestamped transcript slices or saved translations |
| `get_studio_artifact` | `read` | Read generated mind maps, flashcards, quizzes, slides or expression cards |
| `list_notebook` | `read` | Browse your Notebook feed (notes, grouped highlights, Studio, Ask) |
| `list_notes` / `get_note` | `read` | List and read full Markdown notes |
| `list_highlights` | `read` | Episode highlights with verbatim quotes and playable deep links |
| `list_vocab` | `read` | Saved Learn-mode vocabulary (JSON or Anki CSV) |
| `list_subscriptions` | `read` | Subscribed podcasts / YouTube channels and recent episodes |
| `create_note` / `update_note` / `append_note` | `write:notes` | Create, update or append Markdown notes with playable `[mm:ss]` timestamps |
| `create_highlight` | `write:notes` | Anchor a highlight to verbatim transcript words |
| `organize_episode` | `write:library` | Star, rename, move folders or update tags (never deletes) |

## Security

- Personal access tokens never spend credits and cannot delete episodes, modify billing or delete your account.
- Public tools (`resolve_link`, `cite_episode`) work with no token.

## Testing

```bash
npm test
```

## License

[MIT](./LICENSE) © 2026 Veya Labs LLC ([Readapod](https://readapod.com))

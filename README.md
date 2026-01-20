# Learn AI Agent from gemini-cli

Learn how to build production-grade AI Agents by studying the [gemini-cli](https://github.com/google-gemini/gemini-cli) source code.

## What You'll Learn

- **Core Concepts** - What AI Agents are and the ReAct pattern
- **LLM API** - Interacting with Gemini API, streaming responses
- **Tool System** - Function Calling, tool interface design, built-in tools
- **Agent Loop** - Loop structure, state management, loop detection
- **Hands-on Tutorial** - Build a working mini Agent (~100 lines)

## Live Site

**https://learn-agent-from-gemini-cli.pages.dev**

- English (default): `/`
- 中文: `/zh/`

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build
npm run build

# Preview build
npm run preview
```

## Deploy

Deployed on Cloudflare Pages:

```bash
npm run build
wrangler pages deploy docs/.vitepress/dist --project-name learn-agent-from-gemini-cli
```

## License

Apache 2.0

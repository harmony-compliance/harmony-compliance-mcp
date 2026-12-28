# Container for directory sandboxes (e.g. Glama) that build and introspect MCP servers.
# Runs the thin stdio bridge, which forwards JSON-RPC to https://harmonycompliance.co.uk/mcp.
# No dependencies to install. Node.js 18+ is required; 22 is the current LTS line.
FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
ENV NODE_ENV=production
USER node
ENTRYPOINT ["node", "bin/harmony-mcp.js"]

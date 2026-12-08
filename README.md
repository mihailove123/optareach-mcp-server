<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# OptaReach MCP Server

## Overview
Open-source OptaReach MCP Server built around the OptaReach public API.

## Project Goal
Expose a carefully scoped subset of read-heavy OptaReach capabilities as MCP tools for developer and operations assistants.

## Features
- List platforms
- List campaigns
- Get campaign stats
- List prospect lists
- List conversations
- List jobs

## Installation
To get started, clone the repository:

```bash
git clone https://github.com/yourusername/optareach-mcp-server.git
cd optareach-mcp-server
```

Then, install the dependencies:

```bash
npm install
```

### Environment Variables
Create a `.env` file in the project root and include your OptaReach API key:

```
OPTAREACH_API_KEY=your_api_key_here
```

## API Usage
This project demonstrates platform workflows using the OptaReach API for Multi-Platform and related outreach operations.

## Architecture
- API client for communication with the OptaReach API.
- Error handling for various API states.

## Contribution
Contributions are welcome! Please create an issue or submit a pull request.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Explore OptaReach
Explore OptaReach at [optareach.com](https://optareach.com)
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../../");
const TEMPLATES_DIR = path.join(REPO_ROOT, "packages/templates");
const APPS_DIR = path.join(REPO_ROOT, "apps");

const server = new Server(
    {
        name: "niaga-app-factory",
        version: "1.0.0",
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

/**
 * List available tools
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "list_templates",
                description: "List available application templates in the NiagaHub ecosystem.",
                inputSchema: { type: "object", properties: {} },
            },
            {
                name: "generate_app",
                description: "Generate a new NiagaHub application from a template.",
                inputSchema: {
                    type: "object",
                    properties: {
                        name: { type: "string", description: "Name of the new app (e.g., NiagaCRM)" },
                        template: { type: "string", description: "Template to use (e.g., next-starter)" },
                        description: { type: "string", description: "Short description of the app" },
                    },
                    required: ["name", "template"],
                },
            },
            {
                name: "audit_consortium",
                description: "Scan the apps/ directory and check for Niaga-App compliance.",
                inputSchema: { type: "object", properties: {} },
            },
        ],
    };
});

/**
 * Handle tool execution
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    switch (request.params.name) {
        case "list_templates": {
            const templates = await fs.readdir(TEMPLATES_DIR);
            return {
                content: [{ type: "text", text: `Available templates: ${templates.join(", ")}` }],
            };
        }

        case "generate_app": {
            const { name, template, description } = request.params.arguments as any;
            const targetPath = path.join(APPS_DIR, name.toLowerCase());
            const templatePath = path.join(TEMPLATES_DIR, template);

            if (!(await fs.pathExists(templatePath))) {
                return {
                    isError: true,
                    content: [{ type: "text", text: `Template '${template}' not found.` }],
                };
            }

            if (await fs.pathExists(targetPath)) {
                return {
                    isError: true,
                    content: [{ type: "text", text: `App '${name}' already exists in apps/.` }],
                };
            }

            // 1. Copy template
            await fs.copy(templatePath, targetPath);

            // 2. Create niaga-app.json manifest
            const manifest = {
                name,
                description,
                template,
                created_at: new Date().toISOString(),
                version: "0.1.0",
                mcp_enabled: true,
                deployment: { provider: template.includes("next") ? "vercel" : "vps" }
            };
            await fs.writeJSON(path.join(targetPath, "niaga-app.json"), manifest, { spaces: 2 });

            // 3. Update root package.json if needed (optional for monorepo)

            return {
                content: [{
                    type: "text",
                    text: `✅ Successfully generated '${name}' in ${targetPath}. \nManifest created. App is now part of the Consortium.`
                }],
            };
        }

        case "audit_consortium": {
            const apps = await fs.readdir(APPS_DIR);
            const auditResults = [];

            for (const appName of apps) {
                const manifestPath = path.join(APPS_DIR, appName, "niaga-app.json");
                const hasManifest = await fs.pathExists(manifestPath);
                auditResults.push({
                    name: appName,
                    status: hasManifest ? "Compliant ✅" : "Legacy/Missing Manifest ⚠️",
                });
            }

            return {
                content: [{ type: "text", text: JSON.stringify(auditResults, null, 2) }],
            };
        }

        default:
            throw new Error("Unknown tool");
    }
});

/**
 * Start server
 */
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("NiagaHub App Factory MCP server running on stdio");
}

main().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
});

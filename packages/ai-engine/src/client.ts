import { z } from 'zod';

/**
 * @packages/ai-engine - OpenClaw Gateway Client
 * 
 * Complete client for interacting with OpenClaw Gateway
 * supporting chat completions, tool calls, and streaming.
 */

// ============================================================
// Type Definitions
// ============================================================

export interface OpenClawConfig {
    baseUrl: string;
    token: string;
    model?: string;
    timeout?: number;
}

export interface ChatMessage {
    role: 'system' | 'user' | 'assistant' | 'tool';
    content: string;
    name?: string;
    tool_call_id?: string;
    tool_calls?: ToolCall[];
}

export interface ToolCall {
    id: string;
    type: 'function';
    function: {
        name: string;
        arguments: string;
    };
}

export interface Tool {
    type: 'function';
    function: {
        name: string;
        description: string;
        parameters: Record<string, unknown>;
    };
}

export interface ChatCompletionOptions {
    messages: ChatMessage[];
    tools?: Tool[];
    tool_choice?: 'auto' | 'none' | 'required' | { type: 'function'; function: { name: string } };
    temperature?: number;
    max_tokens?: number;
    stream?: boolean;
}

export interface ChatCompletionResponse {
    id: string;
    object: 'chat.completion';
    created: number;
    model: string;
    choices: Array<{
        index: number;
        message: ChatMessage;
        finish_reason: 'stop' | 'tool_calls' | 'length' | 'content_filter' | null;
    }>;
    usage?: {
        prompt_tokens: number;
        completion_tokens: number;
        total_tokens: number;
    };
}

export interface StreamChunk {
    id: string;
    object: 'chat.completion.chunk';
    created: number;
    model: string;
    choices: Array<{
        index: number;
        delta: Partial<ChatMessage>;
        finish_reason: string | null;
    }>;
}

// ============================================================
// Zod Validation Schemas
// ============================================================

export const OpenClawConfigSchema = z.object({
    baseUrl: z.string().url('Invalid base URL'),
    token: z.string().min(1, 'Token is required'),
    model: z.string().optional(),
    timeout: z.number().positive().optional(),
});

export const ChatMessageSchema = z.object({
    role: z.enum(['system', 'user', 'assistant', 'tool']),
    content: z.string(),
    name: z.string().optional(),
    tool_call_id: z.string().optional(),
    tool_calls: z.array(z.object({
        id: z.string(),
        type: z.literal('function'),
        function: z.object({
            name: z.string(),
            arguments: z.string(),
        }),
    })).optional(),
});

export const ToolSchema = z.object({
    type: z.literal('function'),
    function: z.object({
        name: z.string(),
        description: z.string(),
        parameters: z.record(z.unknown()),
    }),
});

// ============================================================
// OpenClaw Client
// ============================================================

export class OpenClawClient {
    private baseUrl: string;
    private token: string;
    private model: string;
    private timeout: number;

    constructor(config: OpenClawConfig) {
        // Validate config
        const validated = OpenClawConfigSchema.parse(config);

        this.baseUrl = validated.baseUrl.replace(/\/$/, '');
        this.token = validated.token;
        this.model = validated.model || 'google/gemini-2.5-pro';
        this.timeout = validated.timeout || 30000;
    }

    /**
     * Standard chat completion (non-streaming)
     */
    async chat(
        messages: ChatMessage[],
        options: Omit<ChatCompletionOptions, 'messages' | 'stream'> = {}
    ): Promise<ChatCompletionResponse> {
        // Validate messages
        messages.forEach((msg) => ChatMessageSchema.parse(msg));
        if (options.tools) {
            options.tools.forEach((tool) => ToolSchema.parse(tool));
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);

        try {
            const response = await fetch(`${this.baseUrl}/v1/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.token}`,
                },
                body: JSON.stringify({
                    model: this.model,
                    messages,
                    stream: false,
                    ...options,
                }),
                signal: controller.signal,
            });

            if (!response.ok) {
                const error = await response.text();
                throw new OpenClawError(
                    `Gateway request failed: ${response.status}`,
                    response.status,
                    error
                );
            }

            return response.json();
        } finally {
            clearTimeout(timeoutId);
        }
    }

    /**
     * Streaming chat completion with async iterator
     */
    async *streamChat(
        messages: ChatMessage[],
        options: Omit<ChatCompletionOptions, 'messages' | 'stream'> = {}
    ): AsyncGenerator<StreamChunk, void, unknown> {
        // Validate messages
        messages.forEach((msg) => ChatMessageSchema.parse(msg));

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);

        try {
            const response = await fetch(`${this.baseUrl}/v1/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.token}`,
                },
                body: JSON.stringify({
                    model: this.model,
                    messages,
                    stream: true,
                    ...options,
                }),
                signal: controller.signal,
            });

            if (!response.ok) {
                const error = await response.text();
                throw new OpenClawError(
                    `Gateway stream request failed: ${response.status}`,
                    response.status,
                    error
                );
            }

            if (!response.body) {
                throw new OpenClawError('No response body for streaming', 500);
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';

            while (true) {
                const { done, value } = await reader.read();

                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n');
                buffer = lines.pop() || '';

                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed || trimmed === 'data: [DONE]') continue;

                    if (trimmed.startsWith('data: ')) {
                        try {
                            const json = JSON.parse(trimmed.slice(6));
                            yield json as StreamChunk;
                        } catch {
                            // Skip malformed chunks
                        }
                    }
                }
            }
        } finally {
            clearTimeout(timeoutId);
        }
    }

    /**
     * Call a specific tool with arguments
     * This sends a request to the gateway with a tool-forced completion
     */
    async callTool<T extends Record<string, unknown>>(
        toolName: string,
        args: T,
        toolDefinition?: Tool
    ): Promise<{
        result: string;
        usage?: ChatCompletionResponse['usage'];
    }> {
        // Create a tool definition if not provided
        const tool: Tool = toolDefinition || {
            type: 'function',
            function: {
                name: toolName,
                description: `Execute ${toolName} tool`,
                parameters: {
                    type: 'object',
                    properties: Object.fromEntries(
                        Object.keys(args).map((key) => [key, { type: typeof args[key] }])
                    ),
                },
            },
        };

        // Force the model to call the specific tool
        const response = await this.chat(
            [{ role: 'user', content: `Execute tool: ${toolName} with args: ${JSON.stringify(args)}` }],
            {
                tools: [tool],
                tool_choice: { type: 'function', function: { name: toolName } },
            }
        );

        const message = response.choices[0]?.message;

        if (message?.tool_calls?.[0]) {
            return {
                result: message.tool_calls[0].function.arguments,
                usage: response.usage,
            };
        }

        return {
            result: message?.content || '',
            usage: response.usage,
        };
    }

    /**
     * List available models from the gateway
     */
    async listModels(): Promise<{ id: string; owned_by: string }[]> {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);

        try {
            const response = await fetch(`${this.baseUrl}/v1/models`, {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                },
                signal: controller.signal,
            });

            if (!response.ok) {
                throw new OpenClawError(
                    `Failed to list models: ${response.status}`,
                    response.status
                );
            }

            const data = await response.json();
            return data.data || [];
        } finally {
            clearTimeout(timeoutId);
        }
    }

    /**
     * Create a conversation with tool handling loop
     */
    async runConversation(
        messages: ChatMessage[],
        tools: Tool[],
        toolExecutor: (name: string, args: Record<string, unknown>) => Promise<string>,
        maxIterations: number = 10
    ): Promise<{
        messages: ChatMessage[];
        finalResponse: string;
    }> {
        const conversationMessages = [...messages];
        let iterations = 0;

        while (iterations < maxIterations) {
            const response = await this.chat(conversationMessages, { tools });
            const message = response.choices[0]?.message;

            if (!message) {
                throw new OpenClawError('No response from model', 500);
            }

            conversationMessages.push(message);

            // Check if the model wants to call tools
            if (message.tool_calls && message.tool_calls.length > 0) {
                for (const toolCall of message.tool_calls) {
                    const args = JSON.parse(toolCall.function.arguments);
                    const result = await toolExecutor(toolCall.function.name, args);

                    conversationMessages.push({
                        role: 'tool',
                        tool_call_id: toolCall.id,
                        content: result,
                    });
                }
            } else {
                // No more tool calls, we're done
                return {
                    messages: conversationMessages,
                    finalResponse: message.content,
                };
            }

            iterations++;
        }

        throw new OpenClawError('Max iterations reached in conversation loop', 500);
    }

    /**
     * Set the model for subsequent requests
     */
    setModel(model: string): void {
        this.model = model;
    }

    /**
     * Get current configuration
     */
    getConfig(): { baseUrl: string; model: string } {
        return {
            baseUrl: this.baseUrl,
            model: this.model,
        };
    }
}

// ============================================================
// Error Classes
// ============================================================

export class OpenClawError extends Error {
    public statusCode: number;
    public responseBody?: string;

    constructor(message: string, statusCode: number, responseBody?: string) {
        super(message);
        this.name = 'OpenClawError';
        this.statusCode = statusCode;
        this.responseBody = responseBody;
    }
}

// ============================================================
// Factory Function
// ============================================================

/**
 * Create an OpenClaw client from environment variables
 */
export function createOpenClawClient(config?: Partial<OpenClawConfig>): OpenClawClient {
    const baseUrl = config?.baseUrl || process.env.OPENCLAW_BASE_URL || 'http://localhost:18789';
    const token = config?.token || process.env.OPENCLAW_TOKEN || 'niagahub-gateway';
    const model = config?.model || process.env.OPENCLAW_MODEL;

    return new OpenClawClient({
        baseUrl,
        token,
        model,
        timeout: config?.timeout,
    });
}

// ============================================================
// Utility Functions
// ============================================================

/**
 * Create a system message
 */
export function systemMessage(content: string): ChatMessage {
    return { role: 'system', content };
}

/**
 * Create a user message
 */
export function userMessage(content: string): ChatMessage {
    return { role: 'user', content };
}

/**
 * Create an assistant message
 */
export function assistantMessage(content: string): ChatMessage {
    return { role: 'assistant', content };
}

/**
 * Create a tool definition
 */
export function defineTool(
    name: string,
    description: string,
    parameters: Record<string, unknown>
): Tool {
    return {
        type: 'function',
        function: {
            name,
            description,
            parameters: {
                type: 'object',
                properties: parameters,
            },
        },
    };
}

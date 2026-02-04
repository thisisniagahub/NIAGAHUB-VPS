/**
 * NiagaBot Client for TheFamousMarket
 * 
 * Connects to NiagaBot Gateway via WebSocket
 * Uses OAuth Google-Antigravity (no API keys)
 */

interface NiagaBotMessage {
    action: 'chat' | 'research' | 'analyze' | 'scrape';
    payload: Record<string, unknown>;
    requestId?: string;
}

interface NiagaBotResponse {
    success: boolean;
    data?: unknown;
    error?: string;
    requestId?: string;
}

class NiagaBotClient {
    private ws: WebSocket | null = null;
    private gatewayUrl: string;
    private pendingRequests: Map<string, {
        resolve: (value: NiagaBotResponse) => void;
        reject: (error: Error) => void;
        timeout: NodeJS.Timeout;
    }> = new Map();
    private reconnectAttempts = 0;
    private maxReconnectAttempts = 5;

    constructor(gatewayUrl = 'ws://localhost:18789') {
        this.gatewayUrl = gatewayUrl;
    }

    async connect(): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                this.ws = new WebSocket(this.gatewayUrl);

                this.ws.onopen = () => {
                    console.log('[NiagaBot] Connected to gateway');
                    this.reconnectAttempts = 0;
                    resolve();
                };

                this.ws.onmessage = (event) => {
                    try {
                        const response = JSON.parse(event.data) as NiagaBotResponse;
                        if (response.requestId && this.pendingRequests.has(response.requestId)) {
                            const pending = this.pendingRequests.get(response.requestId)!;
                            clearTimeout(pending.timeout);
                            pending.resolve(response);
                            this.pendingRequests.delete(response.requestId);
                        }
                    } catch (e) {
                        console.error('[NiagaBot] Failed to parse response:', e);
                    }
                };

                this.ws.onerror = (error) => {
                    console.error('[NiagaBot] WebSocket error:', error);
                    reject(new Error('WebSocket connection failed'));
                };

                this.ws.onclose = () => {
                    console.log('[NiagaBot] Connection closed');
                    this.attemptReconnect();
                };
            } catch (error) {
                reject(error);
            }
        });
    }

    private attemptReconnect(): void {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`[NiagaBot] Reconnecting... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
            setTimeout(() => this.connect(), 2000 * this.reconnectAttempts);
        }
    }

    async send(message: NiagaBotMessage, timeoutMs = 30000): Promise<NiagaBotResponse> {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
            await this.connect();
        }

        const requestId = crypto.randomUUID();

        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                this.pendingRequests.delete(requestId);
                reject(new Error('Request timeout'));
            }, timeoutMs);

            this.pendingRequests.set(requestId, { resolve, reject, timeout });

            this.ws!.send(JSON.stringify({
                ...message,
                requestId
            }));
        });
    }

    // Convenience methods
    async chat(message: string, context?: Record<string, unknown>): Promise<NiagaBotResponse> {
        return this.send({ action: 'chat', payload: { message, context } });
    }

    async research(query: string, type = 'general'): Promise<NiagaBotResponse> {
        return this.send({ action: 'research', payload: { query, type } });
    }

    async analyze(data: unknown, prompt?: string): Promise<NiagaBotResponse> {
        return this.send({ action: 'analyze', payload: { data, prompt } });
    }

    async scrape(url: string): Promise<NiagaBotResponse> {
        return this.send({ action: 'scrape', payload: { url } });
    }

    disconnect(): void {
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
    }
}

// Singleton instance
let niagabotClient: NiagaBotClient | null = null;

export function getNiagaBotClient(): NiagaBotClient {
    if (!niagabotClient) {
        const gatewayUrl = process.env.NIAGABOT_WS_URL || 'ws://localhost:18789';
        niagabotClient = new NiagaBotClient(gatewayUrl);
    }
    return niagabotClient;
}

export { NiagaBotClient, type NiagaBotMessage, type NiagaBotResponse };

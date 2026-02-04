
import { createHmac } from 'crypto';

interface ShopeeConfig {
    partnerId: number;
    partnerKey: string;
    isSandbox?: boolean;
}

export class ShopeeClient {
    private config: ShopeeConfig;
    private host: string;

    constructor(config: ShopeeConfig) {
        this.config = config;
        this.host = config.isSandbox
            ? 'https://partner.test-stable.shopeemobile.com'
            : 'https://partner.shopeemobile.com';
    }

    private generateSign(path: string, timestamp: number, accessToken?: string, shopId?: string): string {
        const baseString = `${this.config.partnerId}${path}${timestamp}${accessToken || ''}${shopId || ''}`;
        return createHmac('sha256', this.config.partnerKey)
            .update(baseString)
            .digest('hex');
    }

    public getAuthUrl(redirectUrl: string): string {
        const path = '/api/v2/shop/auth_partner';
        const timestamp = Math.floor(Date.now() / 1000);
        const sign = this.generateSign(path, timestamp);

        return `${this.host}${path}?partner_id=${this.config.partnerId}&timestamp=${timestamp}&sign=${sign}&redirect=${encodeURIComponent(redirectUrl)}`;
    }

    public async getAccessToken(code: string, shopId: number) {
        const path = '/api/v2/auth/token/get';
        return this.postRequest(path, { code, shop_id: shopId, partner_id: this.config.partnerId });
    }

    public async getShopInfo(accessToken: string, shopId: string) {
        return this.getRequest('/api/v2/shop/get_shop_info', accessToken, shopId);
    }

    public async getItemList(accessToken: string, shopId: string, offset = 0, pageSize = 20) {
        return this.getRequest('/api/v2/product/get_item_list', accessToken, shopId, {
            offset,
            page_size: pageSize,
            item_status: 'NORMAL'
        });
    }

    private async getRequest(path: string, accessToken: string, shopId: string, params: Record<string, any> = {}) {
        const timestamp = Math.floor(Date.now() / 1000);
        const sign = this.generateSign(path, timestamp, accessToken, shopId);

        const queryParams = new URLSearchParams({
            partner_id: this.config.partnerId.toString(),
            timestamp: timestamp.toString(),
            access_token: accessToken,
            shop_id: shopId,
            sign,
            ...params
        });

        const url = `${this.host}${path}?${queryParams.toString()}`;

        try {
            const res = await fetch(url);
            return await res.json();
        } catch (error) {
            console.error('Shopee API Error:', error);
            // Fallback for demo/development if simple network error
            if (process.env.NODE_ENV === 'development') {
                return this.getMockResponse(path);
            }
            throw error;
        }
    }

    private async postRequest(path: string, body: Record<string, any>, accessToken?: string, shopId?: string) {
        const timestamp = Math.floor(Date.now() / 1000);
        const sign = this.generateSign(path, timestamp, accessToken, shopId);
        const url = `${this.host}${path}?partner_id=${this.config.partnerId}&timestamp=${timestamp}&sign=${sign}${accessToken ? `&access_token=${accessToken}` : ''}${shopId ? `&shop_id=${shopId}` : ''}`;

        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            return await res.json();
        } catch (error) {
            console.error('Shopee API POST Error:', error);
            throw error;
        }
    }

    private getMockResponse(path: string) {
        if (path.includes('get_shop_info')) {
            return {
                error: "",
                message: "",
                response: {
                    shop_name: "The Famous Market Demo Shop",
                    region: "MY",
                    status: "NORMAL"
                },
                request_id: "mock_req_123"
            };
        }
        if (path.includes('get_item_list')) {
            return {
                error: "",
                message: "",
                response: {
                    item_list: [
                        { item_id: 111, item_status: "NORMAL" },
                        { item_id: 222, item_status: "NORMAL" }
                    ],
                    total_count: 2,
                    has_next_page: false
                },
                request_id: "mock_req_456"
            };
        }
        return {};
    }
}

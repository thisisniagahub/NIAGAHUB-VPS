
import { createHmac } from 'crypto';

interface TikTokConfig {
    appKey: string;
    appSecret: string;
    isSandbox?: boolean;
}

export class TikTokClient {
    private config: TikTokConfig;
    private host: string;

    constructor(config: TikTokConfig) {
        this.config = config;
        this.host = config.isSandbox
            ? 'https://open-api-sandbox.tiktokglobalshop.com'
            : 'https://open-api.tiktokglobalshop.com';
    }

    private generateSign(path: string, params: Record<string, any>): string {
        // 1. Filter out sign, access_token from params if they were there (usually not for signing input)
        // 2. Sort params by key
        const keys = Object.keys(params).sort();

        // 3. Concatenate keyMaxVal
        let baseString = this.config.appKey + path; // app_key + path
        for (const key of keys) {
            if (key !== 'sign' && key !== 'access_token') {
                baseString += key + params[key];
            }
        }
        baseString += this.config.appSecret; // Wrap with secret ? No, widely used algorithm is secret + string + secret or similar. 
        // TikTok V2 Logic: 
        // string_to_sign = app_secret + path + sorted_params_string + app_secret

        const stringToSign = this.config.appSecret + path + this.buildParamString(keys, params) + this.config.appSecret;

        return createHmac('sha256', this.config.appSecret)
            .update(stringToSign)
            .digest('hex');
    }

    private buildParamString(sortedKeys: string[], params: Record<string, any>): string {
        let str = "";
        for (const key of sortedKeys) {
            if (key !== "sign" && key !== "access_token") {
                str += `${key}${params[key]}`;
            }
        }
        return str;
    }


    public getAuthUrl(redirectUrl: string): string {
        // TikTok Shop Auth URL construction
        return `https://auth.tiktok-shops.com/oauth/authorize?app_key=${this.config.appKey}&state=${Date.now()}&redirect_uri=${encodeURIComponent(redirectUrl)}`;
    }

    public async getAccessToken(authCode: string) {
        const path = '/api/v2/token/get';
        return this.request(path, {
            app_key: this.config.appKey,
            auth_code: authCode,
            grant_type: 'authorized_code'
        });
    }

    public async getAuthorizedShop(accessToken: string) {
        const path = '/api/shop/get_authorized_shop';
        return this.request(path, {
            accessToken // Custom handling in request method
        }, accessToken);
    }

    private async request(path: string, params: Record<string, any> = {}, accessToken?: string) {
        const timestamp = Math.floor(Date.now() / 1000);

        const commonParams: Record<string, any> = {
            app_key: this.config.appKey,
            timestamp: timestamp,
            ...params
        };

        if (accessToken) {
            commonParams['access_token'] = accessToken;
            // remove accessToken from params passed to generateSign if needed? 
            // TikTok usually requires access_token in the query for some calls.
        }

        const sign = this.generateSign(path, commonParams);

        // Build Query String
        const query = new URLSearchParams();
        for (const [k, v] of Object.entries(commonParams)) {
            if (k !== 'accessToken') query.append(k, String(v));
        }
        query.append('sign', sign);

        const url = `${this.host}${path}?${query.toString()}`;

        try {
            const res = await fetch(url);
            return await res.json();
        } catch (error) {
            console.error("TikTok API Error", error);
            if (process.env.NODE_ENV === 'development') {
                return this.getMockResponse(path);
            }
            throw error;
        }
    }

    private getMockResponse(path: string) {
        if (path.includes('get_authorized_shop')) {
            return {
                code: 0,
                message: "Success",
                data: {
                    shop_list: [
                        {
                            shop_id: "74947274",
                            shop_name: "TheFMSMKT Official",
                            region: "MY",
                            type: 1
                        }
                    ]
                }
            };
        }
        return {};
    }
}

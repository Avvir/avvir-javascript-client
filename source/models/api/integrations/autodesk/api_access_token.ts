
export class ApiAutodeskAccessToken {
    access_token: string;
    token_type: string;
    expires_in: string;
    refresh_token: string;

    constructor({access_token, token_type, expires_in, refresh_token}: Partial<ApiAutodeskAccessToken> = {}) {
        // @ts-ignore
        this.access_token = access_token;
        // @ts-ignore
        this.token_type = token_type;
        // @ts-ignore
        this.expires_in = expires_in;
        // @ts-ignore
        this.refresh_token = refresh_token;
    }
}

export default ApiAutodeskAccessToken;

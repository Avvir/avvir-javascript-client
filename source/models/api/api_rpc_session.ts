export class ApiRpcSession {
    readonly sessionId: number;
    serviceDomain: string;
    dataScopeDict: object;

    constructor({ sessionId, serviceDomain, dataScopeDict }: Partial<ApiRpcSession> = {}) {
        // @ts-ignore
        this.sessionId = sessionId;
        // @ts-ignore
        this.serviceDomain = serviceDomain;
        // @ts-ignore
        this.dataScopeDict = dataScopeDict;
    }


}

export default ApiRpcSession;
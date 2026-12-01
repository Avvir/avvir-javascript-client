export class ApiRpcQueryRequest {
    queryId: number;
    sessionId: number;
    serviceClassName: string;
    serviceFunctionName: string;
    argumentDict: object;

    constructor({ queryId, sessionId, serviceClassName, serviceFunctionName, argumentDict }: Partial<ApiRpcQueryRequest>) {
        // @ts-ignore
        this.queryId = queryId;
        // @ts-ignore
        this.sessionId = sessionId;
        // @ts-ignore
        this.serviceClassName = serviceClassName;
        // @ts-ignore
        this.serviceFunctionName = serviceFunctionName;
        // @ts-ignore
        this.argumentDict = argumentDict;
    }
}

export default ApiRpcQueryRequest;
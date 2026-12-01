export class ApiRpcQueryResponse {
  queryId: number;
  result: object;
  statusCode: number;
  message: string;

  constructor({ queryId, result, statusCode, message }: Partial<ApiRpcQueryResponse>) {
    // @ts-ignore
    this.queryId = queryId;
    // @ts-ignore
    this.result = result;
    // @ts-ignore
    this.statusCode = statusCode;
    // @ts-ignore
    this.message = message;
  }
}

export default ApiRpcQueryResponse;
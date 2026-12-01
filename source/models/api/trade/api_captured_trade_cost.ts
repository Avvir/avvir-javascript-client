export class ApiCapturedTradeCost {
  constructor({ tradeCode, capturedQuantity, modeledQuantity }: Partial<ApiCapturedTradeCost> = {}) {
    // @ts-ignore
    this.tradeCode = tradeCode;
    // @ts-ignore
    this.capturedQuantity = capturedQuantity;
    // @ts-ignore
    this.modeledQuantity = modeledQuantity;
  }

  readonly tradeCode: string;
  capturedQuantity: number;
  modeledQuantity: number;
}

export default ApiCapturedTradeCost;

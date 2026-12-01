export class ApiTradeCost {
  constructor({ tradeCode, unitOfMeasure, plannedUnitCost, plannedTotalCost, plannedQuantity, capturedQuantity, modeledQuantity, reportedQuantity }: Partial<ApiTradeCost> = {}) {
    // @ts-ignore
    this.tradeCode = tradeCode;
    // @ts-ignore
    this.unitOfMeasure = unitOfMeasure;
    // @ts-ignore
    this.plannedUnitCost = plannedUnitCost;
    // @ts-ignore
    this.plannedTotalCost = plannedTotalCost;
    // @ts-ignore
    this.plannedQuantity = plannedQuantity;
    // @ts-ignore
    this.capturedQuantity = capturedQuantity;
    // @ts-ignore
    this.modeledQuantity = modeledQuantity;
    // @ts-ignore
    this.reportedQuantity = reportedQuantity;
  }

  readonly tradeCode: string;
  unitOfMeasure: string;
  plannedUnitCost: number;
  plannedTotalCost: number;
  plannedQuantity: number;

  capturedQuantity: number;
  modeledQuantity: number;
  reportedQuantity: number;
}

export default ApiTradeCost;

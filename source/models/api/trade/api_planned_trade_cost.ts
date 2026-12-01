export class ApiPlannedTradeCost {
  constructor({
                tradeCode,
                unitOfMeasure,
                plannedUnitCost,
                plannedTotalCost,
                plannedQuantity
              }: Partial<ApiPlannedTradeCost> = {}) {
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
  }

  readonly tradeCode: string;
  unitOfMeasure: string;
  plannedUnitCost: number;
  plannedTotalCost: number;
  plannedQuantity: number;
}

export default ApiPlannedTradeCost;

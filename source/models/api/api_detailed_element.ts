import ApiElementDeviation from "./api_element_deviation";
import ApiPlannedElement from "./api_planned_element";
import { addInstantGetterAndSetterToApiModel } from "../../mixins";
import { ApiScannedElementTypeMap, isDeviationScanResult } from "./api_scanned_element";

import type { ApiBuiltStatus } from "../enums";
import { ApiElementProgress } from "./api_element_progress";

/** @deprecated This information should now all live in the {@link ApiPlannedElement}. */
export class ApiDetailedElement<Label extends ApiBuiltStatus = ApiBuiltStatus> extends ApiPlannedElement {
  constructor(detailedElement: Partial<ApiDetailedElement<Label>> = {}) {
    super(detailedElement);
    addInstantGetterAndSetterToApiModel(this, "builtAt", detailedElement.builtAt);
    addInstantGetterAndSetterToApiModel(this, "fixedAt", detailedElement.fixedAt);
    this.scanResult = detailedElement.scanResult;

    // @ts-ignore
    if (isDeviationScanResult(this.scanResult)) {
      this.scanResult.deviation = { ...new ApiElementDeviation(this.scanResult.deviation) };
    }

    if (detailedElement.fixedDeviation) {
      this.fixedDeviation = { ...new ApiElementDeviation(detailedElement.fixedDeviation) };
    }

    if (detailedElement.progressHistory) {
      this.progressHistory = detailedElement.progressHistory;
    }
  }

  scanResult?: ApiScannedElementTypeMap[Label];
  // @ts-ignore
  builtAt?: number;
  // @ts-ignore
  fixedAt?: number;
  // @ts-ignore
  fixedDeviation?: ApiElementDeviation;
  progressHistory?: ApiElementProgress[];
}

export default ApiDetailedElement;

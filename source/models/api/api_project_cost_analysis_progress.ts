import addInstantGetterAndSetterToApiModel from "../../mixins/add_instant_getter_and_setter_to_api_model";
import addReadOnlyPropertiesToModel from "../../mixins/add_read_only_properties_to_model";

import type { DateLike, Modify } from "type_aliases";

export type ApiProjectCostAnalysisProgressArgument = Partial<Modify<ApiProjectCostAnalysisProgress, {
    analysisDate?: DateLike
}>>

export class ApiProjectCostAnalysisProgress {
    constructor({
                    id,
                    masterformatCode,
                    sequence,
                    name,
                    componentDescription,
                    unitOfMeasure,
                    plannedUnitCost,
                    plannedQuantity,
                    plannedTotalCost,
                    modeledQuantityProject,
                    modeledQuantity,
                    modeledTotalCost,
                    plannedQuantityProject,
                    reportedQuantity,
                    scannedQuantityProject,
                    scannedQuantity,
                    scannedTotalCost,
                    analysisDate,
                    plannedTotalCostProject,
                    modeledTotalCostProject,
                    scannedTotalCostProject,
                    capturedPercentInstalledProject,
                    reportedTotalCostProject,
                    reportedQuantityProject,
                    modeledQuantityArea,
                    scannedQuantityArea,
                    capturedPercentInstalledArea,
                    modeledTotalCostArea,
                    scannedTotalCostArea,
                    vendor
                }: ApiProjectCostAnalysisProgressArgument) {
        addReadOnlyPropertiesToModel(this, {id});
        addInstantGetterAndSetterToApiModel(this, "analysisDate");
        // @ts-ignore
        this.masterformatCode = masterformatCode;
        // @ts-ignore
        this.sequence = sequence;
        // @ts-ignore
        this.name = name;
        // @ts-ignore
        this.componentDescription = componentDescription;
        // @ts-ignore
        this.unitOfMeasure = unitOfMeasure;
        // @ts-ignore
        this.plannedUnitCost = plannedUnitCost;
        // @ts-ignore
        this.plannedQuantity = plannedQuantity;
        // @ts-ignore
        this.plannedTotalCost = plannedTotalCost;
        // @ts-ignore
        this.modeledQuantityProject = modeledQuantityProject;
        // @ts-ignore
        this.modeledQuantity = modeledQuantity;
        // @ts-ignore
        this.modeledTotalCost = modeledTotalCost;
        // @ts-ignore
        this.reportedQuantity = reportedQuantity;
        // @ts-ignore
        this.scannedQuantityProject = scannedQuantityProject;
        // @ts-ignore
        this.capturedPercentInstalledProject = capturedPercentInstalledProject;

        // @ts-ignore
        this.scannedQuantity = scannedQuantity;
        // @ts-ignore
        this.scannedTotalCost = scannedTotalCost;
        // @ts-ignore
        this.analysisDate = analysisDate;

        // @ts-ignore
        this.plannedQuantityProject = plannedQuantityProject;
        // @ts-ignore
        this.plannedTotalCostProject = plannedTotalCostProject;
        // @ts-ignore
        this.modeledTotalCostProject = modeledTotalCostProject;
        // @ts-ignore
        this.scannedTotalCostProject = scannedTotalCostProject;
        // @ts-ignore
        this.reportedTotalCostProject = reportedTotalCostProject;
        // @ts-ignore
        this.reportedQuantityProject = reportedQuantityProject;
        // @ts-ignore
        this.modeledQuantityArea = modeledQuantityArea;
        // @ts-ignore
        this.scannedQuantityArea = scannedQuantityArea;
        // @ts-ignore
        this.capturedPercentInstalledArea = capturedPercentInstalledArea;

        // @ts-ignore
        this.modeledTotalCostArea = modeledTotalCostArea;
        // @ts-ignore
        this.scannedTotalCostArea = scannedTotalCostArea;

        // @ts-ignore
        this.vendor = vendor;
    }

    id: number | null = null;
    masterformatCode: string | null = null;
    sequence: number | null = null;
    name: string | null = null;
    componentDescription: string | null = null;
    analysisDate: number | null = null;

    unitOfMeasure: string | null = null;
    plannedUnitCost: number | null = null;

    plannedQuantityProject: number | null = null;
    reportedQuantityProject: number | null = null;
    modeledQuantityProject: number | null = null;
    scannedQuantityProject: number | null = null;
    capturedPercentInstalledProject: number | null = null;

    plannedTotalCostProject: number | null = null;
    modeledTotalCostProject: number | null = null;
    scannedTotalCostProject: number | null = null;
    reportedTotalCostProject: number | null = null;

    modeledQuantityArea: number | null = null;
    scannedQuantityArea: number | null = null;
    capturedPercentInstalledArea: number | null = null;

    modeledTotalCostArea: number | null = null;
    scannedTotalCostArea: number | null = null;

    vendor: string | null = null;

    /** @deprecated */
    plannedQuantity: number | null = null;
    /** @deprecated */
    plannedTotalCost: number | null = null;
    /** @deprecated */
    modeledQuantity: number | null = null;
    /** @deprecated */
    modeledTotalCost: number | null = null;
    /** @deprecated */
    reportedQuantity: number | null = null;
    /** @deprecated */
    scannedQuantity: number | null = null;
    /** @deprecated */
    scannedTotalCost: number | null = null;
}

export default ApiProjectCostAnalysisProgress;

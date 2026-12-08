import { addInstantGetterAndSetterToApiModel } from "../../mixins";

import type { DateLike, ModifyPartial } from "type_aliases";

export type ApiScanDatasetStatsArgument = ModifyPartial<ApiScanDatasetStats, {
  pipelineStartTime: DateLike;
  pipelineEndTime: DateLike;
  qaCompleteTime: DateLike;
  qaStartTime: DateLike;
  realityCaptureUploadedOn: DateLike;
}>


export class ApiScanDatasetStats {
  constructor({
                pipelineStartTime,
                pipelineEndTime,
                qaCompleteTime,
                qaStartTime,
                realityCaptureUploadedOn,
                organizationName,
                projectName,
                floor,
                scanDatasetId,
                scanDatasetName,
                pipelineStatus,
                squareFootage,
                realityCaptureName,
                realityCaptureType
              }: ApiScanDatasetStatsArgument = {})
  {
    addInstantGetterAndSetterToApiModel(this, "pipelineStartTime", pipelineStartTime);
    addInstantGetterAndSetterToApiModel(this, "pipelineEndTime", pipelineEndTime);
    addInstantGetterAndSetterToApiModel(this, "qaCompleteTime", qaCompleteTime);
    addInstantGetterAndSetterToApiModel(this, "qaStartTime", qaStartTime);
    addInstantGetterAndSetterToApiModel(this, "realityCaptureUploadedOn", realityCaptureUploadedOn);
    // @ts-ignore
    this.organizationName = organizationName;
    // @ts-ignore
    this.projectName = projectName;
    // @ts-ignore
    this.floor = floor;
    // @ts-ignore
    this.scanDatasetId = scanDatasetId;
    // @ts-ignore
    this.scanDatasetName = scanDatasetName;
    // @ts-ignore
    this.pipelineStatus = pipelineStatus;
    // @ts-ignore
    this.squareFootage = squareFootage;

    this.realityCaptureName = realityCaptureName;
    this.realityCaptureType = realityCaptureType;
  }

  organizationName: string;
  scanDatasetId: number;
  projectName: string;
  floor: string;
  scanDatasetName: string;
  // @ts-ignore
  pipelineStartTime: number;
  // @ts-ignore
  pipelineEndTime: number;
  pipelineStatus: string;
  // @ts-ignore
  qaCompleteTime: number;
  // @ts-ignore
  qaStartTime: number;
  squareFootage: number;

  realityCaptureName?: string;
  realityCaptureType?: string;
  realityCaptureUploadedOn?: number;
}

import { addInstantGetterAndSetterToApiModel, addReadOnlyPropertiesToModel } from "../../mixins";
import ApiInspectReportEntryElement from "./api_inspect_report_entry_element";

import type ApiUser from "./api_user";
import type ApiCloudFile from "./api_cloud_file";
import type ApiView from "./api_view";
import type { DateLike, ModifyPartial } from "type_aliases";

export type ApiInspectReportEntryArgument = ModifyPartial<ApiInspectReportEntry, {
  createdAt: DateLike
  elements: Partial<ApiInspectReportEntryElement>[]
}>

export class ApiInspectReportEntry {
  constructor({
                id,
                reportId,
                name,
                view,
                screenshot,
                minimapFile,
                zoomedMinimapFile,
                elements,
                createdBy,
                createdAt,
                obstructingTrades,
                obstructedTrades
              }: ApiInspectReportEntryArgument)
  {
    addReadOnlyPropertiesToModel(this, { id, reportId, createdBy });
    addInstantGetterAndSetterToApiModel(this, "createdAt", createdAt);
    // @ts-ignore
    this.name = name;
    // @ts-ignore
    this.view = view;
    // @ts-ignore
    this.screenshot = screenshot;
    // @ts-ignore
    this.minimapFile = minimapFile;
    // @ts-ignore
    this.zoomedMinimapFile = zoomedMinimapFile;
    this.elements = elements?.map(element => new ApiInspectReportEntryElement(element)) || [];
    this.obstructingTrades = obstructingTrades || [];
    this.obstructedTrades = obstructedTrades || [];
  }

  // @ts-ignore
  readonly id: number;
  // @ts-ignore
  readonly reportId: number;
  name: string;
  view: ApiView;
  screenshot: ApiCloudFile;
  minimapFile: ApiCloudFile;
  zoomedMinimapFile: ApiCloudFile;
  elements: ApiInspectReportEntryElement[];
  obstructedTrades?: string[];
  obstructingTrades?: string[];
  createdAt?: number;
  createdBy?: ApiUser;
}

export default ApiInspectReportEntry;

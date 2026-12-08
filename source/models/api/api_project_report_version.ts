import addDateGetterAndSetterToDomainModel from "../../mixins/add_date_getter_and_setter_to_domain_model";

import type { DateLike, ModifyPartial } from "type_aliases";

export type ApiProjectReportVersionArgument = ModifyPartial<ApiProjectReportVersion, {
  reportDate: DateLike
}>

export class ApiProjectReportVersion {
  constructor({ id, projectReportId, reportDate, note, url }: ApiProjectReportVersionArgument = {}) {
    addDateGetterAndSetterToDomainModel(this, "reportDate", reportDate);

    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.projectReportId = projectReportId;
    // @ts-ignore
    this.note = note;
    // @ts-ignore
    this.url = url;
  }

  id: number;
  projectReportId: number;
  // @ts-ignore
  reportDate: Date;
  note: string;
  url: string;
}

export default ApiProjectReportVersion;

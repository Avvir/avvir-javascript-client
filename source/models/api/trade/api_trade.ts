export class ApiTrade {
  constructor({ code, parentCode, title, workPackageId, childCodes }: Partial<ApiTrade> = {}) {
    // @ts-ignore
    this.code = code;
    if (parentCode) {
      this.parentCode = parentCode;
    }
    // @ts-ignore
    this.title = title;
    // @ts-ignore
    this.workPackageId = workPackageId;
    this.childCodes = childCodes || [];
  }

  readonly code: string;
  // @ts-ignore
  parentCode: string;
  title: string;
  workPackageId: number;
  childCodes: string[];
}

export default ApiTrade;

import AutodeskIssue from "./api_autodesk_issue";

export class AutodeskRequest {
    type: string;
    request: AutodeskIssue
    constructor({type,request}: Partial<AutodeskRequest> = {}) {
        // @ts-ignore
        this.type=type;
        // @ts-ignore
        this.request=request
    }
}

export default AutodeskRequest;

import ApiUser from "./api_user";
import {ApiComment} from "./api_comment";

export class ApiCommentThread {
  constructor({id, author, viewId, comments, projectId, floorId, scanDatasetId, wbsCode, title}: Partial<ApiCommentThread> = {}) {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.author = author;
    // @ts-ignore
    this.viewId = viewId;
    // @ts-ignore
    this.comments = comments;
    // @ts-ignore
    this.projectId = projectId;
    this.floorId = floorId;
    this.scanDatasetId = scanDatasetId;
    this.wbsCode = wbsCode;
    this.title = title;
  }

  id: number;
  author: ApiUser;
  viewId: number;
  comments: ApiComment[];
  projectId: string;
  floorId?: string;
  scanDatasetId?: string;
  wbsCode?: string;
  title?: string;
}

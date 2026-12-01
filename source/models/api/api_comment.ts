import ApiUser from "./api_user";
import {addInstantGetterAndSetterToApiModel} from "../../mixins";

export class ApiComment {
  constructor({id, author, text, commentThreadId, date, mentions}: Partial<ApiComment> = {}) {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.author = author;
    // @ts-ignore
    this.text = text;
    // @ts-ignore
    this.commentThreadId = commentThreadId;
    // @ts-ignore
    this.mentions = mentions;
    addInstantGetterAndSetterToApiModel(this, "date", date);
  }

  // @ts-ignore
  date: number;
  id: number;
  author: ApiUser;
  text: string;
  commentThreadId: number;
  mentions: string[];
}

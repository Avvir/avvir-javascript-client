import {DateLike} from "type_aliases";

export class ApiTosVersion {
    id: number
    createdAt: DateLike
    content: string

    constructor({ id, createdAt, content }: Partial<ApiTosVersion> = {}) {
        // @ts-ignore
        this.id = id;
        // @ts-ignore
        this.createdAt = createdAt;
        // @ts-ignore
        this.content = content;
    }
}

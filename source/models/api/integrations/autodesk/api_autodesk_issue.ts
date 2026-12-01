export class AutodeskIssue {
    title: string;
    description: string;
    status: string;
    priority: string;
    dueDate: string;
    constructor({title,description,status,priority,dueDate}: Partial<AutodeskIssue> = {}) {
        // @ts-ignore
        this.title = title;
        // @ts-ignore
        this.description = description;
        // @ts-ignore
        this.status = status;
        // @ts-ignore
        this.priority = priority;
        // @ts-ignore
        this.dueDate = dueDate;
    }
}

export default AutodeskIssue;



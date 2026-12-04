export class ReviztoIssueFields {
    projectUuid: string;
    projectId: string;
    dueDate: string;
    priority: string;
    status: string;
    issueType: string;
    title: string;
    description: string;
    assignee: string;
    reporter: string;
    notify: string[];

    constructor({
                    projectUuid,
                    projectId,
                    dueDate,
                    priority,
                    status,
                    issueType,
                    title,
                    description,
                    assignee,
                    reporter,
                    notify,
                }: Partial<ReviztoIssueFields> = {}) {
        // @ts-ignore
        this.projectUuid = projectUuid;
        // @ts-ignore
        this.projectId = projectId;
        // @ts-ignore
        this.dueDate = dueDate;
        // @ts-ignore
        this.priority = priority;
        // @ts-ignore
        this.status = status;
        // @ts-ignore
        this.issueType = issueType;
        // @ts-ignore
        this.title = title;
        // @ts-ignore
        this.description = description;
        // @ts-ignore
        this.assignee = assignee;
        // @ts-ignore
        this.reporter = reporter;
        this.notify = notify || [];
    }
}
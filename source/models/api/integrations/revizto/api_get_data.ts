export class ApiReviztoData {
    userEmail: string;
    hubs: Hub[];

    constructor({ userEmail, hubs }: Partial<ApiReviztoData> = {}) {
        // @ts-ignore
        this.userEmail = userEmail;
        this.hubs = hubs?.map((hub) => new Hub(hub)) || [];
    }
}

export class Hub {
    hubId: string;
    hubName: string;
    hubUuid: string;
    projects: Project[];

    constructor({ hubId, hubName, hubUuid, projects }: Partial<Hub> = {}) {
        // @ts-ignore
        this.hubId = hubId;
        // @ts-ignore
        this.hubName = hubName;
        // @ts-ignore
        this.hubUuid = hubUuid;
        this.projects = projects?.map((project) => new Project(project)) || [];
    }
}

export class Project {
    projectTitle: string;
    projectUuid: string;
    projectId: string;
    statuses: Status[];
    types: Type[];
    assignees: Assignee[];

    constructor({ projectTitle, projectUuid, projectId, statuses, types, assignees }: Partial<Project> = {}) {
        // @ts-ignore
        this.projectTitle = projectTitle;
        // @ts-ignore
        this.projectUuid = projectUuid;
        // @ts-ignore
        this.projectId = projectId;
        this.statuses = statuses?.map((status) => new Status(status)) || [];
        this.types = types?.map((type) => new Type(type)) || [];
        this.assignees = assignees?.map((assignee) => new Assignee(assignee)) || [];
    }
}

export class Status {
    statusName: string;
    statusUuid: string;

    constructor({ statusName, statusUuid }: Partial<Status> = {}) {
        // @ts-ignore
        this.statusName = statusName;
        // @ts-ignore
        this.statusUuid = statusUuid;
    }
}

export class Type {
    typeName: string;
    typeUuid: string;

    constructor({ typeName, typeUuid }: Partial<Type> = {}) {
        // @ts-ignore
        this.typeName = typeName;
        // @ts-ignore
        this.typeUuid = typeUuid;
    }
}

export class Assignee {
    assigneeEmail: string;
    assigneeFullname: string;
    asigneeUuid: string;

    constructor({ assigneeEmail, asigneeUuid,assigneeFullname }: Partial<Assignee> = {}) {
        // @ts-ignore
        this.assigneeEmail = assigneeEmail;
        // @ts-ignore
        this.asigneeUuid = asigneeUuid;
        // @ts-ignore
        this.assigneeFullname = assigneeFullname;
    }
}


export default ApiReviztoData;
export class ProcoreToolsPermissionsResponse {
    // @ts-ignore
    tools: ProcorePermissionTool[];
}

class ProcorePermissionTool {
    // @ts-ignore
    id: number;
    // @ts-ignore
    name: string;
    // @ts-ignore
    available_for_user: boolean;
    // @ts-ignore
    user_access_level: ProcorePermissionUserAccessLevel;
    // @ts-ignore
    permitted_actions: ProcorePermissionAction[];
}

class ProcorePermissionAction {
    // @ts-ignore
    id: number;
    // @ts-ignore
    action_name: string;
}

class ProcorePermissionUserAccessLevel {
    // @ts-ignore
    id: number;
    // @ts-ignore
    name: string;
}
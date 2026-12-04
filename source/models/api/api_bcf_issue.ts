export type ApiBcfIssueArgument = Partial<ApiBcfIssue>;

export class ApiBcfIssue {
  constructor({plannedBuildingElementId, commentGuid, viewpointGuid, topicGuid}: ApiBcfIssueArgument = {}) {
    // @ts-ignore
    this.plannedBuildingElementId = plannedBuildingElementId;
    // @ts-ignore
    this.commentGuid = commentGuid;
    // @ts-ignore
    this.topicGuid = topicGuid;
    // @ts-ignore
    this.viewpointGuid = viewpointGuid;
  }

  plannedBuildingElementId: number;
  topicGuid: string;
  commentGuid: string;
  viewpointGuid: string;
}

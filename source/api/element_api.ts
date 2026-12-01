import DeviationStatus from "../models/enums/deviation_status";
import ApiVerifiedStatusType from "../models/enums/api_verified_status_type";
import Http from "../utilities/http";
import makeErrorsPretty from "../utilities/make_errors_pretty";

import type { ApiBcfBuildingElement, ApiBuiltStatus, ApiDetailedElement, ApiMinimalPlannedBuildingElement, ApiPlannedElement, ApiQueryResource, ApiRunningProcess, ApiScannedElement, ApiUserAction } from "../models";
import type { AssociationIds } from "type_aliases";
import type { User } from "../utilities/get_authorization_headers";
import {ApiPartialProgressElement} from "../models";

export default class ElementApi {
  /**
   * Omit limit to read the whole floor. Passing a limit reads one page instead, so very large floors
   * don't have to build a single multi-gigabyte response. The page shape is the same either way.
   * Passing toleranceMeters trims below-threshold vectors, never the floor's element/status metadata.
   */
  static getPlannedBuildingElements({ projectId, floorId }: AssociationIds, user: User, limit?: number, offset?: number, toleranceMeters?: number): Promise<ApiPlannedElement[]> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements`;
    if (limit != null) {
      url += `?limit=${limit}&offset=${offset ?? 0}`;
    }
    if (toleranceMeters != null) {
      url +=`${limit != null ? "&" : "?"}toleranceMeters=${toleranceMeters}`;
    }
    return Http.get(url, user) as unknown as Promise<ApiDetailedElement[]>;
  }

  /** Pages on the same terms as {@link getPlannedBuildingElements}. */
  static getMinimalPlannedBuildingElements({ projectId, floorId }: AssociationIds, user: User, limit?: number, offset?: number): Promise<ApiMinimalPlannedBuildingElement[]> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/minimal`;
    if (limit != null) {
      url += `?limit=${limit}&offset=${offset ?? 0}`;
    }
    return Http.get(url, user) as unknown as Promise<ApiMinimalPlannedBuildingElement[]>;
  }

  static updateDeviationStatus({ projectId, floorId, scanDatasetId }: AssociationIds,
                               deviationGlobalId: string,
                               status: DeviationStatus,
                               user: User): Promise<void> {
    const url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/scan-datasets/${scanDatasetId}/deviation-status`;
    let deviation = {
      globalId: deviationGlobalId,
      status
    };
    return Http.patch(url, user, deviation) as unknown as Promise<void>;
  }

  /** Sets the status of many deviations in one request; either every update is applied or none is. */
  static updateDeviationStatuses({ projectId, floorId, scanDatasetId }: AssociationIds,
                                  deviations: { globalId: string, status: DeviationStatus }[],
                                  user: User): Promise<void> {
    const url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/scan-datasets/${scanDatasetId}/deviation-statuses`;
    return Http.patch(url, user, deviations.map(({ globalId, status }) => ({ globalId, status }))) as unknown as Promise<void>;
  }

  /** @deprecated See getElementDetails */
  static getDetailedElement = ElementApi.getElementDetails;

  static getElementDetails({
                             projectId,
                             floorId,
                             scanDatasetId
                           }: AssociationIds, elementGlobalId: string, user: User): Promise<ApiDetailedElement> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/scan-datasets/${scanDatasetId}/element/${elementGlobalId}`;
    return Http.get(url, user) as unknown as Promise<ApiDetailedElement>;
  }

  /** @deprecated see getManyElementsDetails */
  static getDetailedElements = ElementApi.getManyElementsDetails;

  static getManyElementsDetails({ projectId, floorId, scanDatasetId }: AssociationIds,
                                user: User,
                                viewerIds?: string[]): Promise<ApiDetailedElement[]> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/scan-datasets/${scanDatasetId}/building-elements`;
    if (viewerIds) {
      url += `?viewerIds=${viewerIds.join(",")}`;
    }
    return Http.get(url, user) as unknown as Promise<ApiDetailedElement[]>;
  }

  /** @deprecated See updateManyElements */
  static updateElement({ projectId, floorId, scanDatasetId, globalId }: AssociationIds,
                       element: ApiDetailedElement,
                       user: User): Promise<void> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/scan-datasets/${scanDatasetId}/elements/${globalId}`;
    return Http.patch(url, user, element) as unknown as Promise<void>;
  }

  static updateManyElements({ projectId, floorId, scanDatasetId }: AssociationIds,
                            elements: ApiDetailedElement[],
                            user: User,
                            progressMode?: boolean): Promise<{ [scanDatasetId: string]: ApiDetailedElement[] }> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/scan-datasets/${scanDatasetId}/detailed-elements`;
    if (progressMode) {
      url += "?progressMode=true";
    }
    return Http.patch(url, user, elements) as unknown as Promise<{ [scanDatasetId: string]: ApiDetailedElement[] }>;
  }

  static createDetailedElementsQuery({
                                       projectId,
                                       floorId,
                                       scanDatasetId
                                     }: AssociationIds, globalIds: string[], user: User): Promise<ApiQueryResource> {
    const url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/scan-datasets/${scanDatasetId}/detailed-elements/query`;
    return Http.post(url, user, globalIds) as unknown as Promise<ApiQueryResource>;
  }

  static getDetailedElementsQueryResult({
                                          projectId,
                                          floorId,
                                          scanDatasetId
                                        }: AssociationIds, queryId: number, user: User): Promise<ApiDetailedElement[]> {
    const url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/scan-datasets/${scanDatasetId}/detailed-elements/query/${queryId}`;
    return Http.get(url, user) as unknown as Promise<ApiDetailedElement[]>;
  }

  static createPlannedBuildingElementsQuery({
                                              projectId,
                                              floorId
                                            }: AssociationIds,
                                            globalIds: string[],
                                            user: User): Promise<ApiQueryResource> {
    const url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/query`;
    return Http.post(url, user, globalIds) as unknown as Promise<ApiQueryResource>;
  }

  static getPlannedBuildingElementsQueryResult({
                                                 projectId,
                                                 floorId,
                                               }: AssociationIds,
                                               queryId: number,
                                               user: User): Promise<ApiPlannedElement[]> {
    const url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/query/${queryId}`;
    return Http.get(url, user) as unknown as Promise<ApiPlannedElement[]>;
  }

  static getObstructedElementsForFloor({ projectId, floorId, scanDatasetId }: AssociationIds, user: User): Promise<{
    [globalId: string]: string[]
  }>
  {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/obstructions`;
    if (scanDatasetId) {
      url += `?scanDatasetId=${scanDatasetId}`;
    }
    return Http.get(url, user) as unknown as Promise<{ [globalId: string]: string[] }>;
  }

  static createObstructedElementsQuery({
                                         projectId,
                                         floorId
                                       }: AssociationIds,
                                       globalIds: string[],
                                       user: User): Promise<ApiQueryResource> {
    const url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/obstructions/query`;
    return Http.post(url, user, globalIds) as unknown as Promise<ApiQueryResource>;
  }

  static getObstructedElementsQueryResult({
                                            projectId,
                                            floorId,
                                          }: AssociationIds,
                                          queryId: number,
                                          user: User): Promise<{ [globalId: string]: string[] }> {
    const url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/obstructions/query/${queryId}`;
    return Http.get(url, user) as unknown as Promise<{ [globalId: string]: string[] }>;
  }

  static createManualObstructedElements({ projectId, floorId }: AssociationIds,
                                        obstructingElementGlobalId: string,
                                        obstructedElementsGlobalIds: string[],
                                        user: User): Promise<{ [globalId: string]: string[] }> {
    const url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/${obstructingElementGlobalId}/manual-obstructions`;
    return Http.post(url, user, obstructedElementsGlobalIds) as unknown as Promise<{ [globalId: string]: string[] }>;
  }

  static deleteObstructedElements({ projectId, floorId }: AssociationIds,
                                  obstructingElementGlobalId: string,
                                  obstructedElementsGlobalIds: string[],
                                  user: User): Promise<{ [globalId: string]: string[] }> {
    const url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/${obstructingElementGlobalId}/manual-obstructions/delete`;
    return Http.put(url, user, obstructedElementsGlobalIds) as unknown as Promise<{ [globalId: string]: string[] }>;
  }

  /** @deprecated */
  static createElements({ projectId, floorId }: AssociationIds,
                        elements: ApiDetailedElement[],
                        user: User): Promise<void> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements`;
    return Http.post(url, user, elements) as unknown as Promise<void>;
  }

  static matchPlannedBuildingElements({ projectId, floorId }: AssociationIds,
                                      matches: { [v1Id: string]: string },
                                      newElements: ApiPlannedElement[],
                                      user: User): Promise<ApiRunningProcess> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/match`;
    return Http.post(url, user, { matches, newElements }) as unknown as Promise<ApiRunningProcess>;
  }

  static updatePlannedBuildingElements({ projectId, floorId }: AssociationIds,
                                       elements: ApiPlannedElement[],
                                       user: User): Promise<ApiRunningProcess> {
    return Http.patch(`${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements`,
      user,
      elements
    ) as unknown as Promise<ApiRunningProcess>;
  }

  static updatePlannedBuildingElementsForViewer({ projectId, floorId, scanDatasetId }: AssociationIds,
                                                elements: ApiScannedElement<ApiBuiltStatus>[],
                                                progressMode: boolean,
                                                user: User,
                                                notBuiltOnLaterScans?: boolean): Promise<ApiPlannedElement[]> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/${scanDatasetId}/viewer`;
    const params: string[] = [];
    if (progressMode) {
      params.push("progressMode=true");
    }
    if (notBuiltOnLaterScans) {
      params.push("notBuiltOnLaterScans=true");
    }
    if (params.length > 0) {
      url += `?${params.join("&")}`;
    }
    return Http.patch(url, user, elements) as unknown as Promise<ApiPlannedElement[]>;
  }

  static updatePlannedBuildingElementsForViewerUndo({ projectId, floorId }: AssociationIds,
                                                    elements: ApiPlannedElement[],
                                                    user: User): Promise<ApiPlannedElement[]> {
    return Http.patch(`${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/viewer`,
      user,
      elements) as unknown as Promise<ApiPlannedElement[]>;
  }

  static updatePartialProgressForViewer({ projectId, floorId, scanDatasetId }: AssociationIds,
                                        partialProgressPercent: number,
                                        globalIds: string[],
                                        user: User): Promise<ApiPartialProgressElement[]> {
    return Http.post(`${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/${scanDatasetId}/viewer-partial-progress?partialProgressPercent=${partialProgressPercent}`,
      user,
      globalIds) as unknown as Promise<ApiPartialProgressElement[]>;
  }

  static getUserActionsForElement({ projectId, floorId, globalId }: AssociationIds,
                                  user: User): Promise<ApiUserAction[]> {
    let url = `${Http.baseUrl()}/user-actions/projects/${projectId}/floors/${floorId}/element-history/${globalId}`;
    return Http.get(url, user) as unknown as Promise<ApiUserAction[]>;
  }

  static exportBcfBuildingElements({ projectId, floorId, scanDatasetId }: AssociationIds,
                                   user: User): Promise<ApiBcfBuildingElement[]>
  static exportBcfBuildingElements({ projectId, floorId, scanDatasetId }: AssociationIds,
                                   deviationThreshold: number | User,
                                   user: User): Promise<ApiBcfBuildingElement[]>
  static exportBcfBuildingElements({ projectId, floorId, scanDatasetId }: AssociationIds,
                                   deviationThreshold: number | User,
                                   user?: User): Promise<ApiBcfBuildingElement[]> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/scan-datasets/${scanDatasetId}/bcf-building-elements`;
    if (user == null) {
      user = deviationThreshold as User;
    } else {
      url += `?deviationThreshold=${deviationThreshold}`;
    }

    return Http.get(url, user) as unknown as Promise<ApiBcfBuildingElement[]>;
  }

  static exportSelectedBcfBuildingElements({ projectId, floorId, scanDatasetId }: AssociationIds,
                                           globalIds: string[],
                                           user?: User): Promise<ApiBcfBuildingElement[]> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/scan-datasets/${scanDatasetId}/bcf-building-elements`;

    // @ts-ignore
    return Http.post(url, user, globalIds) as unknown as Promise<ApiBcfBuildingElement[]>;
  }


  /**
   * Clears verification for the given statuses only. Omitting `statuses` (or passing an empty array)
   * clears the legacy scope, unchanged from before status filtering existed.
   */
  static clearVerified({ projectId, floorId, scanDatasetId }: AssociationIds,
                       user: User,
                       statuses?: ApiVerifiedStatusType[]): Promise<ApiDetailedElement[]> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/clear-verified?scanDatasetId=${scanDatasetId}`;
    statuses?.forEach((status) => {
      url += `&status=${status}`;
    });
    return Http.post(url, user) as unknown as Promise<ApiDetailedElement[]>;
  };

  static autoVerify({ projectId, floorId, scanDatasetId }: AssociationIds, user: User): Promise<ApiDetailedElement[]> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/auto-verify?scanDatasetId=${scanDatasetId}`;
    return Http.post(url, user) as unknown as Promise<ApiDetailedElement[]>;
  };

  static aiVerify({ projectId, floorId, scanDatasetId }: AssociationIds, user: User): Promise<ApiDetailedElement[]> {
    let url = `${Http.baseUrl()}/projects/${projectId}/floors/${floorId}/planned-building-elements/ai-verify?scanDatasetId=${scanDatasetId}`;
    return Http.post(url, user) as unknown as Promise<ApiDetailedElement[]>;
  };
}

makeErrorsPretty(ElementApi);

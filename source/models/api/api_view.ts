import { Vector3 } from "three";

import addDateGetterAndSetterToDomainModel from "../../mixins/add_date_getter_and_setter_to_domain_model";
import addReadOnlyPropertiesToModel from "../../mixins/add_read_only_properties_to_model";

import type SystemOfMeasurement from "../enums/system_of_measurement";
import type { ApiInspectionModes } from "../enums";
import type { DateLike, ModifyPartial, Vector3Like } from "type_aliases";
import type { UniformatId } from "uniformat";

export class PhotoViewerDetails {
  constructor(photoViewerDetails: Partial<PhotoViewerDetails> = {}) {
    if (photoViewerDetails) {
      const { photoSessionId, photoLocationId, photoSessionIds } = photoViewerDetails;
      // @ts-ignore
      this.photoSessionId = photoSessionId;
      // @ts-ignore
      this.photoLocationId = photoLocationId;
      this.photoSessionIds = photoSessionIds || [];
    }
  }

  // @ts-ignore
  photoSessionId: number;
  // @ts-ignore
  photoLocationId: number;
  // @ts-ignore
  photoSessionIds: number[];
}

export class DeviationTolerance {
  constructor(tolerance: Partial<DeviationTolerance> = {}) {
    if (tolerance) {
      const { value, systemOfMeasurement } = tolerance;
      // @ts-ignore
      this.value = value;
      // @ts-ignore
      this.systemOfMeasurement = systemOfMeasurement;
    }
  }

  // @ts-ignore
  value: number;
  // @ts-ignore
  systemOfMeasurement: SystemOfMeasurement;
}

export class ViewTrades {
  constructor(trades: Partial<ViewTrades> = {}) {
    if (trades) {
      const { shownUniformatCodes, shownTradeCodes } = trades;
      // @ts-ignore
      this.shownUniformatCodes = shownUniformatCodes;
      // @ts-ignore
      this.shownTradeCodes = shownTradeCodes;
    }
  }

  // @ts-ignore
  shownUniformatCodes: UniformatId[];
  /** Shown codes from the project's own trade list. Not set when the project has no trade list of its own. */
  // @ts-ignore
  shownTradeCodes: string[];
}

export type ViewCameraArgument = ModifyPartial<ViewCamera, { position: Vector3Like, target: Vector3Like }>

export class ViewCamera {
  constructor(camera: ViewCameraArgument = {}) {
    if (camera) {
      const { position, target } = camera;
      this.position = new Vector3(position?.x, position?.y, position?.z);
      this.target = new Vector3(target?.x, target?.y, target?.z);
    }
  }

  // @ts-ignore
  position: Vector3;
  // @ts-ignore
  target: Vector3;
}

export type ViewElementStatuses = { [status: string]: boolean };

export type ViewFiltersArgument = ModifyPartial<ViewFilters, {
  trades: Partial<ViewTrades>,
  deviationTolerance: Partial<DeviationTolerance>
}>

export class ViewFilters {
  constructor(filters: ViewFiltersArgument = {}) {
    if (filters) {
      const { trades, deviationTolerance, pointCloudVisible, sectionPointCloud, onlyShowDeviationsFromCurrentScan, elementStatuses } = filters;
      this.trades = new ViewTrades(trades);
      this.deviationTolerance = new DeviationTolerance(deviationTolerance);
      // @ts-ignore
      this.pointCloudVisible = pointCloudVisible;
      // @ts-ignore
      this.sectionPointCloud = sectionPointCloud;
      // @ts-ignore
      this.onlyShowDeviationsFromCurrentScan = onlyShowDeviationsFromCurrentScan;
      // @ts-ignore
      this.elementStatuses = elementStatuses;
    } else {
      this.trades = new ViewTrades();
      this.deviationTolerance = new DeviationTolerance();
    }
  }

  trades: ViewTrades;
  deviationTolerance: DeviationTolerance;
  // @ts-ignore
  pointCloudVisible: boolean;
  // @ts-ignore
  sectionPointCloud: boolean;
  // @ts-ignore
  onlyShowDeviationsFromCurrentScan: boolean;
  /** Status chip name to shown/hidden. Not set on views saved before the chips were kept. */
  // @ts-ignore
  elementStatuses: ViewElementStatuses;
}

export type SelectedElements = string[]
export type ViewAttributesArgument = ModifyPartial<ViewAttributes, {
  camera: ViewCameraArgument
  filters: ViewFiltersArgument
  photoViewerDetails: Partial<PhotoViewerDetails>
  selectionPosition: Vector3Like
}>

export class ViewAttributes {
  constructor(attributes: ViewAttributesArgument = {}) {
    if (attributes) {
      const { camera, filters, selectionPosition, selectedElements, inspectionMode, photoViewerDetails } = attributes;
      this.camera = new ViewCamera(camera);
      this.filters = new ViewFilters(filters);
      this.selectionPosition = new Vector3(selectionPosition?.x, selectionPosition?.y, selectionPosition?.z);
      this.selectedElements = selectedElements || [];
      // @ts-ignore
      this.inspectionMode = inspectionMode;
      this.photoViewerDetails = new PhotoViewerDetails(photoViewerDetails);
    } else {
      this.camera = new ViewCamera();
      this.filters = new ViewFilters();
      this.selectedElements = [];
      this.photoViewerDetails = new PhotoViewerDetails();
    }
  }

  camera: ViewCamera;
  filters: ViewFilters;
  // @ts-ignore
  selectionPosition: Vector3
  selectedElements: SelectedElements;
  // @ts-ignore
  inspectionMode: ApiInspectionModes;
  photoViewerDetails: PhotoViewerDetails;
}

export type ApiViewArgument = ModifyPartial<ApiView, {
  viewAttributes: ViewAttributesArgument,
  createdAt: DateLike
}>

export class ApiView {
  constructor({
                id,
                firebaseProjectId,
                firebaseFloorId,
                firebaseScanDatasetId,
                viewAttributes,
                createdBy,
                createdAt,
                commentThreadIds
              }: ApiViewArgument)
  {
    addReadOnlyPropertiesToModel(this, { id, firebaseProjectId, firebaseFloorId, firebaseScanDatasetId, createdBy });
    addDateGetterAndSetterToDomainModel(this, "createdAt", createdAt);
    this.viewAttributes = new ViewAttributes(viewAttributes);
    // @ts-ignore
    this.commentThreadIds = commentThreadIds;
  }

  // @ts-ignore
  readonly id: number;
  // @ts-ignore
  readonly firebaseProjectId: string;
  // @ts-ignore
  readonly firebaseFloorId: string;
  // @ts-ignore
  readonly firebaseScanDatasetId: string;
  viewAttributes: ViewAttributes;
  // @ts-ignore
  readonly createdBy: string;
  // @ts-ignore
  createdAt: Date;
  commentThreadIds: number[];
}

export default ApiView;

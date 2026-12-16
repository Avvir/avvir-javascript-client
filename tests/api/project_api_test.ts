import {expect} from "chai";
import fetchMock from "fetch-mock";
import moment from "moment";

import {ApiMasterformat, ApiMasterformatProgress, ApiProjectCostAnalysisProgress, ProgressType} from "../../source";
import DateConverter from "../../source/converters/date_converter";
import Http from "../../source/utilities/http";
import ProjectApi from "../../source/api/project_api";
import {FIREBASE, GATEWAY_JWT} from "../../source";
import {SUPERADMIN} from "../../source";

describe("ProjectApi", () => {
  let user;
  beforeEach(() => {
    user = {
      authType: FIREBASE,
      firebaseUser: {
        idToken: "some-firebase.id.token"
      }
    };
  });

  describe("#listProjectsForOrganization", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/client-accounts/some-organization-id/projects`, {
        status: 200,
        body: [{
          projectId: "some-project-id",
          name: "Some Project",
          archivedAt: DateConverter.dateToInstant(moment("2019-04-01"))
        }]
      });
      fetchMock.get(`${Http.baseUrl()}/client-accounts/some-organization-id/projects?filterArchived=true`, {
        status: 200,
        body: []
      });
    });

    it("makes an authenticated call to the endpoint", () => {
      ProjectApi.listProjectsForOrganization("some-organization-id", user);

      const fetchCall = fetchMock.lastCall();
      const lastFetchOpts = fetchMock.lastOptions();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/client-accounts/some-organization-id/projects`);
      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });

    it("does not append filterArchived when false", () => {
      ProjectApi.listProjectsForOrganization("some-organization-id", user, false);

      expect(fetchMock.lastCall()[0]).to.eq(`${Http.baseUrl()}/client-accounts/some-organization-id/projects`);
    });

    it("appends filterArchived=true to the url when true", () => {
      ProjectApi.listProjectsForOrganization("some-organization-id", user, true);

      expect(fetchMock.lastCall()[0]).to.eq(`${Http.baseUrl()}/client-accounts/some-organization-id/projects?filterArchived=true`);
    });
  });

  describe("#getProject", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id`, 200);
    });

    it("makes a request to the gateway api", () => {
      ProjectApi.getProject("some-project-id", {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.getProject("some-project-id", {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });

      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
    });
  });

  describe("#getCssContactsForProject", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/support-center/css-contacts?projectId=some-project-id`, {
        status: 200,
        body: [{ name: "Some CS Lead", email: "some.cs.lead@example.com" }]
      });
    });

    it("makes an authenticated call to the endpoint", () => {
      ProjectApi.getCssContactsForProject("some-project-id", user);

      const fetchCall = fetchMock.lastCall();
      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/support-center/css-contacts?projectId=some-project-id`);
      expect(fetchMock.lastOptions().headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });
  });

  describe("#submitSupportRequest", () => {
    beforeEach(() => {
      fetchMock.post(`${Http.baseUrl()}/support-center/support-requests?projectId=some-project-id`, {
        status: 201,
        body: { id: 100, createdAt: 1751414400 }
      });
    });

    it("posts multipart form data to the endpoint with auth headers", () => {
      ProjectApi.submitSupportRequest(
        "some-project-id",
        { description: "Something is broken", sourcePage: "/projects/some-project-id/summary", featureOfInterest: "Project Progress" },
        user
      );

      const fetchCall = fetchMock.lastCall();
      const lastFetchOpts = fetchMock.lastOptions();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/support-center/support-requests?projectId=some-project-id`);
      expect(lastFetchOpts.method).to.eq("POST");
      expect(lastFetchOpts.body).to.be.instanceof(FormData);
      expect((lastFetchOpts.body as FormData).get("featureOfInterest")).to.eq("Project Progress");
      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
    });
  });

  describe("#importProjectDataFromStorage", () => {
    beforeEach(() => {
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/import-project-data-from-storage`, {
        status: 202,
        body: { id: 1, status: "RUNNING" }
      });
    });

    it("posts the storage path as JSON with auth headers", () => {
      const storagePath = "organization_uploads/org/some-project-id/project_data_tsv_imports/import.tsv";
      ProjectApi.importProjectDataFromStorage({ projectId: "some-project-id" }, storagePath, user);

      const fetchCall = fetchMock.lastCall();
      const lastFetchOpts = fetchMock.lastOptions();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/import-project-data-from-storage`);
      expect(lastFetchOpts.method).to.eq("POST");
      expect(JSON.parse(lastFetchOpts.body as string)).to.deep.eq({ storagePath });
      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
    });

    describe("when the call fails", () => {
      beforeEach(() => {
        fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/import-project-data-from-storage`,
          { status: 500, body: { some: "body" }, headers: { "ContentType": "application/json" } },
          { overwriteRoutes: true });
      });

      it("rejects the promise", () => {
        let rejected = false;
        return ProjectApi.importProjectDataFromStorage(
            { projectId: "some-project-id" },
            "organization_uploads/org/some-project-id/project_data_tsv_imports/import.tsv",
            user)
          .catch(() => {
            rejected = true;
          })
          .finally(() => {
            expect(rejected).to.eq(true);
          });
      });
    });
  });

  describe("#getSignedUploadUrl", () => {
    beforeEach(() => {
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/gcpSignedUploadUrl`, {
        status: 200,
        body: { signedUrl: "https://storage.googleapis.com/signed" }
      });
    });

    it("posts the storage path as JSON with auth headers", () => {
      const storagePath = "organization_uploads/org/some-project-id/project_data_tsv_imports/import.tsv";
      ProjectApi.getSignedUploadUrl({ projectId: "some-project-id" }, storagePath, user);

      const fetchCall = fetchMock.lastCall();
      const lastFetchOpts = fetchMock.lastOptions();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/gcpSignedUploadUrl`);
      expect(lastFetchOpts.method).to.eq("POST");
      expect(JSON.parse(lastFetchOpts.body as string)).to.deep.eq({ storagePath });
      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
    });
  });

  describe("#getProjectFloorTradeDeviationMagnitudes", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/deviations-by-floor`, {
        status: 200,
        body: {
          "some-floor-id": {
            "01": 0.0,
            "02": 0.1,
          }
        }
      });

      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/deviations-by-floor?currentScan=true`, {
        status: 200,
        body: {
          "some-floor-id": {
            "01": 0.0,
            "02": 0.1,
          }
        }
      });

    });

    it("makes a request to the gateway api without ?currentScan when currentScan is false", () => {
      ProjectApi.getProjectFloorTradeDeviationMagnitudes({ projectId: "some-project-id" }, false, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/deviations-by-floor`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("makes a request to the gateway api with ?currentScan=true when currentScan is true", () => {
      ProjectApi.getProjectFloorTradeDeviationMagnitudes({ projectId: "some-project-id" }, true, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/deviations-by-floor?currentScan=true`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.getProjectFloorTradeDeviationMagnitudes({ projectId: "some-project-id" }, false, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });

      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
    });
  });

  describe("#getProjectFloorBuiltElementCounts", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/built-elements-by-floor`, {
        status: 200,
        body: {
          "some-floor-id": 12,
        }
      });
    });

    it("makes a request to the gateway api", () => {
      ProjectApi.getProjectFloorBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/built-elements-by-floor`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.getProjectFloorBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });

      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
    });

    it("returns the built element counts keyed by floor firebase id", () => {
      return ProjectApi.getProjectFloorBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      }).then((builtCounts) => {
        expect(builtCounts).to.deep.eq({ "some-floor-id": 12 });
      });
    });
  });

  describe("#getProjectFloorTradeBuiltElementCounts", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/built-elements-by-floor-and-trade`, {
        status: 200,
        body: {
          "some-floor-id": { "03": 12, "06": 3 },
        }
      });
    });

    it("makes a request to the gateway api", () => {
      ProjectApi.getProjectFloorTradeBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/built-elements-by-floor-and-trade`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.getProjectFloorTradeBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });

      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
    });

    it("returns the built element counts keyed by floor firebase id and then trade code", () => {
      return ProjectApi.getProjectFloorTradeBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      }).then((builtCounts) => {
        expect(builtCounts).to.deep.eq({ "some-floor-id": { "03": 12, "06": 3 } });
      });
    });
  });

  describe("#getProjectFloorNotBuiltElementCounts", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/not-built-elements-by-floor`, {
        status: 200,
        body: {
          "some-floor-id": 12,
        }
      });
    });

    it("makes a request to the gateway api", () => {
      ProjectApi.getProjectFloorNotBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/not-built-elements-by-floor`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.getProjectFloorNotBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });

      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
    });

    it("returns the not-built element counts keyed by floor firebase id", () => {
      return ProjectApi.getProjectFloorNotBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      }).then((notBuiltCounts) => {
        expect(notBuiltCounts).to.deep.eq({ "some-floor-id": 12 });
      });
    });
  });

  describe("#getProjectFloorTradeNotBuiltElementCounts", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/not-built-elements-by-floor-and-trade`, {
        status: 200,
        body: {
          "some-floor-id": { "03": 12, "06": 3 },
        }
      });
    });

    it("makes a request to the gateway api", () => {
      ProjectApi.getProjectFloorTradeNotBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/not-built-elements-by-floor-and-trade`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.getProjectFloorTradeNotBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });

      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
    });

    it("returns the not-built element counts keyed by floor firebase id and then trade code", () => {
      return ProjectApi.getProjectFloorTradeNotBuiltElementCounts({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      }).then((notBuiltCounts) => {
        expect(notBuiltCounts).to.deep.eq({ "some-floor-id": { "03": 12, "06": 3 } });
      });
    });
  });

  describe("#getProjectDeviationSummary", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/deviation-summary`, {
        status: 200,
        body: {
          inPlace: 0.25,
          deviatedWithinTolerance: 0.25,
          criticallyDeviated: 0.25,
          notBuilt: 0.25
        }
      });
    });

    it("makes a request to the gateway api", () => {
      ProjectApi.getProjectDeviationSummary({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/deviation-summary`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.getProjectDeviationSummary({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });

      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
    });
  });

  describe("#getProjectProgressSummary", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/progress-summary`, {
        status: 200,
        body: { built: 0.3 }
      });
    });

    it("makes a request to the gateway api", () => {
      ProjectApi.getProjectProgressSummary({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/progress-summary`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.getProjectProgressSummary({ projectId: "some-project-id" }, {
        authType: "GATEWAY_JWT",
        gatewayUser: { idToken: "some-firebase.id.token" }
      });

      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
    });
  });

  describe("#updateProject", () => {
    beforeEach(() => {
      fetchMock.patch(`${Http.baseUrl()}/projects/some-project-id`, 200);
    });

    it("makes a request to the gateway", () => {
      ProjectApi.updateProject("some-project-id", {
        name: "Some Project Name"
      }, user);

      expect(fetchMock.lastUrl()).to.eq(`${Http.baseUrl()}/projects/some-project-id`);
      expect(fetchMock.lastOptions().headers["Content-Type"]).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.updateProject("some-project-id", {
        name: "Some Project Name"
      }, user);

      expect(fetchMock.lastOptions().headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });
  });

  describe("#saveScannedProjectMasterformatProgress", () => {
    let progress;
    beforeEach(() => {
      progress = [new ApiMasterformatProgress({
        masterformat: new ApiMasterformat(2016, "00 00 01"),
        percentComplete: 0.8,
        scanDate: DateConverter.dateToInstant(moment("2018-04-01"))
    })]
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/scanned-masterformat-progress`, 200);
    });

    it("makes a call to the masterformat progress endpoint", () => {
      ProjectApi.saveScannedProjectMasterformatProgress(
        { projectId: "some-project-id" },
        progress,
        { firebaseUser: { idToken: "some-firebase.id.token" } });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/scanned-masterformat-progress`);
      expect(JSON.parse(fetchCall[1].body as string)).to.deep.eq([{
        masterformat: { version: 2016, code: "00 00 01" },
        scanDate: DateConverter.dateToInstant(moment("2018-04-01")),
        percentComplete: 0.8
      }]);
    });

    it("sends the request with authorization headers", () => {
      ProjectApi.saveScannedProjectMasterformatProgress(
        { projectId: "some-project-id" },
        progress,
        user);

      const lastFetchOpts = fetchMock.lastOptions();

      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });

    it("resolves the promise", () => {
      return ProjectApi.saveScannedProjectMasterformatProgress(
        { projectId: "some-project-id" },
        progress,
        { firebaseUser: { idToken: "some-firebase.id.token" } });
    });

    describe("when the call fails", () => {
      beforeEach(() => {
        fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/scanned-masterformat-progress`,
          {
            status: 500, body: { some: "body" },
            headers: { "ContentType": "application/json" }
          },
          { overwriteRoutes: true });
      });

      it("rejects the promise", () => {
        let rejected = false;
        return ProjectApi.saveScannedProjectMasterformatProgress(
            { projectId: "some-project-id" },
            progress,
            { firebaseUser: { idToken: "some-firebase.id.token" } })
          .catch(() => {
            rejected = true;
          })
          .finally(() => {
            expect(rejected).to.eq(true);
          });
      });
    });
  });

  describe("#saveProjectCostAnalysisProgress", () => {
    let progress;
    beforeEach(() => {
      progress = {
        date: DateConverter.dateToInstant(moment("2018-04-01")),
        data: [new ApiProjectCostAnalysisProgress({
          masterformatCode: "00 00 01",
          sequence: "100",
          name: "some-name",
          componentDescription: "some-description",
          unitOfMeasure: "some-unit-of-measure",
          plannedUnitCost: 100.1,
          plannedQuantity: 0,
          plannedTotalCost: 10000.24,
          modeledQuantity: 1,
          reportedQuantity: 1,
          scannedQuantity: 1,
          scannedTotalCost: 10000.24,
          analysisDate: 0
        })]
      };
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/cost-analysis-progress`, 200);
    });

    it("makes a call to the cost analysis progress endpoint", () => {
      ProjectApi.saveProjectCostAnalysisProgress(
        { projectId: "some-project-id" },
        progress,
        { firebaseUser: { idToken: "some-firebase.id.token" } });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/cost-analysis-progress`);
      expect(JSON.parse(fetchCall[1].body as string)).to.deep.eq({
        date: DateConverter.dateToInstant(moment("2018-04-01")),
        data: [{
          analysisDate: 0,
          masterformatCode: "00 00 01",
          sequence: "100",
          name: "some-name",
          componentDescription: "some-description",
          unitOfMeasure: "some-unit-of-measure",
          plannedUnitCost: 100.1,
          plannedQuantity: 0,
          plannedTotalCost: 10000.24,
          modeledQuantity: 1,
          reportedQuantity: 1,
          scannedQuantity: 1,
          scannedTotalCost: 10000.24
        }]
      });
    });

    it("sends the request with authorization headers", () => {
      ProjectApi.saveProjectCostAnalysisProgress(
        { projectId: "some-project-id" },
        progress,
        user);

      const lastFetchOpts = fetchMock.lastOptions();

      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });

    it("resolves the promise", () => {
      return ProjectApi.saveProjectCostAnalysisProgress(
        { projectId: "some-project-id" },
        progress,
        { firebaseUser: { idToken: "some-firebase.id.token" } });
    });

    describe("when the call fails", () => {
      beforeEach(() => {
        fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/cost-analysis-progress`,
          {
            status: 500, body: { some: "body" },
            headers: { "ContentType": "application/json" }
          },
          { overwriteRoutes: true });
      });

      it("rejects the promise", () => {
        let rejected = false;
        return ProjectApi.saveProjectCostAnalysisProgress(
            { projectId: "some-project-id" },
            progress,
            { firebaseUser: { idToken: "some-firebase.id.token" } })
          .catch(() => {
            rejected = true;
          })
          .finally(() => {
            expect(rejected).to.eq(true);
          });
      });
    });
  });

  describe("#saveScheduledProjectMasterformatProgress", () => {
    let progress;
    beforeEach(() => {
      progress = [new ApiMasterformatProgress({
          masterformat: new ApiMasterformat(2016, "00 00 01"),
          percentComplete: 0.8,
          scanDate: DateConverter.dateToInstant(moment("2018-04-01"))
      })];
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/scheduled-masterformat-progress/baseline`, 200);
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/scheduled-masterformat-progress/current`, 200);
    });

    it("makes a call to the scheduled masterformat progress endpoint with the correct schedule type", () => {
      ProjectApi.saveScheduledProjectMasterformatProgress(
        { projectId: "some-project-id" },
        progress,
        "baseline",
        { firebaseUser: { idToken: "some-firebase.id.token" } });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/scheduled-masterformat-progress/baseline`);
      expect(JSON.parse(fetchCall[1].body as string)).to.deep.eq([{
        masterformat: { version: 2016, code: "00 00 01" },
        scanDate: DateConverter.dateToInstant(moment("2018-04-01")),
        percentComplete: 0.8
      }]);
    });

    it("sends the request with authorization headers", () => {
      ProjectApi.saveScheduledProjectMasterformatProgress(
        { projectId: "some-project-id" },
        progress,
        "current",
        user);

      const lastFetchOpts = fetchMock.lastOptions();

      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });

    it("resolves the promise", () => {
      return ProjectApi.saveScheduledProjectMasterformatProgress(
        { projectId: "some-project-id" },
        progress,
        "baseline",
        { firebaseUser: { idToken: "some-firebase.id.token" } });
    });

    describe("when the call fails", () => {
      beforeEach(() => {
        fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/scheduled-masterformat-progress/baseline`,
          {
            status: 500, body: { some: "body" },
            headers: { "ContentType": "application/json" }
          },
          { overwriteRoutes: true });
      });

      it("rejects the promise", () => {
        let rejected = false;
        return ProjectApi.saveScheduledProjectMasterformatProgress(
            { projectId: "some-project-id" },
            progress,
            "baseline",
            { firebaseUser: { idToken: "some-firebase.id.token" } })
          .catch(() => {
            rejected = true;
          })
          .finally(() => {
            expect(rejected).to.eq(true);
          });
      });
    });
  });

  describe("#getProjectCostAnalysisProgress", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/cost-analysis-progress`, {
        status: 200,
        body: {
          "data": "hello world"
        }
      });
    });

    it("makes a call to retrieve the cost analysis progress endpoint", () => {
      ProjectApi.getProjectCostAnalysisProgress(
        { projectId: "some-project-id" },
        { firebaseUser: { idToken: "some-firebase.id.token" } }
      );
      const fetchCall = fetchMock.lastCall();
      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/cost-analysis-progress`);
    });

    it("sends the request with authorization headers", () => {
      ProjectApi.getProjectCostAnalysisProgress(
        { projectId: "some-project-id" },
        user);

      const lastFetchOpts = fetchMock.lastOptions();

      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });

  });

  describe("#getScannedProjectMasterformatProgress", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/scanned-masterformat-progress`, 200);
    });

    it("makes a request to the gateway api", () => {
      ProjectApi.getScannedProjectMasterformatProgress({ projectId: "some-project-id" }, {
        authType: GATEWAY_JWT,
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/scanned-masterformat-progress`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.getScannedProjectMasterformatProgress({ projectId: "some-project-id" }, {
        authType: GATEWAY_JWT,
        gatewayUser: { idToken: "some-firebase.id.token" }
      });

      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
    });
  });

  describe("#getAllFloorsMasterformatProgress", () => {
    describe("when ProgressType is null", () => {
      beforeEach(() => {
        fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/masterformat-progresses`, 200);
      });

      it("makes a request to the gateway api", () => {
        ProjectApi.getAllFloorsMasterformatProgress({projectId: "some-project-id"}, null, {
          authType: GATEWAY_JWT,
          gatewayUser: {idToken: "some-firebase.id.token"}
        });
        const fetchCall = fetchMock.lastCall();

        expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/masterformat-progresses`);
        expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
      });

      it("includes the authorization headers", () => {
        ProjectApi.getAllFloorsMasterformatProgress({ projectId: "some-project-id" }, null, {
          authType: GATEWAY_JWT,
          gatewayUser: { idToken: "some-firebase.id.token" }
        });

        expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
      });
    });

    describe("when ProgressType is null", () => {
      beforeEach(() => {
        fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/masterformat-progresses?progressType=SCANNED`, 200);
      });

      it("makes a request to the gateway api", () => {
        ProjectApi.getAllFloorsMasterformatProgress({projectId: "some-project-id"}, ProgressType.SCANNED, {
          authType: GATEWAY_JWT,
          gatewayUser: {idToken: "some-firebase.id.token"}
        });
        const fetchCall = fetchMock.lastCall();

        expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/masterformat-progresses?progressType=SCANNED`);
        expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
      });

      it("includes the authorization headers", () => {
        ProjectApi.getAllFloorsMasterformatProgress({ projectId: "some-project-id" }, ProgressType.SCANNED, {
          authType: GATEWAY_JWT,
          gatewayUser: { idToken: "some-firebase.id.token" }
        });

        expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
      });
    });
  });

  describe("#getScheduledProjectMasterformatProgress", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/scheduled-masterformat-progress/BASELINE`, 200);
    });

    it("makes a request to the gateway api", () => {
      ProjectApi.getProjectMasterformatProgress({ projectId: "some-project-id" }, ProgressType.BASELINE, {
        authType: GATEWAY_JWT,
        gatewayUser: { idToken: "some-firebase.id.token" }
      });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/scheduled-masterformat-progress/BASELINE`);
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });

    it("includes the authorization headers", () => {
      ProjectApi.getProjectMasterformatProgress({ projectId: "some-project-id" }, ProgressType.BASELINE, {
        authType: GATEWAY_JWT,
        gatewayUser: { idToken: "some-firebase.id.token", role: SUPERADMIN }
      });

      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
    });
  });

  describe("#uploadAiAssistedProgressMasterFormatScheduleTsv", () => {
    beforeEach(() => {
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/hephaestus`, 200);
    });

    it("makes a request to the gateway api", () => {
      ProjectApi.uploadAiAssistedProgressMasterFormatScheduleTsv("some-project-id", "col1\tcol2\nval1\tval2", "true", user);

      const fetchCall = fetchMock.lastCall();
      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/hephaestus`);
    });

    it("includes the authorization headers and correct form data", () => {
      ProjectApi.uploadAiAssistedProgressMasterFormatScheduleTsv("some-project-id", "col1\tcol2\nval1\tval2", "true", user);

      const lastFetchOpts = fetchMock.lastOptions();
      const body = lastFetchOpts.body as FormData;

      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
      expect(body.get("isCorrectedTsvFile")).to.eq("true");
      expect(body.has("tsvFile")).to.eq(true);
    });

    it("rejects the promise when the call fails", () => {
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/hephaestus`, { status: 500, body: {} }, { overwriteRoutes: true });

      let rejected = false;
      return ProjectApi.uploadAiAssistedProgressMasterFormatScheduleTsv("some-project-id", "col1\tcol2\nval1\tval2", "true", user)
          .catch(() => { rejected = true; })
          .finally(() => {
            expect(rejected).to.eq(true);
          });
    });
  });

  describe("#DownloadAiAssistedMasterFormatScheduleTsv", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/hephaestus`, 200);
    });

    it("makes a GET request to the correct endpoint", () => {
      ProjectApi.DownloadAiAssistedMasterFormatScheduleTsv("some-project-id", user);
      const fetchCall = fetchMock.lastCall();
      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/hephaestus`);
    });

    it("includes the authorization headers", () => {
      ProjectApi.DownloadAiAssistedMasterFormatScheduleTsv("some-project-id", user);
      const lastFetchOpts = fetchMock.lastOptions();
      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });

    it("rejects the promise when the call fails", () => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/hephaestus`, { status: 500, body: {} }, { overwriteRoutes: true });
      let rejected = false;
      return ProjectApi.DownloadAiAssistedMasterFormatScheduleTsv("some-project-id", user)
          .catch(() => { rejected = true; })
          .finally(() => {
            expect(rejected).to.eq(true);
          });
    });
  });

  describe("#listProjectFloorFiles", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/floor-files`,
        {
          status: 200,
          body: [{
            floorId: "some-floor-id",
            files: [{
              url: "some-file-url.com",
              purposeType: "OTHER"
            }],
          }]
        });
    });

    it("includes auth headers and makes a request to the gateway", () => {
      ProjectApi.listProjectFloorFiles({ projectId: "some-project-id" },
        {
          authType: GATEWAY_JWT,
          gatewayUser: { idToken: "some-firebase.id.token", role: SUPERADMIN }
        });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/floor-files`);
      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });
  });

  describe("#listProjectsForUser", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projectListings`, {
        status: 200,
        body: [{
          projectId: "some-project-id",
          name: "Some Project",
          archivedAt: null,
          settings: { progress5d: true }
        }, {
          projectId: "another-project-id",
          name: "Another Project",
          archivedAt: DateConverter.dateToInstant(moment("2019-04-01")),
          settings: { progress5d: false }
        }]
      });
    });

    it("makes an authenticated call to the endpoint", () => {
      ProjectApi.listProjectsForUser(user);

      const fetchCall = fetchMock.lastCall();
      const lastFetchOpts = fetchMock.lastOptions();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projectListings`);
      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });
  });

  describe("#archiveProject", () => {
    beforeEach(() => {
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/archive`, 200);
    });

    it("makes an authenticated call to the endpoint", () => {
      ProjectApi.archiveProject("some-project-id", user);

      const fetchCall = fetchMock.lastCall();
      const lastFetchOpts = fetchMock.lastOptions();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/archive`);
      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });
  });

  describe("#unarchiveProject", () => {
    beforeEach(() => {
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/unarchive`, 200);
    });

    it("makes an authenticated call to the endpoint", () => {
      ProjectApi.unarchiveProject("some-project-id", user);

      const fetchCall = fetchMock.lastCall();
      const lastFetchOpts = fetchMock.lastOptions();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/unarchive`);
      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });
  });

  describe("#getMasterformatsWithPbesInProject", () => {
    beforeEach(() => {
      fetchMock.get(`${Http.baseUrl()}/projects/some-project-id/masterformats-with-pbes?masterformatVersion=2016`,
          {
            status: 200,
            body: [{
              "masterformat": {
                "version": 2016,
                "code": "03 30 00",
                "description": "Cast-in-Place Concrete",
                "masterformatId": {
                  "version": 2016,
                  "code": "03 30 00"
                }
              },
              "uniformat": "B1010.10"
            }]
          });
    });

    it("includes auth headers and makes a request to the gateway", () => {
      ProjectApi.getMasterformatsWithPbesInProject("some-project-id", 2016,
          {
            authType: GATEWAY_JWT,
            gatewayUser: { idToken: "some-firebase.id.token", role: SUPERADMIN }
          });
      const fetchCall = fetchMock.lastCall();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/masterformats-with-pbes?masterformatVersion=2016`);
      expect(fetchMock.lastOptions().headers.Authorization).to.eq("Bearer some-firebase.id.token");
      expect(fetchMock.lastOptions().headers.Accept).to.eq("application/json");
    });
  });

  describe("#generateMasterformatProgresses", () => {
    beforeEach(() => {
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/masterformat-progress-report?masterformatVersion=2016&reportDate=2023-05-01T12:00:00.000Z`, 200);
    });

    it("makes a call to the endpoint with the right parameters in the url", () => {
      ProjectApi.generateMasterformatProgress(
          {
            projectId: "some-project-id"
          },
          new Date("2023-05-01T12:00:00Z"),
          2016, user);
      const fetchCall = fetchMock.lastCall();
      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/masterformat-progress-report?masterformatVersion=2016&reportDate=2023-05-01T12:00:00.000Z`);
    });

    it("sends the request with authorization headers", () => {
      ProjectApi.generateMasterformatProgress({
            projectId: "some-project-id"
          },
          new Date("2023-05-01T12:00:00Z"),
          2016,
          user);
      const fetchCall = fetchMock.lastCall();
      const lastFetchOpts = fetchMock.lastOptions();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/masterformat-progress-report?masterformatVersion=2016&reportDate=2023-05-01T12:00:00.000Z`);
      expect(lastFetchOpts.headers).to.include.key("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });
  });

  describe("#generateAllMasterformatProgresses", () => {
    beforeEach(() => {
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/generate-all-masterformat-progress?masterformatVersion=2016&reportDate=2023-05-01T12:00:00.000Z`, 202);
    });

    it("makes a call to the endpoint with the right parameters in the url", () => {
      ProjectApi.generateAllMasterformatProgress(
        {
          projectId: "some-project-id"
        },
        new Date("2023-05-01T12:00:00Z"),
        2016, user);
      const fetchCall = fetchMock.lastCall();
      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/generate-all-masterformat-progress?masterformatVersion=2016&reportDate=2023-05-01T12:00:00.000Z`);
    });

    it("sends the request with authorization headers", () => {
      ProjectApi.generateAllMasterformatProgress({
          projectId: "some-project-id"
        },
        new Date("2023-05-01T12:00:00Z"),
        2016,
        user);
      const fetchCall = fetchMock.lastCall();
      const lastFetchOpts = fetchMock.lastOptions();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/generate-all-masterformat-progress?masterformatVersion=2016&reportDate=2023-05-01T12:00:00.000Z`);
      expect(lastFetchOpts.headers).to.include.key("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
    });
  });

  describe("#importProjectData", () => {
    beforeEach(() => {
      fetchMock.post(`${Http.baseUrl()}/projects/some-project-id/import-project-data`, 202);
    });

    it("posts the tsv as multipart form data to the import-project-data endpoint", () => {
      ProjectApi.importProjectData({ projectId: "some-project-id" }, "Floor\tName\nsome-floor\tsome-wall", user);

      const fetchCall = fetchMock.lastCall();
      const lastFetchOpts = fetchMock.lastOptions();

      expect(fetchCall[0]).to.eq(`${Http.baseUrl()}/projects/some-project-id/import-project-data`);
      expect(lastFetchOpts.method).to.eq("POST");
      expect(lastFetchOpts.body).to.be.instanceof(FormData);
    });

    it("includes the authorization headers and the tsv file", () => {
      ProjectApi.importProjectData({ projectId: "some-project-id" }, "Floor\tName\nsome-floor\tsome-wall", user);

      const lastFetchOpts = fetchMock.lastOptions();
      const body = lastFetchOpts.body as FormData;

      expect(lastFetchOpts.headers).to.include.keys("firebaseIdToken");
      expect(lastFetchOpts.headers.firebaseIdToken).to.eq("some-firebase.id.token");
      expect(body.has("file")).to.eq(true);
    });
  });
});

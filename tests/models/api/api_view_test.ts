import { expect } from "chai";

import ApiView from "../../../source/models/api/api_view";

describe("ApiView", () => {
  describe("filters.trades.shownTradeCodes", () => {
    it("carries the project's trade codes through the constructor", () => {
      const apiView = new ApiView({
        viewAttributes: {
          filters: {
            trades: { shownUniformatCodes: [], shownTradeCodes: ["05 00 00", "05 12 00"] }
          }
        }
      });

      expect(apiView.viewAttributes.filters.trades.shownTradeCodes).to.deep.eq(["05 00 00", "05 12 00"]);
    });

    it("is undefined when not provided", () => {
      const apiView = new ApiView({ viewAttributes: { filters: { trades: { shownUniformatCodes: [] } } } });

      expect(apiView.viewAttributes.filters.trades.shownTradeCodes).to.be.undefined;
    });
  });

  describe("filters.elementStatuses", () => {
    it("carries the status chips through the constructor", () => {
      const apiView = new ApiView({
        viewAttributes: {
          filters: {
            elementStatuses: { notBuiltElementsShown: true, inPlaceElementsShown: false }
          }
        }
      });

      expect(apiView.viewAttributes.filters.elementStatuses).to.deep.eq({ notBuiltElementsShown: true, inPlaceElementsShown: false });
    });

    it("is undefined when not provided", () => {
      const apiView = new ApiView({ viewAttributes: { filters: {} } });

      expect(apiView.viewAttributes.filters.elementStatuses).to.be.undefined;
    });

    it("is sent in the request body", () => {
      const apiView = new ApiView({
        viewAttributes: {
          filters: {
            trades: { shownUniformatCodes: [], shownTradeCodes: ["05 00 00"] },
            elementStatuses: { notBuiltElementsShown: true }
          }
        }
      });

      const body = JSON.parse(JSON.stringify(apiView));

      expect(body.viewAttributes.filters.trades.shownTradeCodes).to.deep.eq(["05 00 00"]);
      expect(body.viewAttributes.filters.elementStatuses).to.deep.eq({ notBuiltElementsShown: true });
    });
  });
});

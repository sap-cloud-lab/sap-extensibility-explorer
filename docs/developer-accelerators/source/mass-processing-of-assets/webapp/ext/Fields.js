sap.ui.define([], function () {
  "use strict";
  // t: C text, D date, N number, B yes/no.  d: in the default template.  r: required.  td: time-dependent group
  var G = {
    key: "Asset",
    gen: "General",
    inv: "Inventory",
    org: "Origin",
    acc: "Account assignment (time-dependent)",
    led: "Capitalisation (ledger 0L)",
    dep: "Depreciation dates (area 01)",
    dtb: "Depreciation terms (time-dependent, area 01)",
    pst: "Posting",
    amt: "Amounts",
    txt: "Texts and references"
  };
  function f(k, l, g, t, o) { return Object.assign({ k: k, l: l, g: g, t: t || "C" }, o || {}); }

  var KEYS = [
    f("CompanyCode", "Company Code", "key", "C", { r: true, d: true, def: "2000" }),
    f("MasterFixedAsset", "Asset", "key", "C", { r: true, d: true }),
    f("FixedAsset", "Sub-number", "key", "C", { r: true, d: true, def: "0" })
  ];
  var GENERAL = [
    f("FixedAssetDescription", "Description", "gen", "C", { d: true, len: 50 }),
    f("AssetAdditionalDescription", "Additional Description", "gen", "C", { d: true, len: 50 }),
    f("AssetSerialNumber", "Serial Number", "gen", "C", { d: true, len: 18 }),
    f("FixedAssetOrderDate", "Order Date", "gen", "D"),
    f("BaseUnitSAPCode", "Base Unit", "gen")
  ];
  var INVENTORY = [
    f("Inventory", "Inventory Number", "inv", "C", { d: true }),
    f("LastInventoryDate", "Last Inventory Date", "inv", "D"),
    f("InventoryNote", "Inventory Note", "inv"),
    f("InventoryIsCounted", "Include in Inventory List", "inv", "B")
  ];
  var ORIGIN = [
    f("Supplier", "Supplier", "org"),
    f("AssetManufacturerName", "Manufacturer", "org"),
    f("AssetCountryOfOrigin", "Country of Origin", "org"),
    f("AssetTypeName", "Type Name", "org"),
    f("PartnerCompany", "Trading Partner", "org"),
    f("InHouseProdnPercent", "In-house Production %", "org", "N"),
    f("AssetIsAcquiredUsed", "Acquired Used", "org", "B"),
    f("OriginalCompanyCode", "Original Company Code", "org"),
    f("OriginalMasterFixedAsset", "Original Asset", "org"),
    f("OriginalFixedAsset", "Original Sub-number", "org"),
    f("OriginalFixedAssetValueDate", "Original Value Date", "org", "D"),
    f("OriginalAcquisitionFiscalYear", "Original Acquisition Year", "org"),
    f("OriginalAcquisitionAmount", "Original Acquisition Value", "org", "N"),
    f("OriginalAcquisitionCurrency", "Original Value Currency", "org")
  ];
  var ACCOUNT = [
    f("CostCenter", "Cost Center", "acc", "C", { d: true, td: "A" }),
    f("ProfitCenter", "Profit Center", "acc", "C", { d: true, td: "A" }),
    f("Plant", "Plant", "acc", "C", { d: true, td: "A" }),
    f("FunctionalArea", "Functional Area", "acc", "C", { d: true, td: "A" }),
    f("AssetLocation", "Location", "acc", "C", { d: true, td: "A" }),
    f("Room", "Room", "acc", "C", { td: "A" }),
    f("VehicleLicensePlateNumber", "Licence Plate", "acc", "C", { d: true, td: "A" }),
    f("Segment", "Segment", "acc", "C", { td: "A" }),
    f("WBSElementExternalID", "WBS Element", "acc", "C", { td: "A" }),
    f("Fund", "Fund", "acc", "C", { td: "A" }),
    f("GrantID", "Grant", "acc", "C", { td: "A" }),
    f("TaxJurisdiction", "Tax Jurisdiction", "acc", "C", { td: "A" }),
    f("BusinessPlace", "Business Place", "acc", "C", { td: "A" })
  ];
  var LEDGER = [
    f("AssetCapitalizationDate", "Capitalisation Date", "led", "D"),
    f("AssetDeactivationDate", "Deactivation Date", "led", "D")
  ];
  var DEPDATES = [
    f("DepreciationStartDate", "Depreciation Start", "dep", "D"),
    f("SpecialDeprStartDate", "Special Depreciation Start", "dep", "D"),
    f("AssetOpgReadinessDate", "Operational From", "dep", "D"),
    f("DeprKeyChangeoverYear", "Changeover Year", "dep"),
    f("DeprKeyChangeoverPeriod", "Changeover Period", "dep")
  ];
  var DEPTERMS = [
    f("DepreciationKey", "Depreciation Key", "dtb", "C", { d: true, td: "D" }),
    f("PlannedUsefulLifeInYears", "Useful Life (Years)", "dtb", "N", { d: true, td: "D" }),
    f("PlannedUsefulLifeInPeriods", "Useful Life (Periods)", "dtb", "N", { d: true, td: "D" }),
    f("ScrapAmountInCoCodeCrcy", "Scrap Value", "dtb", "N", { td: "D" }),
    f("AcqnProdnCostScrapPercent", "Scrap Value %", "dtb", "N", { td: "D" }),
    f("VariableDeprPercent", "Variable Depreciation %", "dtb", "N", { td: "D" }),
    f("ShiftOperationFactor", "Shift Factor", "dtb", "N", { td: "D" }),
    f("IsShutDown", "Shut Down", "dtb", "B", { td: "D" }),
    f("DepreciationProfile", "Depreciation Profile", "dtb", "C", { td: "D" }),
    f("DeprCalcBaseValuePercent", "Base Value %", "dtb", "N", { td: "D" }),
    f("FixedAssetUsageObject", "Usage Object", "dtb", "C", { td: "D" }),
    f("AssetRevaluationIndex", "Revaluation Index", "dtb", "C", { td: "D" })
  ];
  var VALIDA = f("AssgmtValidFrom", "Account Assignment Valid From", "acc", "D", { auto: "A" });
  var VALIDD = f("DeprValidFrom", "Depreciation Terms Valid From", "dtb", "D", { auto: "D" });

  var POSTCOMMON = [
    f("PostingDate", "Posting Date", "pst", "D", { r: true, d: true }),
    f("DocumentDate", "Document Date", "pst", "D", { d: true }),
    f("AssetValueDate", "Asset Value Date", "pst", "D", { d: true })
  ];
  var TEXTS = [
    f("AccountingDocumentHeaderText", "Header Text (max 25)", "txt", "C", { d: true, len: 25 }),
    f("DocumentItemText", "Item Text", "txt", "C", { d: true, len: 50 }),
    f("DocumentReferenceID", "Reference", "txt", "C", { d: true, len: 16 }),
    f("AssignmentReference", "Assignment", "txt"),
    f("AccountingDocumentType", "Document Type", "txt")
  ];

  var P = {
    CHANGE: {
      title: "Asset - Mass Change",
      intro: "Download the assets with Download Asset Data, change the cells in Excel and upload the file here. Cost centre, functional area, plant, location and the other account-assignment fields are time-dependent: a Valid From date is mandatory on every line that changes them and starts a new period from that date - no back-dating.",
      fields: KEYS.concat(GENERAL, INVENTORY, ORIGIN, [VALIDA], ACCOUNT, LEDGER, DEPDATES, [VALIDD], DEPTERMS),
      info: [f("~AssetClass", "Asset Class (info)", "key"), f("~AssetLifecycleStatus", "Status (info)", "key"),
             f("~CostCenter", "Cost Center Today (info)", "key"), f("~FunctionalArea", "Functional Area Today (info)", "key"),
             f("~CostCenterFunctionalArea", "Cost Center's Functional Area (info)", "key"), f("~FunctionalAreaMismatch", "Differs (info)", "key")]
    },
    CREATE: {
      title: "Asset - Mass Create",
      intro: "One row per new asset, on one sheet (Migration Cockpit uses several). Leave Asset blank to create a main asset; fill it to create a sub-asset under that asset. Values only - acquisitions are posted separately.",
      fields: [
        f("CompanyCode", "Company Code", "key", "C", { r: true, d: true, def: "2000" }),
        f("AssetClass", "Asset Class", "key", "C", { r: true, d: true }),
        f("MasterFixedAsset", "Main Asset (for a sub-asset)", "key", "C", { d: true }),
        f("AssetIsForPostCapitalization", "Post-capitalisation", "key", "B")
      ].concat(GENERAL.map(function (x) { return x.k === "FixedAssetDescription" ? Object.assign({}, x, { r: true }) : x; }),
        INVENTORY, ORIGIN, ACCOUNT.map(function (x) { var y = Object.assign({}, x); delete y.td; return y; }),
        [f("AssetCapitalizationDate", "Capitalisation Date", "led", "D", { d: true })],
        [f("AssetDepreciationArea", "Depreciation Area", "dep", "C", { def: "01" })], DEPDATES,
        DEPTERMS.map(function (x) { var y = Object.assign({}, x); delete y.td; return y; })),
      info: []
    },
    RETIRE: {
      title: "Asset - Mass Retirement",
      intro: "One row per asset to retire. CFA uses RA20 for every retirement; key the original cost as revenue so DTF reporting gets the cost and depreciation split. Header text is at most 25 characters. Amounts are always positive.",
      fields: KEYS.concat(POSTCOMMON, [
        f("BusinessTransactionType", "Transaction Type", "pst", "C", { d: true, def: "RA20" }),
        f("FixedAssetRetirementType", "Retirement Type (1 = complete)", "pst"),
        f("AstRevenueAmountInTransCrcy", "Revenue Amount", "amt", "N", { d: true }),
        f("FxdAstRtrmtRevnTransCrcy", "Revenue Currency", "amt"),
        f("AstRtrmtAmtInTransCrcy", "Partial: Amount Retired", "amt", "N"),
        f("FxdAstRetirementTransCrcy", "Partial: Amount Currency", "amt"),
        f("FxdAstRetirementRatioInPercent", "Partial: Percentage", "amt", "N"),
        f("FxdAstRtrmtQuantityInBaseUnit", "Partial: Quantity", "amt", "N"),
        f("FixedAssetYearOfAcqnCode", "Year of Acquisition (1 current / 2 prior)", "amt"),
        f("FxdAstRetirementRevenueType", "Revenue Type", "amt"),
        f("FxdAstRtrmtRevnCurrencyRole", "Revenue Currency Role", "amt"),
        f("TradingPartner", "Trading Partner", "txt"),
        f("PartnerCompanyCode", "Partner Company Code", "txt"),
        f("PartnerMasterFixedAsset", "Partner Asset", "txt"),
        f("PartnerFixedAsset", "Partner Sub-number", "txt")
      ], TEXTS),
      info: [f("~FixedAssetDescription", "Description (info)", "key"), f("~AssetClass", "Asset Class (info)", "key"),
             f("~AssetCapitalizationDate", "Capitalised (info)", "key")]
    },
    REVAL: {
      title: "Asset - Mass Revaluation",
      intro: "One row per asset. Amounts are always positive: S moves the cost up, H moves it down. To clear accumulated depreciation, put it - positive - in prior-year depreciation. The year-of-acquisition code is worked out for you.",
      fields: KEYS.concat(POSTCOMMON, [
        f("DebitCreditCode", "S = cost up / H = cost down", "amt", "C", { r: true, d: true }),
        f("FxdAstRevalAcqnAmtInFC", "Revaluation of Cost (APC)", "amt", "N", { d: true }),
        f("FxdAstRevalPrYrDeprAmtInFC", "Prior-year Depreciation", "amt", "N", { d: true }),
        f("FxdAstRevalCYrDeprAmtInFC", "Current-year Depreciation", "amt", "N", { d: true }),
        f("FixedAssetYearOfAcqnCode", "Year of Acquisition (blank = automatic)", "amt", "C", { d: true }),
        f("FxdAstRevalFuncnlCrcy", "Currency", "amt"),
        f("BusinessTransactionType", "Transaction Type", "pst", "C", { def: "RA60" })
      ], TEXTS),
      info: [f("~FixedAssetDescription", "Description (info)", "key"), f("~AssetClass", "Asset Class (info)", "key"),
             f("~AssetCapitalizationDate", "Capitalised (info)", "key"), f("~LastRevaluationDate", "Last Revalued (info)", "key")]
    }
  };
  return { G: G, P: P, TDA: ACCOUNT.map(function (x) { return x.k; }), TDD: DEPTERMS.map(function (x) { return x.k; }), byKey: function (proc) { var m = {}; P[proc].fields.concat(P[proc].info).forEach(function (x) { m[x.k] = x; }); return m; } };
});

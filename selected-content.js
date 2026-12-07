// Generated from the Website Inclusion Checklist selections.
// SAP-provided sample cards live in app.js and render with a SAP tag; these customer items intentionally render without that tag.
window.customerAssetItems = [
    {
        "id":  "checklist-acc-001",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "Scoping",
        "title":  "Public Cloud Pre-requisites",
        "shortDescription":  "Capture the public-cloud decisions that must be locked before activation, including scope items, ledgers, group valuation, and profit center valuation.",
        "useCase":  "Develop a centralized pre-requisites checklist mapping required scope items, ledger decisions, valuation choices, and business processes before initial activation.",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "If we have parallel ledgers, the Scope items are to be finalised in the DDA stage itself. Once scope items are deployed and the config is moved to DEV, there is no chance of adding new scope items.",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Parallel Ledgers in Public Cloud: decide IFRS, Local GAAP, US GAAP, and non-leading ledger requirements before the scope and provisioning path is locked.",
                               "Group Valuation in Public Cloud: confirm whether additional parallel ledger or Universal Parallel Accounting choices are required before activation.",
                               "Profit Center Valuation in Public Cloud: confirm whether profit center valuation is required and record the dependency before scope items and configuration are frozen.",
                               "Additional Depreciation Area in AA using 5HG \u0026 6KF: confirm the additional depreciation area requirement before initial scoping, because the related scope decision cannot be added later without re-provisioning.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-001",
                            "url":  ""
                        },
                        {
                            "label":  "Merged notes from checklist row acc-003: Parallel Ledgers in Public Cloud",
                            "url":  ""
                        },
                        {
                            "label":  "Merged notes from checklist row acc-004: Group Valuation in Public Cloud",
                            "url":  ""
                        },
                        {
                            "label":  "Merged notes from checklist row acc-027: Additional Depreciation Area in AA using 5HG \u0026 6KF",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-005",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "Data Migration using Staging Tables approach",
        "title":  "Data Migration",
        "shortDescription":  "Leverage knowledge gained from recent data migration and create a comprehensive document \"General Data Migration Design\" helps accelerating future im..",
        "useCase":  "Leverage knowledge gained from recent data migration and  create a comprehensive document \"General Data Migration Design\" helps accelerating future implementations across different data  migrations. \nEx..\nGL Balances \u0026 Open Item  \nHistorical Balances \u0026 Movements \nAsset Master \u0026 Transactions\nMaterial Inventory Balances\nTax GL Balances\nForex Balances\nAUC Assets \u0026 Transactions\nCash Balances at Liquidity \u0026 Forecasting Level",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "Data Migration Design for S4H PC",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-005",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-006",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "Data Migration using Staging Tables approach",
        "title":  "Data Migration - REFX",
        "shortDescription":  "A Document with comprehensive REFX Data Migration approach, including product bug fixes \u0026 best practices which ensure accurate, efficient lease data..",
        "useCase":  "A Document with comprehensive REFX Data Migration approach, including product bug fixes \u0026 best practices which ensure accurate, efficient lease data transfer in future implementations",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "Lease Data Migration by SAP has no relevant details required to support Data Mig",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-006",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-010",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "FI-GL",
        "title":  "Standard Hierarchies vs Global Hierarchies",
        "shortDescription":  "Create detailed documentation on Global Hierarchies and Standard Hierarchy setup options in the Cloud, highlighting how to leverage Global Hierarchie..",
        "useCase":  "Create detailed documentation on Global Hierarchies and Standard Hierarchy setup options in the Cloud, highlighting how to leverage Global Hierarchies to support reporting requirements effectively",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "Lack of Documentation on Usage of Global Hierarchies in GL, PCA, CCA \u0026 how Global hierarchies work in Tandem with Standard Hierarchies",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-010",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-012",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "FI-GL",
        "title":  "Reset Transaction Data",
        "shortDescription":  "Detailed documentation on how to Reset Transaction Data in cloud \u0026 overcome the Bugs for subsequent system use",
        "useCase":  "Detailed documentation on how to Reset Transaction Data in cloud \u0026 overcome the Bugs for subsequent system use",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "Product GAP on using Transaction Reset in Cloud \u0026 bugs",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-012",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-013",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "Taxation",
        "title":  "Tax Engine setup for Brazil using 43D",
        "shortDescription":  "S/4HANA Cloud’s native tax engine has limited capabilities for complex, multi-jurisdiction tax scenarios, creating a gap for automated calculation, e..",
        "useCase":  "S/4HANA Cloud’s native tax engine has limited capabilities for complex, multi-jurisdiction tax scenarios, creating a gap for automated calculation, e‑invoicing, and real-time compliance.",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "Product GAP on Implementation of Tax Engine",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-013",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-019",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "Taxation",
        "title":  "Tax Engine setup for USA using 4Q2",
        "shortDescription":  "Product GAP on Implementation of Tax Engine",
        "useCase":  "Product GAP on Implementation of Tax Engine",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "Product GAP on Implementation of Tax Engine",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-019",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-014",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "Taxation",
        "title":  "Tax Localisation - Brazil",
        "shortDescription":  "Product GAP on Implementation of Tax Engine",
        "useCase":  "Product GAP on Implementation of Tax Engine",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "Product GAP on Implementation of Tax Engine",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-014",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-020",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "Taxation",
        "title":  "Tax Localisation USA",
        "shortDescription":  "Product GAP on Implementation of Tax Engine",
        "useCase":  "Product GAP on Implementation of Tax Engine",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "Product GAP on Implementation of Tax Engine",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-020",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-030",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "FI-BAM",
        "title":  "Posting Rules vs Processing Rules",
        "shortDescription":  "Incoming Bank Statements (OT83) is replaced by new Processing rules in SAP which includes deprecation of Posting rules (restricted) \u0026 unavailable fun..",
        "useCase":  "Incoming Bank Statements (OT83) is replaced by new Processing rules in SAP which includes deprecation of Posting rules (restricted) \u0026 unavailable functionality - Search Strings",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "Incoming Bank Statements (OT83) is replaced by new Processing rules in SAP which includes deprecation of Posting rules (restricted) \u0026 unavailable functionality - Search Strings",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-030",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-037",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "FI-BAM",
        "title":  "Automate Payment Reversal using Pain Files \u0026 BCM Rejections",
        "shortDescription":  "SAP has disabled the option to auto reverse the payment files up on BCM rejection of Bank Rejections (PAIN.002 files).",
        "useCase":  "SAP has disabled the option to auto reverse the payment files up on BCM rejection of Bank Rejections (PAIN.002 files).",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "SAP has disabled the option to auto reverse the payment files up on BCM rejection of Bank Rejections (PAIN.002 files).",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-037",
                            "url":  ""
                        }
                    ]
    },
    {
        "id":  "checklist-acc-048",
        "laneKey":  "asset",
        "lane":  "Asset",
        "sourceType":  "Customer Asset",
        "category":  "GR",
        "title":  "GRDC Implementation",
        "shortDescription":  "Missing Documentation required for Implementation",
        "useCase":  "Missing Documentation required for Implementation",
        "whenToUse":  "Use this as a design and readiness checkpoint before SAP S/4HANA Cloud scope, configuration, migration, or activation decisions are locked in.",
        "summary":  "Missing Documentation required for Implementation",
        "implementation":  [
                               "Confirm the decision point with the process owner during discovery or fit-to-standard workshops.",
                               "Document the scope item, configuration, migration, or reporting dependency and the consequence of choosing incorrectly.",
                               "Validate the decision in the customer tenant before activation, provisioning, or transport movement makes it difficult to change.",
                               "Store the final recommendation, screenshots, and sign-off notes with the implementation evidence."
                           ],
        "sources":  [
                        {
                            "label":  "Internal accelerator notes from checklist row acc-048",
                            "url":  ""
                        }
                    ]
    }
];

window.customerSampleItems = [
    {
        "id":  "ai-release-assurance-for-sap",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "AI Release Assurance for SAP",
        "detailAliases":  [
                              "ai-release-assurance-for-sap-side",
                              "ai-assisted-release-risk-assessment"
                          ],
        "status":  "Customer accelerator",
        "pattern":  "AI",
        "category":  "AI",
        "tagLabel":  "AI",
        "description":  "SAP release and QA teams need risk-based regression scope, release confidence, better automation usage, and clearer QA/CAB decision support based on connected release, transport, defect, test, and process data.",
        "function":  "Deliver AI Release Assurance for SAP by connecting release, transport, defect, test, and process data; applying deterministic rules first; and using AI to rank, explain, and summarize release risk while keeping exclusions, low-confidence mappings, and release approval under human review.",
        "summary":  "AI-assisted SAP release assurance: test what matters, reduce regression effort, and release with confidence.",
        "executiveSummary":  [
            {
                "label":  "Purpose",
                "text":  "Use AI to connect SAP changes, process criticality, historical defects, and test coverage into one release-risk view."
            },
            {
                "label":  "Outcome",
                "text":  "Help QA and release teams prioritize the right regression scope, reduce unnecessary testing, and support confident go/no-go decisions."
            },
            {
                "label":  "How AI helps",
                "text":  "AI classifies change impact, identifies similar historical defects, ranks relevant tests, highlights coverage gaps, and explains the release recommendation."
            },
            {
                "label":  "Governance",
                "text":  "AI remains assistive. Final test exclusions, high-risk decisions, and CAB recommendations stay under human review."
            }
        ],
        "useCase":  [
            {
                "text":  "AI-assisted SAP release assurance: test what matters, reduce regression effort, and release with confidence."
            },
            {
                "heading":  "Executive Summary",
                "items":  [
                              "Purpose: Use AI to connect SAP changes, process criticality, historical defects, and test coverage into one release-risk view.",
                              "Outcome: Help QA and release teams prioritize the right regression scope, reduce unnecessary testing, and support confident go/no-go decisions.",
                              "How AI helps: AI classifies change impact, identifies similar historical defects, ranks relevant tests, highlights coverage gaps, and explains the release recommendation.",
                              "Governance: AI remains assistive. Final test exclusions, high-risk decisions, and CAB recommendations stay under human review."
                          ]
            }
        ],
        "workingExample":  [
                              {
                                  "html":  `
<p>The customer starts with one SAP domain, one release train, and representative history for changes, tests, and defects. The service connects release evidence, applies rules for mandatory and high-risk tests, then uses AI to rank candidate tests and explain residual risk.</p>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Delivery lens</th><th>Customer-ready view</th></tr></thead>
    <tbody>
      <tr><td>Recommended first scope</td><td>One SAP domain, one release train, and a representative history of changes, tests, and defects.</td></tr>
      <tr><td>Governance</td><td>AI remains assistive. Test exclusions, low-confidence mappings, residual risk, and release approval stay under human review.</td></tr>
    </tbody>
  </table>
</div>
                                  `
                              }
                          ],
        "whenToUse":  [
                         "Release scope, transport, defect, test, and process-criticality data can be connected from approved sources.",
                         "Regression cycles are broad, copied from prior releases, or not shaped by current change risk.",
                         "Technical changes are not consistently translated into business-process impact.",
                         "QA, release owners, or CAB need a defensible residual-risk view before go/no-go decisions."
                         ],
        "implementation":  [
                              "Confirm pilot scope, release train, users, and decision owners.",
                              "Assess release, test, defect, transport, and process data maturity.",
                              "Define the canonical entity model.",
                              "Stand up SAP BTP application shell.",
                              "Configure SAP Cloud ALM, test, defect, and DevOps connectors.",
                              "Implement deterministic rules first.",
                              "Add AI-assisted ranking and recommendation explanation.",
                              "Build release dashboard and QA workbench.",
                              "Validate against a historical release.",
                              "Run live pilot with human review."
                              ],
        "roadmapImage":  {
                             "src":  "assets/working-examples/ai-release-assurance/Implementation%20Roadmap_AI%20Release%20Assurance%20for%20SAP.png",
                             "alt":  "AI Release Assurance for SAP implementation roadmap",
                             "caption":  "AI Release Assurance for SAP implementation roadmap from the customer-ready solution design pack."
                         },
        "collapsibleSections":  [
                {
                    "title":  "Business Problem",
                    "html":  `
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Problem area</th><th>Current situation</th><th>Business impact</th></tr></thead>
    <tbody>
      <tr><td>Fragmented release evidence</td><td>Release scope, transports, tests, defects, and process criticality sit across separate tools or spreadsheets.</td><td>Slow impact assessment and inconsistent release decisions.</td></tr>
      <tr><td>Broad regression cycles</td><td>Regression packs are often copied from prior releases instead of being shaped by current change risk.</td><td>Longer test cycles and avoidable QA effort.</td></tr>
      <tr><td>Weak change-to-process traceability</td><td>Technical changes are not always connected to the business process they may affect.</td><td>High-risk process impact can be missed.</td></tr>
      <tr><td>Automation not impact-led</td><td>Automated tests may exist, but selection is not always driven by release impact.</td><td>Lower automation value and repeated manual effort.</td></tr>
      <tr><td>Unclear residual risk</td><td>Untested areas and accepted risks are not always visible to QA, release owners, or CAB.</td><td>Go/no-go decisions are harder to defend.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "Solution Overview",
                    "html":  `
<h3>What We Are Providing</h3>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Solution component</th><th>Purpose</th></tr></thead>
    <tbody>
      <tr><td>Risk &amp; Impact Engine</td><td>Central engine that links changes to process impact, test coverage, historical issues, and release risk.</td></tr>
      <tr><td>Rules layer</td><td>Protects mandatory testing and creates an explainable baseline before AI recommendations are used.</td></tr>
      <tr><td>AI-assisted layer</td><td>Classifies ambiguous changes, ranks candidate tests, finds similar past issues, and drafts release rationale.</td></tr>
      <tr><td>Human review layer</td><td>Routes exclusions, low-confidence mappings, and residual-risk acceptance to accountable owners.</td></tr>
      <tr><td>Release decision view</td><td>Provides release dashboard, recommended regression scope, coverage gaps, and CAB/QA summary.</td></tr>
    </tbody>
  </table>
</div>
<h3>What The Solution Delivers</h3>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Deliverable</th><th>Customer value</th></tr></thead>
    <tbody>
      <tr><td>Release risk view</td><td>One view of release-level, change-level, and process-level risk.</td></tr>
      <tr><td>Prioritized regression scope</td><td>Tests grouped as must-test, should-test, optional, or excluded with rationale.</td></tr>
      <tr><td>Impacted process view</td><td>Changed objects linked to business processes, interfaces, roles, and test coverage.</td></tr>
      <tr><td>Coverage visibility</td><td>Manual and automated coverage shown against impacted processes and critical changes.</td></tr>
      <tr><td>Residual risk explanation</td><td>Untested high-risk areas, reasons, and required approvals are visible.</td></tr>
      <tr><td>CAB / QA recommendation pack</td><td>Business-readable release summary for governance and go/no-go discussion.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "Design Dimensions",
                    "html":  `
<p>Customer-facing solution dimensions from the AI Release Assurance solution design pack.</p>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Design dimension</th><th>Solution detail</th></tr></thead>
    <tbody>
      <tr><td>Benefits</td><td>Reduce unnecessary regression effort; improve release confidence; increase automation usage; support transparent QA/CAB decisions.</td></tr>
      <tr><td>Target customers</td><td>CIO; QA Director; Release Manager; Application Owner; S/4HANA Program Lead; AMS Release Governance Lead.</td></tr>
      <tr><td>Problem solved</td><td>Regression scope is broad because change, test, defect, and process-risk data are not connected in one decision view.</td></tr>
      <tr><td>SAP / technology tools</td><td>SAP Cloud ALM; SAP BTP; SAP AI Core / generative AI hub; SAP Test Automation by Tricentis; optional Jira, ServiceNow, Git, CI/CD, and Signavio.</td></tr>
      <tr><td>Data required</td><td>Release scope; transports; change records; test catalog; test execution history; defect history; process criticality; production incidents; automation coverage.</td></tr>
      <tr><td>AI capability used</td><td>Change classification; impact mapping; test ranking; defect-risk scoring; release summary generation; recommendation explanation.</td></tr>
      <tr><td>Initial deployment focus</td><td>One SAP domain, one release train, and usable history for changes, tests, and defects.</td></tr>
      <tr><td>Target operating model</td><td>Reusable release assurance layer with scoring templates, dashboards, governance workflow, and release-learning feedback loop.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "Architecture And Component Design",
                    "html":  `
<h3>Architecture Summary</h3>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Flow step</th><th>What happens</th></tr></thead>
    <tbody>
      <tr><td>1. Ingest</td><td>Collect release scope, transports, changes, tests, defects, incidents, and process criticality from approved sources.</td></tr>
      <tr><td>2. Connect</td><td>Map changes and transports to SAP objects, processes, interfaces, roles, and candidate tests.</td></tr>
      <tr><td>3. Score</td><td>Apply mandatory rules first, then AI-assisted ranking for risk, relevance, and similarity.</td></tr>
      <tr><td>4. Recommend</td><td>Produce risk-based regression scope with rationale, confidence, and residual-risk view.</td></tr>
      <tr><td>5. Govern</td><td>Route exclusions, low-confidence mappings, and release summaries through human review.</td></tr>
    </tbody>
  </table>
</div>
<div class="working-example-gallery" aria-label="AI Release Assurance for SAP reference architecture">
  <figure>
    <img src="assets/working-examples/ai-release-assurance/AI_Release_Assurance_for_SAP.png" alt="AI Release Assurance for SAP reference architecture" onerror="handleMissingExampleImage(this)" />
    <figcaption>AI Release Assurance for SAP reference architecture from the customer-ready solution design pack.</figcaption>
  </figure>
</div>
<h3>Reference Architecture Alignment</h3>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Architecture area</th><th>Content to align with the customer-generated image</th></tr></thead>
    <tbody>
      <tr><td>Source / Inputs</td><td>Transport / Change Requests; Historical Defects &amp; Test Results; Critical Business Process Catalog.</td></tr>
      <tr><td>AI &amp; Orchestration</td><td>Risk &amp; Impact Engine using SAP BTP app services, AI models, deterministic rules, and governance workflow.</td></tr>
      <tr><td>Outputs / Actions</td><td>Prioritized Regression Scope; Release Risk Dashboard; CAB / QA Recommendations.</td></tr>
      <tr><td>Platform / tool context</td><td>SAP Cloud ALM; SAP Test Automation by Tricentis; Jira / ServiceNow / Git / CI-CD as applicable.</td></tr>
    </tbody>
  </table>
</div>
<h3>Logical Component Design</h3>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Layer</th><th>Purpose</th><th>Key components</th></tr></thead>
    <tbody>
      <tr><td>Experience Layer</td><td>Decision view for release, QA, and CAB stakeholders.</td><td>Release risk dashboard; QA workbench; impacted-process view; CAB summary; exception review.</td></tr>
      <tr><td>Application Layer</td><td>Orchestrates release assurance logic and workflow.</td><td>Change ingestion; release-scope service; process mapping; risk scoring; regression selector.</td></tr>
      <tr><td>AI Layer</td><td>Supports classification, ranking, similarity, and explanation.</td><td>Change classifier; similar-defect matching; test relevance ranking; release summary; confidence scoring.</td></tr>
      <tr><td>Data Layer</td><td>Maintains connected release evidence and recommendation history.</td><td>Release store; transport metadata; process catalog; test repository mirror; defect history mart.</td></tr>
      <tr><td>Integration Layer</td><td>Connects SAP and non-SAP source systems.</td><td>SAP Cloud ALM; Tricentis; Jira / ServiceNow / Git; CI/CD tools; optional Signavio.</td></tr>
      <tr><td>Governance Layer</td><td>Controls trust, access, approvals, and auditability.</td><td>RBAC; sensitive-field masking; approval workflow; prompt/model logging; audit trail.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "SAP Capability Alignment",
                    "html":  `
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>SAP capability</th><th>Role in solution</th><th>Customer validation needed</th><th>Official validation source</th></tr></thead>
    <tbody>
      <tr><td>SAP Cloud ALM</td><td>Lifecycle context for release scope, requirements, features, tests, defects, and deployment evidence.</td><td>Confirm tenant, scope, API access, object usage, test maturity, and deployment/transport integration.</td><td>SAP Cloud ALM APIs; Test Preparation; Test Execution.</td></tr>
      <tr><td>SAP Test Automation by Tricentis</td><td>Automated test asset and execution source for automation-aware regression recommendations.</td><td>Confirm integration, asset quality, process mapping, execution history, and ownership.</td><td>SAP Cloud ALM Tricentis setup.</td></tr>
      <tr><td>SAP BTP / CAP</td><td>Application foundation for APIs, orchestration, persistence, destination management, and extensibility.</td><td>Confirm BTP entitlements, runtime, identity model, network path, and persistence strategy.</td><td>SAP BTP CAP guidance.</td></tr>
      <tr><td>SAP AI Core / generative AI hub</td><td>Governed AI runtime for classification, summarization, ranking support, and recommendation explanation.</td><td>Confirm model availability, residency, logging policy, evaluation process, and approved AI-use patterns.</td><td>SAP AI Core / generative AI hub; Prompt Registry.</td></tr>
      <tr><td>SAP Build Process Automation</td><td>Optional workflow layer for approvals, exceptions, and human-in-the-loop review.</td><td>Confirm whether approvals belong in SAP Build, SAP Cloud ALM, or customer ITSM.</td><td>SAP Build Process Automation approval guidance.</td></tr>
      <tr><td>SAP Signavio</td><td>Optional process map and criticality enrichment for business-process context.</td><td>Confirm availability, process IDs, API access, and ability to link process context to tests and changes.</td><td>SAP Signavio and Cloud ALM integration guidance.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "AI Capability Design",
                    "html":  `
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>AI capability</th><th>Recommended use</th><th>Guardrail</th></tr></thead>
    <tbody>
      <tr><td>Change classification</td><td>Classify change into module, process, interface, role, report, or data area.</td><td>Show confidence and mapping source.</td></tr>
      <tr><td>Similarity matching</td><td>Find prior defects, incidents, and tests similar to the current change.</td><td>Display matched evidence; avoid silent recommendations.</td></tr>
      <tr><td>Test relevance ranking</td><td>Rank candidate tests into must-test, should-test, optional, or excluded categories.</td><td>Require approval for high-risk exclusions.</td></tr>
      <tr><td>Defect-risk scoring</td><td>Use criticality, history, coverage, complexity, and recurrence to raise or lower risk.</td><td>Keep mandatory and compliance-driven tests deterministic.</td></tr>
      <tr><td>Release summarization</td><td>Generate QA/CAB summary and residual-risk narrative.</td><td>Human review before circulation.</td></tr>
      <tr><td>Recommendation explanation</td><td>Explain why each test is included or excluded.</td><td>Reason, evidence, confidence, and override path must be visible.</td></tr>
    </tbody>
  </table>
</div>
<h3>Key Design Decisions</h3>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Decision</th><th>Design guidance</th></tr></thead>
    <tbody>
      <tr><td>Risk optimizer, not test minimizer</td><td>Recommend the smallest justified risk-based scope, not the smallest possible test set.</td></tr>
      <tr><td>Rules first, AI second</td><td>Use rules for mandatory and high-risk tests; use AI for enrichment, ranking, and explanation.</td></tr>
      <tr><td>Business-process orientation</td><td>Translate technical changes into business impact for QA, process owners, and CAB.</td></tr>
      <tr><td>Human approval gate</td><td>Route exclusions, low-confidence mappings, and residual-risk acceptance to accountable owners.</td></tr>
      <tr><td>Automation-aware selection</td><td>Prefer relevant automated coverage, but do not assume automation alone is enough.</td></tr>
      <tr><td>Residual-risk transparency</td><td>Always show untested high-risk areas and the reason they remain open.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "Governance And Human Review Model",
                    "html":  `
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Governance point</th><th>Recommended owner</th><th>Control</th></tr></thead>
    <tbody>
      <tr><td>Recommendation review</td><td>QA Lead</td><td>Reviews proposed regression scope before execution.</td></tr>
      <tr><td>Residual risk</td><td>Release Manager</td><td>Owns residual risk and CAB escalation.</td></tr>
      <tr><td>Business-process impact</td><td>Process Owner</td><td>Validates impact to critical business processes.</td></tr>
      <tr><td>Technical mapping</td><td>Application Owner</td><td>Validates object, interface, and role mappings.</td></tr>
      <tr><td>AI controls</td><td>AI / Platform Owner</td><td>Manages prompt versions, model versions, thresholds, and evaluation.</td></tr>
      <tr><td>Override control</td><td>QA Lead + Release Manager</td><td>Removing high-risk or mandatory tests requires reason and approval.</td></tr>
      <tr><td>CAB communication</td><td>Release Manager</td><td>AI-generated summary is reviewed before circulation.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "Implementation Roadmap Detail",
                    "html":  `
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Stage</th><th>Focus</th><th>Output</th></tr></thead>
    <tbody>
      <tr><td>1. Discovery and Data Baseline</td><td>Confirm scope, release train, stakeholders, data sources, and current regression process.</td><td>Pilot scope and data-readiness view.</td></tr>
      <tr><td>2. Foundation Build</td><td>Create BTP shell, canonical model, access controls, and connectors.</td><td>Working release-data foundation.</td></tr>
      <tr><td>3. Rules and AI Configuration</td><td>Configure mapping rules, risk scoring, AI ranking, and explanation logic.</td><td>Explainable recommendation engine.</td></tr>
      <tr><td>4. Pilot Release Assurance</td><td>Run the solution on one release with QA and release-owner review.</td><td>Validated regression recommendation.</td></tr>
      <tr><td>5. Service Maturity</td><td>Expand domains, refine scoring, and improve reusable templates.</td><td>Repeatable release-assurance model.</td></tr>
    </tbody>
  </table>
</div>
<p><strong>Validation principle:</strong> Use historical release data first to calibrate scoring and recommendation logic before relying on the solution in a live release window.</p>
                    `
                },
                {
                    "title":  "Data Foundation Required",
                    "html":  `
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Data area</th><th>Why it matters</th></tr></thead>
    <tbody>
      <tr><td>Release and change scope</td><td>Defines what is moving into production.</td></tr>
      <tr><td>Transport / object data</td><td>Identifies impacted SAP components and technical objects.</td></tr>
      <tr><td>Test catalog and execution history</td><td>Shows available coverage, prior outcomes, and execution trend.</td></tr>
      <tr><td>Defect and incident history</td><td>Highlights recurring risk areas and escaped defects.</td></tr>
      <tr><td>Business process criticality</td><td>Prioritizes testing based on business impact.</td></tr>
      <tr><td>Automation coverage</td><td>Identifies where automated regression can be used safely.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "Non-Functional Requirements",
                    "html":  `
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Non-functional area</th><th>Requirement</th></tr></thead>
    <tbody>
      <tr><td>Security</td><td>RBAC; least privilege; secure destinations; masking of sensitive fields.</td></tr>
      <tr><td>Auditability</td><td>Log recommendation, score drivers, prompt version, model version, override, approver, and timestamp.</td></tr>
      <tr><td>Performance</td><td>Near-real-time refresh during active release windows; batch analytics outside release windows.</td></tr>
      <tr><td>Resilience</td><td>Retry handling; connector monitoring; queue-based ingestion; graceful fallback if AI service is unavailable.</td></tr>
      <tr><td>Model governance</td><td>Thresholds; prompt templates; version control; human-review rules; periodic evaluation.</td></tr>
      <tr><td>Privacy</td><td>Mask incident notes, user identifiers, payload-like text, and confidential defect details before AI processing.</td></tr>
      <tr><td>Explainability</td><td>Every recommendation shows reason, evidence, confidence, and override path.</td></tr>
      <tr><td>Extensibility</td><td>Modular connectors for SAP Cloud ALM, Tricentis, Jira, ServiceNow, Git, CI/CD, and Signavio.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "Suggested Build Stack",
                    "html":  `
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Domain</th><th>Preferred choice</th><th>Role in solution</th></tr></thead>
    <tbody>
      <tr><td>App / orchestration</td><td>SAP BTP with CAP</td><td>APIs, orchestration, persistence, and extensibility.</td></tr>
      <tr><td>AI runtime</td><td>SAP AI Core / generative AI hub</td><td>Governed model access, prompt lifecycle, and AI orchestration.</td></tr>
      <tr><td>SAP lifecycle context</td><td>SAP Cloud ALM</td><td>Preferred source where release, test, and defect context exists.</td></tr>
      <tr><td>Test automation</td><td>SAP Test Automation by Tricentis</td><td>Automation coverage and execution evidence.</td></tr>
      <tr><td>Workflow</td><td>SAP Build Process Automation or existing ITSM</td><td>Approval and exception-routing layer.</td></tr>
      <tr><td>Data / persistence</td><td>SAP HANA Cloud or BTP persistence</td><td>Start simple; scale if analytics needs expand.</td></tr>
      <tr><td>Experience</td><td>Fiori-style web UI; optional Joule interaction</td><td>Dashboard is primary; Joule can support Q&amp;A or summaries.</td></tr>
      <tr><td>External integration</td><td>Jira, ServiceNow, Git, CI/CD</td><td>Retain the customer toolchain; do not force replacement.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "Cloud ALM Export Package",
                    "exports":  [
                                    "requirement",
                                    "user-stories",
                                    "test-cases"
                                ],
                    "html":  `
<p>Use these exports to seed the implementation backlog, user stories, and validation scripts for this offering.</p><div class="detail-table-wrap"><table class="detail-table"><thead><tr><th>Export</th><th>Purpose</th></tr></thead><tbody><tr><td>Requirement</td><td>Creates the parent Cloud ALM requirement for the service offering.</td></tr><tr><td>User stories</td><td>Creates delivery-ready stories based on customer-ready deliverables.</td></tr><tr><td>Test cases</td><td>Creates validation scripts aligned to the ten-step implementation plan.</td></tr></tbody></table></div>
                    `
                },
                {
                    "title":  "Customer Readiness Checks",
                    "html":  `
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Readiness area</th><th>Validation check</th><th>Action if gap exists</th></tr></thead>
    <tbody>
      <tr><td>Cloud ALM scope and API access</td><td>Tenant, entitlements, API credentials, and object coverage confirmed.</td><td>Resolve access and API authorizations before build.</td></tr>
      <tr><td>Release/change discipline</td><td>Release IDs, change IDs, and transport references can be linked.</td><td>Standardize IDs and ownership in the first pilot scope.</td></tr>
      <tr><td>Test inventory</td><td>Test ownership, process mapping, and recent execution history exist.</td><td>Clean up or create the minimum viable test catalog.</td></tr>
      <tr><td>Defect history quality</td><td>Severity, module, process, and root-cause classification are usable.</td><td>Normalize historical defects for the pilot domain.</td></tr>
      <tr><td>Business-process criticality</td><td>Critical processes and business owners are confirmed.</td><td>Create a lightweight criticality matrix.</td></tr>
      <tr><td>Automation coverage</td><td>Automated tests are identifiable and linked to process or feature scope.</td><td>Map automation assets to impacted processes.</td></tr>
      <tr><td>Data protection</td><td>Masking rules for user data, defect text, and incident notes are agreed.</td><td>Define masking before AI processing.</td></tr>
      <tr><td>Decision governance</td><td>Approvers for exclusions, residual risk, and CAB publication are known.</td><td>Confirm human-review path before live pilot.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "Data And Integration Detail",
                    "html":  `
<h3>Core Data Objects</h3>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Core data object</th><th>Minimum fields</th></tr></thead>
    <tbody>
      <tr><td>Release</td><td>Release ID; release train; date; owner; deployment window; scope status.</td></tr>
      <tr><td>Change / feature</td><td>Change ID; title; source system; owner; status; linked transport.</td></tr>
      <tr><td>Transport</td><td>Transport ID; object list; source/target system; import status; package/component.</td></tr>
      <tr><td>Changed object</td><td>Object name; type; component; module; changed date; owner.</td></tr>
      <tr><td>Business process</td><td>Process ID; process name; owner; criticality; compliance flag.</td></tr>
      <tr><td>Test case</td><td>Test ID; title; manual/automated flag; mapped process; priority; owner.</td></tr>
      <tr><td>Test execution</td><td>Test ID; cycle; execution date; pass/fail; duration; defect link.</td></tr>
      <tr><td>Defect / incident</td><td>ID; severity; module; process; root cause; release link; business impact.</td></tr>
      <tr><td>Recommendation</td><td>Risk score; included tests; excluded tests; confidence; reason; approver.</td></tr>
    </tbody>
  </table>
</div>
<h3>Required Join Keys</h3>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Join</th><th>Why required</th></tr></thead>
    <tbody>
      <tr><td>Release ID - change / feature</td><td>Establish release scope.</td></tr>
      <tr><td>Change ID - transport</td><td>Tie functional scope to technical movement.</td></tr>
      <tr><td>Transport - changed object</td><td>Identify impacted SAP objects.</td></tr>
      <tr><td>Changed object - business process</td><td>Translate technical change into business impact.</td></tr>
      <tr><td>Business process - test case</td><td>Identify candidate regression coverage.</td></tr>
      <tr><td>Test case - execution history</td><td>Use recent outcome, duration, and defect history for ranking.</td></tr>
      <tr><td>Defect / incident - process / release</td><td>Raise risk where escaped issues cluster.</td></tr>
    </tbody>
  </table>
</div>
                    `
                },
                {
                    "title":  "Next Steps And Sources",
                    "html":  `
<h3>Recommended Next Steps</h3>
<div class="detail-table-wrap">
  <table class="detail-table">
    <thead><tr><th>Step</th><th>Action</th><th>Output</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>Select one SAP domain and one release train.</td><td>Pilot scope agreed.</td></tr>
      <tr><td>2</td><td>Run a short data-readiness and traceability assessment.</td><td>Known gaps and remediation actions.</td></tr>
      <tr><td>3</td><td>Extract a representative sample of releases, transports, tests, and defects.</td><td>Baseline data pack.</td></tr>
      <tr><td>4</td><td>Define mandatory-test rules and process-criticality model.</td><td>Explainable rules baseline.</td></tr>
      <tr><td>5</td><td>Validate recommendations against a completed historical release.</td><td>Calibrated scoring and trust baseline.</td></tr>
      <tr><td>6</td><td>Launch a governed live pilot with QA and release-owner review.</td><td>Measured pilot outcome and scale decision.</td></tr>
    </tbody>
  </table>
</div>
                    `
                }
                            ],
        "cloudAlm":  {
                         "tags":  [
                                      "AI",
                                      "AI Release Assurance for SAP",
                                      "SAP BTP",
                                      "SAP Cloud ALM"
                                  ],
                         "businessProcess":  "Release Management / Test Management / Application Lifecycle Management",
                         "workstream":  "AI Release Assurance for SAP",
                         "requirement":  {
                                             "externalId":  "REQ-REL-001",
                                             "title":  "AI Release Assurance for SAP",
                                             "description":  "<p>Deliver AI Release Assurance for SAP by connecting release, transport, defect, test, and process data; applying deterministic rules first; and using AI to rank, explain, and summarize release risk while keeping exclusions, low-confidence mappings, and release approval under human review.</p><h2>Problem Solved</h2><p>SAP regression cycles are often broad because release evidence, technical change impact, business-process criticality, test assets, automation coverage, and defect history are not connected in one defensible decision view.</p><h2>Data Required</h2><p>Release scope, change and transport records, changed object metadata, process criticality, test catalog, automation coverage, execution history, defect and incident history, recommendation rationale, and approval status.</p>",
                                             "status":  "Not Started",
                                             "priority":  "High",
                                             "owner":  "",
                                             "source":  "Internal",
                                             "tags":  "AI; AI Release Assurance for SAP; SAP BTP; SAP Cloud ALM",
                                             "plannedRelease":  "",
                                             "businessProcess":  "Release Management / Test Management / Application Lifecycle Management"
                                         },
                         "userStories":  [
                            {
                                "externalId":  "US-REL-001",
                                "title":  "US-REL-001 - A release-risk view that connects transports, change records, business processes, defects, and test assets",
                                "persona":  "an implementation owner",
                                "want":  "A release-risk view that connects transports, change records, business processes, defects, and test assets",
                                "soThat":  "Cuts regression effort; improves release quality; supports transparent risk-based release decisions; raises automation asset utilization",
                                "acceptanceCriteria":  [
                                                            "Capability is visible in the operating view.",
                                                            "Owner, evidence, and status are captured.",
                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                        ]
                            },
                            {
                                "externalId":  "US-REL-002",
                                "title":  "US-REL-002 - A recommended regression scope split into mandatory, recommended, optional, and excluded-with-rationale tests",
                                "persona":  "an implementation owner",
                                "want":  "A recommended regression scope split into mandatory, recommended, optional, and excluded-with-rationale tests",
                                "soThat":  "Cuts regression effort; improves release quality; supports transparent risk-based release decisions; raises automation asset utilization",
                                "acceptanceCriteria":  [
                                                            "Capability is visible in the operating view.",
                                                            "Owner, evidence, and status are captured.",
                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                        ]
                            },
                            {
                                "externalId":  "US-REL-003",
                                "title":  "US-REL-003 - Automation coverage visibility so available automated regression assets are used before manual effort is assigned",
                                "persona":  "an implementation owner",
                                "want":  "Automation coverage visibility so available automated regression assets are used before manual effort is assigned",
                                "soThat":  "Cuts regression effort; improves release quality; supports transparent risk-based release decisions; raises automation asset utilization",
                                "acceptanceCriteria":  [
                                                            "Capability is visible in the operating view.",
                                                            "Owner, evidence, and status are captured.",
                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                        ]
                            },
                            {
                                "externalId":  "US-REL-004",
                                "title":  "US-REL-004 - A release confidence view for QA leads, application owners, release managers, and CAB stakeholders",
                                "persona":  "an implementation owner",
                                "want":  "A release confidence view for QA leads, application owners, release managers, and CAB stakeholders",
                                "soThat":  "Cuts regression effort; improves release quality; supports transparent risk-based release decisions; raises automation asset utilization",
                                "acceptanceCriteria":  [
                                                            "Capability is visible in the operating view.",
                                                            "Owner, evidence, and status are captured.",
                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                        ]
                            },
                            {
                                "externalId":  "US-REL-005",
                                "title":  "US-REL-005 - An audit-ready rationale showing why each high-risk process or test was included, excluded, or escalated",
                                "persona":  "an implementation owner",
                                "want":  "An audit-ready rationale showing why each high-risk process or test was included, excluded, or escalated",
                                "soThat":  "Cuts regression effort; improves release quality; supports transparent risk-based release decisions; raises automation asset utilization",
                                "acceptanceCriteria":  [
                                                            "Capability is visible in the operating view.",
                                                            "Owner, evidence, and status are captured.",
                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                        ]
                            }
                                         ],
                         "testCases":  [
                            {
                                "externalId":  "TC-REL-001",
                                "testCaseName":  "TC-REL-001 - Validate Build Step 1",
                                "priority":  "High",
                                "status":  "Prepared",
                                "activityTitle":  "Validate AI Release Assurance for SAP",
                                "actionTitle":  "Confirm pilot scope, release train, users, and decision owners",
                                "instructions":  [
                                                     "Confirm pilot scope, release train, users, and decision owners.",
                                                     "Capture implementation evidence and note deviations."
                                                 ],
                                "expectedResult":  "The build step is completed for AI Release Assurance for SAP with traceable evidence."
                            },
                            {
                                "externalId":  "TC-REL-002",
                                "testCaseName":  "TC-REL-002 - Validate Build Step 2",
                                "priority":  "High",
                                "status":  "Prepared",
                                "activityTitle":  "Validate AI Release Assurance for SAP",
                                "actionTitle":  "Assess release, test, defect, transport, and process data maturity",
                                "instructions":  [
                                                     "Assess release, test, defect, transport, and process data maturity.",
                                                     "Capture implementation evidence and note deviations."
                                                 ],
                                "expectedResult":  "The build step is completed for AI Release Assurance for SAP with traceable evidence."
                            },
                            {
                                "externalId":  "TC-REL-003",
                                "testCaseName":  "TC-REL-003 - Validate Build Step 3",
                                "priority":  "High",
                                "status":  "Prepared",
                                "activityTitle":  "Validate AI Release Assurance for SAP",
                                "actionTitle":  "Define the canonical entity model",
                                "instructions":  [
                                                     "Define the canonical entity model.",
                                                     "Capture implementation evidence and note deviations."
                                                 ],
                                "expectedResult":  "The build step is completed for AI Release Assurance for SAP with traceable evidence."
                            },
                            {
                                "externalId":  "TC-REL-004",
                                "testCaseName":  "TC-REL-004 - Validate Build Step 4",
                                "priority":  "High",
                                "status":  "Prepared",
                                "activityTitle":  "Validate AI Release Assurance for SAP",
                                "actionTitle":  "Stand up SAP BTP application shell",
                                "instructions":  [
                                                     "Stand up SAP BTP application shell.",
                                                     "Capture implementation evidence and note deviations."
                                                 ],
                                "expectedResult":  "The build step is completed for AI Release Assurance for SAP with traceable evidence."
                            },
                            {
                                "externalId":  "TC-REL-005",
                                "testCaseName":  "TC-REL-005 - Validate Build Step 5",
                                "priority":  "High",
                                "status":  "Prepared",
                                "activityTitle":  "Validate AI Release Assurance for SAP",
                                "actionTitle":  "Configure SAP Cloud ALM, test, defect, and DevOps connectors",
                                "instructions":  [
                                                     "Configure SAP Cloud ALM, test, defect, and DevOps connectors.",
                                                     "Capture implementation evidence and note deviations."
                                                 ],
                                "expectedResult":  "The build step is completed for AI Release Assurance for SAP with traceable evidence."
                            },
                            {
                                "externalId":  "TC-REL-006",
                                "testCaseName":  "TC-REL-006 - Validate Build Step 6",
                                "priority":  "High",
                                "status":  "Prepared",
                                "activityTitle":  "Validate AI Release Assurance for SAP",
                                "actionTitle":  "Implement deterministic rules first",
                                "instructions":  [
                                                     "Implement deterministic rules first.",
                                                     "Capture implementation evidence and note deviations."
                                                 ],
                                "expectedResult":  "The build step is completed for AI Release Assurance for SAP with traceable evidence."
                            },
                            {
                                "externalId":  "TC-REL-007",
                                "testCaseName":  "TC-REL-007 - Validate Build Step 7",
                                "priority":  "High",
                                "status":  "Prepared",
                                "activityTitle":  "Validate AI Release Assurance for SAP",
                                "actionTitle":  "Add AI-assisted ranking and recommendation explanation",
                                "instructions":  [
                                                     "Add AI-assisted ranking and recommendation explanation.",
                                                     "Capture implementation evidence and note deviations."
                                                 ],
                                "expectedResult":  "The build step is completed for AI Release Assurance for SAP with traceable evidence."
                            },
                            {
                                "externalId":  "TC-REL-008",
                                "testCaseName":  "TC-REL-008 - Validate Build Step 8",
                                "priority":  "High",
                                "status":  "Prepared",
                                "activityTitle":  "Validate AI Release Assurance for SAP",
                                "actionTitle":  "Build release dashboard and QA workbench",
                                "instructions":  [
                                                     "Build release dashboard and QA workbench.",
                                                     "Capture implementation evidence and note deviations."
                                                 ],
                                "expectedResult":  "The build step is completed for AI Release Assurance for SAP with traceable evidence."
                            },
                            {
                                "externalId":  "TC-REL-009",
                                "testCaseName":  "TC-REL-009 - Validate Build Step 9",
                                "priority":  "High",
                                "status":  "Prepared",
                                "activityTitle":  "Validate AI Release Assurance for SAP",
                                "actionTitle":  "Validate against a historical release",
                                "instructions":  [
                                                     "Validate against a historical release.",
                                                     "Capture implementation evidence and note deviations."
                                                 ],
                                "expectedResult":  "The build step is completed for AI Release Assurance for SAP with traceable evidence."
                            },
                            {
                                "externalId":  "TC-REL-010",
                                "testCaseName":  "TC-REL-010 - Validate Build Step 10",
                                "priority":  "High",
                                "status":  "Prepared",
                                "activityTitle":  "Validate AI Release Assurance for SAP",
                                "actionTitle":  "Run live pilot with human review",
                                "instructions":  [
                                                     "Run live pilot with human review.",
                                                     "Capture implementation evidence and note deviations."
                                                 ],
                                "expectedResult":  "The build step is completed for AI Release Assurance for SAP with traceable evidence."
                            }
                                      ]
                     },
        "sources":  [
                    {
                        "label":  "Internal source document: AI_Release_Assurance_for_SAP_Customer_Ready_Solution_Design_v2_No_Images.md",
                        "note":  "Customer-ready AI Release Assurance for SAP solution design pack extracted from the attached zip.",
                        "url":  ""
                    }
                    ],
        "url":  "",
        "linkLabel":  "Documentation repository pending",
        "nextStep":  "Select one SAP domain and one release train, run a short data-readiness assessment, extract representative release evidence, define mandatory-test rules and process criticality, validate recommendations against a historical release, then launch a governed live pilot with QA and release-owner review."
    },
    {
        "id":  "ai-powered-ams-control-tower",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "AI-Powered AMS Control Tower",
        "detailAliases":  [
                              "ai-powered-ams-control-tower-side",
                              "ai-ams-control-tower"
                          ],
        "status":  "Customer accelerator",
        "pattern":  "AI",
        "category":  "AI",
        "tagLabel":  "AI",
        "description":  "SAP support flow is slowed by fragmented ticket quality, inconsistent triage, and limited reuse of historical resolution knowledge.",
        "function":  "Deliver AI-Powered AMS Control Tower using this customer-ready approach: Connect ITSM tickets, SAP operations context, knowledge articles, runbooks, and historical resolutions into one AMS decision layer while keeping governance human-led where required.",
        "summary":  "AI-powered SAP AMS Control Tower: reduce ticket noise, route incidents right the first time, and accelerate resolution.",
        "executiveSummary":  [
            {
                "label":  "Purpose",
                "text":  "Use SAP-aware AI to classify, deduplicate, enrich, and route SAP support incidents based on module, process, impact, SLA risk, and historical resolution patterns."
            },
            {
                "label":  "Outcome",
                "text":  "Reduce ticket bouncing, backlog aging, manual triage effort, and inconsistent support responses."
            },
            {
                "label":  "How AI helps",
                "text":  "AI identifies duplicate incidents, recommends resolver groups, retrieves similar past resolutions, drafts support notes, and highlights SLA-risk tickets."
            },
            {
                "label":  "Governance",
                "text":  "AI remains assistive. Low-confidence routing, major incidents, and customer-facing responses stay under human review."
            }
        ],
        "useCase":  [
            {
                "text":  "AI-powered SAP AMS Control Tower: reduce ticket noise, route incidents right the first time, and accelerate resolution."
            },
            {
                "heading":  "Executive Summary",
                "items":  [
                              "Purpose: Use SAP-aware AI to classify, deduplicate, enrich, and route SAP support incidents based on module, process, impact, SLA risk, and historical resolution patterns.",
                              "Outcome: Reduce ticket bouncing, backlog aging, manual triage effort, and inconsistent support responses.",
                              "How AI helps: AI identifies duplicate incidents, recommends resolver groups, retrieves similar past resolutions, drafts support notes, and highlights SLA-risk tickets.",
                              "Governance: AI remains assistive. Low-confidence routing, major incidents, and customer-facing responses stay under human review."
                          ]
            }
        ],
        "workingExample":  [
                               {
                                   "html":  "\n\u003cp\u003eThe customer starts with One or two support towers with stable ticket history, resolver taxonomy, SLA rules, and approved knowledge sources. The service connects approved evidence sources, applies deterministic rules first, and uses AI for assisted recommendations with human review.\u003c/p\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDelivery lens\u003c/th\u003e\u003cth\u003eCustomer-ready view\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eRecommended first scope\u003c/td\u003e\u003ctd\u003eOne or two support towers with stable ticket history, resolver taxonomy, SLA rules, and approved knowledge sources.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eGovernance\u003c/td\u003e\u003ctd\u003eAI remains assistive. Resolver assignment, customer communication, major incidents, and knowledge publication stay under human review.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n                                  "
                               }
                           ],
        "whenToUse":  [
                          "One or two support towers with stable ticket history, resolver taxonomy, SLA rules, and approved knowledge sources.",
                          "Ticket history; work notes; resolution codes; resolver groups; SLA rules; knowledge articles; runbooks; module and landscape metadata.",
                          "SAP Cloud ALM; SAP BTP; SAP AI Core / generative AI hub; SAP Build Process Automation; optional Joule; ITSM and knowledge platforms.",
                          "AI remains assistive. Resolver assignment, customer communication, major incidents, and knowledge publication stay under human review."
                      ],
        "implementation":  [
                               "Confirm pilot support towers, user groups, and service decision owners.",
                               "Assess ticket history, SLA rules, resolver taxonomy, and knowledge maturity.",
                               "Define canonical ticket and support taxonomy.",
                               "Stand up SAP BTP application shell and security model.",
                               "Configure ITSM, SAP Cloud ALM, KB, and runbook connectors.",
                               "Implement deterministic severity, SLA, and routing rules first.",
                               "Add AI classification, duplicate detection, retrieval, and draft-response logic.",
                               "Build agent workbench and AMS control tower dashboard.",
                               "Validate recommendations against historical resolved tickets.",
                               "Run live pilot with human review and feedback capture."
                           ],
        "roadmapImage":  {
                             "src":  "assets/working-examples/ai-release-assurance/Implementation%20Roadmap_AI-Powered%20AMS%20Control%20Tower.png",
                             "alt":  "AI-Powered AMS Control Tower implementation roadmap",
                             "caption":  "AI-Powered AMS Control Tower implementation roadmap from the customer-ready solution design pack."
                         },
        "collapsibleSections":  [
                                    {
                                        "title":  "Business Problem",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eChallenge\u003c/th\u003e\u003cth\u003eWhat is happening\u003c/th\u003e\u003cth\u003eBusiness impact\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eUnstructured ticket intake\u003c/td\u003e\u003ctd\u003eIncident text, screenshots, business impact, and module details are captured inconsistently.\u003c/td\u003e\u003ctd\u003eSupport teams spend time clarifying basics before work can begin.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eMisrouting and ticket bouncing\u003c/td\u003e\u003ctd\u003eTickets move between towers because resolver ownership is unclear or classification is weak.\u003c/td\u003e\u003ctd\u003eFirst response slows down and SLA risk increases.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eDuplicate incidents\u003c/td\u003e\u003ctd\u003eRepeated symptoms are raised by multiple users or channels during the same issue window.\u003c/td\u003e\u003ctd\u003eBacklog appears larger than the real problem set.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKnowledge is hard to reuse\u003c/td\u003e\u003ctd\u003eUseful resolution details remain in old tickets, work notes, chat, or runbooks.\u003c/td\u003e\u003ctd\u003eSupport depends too heavily on experienced individuals.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSLA risk is reactive\u003c/td\u003e\u003ctd\u003eService managers see aging tickets, but not always which tickets are likely to breach.\u003c/td\u003e\u003ctd\u003eEscalation happens late.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eLimited pattern visibility\u003c/td\u003e\u003ctd\u003eRecurring defects, process hotspots, and automation candidates are not consistently surfaced.\u003c/td\u003e\u003ctd\u003eAMS improvements are harder to prioritize.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Solution Overview",
                                        "html":  "\u003ch3\u003eSolution Capabilities\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eCapability\u003c/th\u003e\u003cth\u003eWhat it does\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eIncident intake normalizer\u003c/td\u003e\u003ctd\u003eConverts incoming tickets into a consistent SAP support schema.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eClassification and routing engine\u003c/td\u003e\u003ctd\u003eIdentifies module, process, urgency, impact, and likely resolver team.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eDuplicate and pattern detector\u003c/td\u003e\u003ctd\u003eGroups similar incidents and highlights repeat issue clusters.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKnowledge retrieval layer\u003c/td\u003e\u003ctd\u003eFinds similar historical resolutions, runbooks, and approved knowledge articles.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI-assisted response drafting\u003c/td\u003e\u003ctd\u003eDrafts structured internal notes, customer updates, and next-step recommendations.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAMS control tower\u003c/td\u003e\u003ctd\u003eGives service managers a view of backlog health, SLA risk, misroutes, and recurring themes.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cp\u003eCustomer message: The control tower improves triage, knowledge reuse, and SLA visibility without replacing resolver accountability.\u003c/p\u003e\n\u003ch3\u003eWhat The Solution Delivers\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDeliverable\u003c/th\u003e\u003cth\u003eCustomer value\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP support triage view\u003c/td\u003e\u003ctd\u003eModule, process, urgency, impact, resolver, and confidence shown for each ticket.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eDuplicate incident clusters\u003c/td\u003e\u003ctd\u003eSimilar tickets grouped so teams can work the underlying issue rather than each symptom separately.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRecommended resolver routing\u003c/td\u003e\u003ctd\u003eSuggested support tower or resolver group with reason and confidence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResolution knowledge suggestions\u003c/td\u003e\u003ctd\u003eSimilar historical tickets, approved KB articles, and runbooks presented to the resolver.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eDraft response and work notes\u003c/td\u003e\u003ctd\u003eStructured internal and customer-facing draft text for human review.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eService manager dashboard\u003c/td\u003e\u003ctd\u003eSLA risk, backlog aging, misroute rate, repeat issue themes, and productivity indicators.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Design Dimensions",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDesign dimension\u003c/th\u003e\u003cth\u003eSolution detail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eBenefits\u003c/td\u003e\u003ctd\u003eImprove first response; reduce misrouting; lower backlog aging; increase knowledge reuse; strengthen SLA governance.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTarget customers\u003c/td\u003e\u003ctd\u003eCIO; AMS Lead; Service Delivery Manager; Support Tower Lead; Application Owner; Shared Services Leader.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProblem solved\u003c/td\u003e\u003ctd\u003eSAP support flow is slowed by fragmented ticket quality, inconsistent triage, and limited reuse of historical resolution knowledge.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP / technology tools\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM; SAP BTP; SAP AI Core / generative AI hub; SAP Build Process Automation; optional Joule; ITSM and knowledge platforms.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData required\u003c/td\u003e\u003ctd\u003eTicket history; work notes; resolution codes; resolver groups; SLA rules; knowledge articles; runbooks; module and landscape metadata.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI capability used\u003c/td\u003e\u003ctd\u003eTicket classification; duplicate detection; similarity retrieval; resolver recommendation; SLA-risk scoring; response summarization.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eInitial deployment focus\u003c/td\u003e\u003ctd\u003eOne or two support towers with clean historical ticket data and agreed resolver taxonomy.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTarget operating model\u003c/td\u003e\u003ctd\u003eReusable AMS intelligence layer with triage governance, knowledge feedback, service analytics, and continuous improvement backlog.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Architecture And Component Design",
                                        "html":  "\u003ch3\u003eArchitecture Summary\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eArchitecture logic\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1. Capture\u003c/td\u003e\u003ctd\u003eIngest incidents, work notes, operational alerts, KB articles, runbooks, and resolver metadata.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2. Normalize\u003c/td\u003e\u003ctd\u003eConvert ticket payloads into a common SAP support schema with module, process, impact, and ownership fields.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3. Classify\u003c/td\u003e\u003ctd\u003eApply deterministic rules and AI models to identify category, priority, duplicates, and probable resolver group.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4. Recommend\u003c/td\u003e\u003ctd\u003eRetrieve similar resolutions and propose next actions, draft notes, and routing decisions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5. Govern\u003c/td\u003e\u003ctd\u003eRoute low-confidence predictions, major incidents, and customer communication through human review.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cdiv class=\"working-example-gallery\" aria-label=\"AI-Powered AMS Control Tower reference architecture\"\u003e\n  \u003cfigure\u003e\n    \u003cimg src=\"assets/working-examples/ai-release-assurance/AI_Powered_AMS_Control_Tower.png\" alt=\"AI-Powered AMS Control Tower reference architecture\" onerror=\"handleMissingExampleImage(this)\" /\u003e\n    \u003cfigcaption\u003eAI-Powered AMS Control Tower reference architecture from the customer-ready solution design pack.\u003c/figcaption\u003e\n  \u003c/figure\u003e\n\u003c/div\u003e\n\u003ch3\u003eReference Architecture Alignment\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eArchitecture area\u003c/th\u003e\u003cth\u003eWhat the image should represent\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSource / Inputs\u003c/td\u003e\u003ctd\u003eITSM tickets; SAP Cloud ALM alerts and operations context; knowledge articles; runbooks; historical resolutions; SLA rules.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI \u0026amp; Orchestration\u003c/td\u003e\u003ctd\u003eAMS Triage and Knowledge Engine using SAP BTP app services, AI models, rules, and workflow controls.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eOutputs / Actions\u003c/td\u003e\u003ctd\u003eRouted tickets; duplicate clusters; resolution suggestions; draft responses; SLA-risk dashboard; improvement backlog.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePlatform / tool context\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM; SAP BTP; SAP AI Core / generative AI hub; SAP Build Process Automation; optional Joule; customer ITSM.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003ch3\u003eLogical Component Design\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eLayer\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003cth\u003eKey components\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eExperience Layer\u003c/td\u003e\u003ctd\u003eDecision view for service agents, tower leads, and service managers.\u003c/td\u003e\u003ctd\u003eTriage cockpit\u003cbr\u003e- Agent workbench\u003cbr\u003e- SLA-risk dashboard\u003cbr\u003e- Knowledge suggestions\u003cbr\u003e- Service manager reporting\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eApplication Layer\u003c/td\u003e\u003ctd\u003eCoordinates ticket enrichment, routing, and workflow.\u003c/td\u003e\u003ctd\u003eTicket intake service\u003cbr\u003e- Classification service\u003cbr\u003e- Duplicate detection\u003cbr\u003e- Resolver routing\u003cbr\u003e- Feedback capture\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI Layer\u003c/td\u003e\u003ctd\u003eSupports classification, retrieval, summarization, and pattern discovery.\u003c/td\u003e\u003ctd\u003eModule classifier\u003cbr\u003e- Similar-ticket retrieval\u003cbr\u003e- Resolution draft generator\u003cbr\u003e- SLA-risk scoring\u003cbr\u003e- Pattern mining\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData Layer\u003c/td\u003e\u003ctd\u003eMaintains connected support evidence and knowledge context.\u003c/td\u003e\u003ctd\u003eTicket history\u003cbr\u003e- Work notes\u003cbr\u003e- Resolver taxonomy\u003cbr\u003e- Knowledge index\u003cbr\u003e- SLA rules\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIntegration Layer\u003c/td\u003e\u003ctd\u003eConnects support, operations, and knowledge sources.\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM\u003cbr\u003e- ITSM platform\u003cbr\u003e- Knowledge base\u003cbr\u003e- Monitoring tools\u003cbr\u003e- Collaboration feeds\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eGovernance Layer\u003c/td\u003e\u003ctd\u003eControls routing trust, communication quality, and auditability.\u003c/td\u003e\u003ctd\u003eRBAC\u003cbr\u003e- Masking\u003cbr\u003e- Confidence thresholds\u003cbr\u003e- Approval workflow\u003cbr\u003e- Audit trail\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "SAP Capability Alignment",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eSAP capability\u003c/th\u003e\u003cth\u003eRole in solution\u003c/th\u003e\u003cth\u003eCustomer validation needed\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Cloud ALM\u003c/td\u003e\u003ctd\u003eOperations and lifecycle context for SAP services, monitoring, alerts, and service reporting.\u003c/td\u003e\u003ctd\u003eConfirm tenant scope, operations usage, data availability, API access, and linkage to ITSM.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP BTP / CAP\u003c/td\u003e\u003ctd\u003eApplication foundation for the AMS control tower, APIs, persistence, and extension services.\u003c/td\u003e\u003ctd\u003eConfirm BTP runtime, identity model, destinations, network path, and persistence choice.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP AI Core / generative AI hub\u003c/td\u003e\u003ctd\u003eGoverned AI access for ticket classification, summarization, retrieval support, and explanation.\u003c/td\u003e\u003ctd\u003eConfirm AI entitlement, model policy, data residency, prompt logging, and approved use cases.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP AI Core Prompt Registry\u003c/td\u003e\u003ctd\u003eGoverned prompt lifecycle for response drafting, resolution summarization, and service-manager reporting.\u003c/td\u003e\u003ctd\u003eConfirm ownership, versioning, review cadence, and promotion path for prompts.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Build Process Automation\u003c/td\u003e\u003ctd\u003eOptional workflow for low-confidence routing, major-incident review, and knowledge-article approval.\u003c/td\u003e\u003ctd\u003eConfirm whether routing and approvals sit in workflow, ITSM, or existing AMS process.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Joule\u003c/td\u003e\u003ctd\u003eOptional conversational entry point for service managers and support agents.\u003c/td\u003e\u003ctd\u003eConfirm availability, target personas, and whether dashboard remains the primary operating view.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eCustomer ITSM platform\u003c/td\u003e\u003ctd\u003eSystem of record for tickets, assignments, work notes, SLA status, and closure outcomes.\u003c/td\u003e\u003ctd\u003eConfirm API access, data quality, field mapping, and write-back rules.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "AI Capability Design",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eAI capability\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003cth\u003eGuardrail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eTicket classification\u003c/td\u003e\u003ctd\u003eIdentify SAP module, business process, symptom type, impact, and urgency.\u003c/td\u003e\u003ctd\u003eShow confidence and allow correction by support agent.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eDuplicate detection\u003c/td\u003e\u003ctd\u003eGroup similar incidents across users, channels, and time windows.\u003c/td\u003e\u003ctd\u003eAvoid automatic closure; route clusters for resolver validation.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKnowledge retrieval\u003c/td\u003e\u003ctd\u003eFind similar past incidents, KB articles, and runbook steps.\u003c/td\u003e\u003ctd\u003eUse approved sources and display evidence behind suggestions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResolver recommendation\u003c/td\u003e\u003ctd\u003eSuggest support tower or resolver group.\u003c/td\u003e\u003ctd\u003eLow-confidence suggestions route to triage lead.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSLA-risk scoring\u003c/td\u003e\u003ctd\u003eHighlight tickets likely to breach based on age, category, impact, and historical patterns.\u003c/td\u003e\u003ctd\u003eService manager reviews escalation action.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResponse drafting\u003c/td\u003e\u003ctd\u003eDraft customer updates and internal notes.\u003c/td\u003e\u003ctd\u003eHuman review required before customer communication.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePattern mining\u003c/td\u003e\u003ctd\u003eIdentify recurring themes, knowledge gaps, automation candidates, and training needs.\u003c/td\u003e\u003ctd\u003eReview trends in service governance cadence.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Governance And Human Review Model",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eGovernance area\u003c/th\u003e\u003cth\u003eOwner\u003c/th\u003e\u003cth\u003eDecision / control\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eTriage quality\u003c/td\u003e\u003ctd\u003eAMS Triage Lead\u003c/td\u003e\u003ctd\u003eReviews low-confidence classification and routing.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eCustomer communication\u003c/td\u003e\u003ctd\u003eResolver / Service Manager\u003c/td\u003e\u003ctd\u003eApproves AI-drafted updates before sending.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eMajor incidents\u003c/td\u003e\u003ctd\u003eMajor Incident Manager\u003c/td\u003e\u003ctd\u003eControls escalation, communication cadence, and closure.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKnowledge approval\u003c/td\u003e\u003ctd\u003eKnowledge Owner\u003c/td\u003e\u003ctd\u003eApproves new or changed knowledge articles.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSLA governance\u003c/td\u003e\u003ctd\u003eService Delivery Manager\u003c/td\u003e\u003ctd\u003eReviews breach-risk recommendations and escalations.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI controls\u003c/td\u003e\u003ctd\u003eAI / Platform Owner\u003c/td\u003e\u003ctd\u003eManages prompt versions, model versions, thresholds, and audit evidence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eFeedback loop\u003c/td\u003e\u003ctd\u003eTower Leads\u003c/td\u003e\u003ctd\u003eCorrect classification, resolver, and resolution suggestions to improve future recommendations.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Implementation Roadmap Detail",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStage\u003c/th\u003e\u003cth\u003eFocus\u003c/th\u003e\u003cth\u003eOutput\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1. Discovery and Support Baseline\u003c/td\u003e\u003ctd\u003eConfirm towers, SLA model, ticket sources, knowledge quality, and resolver ownership.\u003c/td\u003e\u003ctd\u003ePilot scope and service-readiness view.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2. Foundation Build\u003c/td\u003e\u003ctd\u003eCreate BTP shell, ticket model, access controls, and source connectors.\u003c/td\u003e\u003ctd\u003eWorking support-data foundation.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3. Triage Intelligence\u003c/td\u003e\u003ctd\u003eConfigure rules, classifiers, duplicate detection, retrieval, and SLA-risk scoring.\u003c/td\u003e\u003ctd\u003eExplainable AMS recommendation engine.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4. Live Support Pilot\u003c/td\u003e\u003ctd\u003eRun in one support flow with agent and service-manager review.\u003c/td\u003e\u003ctd\u003eValidated triage and knowledge-assist outcomes.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5. Service Maturity\u003c/td\u003e\u003ctd\u003eExpand towers, improve knowledge governance, and institutionalize service analytics.\u003c/td\u003e\u003ctd\u003eRepeatable AMS control tower operating model.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cp\u003eValidation principle: Use historical or rehearsal data first to calibrate scoring and recommendations before relying on the solution in a live operating window.\u003c/p\u003e"
                                    },
                                    {
                                        "title":  "Data Foundation Required",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eData area\u003c/th\u003e\u003cth\u003eWhy it matters\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eTicket history\u003c/td\u003e\u003ctd\u003eTrains and validates classification, duplicate, and resolver recommendations.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWork notes and resolutions\u003c/td\u003e\u003ctd\u003eFeeds similar-case retrieval and draft resolution guidance.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResolver taxonomy\u003c/td\u003e\u003ctd\u003eDefines support towers, queues, owners, and escalation paths.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSLA rules\u003c/td\u003e\u003ctd\u003eSupports breach-risk scoring and service manager visibility.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKnowledge base and runbooks\u003c/td\u003e\u003ctd\u003eProvides governed sources for recommended actions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eOperations signals\u003c/td\u003e\u003ctd\u003eAdds system health and alert context for incident triage.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Non-Functional Requirements",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eArea\u003c/th\u003e\u003cth\u003eRequirement\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSecurity\u003c/td\u003e\u003ctd\u003eRBAC; least privilege; secure destinations; masking for personal and sensitive ticket content.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAuditability\u003c/td\u003e\u003ctd\u003eLog classification, routing suggestion, draft response, source evidence, override, and approver.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePerformance\u003c/td\u003e\u003ctd\u003eNear-real-time ingestion for active incident queues; batch analytics for trend reporting.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResilience\u003c/td\u003e\u003ctd\u003eRetry logic, connector monitoring, and fallback to normal ITSM process if AI service is unavailable.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eModel governance\u003c/td\u003e\u003ctd\u003eConfidence thresholds, prompt templates, versioning, sampling, and periodic quality review.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKnowledge governance\u003c/td\u003e\u003ctd\u003eOnly approved knowledge sources should be used for customer-facing recommendations.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExplainability\u003c/td\u003e\u003ctd\u003eEvery routing and response suggestion should show reason, evidence, and confidence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExtensibility\u003c/td\u003e\u003ctd\u003eModular connectors for ITSM, SAP Cloud ALM, KB platforms, monitoring tools, and collaboration feeds.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Suggested Build Stack",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDomain\u003c/th\u003e\u003cth\u003ePreferred choice\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eApp / orchestration\u003c/td\u003e\u003ctd\u003eSAP BTP with CAP\u003c/td\u003e\u003ctd\u003eAPIs, orchestration, persistence, and control tower services.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI runtime\u003c/td\u003e\u003ctd\u003eSAP AI Core / generative AI hub\u003c/td\u003e\u003ctd\u003eGoverned classification, summarization, retrieval support, and prompt lifecycle.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP operations context\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM\u003c/td\u003e\u003ctd\u003ePreferred SAP-native operations and service context where available.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWorkflow\u003c/td\u003e\u003ctd\u003eSAP Build Process Automation or existing ITSM workflow\u003c/td\u003e\u003ctd\u003eRouting review, knowledge approval, and major-incident controls.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExperience\u003c/td\u003e\u003ctd\u003eFiori-style web UI; optional Joule interaction\u003c/td\u003e\u003ctd\u003eDashboard and agent workbench remain primary; Joule can support Q\u0026amp;A.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKnowledge layer\u003c/td\u003e\u003ctd\u003eApproved KB, runbooks, and historical tickets\u003c/td\u003e\u003ctd\u003eUsed for retrieval and recommendation evidence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAnalytics\u003c/td\u003e\u003ctd\u003eSAP HANA Cloud, Datasphere, or BTP persistence\u003c/td\u003e\u003ctd\u003eSupport trend reporting, SLA risk, and service improvement.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExternal integration\u003c/td\u003e\u003ctd\u003eServiceNow, Jira Service Management, email/chat, monitoring tools\u003c/td\u003e\u003ctd\u003eIntegrate to the customer support ecosystem.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Cloud ALM Export Package",
                                        "exports":  [
                                                        "requirement",
                                                        "user-stories",
                                                        "test-cases"
                                                    ],
                                        "html":  "\u003cp\u003eUse these exports to seed the implementation backlog, user stories, and validation scripts for this offering.\u003c/p\u003e\u003cdiv class=\"detail-table-wrap\"\u003e\u003ctable class=\"detail-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eExport\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eRequirement\u003c/td\u003e\u003ctd\u003eCreates the parent Cloud ALM requirement for the service offering.\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eUser stories\u003c/td\u003e\u003ctd\u003eCreates delivery-ready stories based on customer-ready deliverables.\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eTest cases\u003c/td\u003e\u003ctd\u003eCreates validation scripts aligned to the ten-step implementation plan.\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Customer Readiness Checks",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eReadiness area\u003c/th\u003e\u003cth\u003eWhat should be confirmed\u003c/th\u003e\u003cth\u003eAction before pilot\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eTicket taxonomy\u003c/td\u003e\u003ctd\u003eSupport towers, queues, categories, and resolver groups are agreed.\u003c/td\u003e\u003ctd\u003eDefine a minimum resolver taxonomy for the pilot.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eHistorical ticket quality\u003c/td\u003e\u003ctd\u003eResolved tickets include usable descriptions, categories, work notes, and closure codes.\u003c/td\u003e\u003ctd\u003eClean a representative sample before model calibration.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKnowledge maturity\u003c/td\u003e\u003ctd\u003eKB articles and runbooks are approved, current, and owned.\u003c/td\u003e\u003ctd\u003eAssign knowledge owners and approval process.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSLA model\u003c/td\u003e\u003ctd\u003eSLA targets, priority rules, and escalation paths are explicit.\u003c/td\u003e\u003ctd\u003eNormalize SLA rules for scoring and reporting.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData protection\u003c/td\u003e\u003ctd\u003ePersonal data and sensitive incident text can be masked.\u003c/td\u003e\u003ctd\u003eDefine masking and retention rules before AI processing.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eITSM integration\u003c/td\u003e\u003ctd\u003eRead/write access and workflow boundaries are clear.\u003c/td\u003e\u003ctd\u003eConfirm which actions are recommendations versus automated updates.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eHuman review path\u003c/td\u003e\u003ctd\u003eLow-confidence routing and customer communication have owners.\u003c/td\u003e\u003ctd\u003eAgree review rules before live pilot.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Data And Integration Detail",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eData object\u003c/th\u003e\u003cth\u003eSuggested minimum fields\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eTicket\u003c/td\u003e\u003ctd\u003eTicket ID; title; description; priority; status; channel; requester; assignment group.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWork note\u003c/td\u003e\u003ctd\u003eTicket ID; note type; timestamp; author role; action taken; customer-visible flag.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResolution\u003c/td\u003e\u003ctd\u003eClosure code; root cause; fix applied; related KB; time to resolve.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKnowledge article\u003c/td\u003e\u003ctd\u003eArticle ID; title; product/module; owner; approval status; last reviewed.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResolver group\u003c/td\u003e\u003ctd\u003eQueue; module; support level; owner; escalation path.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSLA record\u003c/td\u003e\u003ctd\u003ePriority; target; elapsed time; breach flag; escalation status.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRecommendation\u003c/td\u003e\u003ctd\u003eClassification; route; confidence; reason; evidence; override.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Next Steps And Sources",
                                        "html":  "\u003ch3\u003eRecommended Next Steps\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eAction\u003c/th\u003e\u003cth\u003eOutput\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1\u003c/td\u003e\u003ctd\u003eSelect one or two AMS towers for the first pilot.\u003c/td\u003e\u003ctd\u003ePilot scope agreed.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2\u003c/td\u003e\u003ctd\u003eExtract representative ticket, knowledge, and SLA data.\u003c/td\u003e\u003ctd\u003eBaseline data pack.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3\u003c/td\u003e\u003ctd\u003eConfirm resolver taxonomy and routing rules.\u003c/td\u003e\u003ctd\u003eExplainable triage baseline.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4\u003c/td\u003e\u003ctd\u003eValidate duplicate, resolver, and response recommendations on historical tickets.\u003c/td\u003e\u003ctd\u003eCalibrated recommendation quality.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003eRun a live pilot with agent and service-manager review.\u003c/td\u003e\u003ctd\u003eMeasured improvement and scale decision.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    }
                                ],
        "cloudAlm":  {
                         "tags":  [
                                      "AI",
                                      "AI-Powered AMS Control Tower",
                                      "SAP BTP",
                                      "SAP Cloud ALM"
                                  ],
                         "businessProcess":  "AMS / IT Service Management / Application Operations",
                         "workstream":  "AI-Powered AMS Control Tower",
                         "requirement":  {
                                             "externalId":  "REQ-AMS-001",
                                             "title":  "AI-Powered AMS Control Tower",
                                             "description":  "\u003cp\u003eUse SAP-module-aware AI to triage, deduplicate, route, and enrich SAP support incidents.\u003c/p\u003e\u003ch2\u003eProblem Solved\u003c/h2\u003e\u003cp\u003eSAP support flow is slowed by fragmented ticket quality, inconsistent triage, and limited reuse of historical resolution knowledge.\u003c/p\u003e\u003ch2\u003eData Required\u003c/h2\u003e\u003cp\u003eTicket history; work notes; resolution codes; resolver groups; SLA rules; knowledge articles; runbooks; module and landscape metadata.\u003c/p\u003e",
                                             "status":  "Not Started",
                                             "priority":  "High",
                                             "owner":  "",
                                             "source":  "Internal",
                                             "tags":  "AI; AI-Powered AMS Control Tower; SAP BTP; SAP Cloud ALM",
                                             "plannedRelease":  "",
                                             "businessProcess":  "AMS / IT Service Management / Application Operations"
                                         },
                         "userStories":  [
                                             {
                                                 "externalId":  "US-AMS-001",
                                                 "title":  "US-AMS-001 - SAP support triage view",
                                                 "persona":  "an implementation owner",
                                                 "want":  "SAP support triage view",
                                                 "soThat":  "Improve first response; reduce misrouting; lower backlog aging; increase knowledge reuse; strengthen SLA governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Module, process, urgency, impact, resolver, and confidence shown for each ticket.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-AMS-002",
                                                 "title":  "US-AMS-002 - Duplicate incident clusters",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Duplicate incident clusters",
                                                 "soThat":  "Improve first response; reduce misrouting; lower backlog aging; increase knowledge reuse; strengthen SLA governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Similar tickets grouped so teams can work the underlying issue rather than each symptom separately.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-AMS-003",
                                                 "title":  "US-AMS-003 - Recommended resolver routing",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Recommended resolver routing",
                                                 "soThat":  "Improve first response; reduce misrouting; lower backlog aging; increase knowledge reuse; strengthen SLA governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Suggested support tower or resolver group with reason and confidence.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-AMS-004",
                                                 "title":  "US-AMS-004 - Resolution knowledge suggestions",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Resolution knowledge suggestions",
                                                 "soThat":  "Improve first response; reduce misrouting; lower backlog aging; increase knowledge reuse; strengthen SLA governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Similar historical tickets, approved KB articles, and runbooks presented to the resolver.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-AMS-005",
                                                 "title":  "US-AMS-005 - Draft response and work notes",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Draft response and work notes",
                                                 "soThat":  "Improve first response; reduce misrouting; lower backlog aging; increase knowledge reuse; strengthen SLA governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Structured internal and customer-facing draft text for human review.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-AMS-006",
                                                 "title":  "US-AMS-006 - Service manager dashboard",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Service manager dashboard",
                                                 "soThat":  "Improve first response; reduce misrouting; lower backlog aging; increase knowledge reuse; strengthen SLA governance.",
                                                 "acceptanceCriteria":  [
                                                                            "SLA risk, backlog aging, misroute rate, repeat issue themes, and productivity indicators.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             }
                                         ],
                         "testCases":  [
                                           {
                                               "externalId":  "TC-AMS-001",
                                               "testCaseName":  "TC-AMS-001 - Validate Build Step 1",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI-Powered AMS Control Tower",
                                               "actionTitle":  "Confirm pilot support towers, user groups, and service decision owners.",
                                               "instructions":  [
                                                                    "Confirm pilot support towers, user groups, and service decision owners.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Clear AMS pilot boundary. Evidence is captured for AI-Powered AMS Control Tower."
                                           },
                                           {
                                               "externalId":  "TC-AMS-002",
                                               "testCaseName":  "TC-AMS-002 - Validate Build Step 2",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI-Powered AMS Control Tower",
                                               "actionTitle":  "Assess ticket history, SLA rules, resolver taxonomy, and knowledge maturity.",
                                               "instructions":  [
                                                                    "Assess ticket history, SLA rules, resolver taxonomy, and knowledge maturity.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Known readiness gaps. Evidence is captured for AI-Powered AMS Control Tower."
                                           },
                                           {
                                               "externalId":  "TC-AMS-003",
                                               "testCaseName":  "TC-AMS-003 - Validate Build Step 3",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI-Powered AMS Control Tower",
                                               "actionTitle":  "Define canonical ticket and support taxonomy.",
                                               "instructions":  [
                                                                    "Define canonical ticket and support taxonomy.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Common support data structure. Evidence is captured for AI-Powered AMS Control Tower."
                                           },
                                           {
                                               "externalId":  "TC-AMS-004",
                                               "testCaseName":  "TC-AMS-004 - Validate Build Step 4",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI-Powered AMS Control Tower",
                                               "actionTitle":  "Stand up SAP BTP application shell and security model.",
                                               "instructions":  [
                                                                    "Stand up SAP BTP application shell and security model.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Secure solution foundation. Evidence is captured for AI-Powered AMS Control Tower."
                                           },
                                           {
                                               "externalId":  "TC-AMS-005",
                                               "testCaseName":  "TC-AMS-005 - Validate Build Step 5",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI-Powered AMS Control Tower",
                                               "actionTitle":  "Configure ITSM, SAP Cloud ALM, KB, and runbook connectors.",
                                               "instructions":  [
                                                                    "Configure ITSM, SAP Cloud ALM, KB, and runbook connectors.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Connected support evidence. Evidence is captured for AI-Powered AMS Control Tower."
                                           },
                                           {
                                               "externalId":  "TC-AMS-006",
                                               "testCaseName":  "TC-AMS-006 - Validate Build Step 6",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI-Powered AMS Control Tower",
                                               "actionTitle":  "Implement deterministic severity, SLA, and routing rules first.",
                                               "instructions":  [
                                                                    "Implement deterministic severity, SLA, and routing rules first.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Explainable triage baseline. Evidence is captured for AI-Powered AMS Control Tower."
                                           },
                                           {
                                               "externalId":  "TC-AMS-007",
                                               "testCaseName":  "TC-AMS-007 - Validate Build Step 7",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI-Powered AMS Control Tower",
                                               "actionTitle":  "Add AI classification, duplicate detection, retrieval, and draft-response logic.",
                                               "instructions":  [
                                                                    "Add AI classification, duplicate detection, retrieval, and draft-response logic.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Smarter support recommendations. Evidence is captured for AI-Powered AMS Control Tower."
                                           },
                                           {
                                               "externalId":  "TC-AMS-008",
                                               "testCaseName":  "TC-AMS-008 - Validate Build Step 8",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI-Powered AMS Control Tower",
                                               "actionTitle":  "Build agent workbench and AMS control tower dashboard.",
                                               "instructions":  [
                                                                    "Build agent workbench and AMS control tower dashboard.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Operational view for service teams. Evidence is captured for AI-Powered AMS Control Tower."
                                           },
                                           {
                                               "externalId":  "TC-AMS-009",
                                               "testCaseName":  "TC-AMS-009 - Validate Build Step 9",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI-Powered AMS Control Tower",
                                               "actionTitle":  "Validate recommendations against historical resolved tickets.",
                                               "instructions":  [
                                                                    "Validate recommendations against historical resolved tickets.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Calibrated routing and knowledge suggestions. Evidence is captured for AI-Powered AMS Control Tower."
                                           },
                                           {
                                               "externalId":  "TC-AMS-010",
                                               "testCaseName":  "TC-AMS-010 - Validate Build Step 10",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI-Powered AMS Control Tower",
                                               "actionTitle":  "Run live pilot with human review and feedback capture.",
                                               "instructions":  [
                                                                    "Run live pilot with human review and feedback capture.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Controlled adoption before scale. Evidence is captured for AI-Powered AMS Control Tower."
                                           }
                                       ]
                     },
        "sources":  [
                        {
                            "label":  "Internal source document: AI_Powered_AMS_Control_Tower_Customer_Ready_Solution_Design_No_Images.md",
                            "note":  "Customer-ready AI-Powered AMS Control Tower solution design pack from the Downloads folder.",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Documentation repository pending",
        "nextStep":  "Select one or two AMS towers for the first pilot. Extract representative ticket, knowledge, and SLA data. Confirm resolver taxonomy and routing rules. Validate duplicate, resolver, and response recommendations on historical tickets. Run a live pilot with agent and service-manager review."
    },
    {
        "id":  "ai-hypercare-stabilization-command-center",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "AI Hypercare Stabilization Command Center",
        "detailAliases":  [
                              "ai-hypercare-stabilization-command-center-side",
                              "ai-hypercare-command-center"
                          ],
        "status":  "Customer accelerator",
        "pattern":  "AI",
        "category":  "AI",
        "tagLabel":  "AI",
        "description":  "Post-go-live teams struggle to convert scattered incidents, alerts, and meeting actions into a reliable stabilization plan.",
        "function":  "Deliver AI Hypercare Stabilization Command Center using this customer-ready approach: Connect incidents, alerts, meeting actions, process context, and ownership into a command-center operating view while keeping governance human-led where required.",
        "summary":  "AI-powered SAP hypercare: turn go-live noise into prioritized actions, root-cause themes, and faster stabilization.",
        "executiveSummary":  [
            {
                "label":  "Purpose",
                "text":  "Use AI to consolidate incidents, monitoring alerts, war-room notes, business feedback, and defect signals into one stabilization command center."
            },
            {
                "label":  "Outcome",
                "text":  "Reduce war-room noise, identify systemic issues earlier, focus teams on the highest-impact actions, and create a smoother transition to steady-state support."
            },
            {
                "label":  "How AI helps",
                "text":  "AI clusters related incidents, detects recurring themes, maps issues to impacted processes, summarizes daily status, and prioritizes stabilization actions."
            },
            {
                "label":  "Governance",
                "text":  "AI remains assistive. Executive reporting, severity changes, root-cause conclusions, and AMS handover decisions stay under human review."
            }
        ],
        "useCase":  [
            {
                "text":  "AI-powered SAP hypercare: turn go-live noise into prioritized actions, root-cause themes, and faster stabilization."
            },
            {
                "heading":  "Executive Summary",
                "items":  [
                              "Purpose: Use AI to consolidate incidents, monitoring alerts, war-room notes, business feedback, and defect signals into one stabilization command center.",
                              "Outcome: Reduce war-room noise, identify systemic issues earlier, focus teams on the highest-impact actions, and create a smoother transition to steady-state support.",
                              "How AI helps: AI clusters related incidents, detects recurring themes, maps issues to impacted processes, summarizes daily status, and prioritizes stabilization actions.",
                              "Governance: AI remains assistive. Executive reporting, severity changes, root-cause conclusions, and AMS handover decisions stay under human review."
                          ]
            }
        ],
        "workingExample":  [
                               {
                                   "html":  "\n\u003cp\u003eThe customer starts with One go-live wave, defined hypercare window, agreed process taxonomy, and daily command-center cadence.. The service connects approved evidence sources, applies deterministic rules first, and uses AI for assisted recommendations with human review.\u003c/p\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDelivery lens\u003c/th\u003e\u003cth\u003eCustomer-ready view\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eRecommended first scope\u003c/td\u003e\u003ctd\u003eOne go-live wave, defined hypercare window, agreed process taxonomy, and daily command-center cadence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eGovernance\u003c/td\u003e\u003ctd\u003eAI supports clustering, summaries, and action suggestions. Incident ownership, escalation, and exit decisions remain human-led.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n                                  "
                               }
                           ],
        "whenToUse":  [
                          "One go-live wave, defined hypercare window, agreed process taxonomy, and daily command-center cadence.",
                          "Incidents; alerts; monitoring signals; war-room actions; meeting notes; process catalog; ownership matrix; KPI baseline; exit criteria.",
                          "SAP Cloud ALM; SAP BTP; SAP AI Core / generative AI hub; SAP Build Process Automation; optional Signavio; ITSM and collaboration tools.",
                          "AI supports clustering, summaries, and action suggestions. Incident ownership, escalation, and exit decisions remain human-led."
                      ],
        "implementation":  [
                               "Confirm go-live scope, hypercare window, roles, and daily governance cadence.",
                               "Define hypercare taxonomy for training, data, config, integration, security, performance, and defects.",
                               "Assess incidents, alerts, war-room notes, KPI baseline, and ownership data.",
                               "Stand up SAP BTP stabilization mart and access model.",
                               "Configure SAP Cloud ALM, ITSM, monitoring, and action-log connectors.",
                               "Implement deterministic severity, process, owner, and escalation rules first.",
                               "Add AI clustering, theme extraction, summary, and action-suggestion logic.",
                               "Build daily dashboard, sponsor pack, heatmap, and action tracker.",
                               "Validate using dress rehearsal, mock cutover, or recent historical issue data.",
                               "Run live hypercare with daily human review and AMS handover tracking."
                           ],
        "roadmapImage":  {
                             "src":  "assets/working-examples/ai-release-assurance/Implementation%20Roadmap_AI%20Hypercare%20Stabilization%20Command%20Center.png",
                             "alt":  "AI Hypercare Stabilization Command Center implementation roadmap",
                             "caption":  "AI Hypercare Stabilization Command Center implementation roadmap from the customer-ready solution design pack."
                         },
        "collapsibleSections":  [
                                    {
                                        "title":  "Business Problem",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eChallenge\u003c/th\u003e\u003cth\u003eWhat is happening\u003c/th\u003e\u003cth\u003eBusiness impact\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eHigh issue volume after go-live\u003c/td\u003e\u003ctd\u003eUsers, super users, and support teams raise issues across multiple channels.\u003c/td\u003e\u003ctd\u003eThe team struggles to separate genuine defects from training, data, and process adoption issues.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSymptoms hide systemic causes\u003c/td\u003e\u003ctd\u003eMany tickets describe symptoms rather than the underlying pattern.\u003c/td\u003e\u003ctd\u003eRoot-cause actions are delayed.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWar-room reporting is manual\u003c/td\u003e\u003ctd\u003eDaily packs are assembled from tickets, spreadsheets, chat, and meeting notes.\u003c/td\u003e\u003ctd\u003eSponsors receive inconsistent status views.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eOwnership is fragmented\u003c/td\u003e\u003ctd\u003eBusiness, SI, AMS, technical, data, and security owners may all be involved.\u003c/td\u003e\u003ctd\u003eActions age without clear accountability.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExit criteria are unclear\u003c/td\u003e\u003ctd\u003eTeams may continue hypercare because volume exists, not because risk is understood.\u003c/td\u003e\u003ctd\u003eTransition to AMS becomes subjective.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eHandover backlog is weak\u003c/td\u003e\u003ctd\u003eRecurring fixes and knowledge gaps are not packaged cleanly for AMS.\u003c/td\u003e\u003ctd\u003eStabilization learning is lost.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Solution Overview",
                                        "html":  "\u003ch3\u003eSolution Capabilities\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eCapability\u003c/th\u003e\u003cth\u003eWhat it does\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eHypercare data hub\u003c/td\u003e\u003ctd\u003eCollects incidents, alerts, actions, notes, KPI snapshots, and process ownership into one stabilization view.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIssue clustering engine\u003c/td\u003e\u003ctd\u003eGroups related issues by process, role, location, module, root-cause theme, and severity.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eDaily stabilization pack\u003c/td\u003e\u003ctd\u003eProduces daily view of critical issues, themes, actions, owners, blockers, and exit indicators.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProcess impact heatmap\u003c/td\u003e\u003ctd\u003eShows which processes, sites, roles, and user groups are most affected.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAction and ownership control\u003c/td\u003e\u003ctd\u003eTracks accountable owners, due dates, aging, and unresolved blockers.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAMS transition pack\u003c/td\u003e\u003ctd\u003eConverts remaining themes into knowledge updates, backlog items, and support handover actions.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cp\u003eCustomer message: The command center helps focus daily stabilization decisions without replacing business process ownership or hypercare governance.\u003c/p\u003e\n\u003ch3\u003eWhat The Solution Delivers\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDeliverable\u003c/th\u003e\u003cth\u003eCustomer value\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eDaily stabilization dashboard\u003c/td\u003e\u003ctd\u003eOpen issues, new volume, resolved volume, critical blockers, aging, and process impact.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI-assisted issue clusters\u003c/td\u003e\u003ctd\u003eRelated tickets and symptoms grouped into themes for faster root-cause action.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProcess and role heatmap\u003c/td\u003e\u003ctd\u003eAffected business processes, roles, sites, and teams shown in one view.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWar-room action tracker\u003c/td\u003e\u003ctd\u003eActions, owners, due dates, blockers, and aging visible for daily governance.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSponsor-ready daily pack\u003c/td\u003e\u003ctd\u003eClear summary of progress, risk, decisions required, and next-day focus.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAMS transition backlog\u003c/td\u003e\u003ctd\u003eUnresolved recurring themes, runbook needs, knowledge gaps, and support handover items.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Design Dimensions",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDesign dimension\u003c/th\u003e\u003cth\u003eSolution detail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eBenefits\u003c/td\u003e\u003ctd\u003eAccelerate stabilization; reduce war-room noise; improve sponsor transparency; strengthen AMS handover; surface systemic causes earlier.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTarget customers\u003c/td\u003e\u003ctd\u003eProgram Sponsor; CIO; PMO Lead; Hypercare Lead; Business Process Owner; AMS Transition Lead; SI Delivery Lead.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProblem solved\u003c/td\u003e\u003ctd\u003ePost-go-live teams struggle to convert scattered incidents, alerts, and meeting actions into a reliable stabilization plan.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP / technology tools\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM; SAP BTP; SAP AI Core / generative AI hub; SAP Build Process Automation; optional Signavio; ITSM and collaboration tools.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData required\u003c/td\u003e\u003ctd\u003eIncidents; alerts; monitoring signals; war-room actions; meeting notes; process catalog; ownership matrix; KPI baseline; exit criteria.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI capability used\u003c/td\u003e\u003ctd\u003eIssue clustering; theme extraction; probable root-cause grouping; daily summarization; action prioritization; transition-report generation.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eInitial deployment focus\u003c/td\u003e\u003ctd\u003eOne go-live wave with daily operating cadence and agreed stabilization KPIs.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTarget operating model\u003c/td\u003e\u003ctd\u003eReusable hypercare command-center playbook with dashboards, daily packs, issue taxonomy, and AMS transition artefacts.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Architecture And Component Design",
                                        "html":  "\u003ch3\u003eArchitecture Summary\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eArchitecture logic\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1. Capture\u003c/td\u003e\u003ctd\u003eCollect incidents, alerts, operations metrics, meeting notes, actions, and process ownership.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2. Normalize\u003c/td\u003e\u003ctd\u003eClassify each item by process, module, role, site, severity, owner, and root-cause category.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3. Cluster\u003c/td\u003e\u003ctd\u003eUse rules and AI to group related symptoms and identify systemic themes.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4. Operate\u003c/td\u003e\u003ctd\u003eGenerate daily dashboard, sponsor pack, action list, and risk/exit view.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5. Transition\u003c/td\u003e\u003ctd\u003eMove remaining issues, knowledge gaps, and recurring patterns into AMS backlog.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cdiv class=\"working-example-gallery\" aria-label=\"AI Hypercare Stabilization Command Center reference architecture\"\u003e\n  \u003cfigure\u003e\n    \u003cimg src=\"assets/working-examples/ai-release-assurance/AI_Hypercare_Stabilization_Command_Center.png\" alt=\"AI Hypercare Stabilization Command Center reference architecture\" onerror=\"handleMissingExampleImage(this)\" /\u003e\n    \u003cfigcaption\u003eAI Hypercare Stabilization Command Center reference architecture from the customer-ready solution design pack.\u003c/figcaption\u003e\n  \u003c/figure\u003e\n\u003c/div\u003e\n\u003ch3\u003eReference Architecture Alignment\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eArchitecture area\u003c/th\u003e\u003cth\u003eWhat the image should represent\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSource / Inputs\u003c/td\u003e\u003ctd\u003eIncidents; alerts; monitoring signals; war-room notes; action logs; process catalog; ownership matrix; go-live KPIs.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI \u0026amp; Orchestration\u003c/td\u003e\u003ctd\u003eStabilization Intelligence Engine using SAP BTP app services, AI clustering, rules, and daily workflow.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eOutputs / Actions\u003c/td\u003e\u003ctd\u003eDaily stabilization pack; process heatmap; root-cause themes; action tracker; AMS transition backlog.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePlatform / tool context\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM; SAP BTP; SAP AI Core / generative AI hub; SAP Build Process Automation; optional Signavio and ITSM.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003ch3\u003eLogical Component Design\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eLayer\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003cth\u003eKey components\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eExperience Layer\u003c/td\u003e\u003ctd\u003eCommand-center views for hypercare, sponsors, and process owners.\u003c/td\u003e\u003ctd\u003eDaily dashboard\u003cbr\u003e- Sponsor pack\u003cbr\u003e- Process heatmap\u003cbr\u003e- Action tracker\u003cbr\u003e- Exit-readiness view\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eApplication Layer\u003c/td\u003e\u003ctd\u003eRuns stabilization workflow and issue/action lifecycle.\u003c/td\u003e\u003ctd\u003eIncident intake\u003cbr\u003e- Alert ingestion\u003cbr\u003e- Taxonomy mapping\u003cbr\u003e- Action management\u003cbr\u003e- Handover backlog\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI Layer\u003c/td\u003e\u003ctd\u003eSupports clustering, theme extraction, summarization, and action prioritization.\u003c/td\u003e\u003ctd\u003eIssue clustering\u003cbr\u003e- Root-cause theme extraction\u003cbr\u003e- Daily summary generation\u003cbr\u003e- Priority ranking\u003cbr\u003e- Transition report\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData Layer\u003c/td\u003e\u003ctd\u003eMaintains the hypercare stabilization mart.\u003c/td\u003e\u003ctd\u003eIncidents\u003cbr\u003e- Alerts\u003cbr\u003e- Actions\u003cbr\u003e- KPI baseline\u003cbr\u003e- Process ownership\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIntegration Layer\u003c/td\u003e\u003ctd\u003eConnects lifecycle, operations, ITSM, and collaboration inputs.\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM\u003cbr\u003e- ITSM platform\u003cbr\u003e- Monitoring tools\u003cbr\u003e- Collaboration notes\u003cbr\u003e- Optional Signavio\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eGovernance Layer\u003c/td\u003e\u003ctd\u003eControls issue ownership, escalation, and exit readiness.\u003c/td\u003e\u003ctd\u003eRBAC\u003cbr\u003e- Escalation rules\u003cbr\u003e- Owner accountability\u003cbr\u003e- Action approvals\u003cbr\u003e- Audit trail\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "SAP Capability Alignment",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eSAP capability\u003c/th\u003e\u003cth\u003eRole in solution\u003c/th\u003e\u003cth\u003eCustomer validation needed\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Cloud ALM\u003c/td\u003e\u003ctd\u003eSAP-native lifecycle and operations context for implementation, monitoring, and stabilization views.\u003c/td\u003e\u003ctd\u003eConfirm project scope, operations setup, monitoring usage, task/action model, and integration access.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Cloud ALM Monitoring\u003c/td\u003e\u003ctd\u003eOperations signal source for health, performance, integration, and user-experience indicators where configured.\u003c/td\u003e\u003ctd\u003eConfirm which monitoring scenarios are active and which signals are reliable for hypercare.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP BTP / CAP\u003c/td\u003e\u003ctd\u003eApplication foundation for the stabilization mart, APIs, dashboards, and integration services.\u003c/td\u003e\u003ctd\u003eConfirm runtime, identity model, destinations, and persistence approach.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP AI Core / generative AI hub\u003c/td\u003e\u003ctd\u003eGoverned AI runtime for clustering support, summarization, and daily pack generation.\u003c/td\u003e\u003ctd\u003eConfirm approved models, privacy controls, prompt logging, and data-residency requirements.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Build Process Automation\u003c/td\u003e\u003ctd\u003eOptional workflow for action routing, owner confirmation, and escalation approvals.\u003c/td\u003e\u003ctd\u003eConfirm whether hypercare actions remain in existing PMO tooling or are orchestrated through workflow.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Signavio\u003c/td\u003e\u003ctd\u003eOptional business-process context for process impact heatmaps and process owner alignment.\u003c/td\u003e\u003ctd\u003eConfirm process model availability and whether it is current enough for stabilization use.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eCustomer ITSM / collaboration tools\u003c/td\u003e\u003ctd\u003eOperational sources for incidents, war-room notes, actions, and handover backlog.\u003c/td\u003e\u003ctd\u003eConfirm API access, ownership, and what should be read-only versus written back.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "AI Capability Design",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eAI capability\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003cth\u003eGuardrail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eIssue clustering\u003c/td\u003e\u003ctd\u003eGroup similar incidents and symptoms into actionable stabilization themes.\u003c/td\u003e\u003ctd\u003eHuman review for critical clusters and systemic root-cause conclusions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTheme extraction\u003c/td\u003e\u003ctd\u003eIdentify root-cause categories such as training, master data, configuration, integration, security, performance, or defect.\u003c/td\u003e\u003ctd\u003eShow sample evidence and allow reclassification.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePriority ranking\u003c/td\u003e\u003ctd\u003eRank issues by business process criticality, severity, volume, owner, and SLA impact.\u003c/td\u003e\u003ctd\u003eCritical process escalation remains owner-approved.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eDaily summarization\u003c/td\u003e\u003ctd\u003eGenerate sponsor-ready summary of status, risks, blockers, and decisions.\u003c/td\u003e\u003ctd\u003eHypercare lead approves before circulation.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAction recommendation\u003c/td\u003e\u003ctd\u003eSuggest next actions, owners, and follow-up items from patterns and runbooks.\u003c/td\u003e\u003ctd\u003eActions are proposed, not automatically assigned unless agreed.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExit-readiness signal\u003c/td\u003e\u003ctd\u003eSummarize trend, open criticals, repeat rate, and AMS handover status.\u003c/td\u003e\u003ctd\u003eExit remains governance-board decision.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Governance And Human Review Model",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eGovernance area\u003c/th\u003e\u003cth\u003eOwner\u003c/th\u003e\u003cth\u003eDecision / control\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eDaily command-center cadence\u003c/td\u003e\u003ctd\u003eHypercare Lead\u003c/td\u003e\u003ctd\u003eOwns daily issue review and sponsor pack.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProcess impact\u003c/td\u003e\u003ctd\u003eBusiness Process Owner\u003c/td\u003e\u003ctd\u003eValidates severity and business impact.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTechnical fixes\u003c/td\u003e\u003ctd\u003eApplication / Technical Owner\u003c/td\u003e\u003ctd\u003eOwns defect, integration, security, or performance resolution.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eEscalation\u003c/td\u003e\u003ctd\u003eProgram Sponsor / PMO\u003c/td\u003e\u003ctd\u003eReviews blockers, critical issues, and decisions required.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAMS transition\u003c/td\u003e\u003ctd\u003eAMS Lead\u003c/td\u003e\u003ctd\u003eAccepts remaining backlog, runbooks, and knowledge gaps.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI controls\u003c/td\u003e\u003ctd\u003eAI / Platform Owner\u003c/td\u003e\u003ctd\u003eManages prompts, thresholds, clustering evaluation, and audit evidence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExit decision\u003c/td\u003e\u003ctd\u003eSteering Committee or Hypercare Governance Board\u003c/td\u003e\u003ctd\u003eApproves hypercare exit based on agreed criteria.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Implementation Roadmap Detail",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStage\u003c/th\u003e\u003cth\u003eFocus\u003c/th\u003e\u003cth\u003eOutput\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1. Go-Live Readiness Baseline\u003c/td\u003e\u003ctd\u003eConfirm hypercare scope, issue taxonomy, data sources, owners, and exit criteria.\u003c/td\u003e\u003ctd\u003eCommand-center scope and readiness view.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2. Command-Center Foundation\u003c/td\u003e\u003ctd\u003eCreate BTP mart, connectors, access controls, dashboard shell, and action model.\u003c/td\u003e\u003ctd\u003eWorking stabilization data foundation.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3. AI Clustering and Daily Packs\u003c/td\u003e\u003ctd\u003eConfigure clustering, theme extraction, priority ranking, and sponsor summary generation.\u003c/td\u003e\u003ctd\u003eExplainable stabilization insights.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4. Live Hypercare Operation\u003c/td\u003e\u003ctd\u003eRun daily command-center cadence with human review and owner accountability.\u003c/td\u003e\u003ctd\u003eValidated issue governance and trend visibility.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5. AMS Transition Maturity\u003c/td\u003e\u003ctd\u003eConvert unresolved themes into AMS backlog, runbooks, and knowledge updates.\u003c/td\u003e\u003ctd\u003eClean handover and reusable hypercare playbook.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cp\u003eValidation principle: Use historical or rehearsal data first to calibrate scoring and recommendations before relying on the solution in a live operating window.\u003c/p\u003e"
                                    },
                                    {
                                        "title":  "Data Foundation Required",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eData area\u003c/th\u003e\u003cth\u003eWhy it matters\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eIncidents and service requests\u003c/td\u003e\u003ctd\u003eCore symptom and user-impact signal.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eMonitoring and alerts\u003c/td\u003e\u003ctd\u003eOperational context for system health, performance, and integration issues.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWar-room actions and notes\u003c/td\u003e\u003ctd\u003eTracks decisions, owners, blockers, and follow-up actions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProcess and role context\u003c/td\u003e\u003ctd\u003eSupports process heatmap and owner alignment.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKPI baseline and exit criteria\u003c/td\u003e\u003ctd\u003eMeasures stabilization progress and exit readiness.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAMS handover backlog\u003c/td\u003e\u003ctd\u003eCaptures recurring issues, runbook needs, and knowledge gaps.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Non-Functional Requirements",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eArea\u003c/th\u003e\u003cth\u003eRequirement\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSecurity\u003c/td\u003e\u003ctd\u003eRBAC; least privilege; secure destinations; masking for user and incident details.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAuditability\u003c/td\u003e\u003ctd\u003eLog generated summaries, issue clusters, owner changes, escalations, and approvals.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePerformance\u003c/td\u003e\u003ctd\u003eFrequent refresh during active hypercare windows; batch reporting for daily sponsor packs.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResilience\u003c/td\u003e\u003ctd\u003eFallback to manual war-room process if connectors or AI services are unavailable.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eModel governance\u003c/td\u003e\u003ctd\u003eClustering review, prompt versioning, confidence thresholds, and periodic quality sampling.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eOperational continuity\u003c/td\u003e\u003ctd\u003eClear handover path from hypercare command center to AMS operations.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExplainability\u003c/td\u003e\u003ctd\u003eEach cluster should show representative issues, common signals, and reason for grouping.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExtensibility\u003c/td\u003e\u003ctd\u003eConnectors should support ITSM, SAP Cloud ALM, observability, collaboration, and process-context tools.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Suggested Build Stack",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDomain\u003c/th\u003e\u003cth\u003ePreferred choice\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eApp / orchestration\u003c/td\u003e\u003ctd\u003eSAP BTP with CAP\u003c/td\u003e\u003ctd\u003eStabilization mart, APIs, dashboards, and command-center services.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI runtime\u003c/td\u003e\u003ctd\u003eSAP AI Core / generative AI hub\u003c/td\u003e\u003ctd\u003eClustering support, summarization, action suggestions, and prompt governance.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP operations context\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM\u003c/td\u003e\u003ctd\u003ePreferred SAP-native lifecycle and monitoring context where available.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWorkflow\u003c/td\u003e\u003ctd\u003eSAP Build Process Automation or PMO tooling\u003c/td\u003e\u003ctd\u003eAction routing, escalations, and owner confirmation.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProcess context\u003c/td\u003e\u003ctd\u003eSAP Signavio or Cloud ALM process structures\u003c/td\u003e\u003ctd\u003eProcess heatmap and owner alignment.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExperience\u003c/td\u003e\u003ctd\u003eFiori-style web UI; optional Joule interaction\u003c/td\u003e\u003ctd\u003eDashboard and sponsor pack remain primary; Joule can support Q\u0026amp;A.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAnalytics\u003c/td\u003e\u003ctd\u003eSAP HANA Cloud, Datasphere, or BTP persistence\u003c/td\u003e\u003ctd\u003eHypercare trends, process impact, and exit readiness.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExternal integration\u003c/td\u003e\u003ctd\u003eITSM, observability, collaboration, PMO tools\u003c/td\u003e\u003ctd\u003eRetain customer operating cadence and source systems.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Cloud ALM Export Package",
                                        "exports":  [
                                                        "requirement",
                                                        "user-stories",
                                                        "test-cases"
                                                    ],
                                        "html":  "\u003cp\u003eUse these exports to seed the implementation backlog, user stories, and validation scripts for this offering.\u003c/p\u003e\u003cdiv class=\"detail-table-wrap\"\u003e\u003ctable class=\"detail-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eExport\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eRequirement\u003c/td\u003e\u003ctd\u003eCreates the parent Cloud ALM requirement for the service offering.\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eUser stories\u003c/td\u003e\u003ctd\u003eCreates delivery-ready stories based on customer-ready deliverables.\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eTest cases\u003c/td\u003e\u003ctd\u003eCreates validation scripts aligned to the ten-step implementation plan.\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Customer Readiness Checks",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eReadiness area\u003c/th\u003e\u003cth\u003eWhat should be confirmed\u003c/th\u003e\u003cth\u003eAction before pilot\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eHypercare taxonomy\u003c/td\u003e\u003ctd\u003eIssue categories and root-cause themes are agreed.\u003c/td\u003e\u003ctd\u003eDefine taxonomy before clustering.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIncident and alert access\u003c/td\u003e\u003ctd\u003eSources are available and can be refreshed during hypercare.\u003c/td\u003e\u003ctd\u003eConfirm connectors and data owners.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProcess ownership\u003c/td\u003e\u003ctd\u003eBusiness process owners and technical owners are named.\u003c/td\u003e\u003ctd\u003eCreate ownership matrix for pilot scope.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eDaily cadence\u003c/td\u003e\u003ctd\u003eWar-room schedule, sponsor reporting, and action review are agreed.\u003c/td\u003e\u003ctd\u003eLock operating rhythm before go-live.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExit criteria\u003c/td\u003e\u003ctd\u003eVolume, severity, repeat rate, and handover thresholds are explicit.\u003c/td\u003e\u003ctd\u003eDefine exit criteria upfront.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData protection\u003c/td\u003e\u003ctd\u003eMeeting notes, incident details, and user data can be masked as required.\u003c/td\u003e\u003ctd\u003eAgree masking and retention rules.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAMS handover\u003c/td\u003e\u003ctd\u003eRemaining backlog, knowledge gaps, and runbooks have an owner.\u003c/td\u003e\u003ctd\u003eDefine transition acceptance checklist.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Data And Integration Detail",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eData object\u003c/th\u003e\u003cth\u003eSuggested minimum fields\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eIncident\u003c/td\u003e\u003ctd\u003eIncident ID; title; description; priority; status; process; site; owner.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAlert\u003c/td\u003e\u003ctd\u003eAlert ID; source; severity; affected service; timestamp; correlation key.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAction\u003c/td\u003e\u003ctd\u003eAction ID; owner; due date; status; blocker; linked issue cluster.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eMeeting note\u003c/td\u003e\u003ctd\u003eDate; topic; decision; action; risk; owner; customer-visible flag.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProcess\u003c/td\u003e\u003ctd\u003eProcess ID; name; owner; criticality; affected role or location.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eKPI snapshot\u003c/td\u003e\u003ctd\u003eIssue volume; new/resolved; repeat rate; aging; critical count; exit threshold.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eCluster\u003c/td\u003e\u003ctd\u003eCluster ID; theme; sample issues; root-cause category; confidence; owner.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Next Steps And Sources",
                                        "html":  "\u003ch3\u003eRecommended Next Steps\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eAction\u003c/th\u003e\u003cth\u003eOutput\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1\u003c/td\u003e\u003ctd\u003eConfirm go-live wave and hypercare window.\u003c/td\u003e\u003ctd\u003eScope agreed.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2\u003c/td\u003e\u003ctd\u003eDefine issue taxonomy, process ownership, and exit criteria.\u003c/td\u003e\u003ctd\u003eGovernance baseline.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3\u003c/td\u003e\u003ctd\u003eConnect sample incident, alert, action, and KPI data.\u003c/td\u003e\u003ctd\u003eData-readiness view.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4\u003c/td\u003e\u003ctd\u003eValidate clusters and daily pack against dress rehearsal or prior wave data.\u003c/td\u003e\u003ctd\u003eCalibrated reporting and themes.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003eRun live hypercare with daily command-center review.\u003c/td\u003e\u003ctd\u003eMeasured stabilization and AMS transition decision.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    }
                                ],
        "cloudAlm":  {
                         "tags":  [
                                      "AI",
                                      "AI Hypercare Stabilization Command Center",
                                      "SAP BTP",
                                      "SAP Cloud ALM"
                                  ],
                         "businessProcess":  "Hypercare / Operations / Stabilization",
                         "workstream":  "AI Hypercare Stabilization Command Center",
                         "requirement":  {
                                             "externalId":  "REQ-HYP-001",
                                             "title":  "AI Hypercare Stabilization Command Center",
                                             "description":  "\u003cp\u003eUse AI-assisted clustering and daily operating intelligence to stabilize SAP programs after go-live.\u003c/p\u003e\u003ch2\u003eProblem Solved\u003c/h2\u003e\u003cp\u003ePost-go-live teams struggle to convert scattered incidents, alerts, and meeting actions into a reliable stabilization plan.\u003c/p\u003e\u003ch2\u003eData Required\u003c/h2\u003e\u003cp\u003eIncidents; alerts; monitoring signals; war-room actions; meeting notes; process catalog; ownership matrix; KPI baseline; exit criteria.\u003c/p\u003e",
                                             "status":  "Not Started",
                                             "priority":  "High",
                                             "owner":  "",
                                             "source":  "Internal",
                                             "tags":  "AI; AI Hypercare Stabilization Command Center; SAP BTP; SAP Cloud ALM",
                                             "plannedRelease":  "",
                                             "businessProcess":  "Hypercare / Operations / Stabilization"
                                         },
                         "userStories":  [
                                             {
                                                 "externalId":  "US-HYP-001",
                                                 "title":  "US-HYP-001 - Daily stabilization dashboard",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Daily stabilization dashboard",
                                                 "soThat":  "Accelerate stabilization; reduce war-room noise; improve sponsor transparency; strengthen AMS handover; surface systemic causes earlier.",
                                                 "acceptanceCriteria":  [
                                                                            "Open issues, new volume, resolved volume, critical blockers, aging, and process impact.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-HYP-002",
                                                 "title":  "US-HYP-002 - AI-assisted issue clusters",
                                                 "persona":  "an implementation owner",
                                                 "want":  "AI-assisted issue clusters",
                                                 "soThat":  "Accelerate stabilization; reduce war-room noise; improve sponsor transparency; strengthen AMS handover; surface systemic causes earlier.",
                                                 "acceptanceCriteria":  [
                                                                            "Related tickets and symptoms grouped into themes for faster root-cause action.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-HYP-003",
                                                 "title":  "US-HYP-003 - Process and role heatmap",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Process and role heatmap",
                                                 "soThat":  "Accelerate stabilization; reduce war-room noise; improve sponsor transparency; strengthen AMS handover; surface systemic causes earlier.",
                                                 "acceptanceCriteria":  [
                                                                            "Affected business processes, roles, sites, and teams shown in one view.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-HYP-004",
                                                 "title":  "US-HYP-004 - War-room action tracker",
                                                 "persona":  "an implementation owner",
                                                 "want":  "War-room action tracker",
                                                 "soThat":  "Accelerate stabilization; reduce war-room noise; improve sponsor transparency; strengthen AMS handover; surface systemic causes earlier.",
                                                 "acceptanceCriteria":  [
                                                                            "Actions, owners, due dates, blockers, and aging visible for daily governance.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-HYP-005",
                                                 "title":  "US-HYP-005 - Sponsor-ready daily pack",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Sponsor-ready daily pack",
                                                 "soThat":  "Accelerate stabilization; reduce war-room noise; improve sponsor transparency; strengthen AMS handover; surface systemic causes earlier.",
                                                 "acceptanceCriteria":  [
                                                                            "Clear summary of progress, risk, decisions required, and next-day focus.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-HYP-006",
                                                 "title":  "US-HYP-006 - AMS transition backlog",
                                                 "persona":  "an implementation owner",
                                                 "want":  "AMS transition backlog",
                                                 "soThat":  "Accelerate stabilization; reduce war-room noise; improve sponsor transparency; strengthen AMS handover; surface systemic causes earlier.",
                                                 "acceptanceCriteria":  [
                                                                            "Unresolved recurring themes, runbook needs, knowledge gaps, and support handover items.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             }
                                         ],
                         "testCases":  [
                                           {
                                               "externalId":  "TC-HYP-001",
                                               "testCaseName":  "TC-HYP-001 - Validate Build Step 1",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Hypercare Stabilization Command Center",
                                               "actionTitle":  "Confirm go-live scope, hypercare window, roles, and daily governance cadence.",
                                               "instructions":  [
                                                                    "Confirm go-live scope, hypercare window, roles, and daily governance cadence.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Clear stabilization operating model. Evidence is captured for AI Hypercare Stabilization Command Center."
                                           },
                                           {
                                               "externalId":  "TC-HYP-002",
                                               "testCaseName":  "TC-HYP-002 - Validate Build Step 2",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Hypercare Stabilization Command Center",
                                               "actionTitle":  "Define hypercare taxonomy for training, data, config, integration, security, performance, and defects.",
                                               "instructions":  [
                                                                    "Define hypercare taxonomy for training, data, config, integration, security, performance, and defects.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Common issue language. Evidence is captured for AI Hypercare Stabilization Command Center."
                                           },
                                           {
                                               "externalId":  "TC-HYP-003",
                                               "testCaseName":  "TC-HYP-003 - Validate Build Step 3",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Hypercare Stabilization Command Center",
                                               "actionTitle":  "Assess incidents, alerts, war-room notes, KPI baseline, and ownership data.",
                                               "instructions":  [
                                                                    "Assess incidents, alerts, war-room notes, KPI baseline, and ownership data.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Known data-readiness gaps. Evidence is captured for AI Hypercare Stabilization Command Center."
                                           },
                                           {
                                               "externalId":  "TC-HYP-004",
                                               "testCaseName":  "TC-HYP-004 - Validate Build Step 4",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Hypercare Stabilization Command Center",
                                               "actionTitle":  "Stand up SAP BTP stabilization mart and access model.",
                                               "instructions":  [
                                                                    "Stand up SAP BTP stabilization mart and access model.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Secure solution foundation. Evidence is captured for AI Hypercare Stabilization Command Center."
                                           },
                                           {
                                               "externalId":  "TC-HYP-005",
                                               "testCaseName":  "TC-HYP-005 - Validate Build Step 5",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Hypercare Stabilization Command Center",
                                               "actionTitle":  "Configure SAP Cloud ALM, ITSM, monitoring, and action-log connectors.",
                                               "instructions":  [
                                                                    "Configure SAP Cloud ALM, ITSM, monitoring, and action-log connectors.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Connected stabilization evidence. Evidence is captured for AI Hypercare Stabilization Command Center."
                                           },
                                           {
                                               "externalId":  "TC-HYP-006",
                                               "testCaseName":  "TC-HYP-006 - Validate Build Step 6",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Hypercare Stabilization Command Center",
                                               "actionTitle":  "Implement deterministic severity, process, owner, and escalation rules first.",
                                               "instructions":  [
                                                                    "Implement deterministic severity, process, owner, and escalation rules first.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Explainable governance baseline. Evidence is captured for AI Hypercare Stabilization Command Center."
                                           },
                                           {
                                               "externalId":  "TC-HYP-007",
                                               "testCaseName":  "TC-HYP-007 - Validate Build Step 7",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Hypercare Stabilization Command Center",
                                               "actionTitle":  "Add AI clustering, theme extraction, summary, and action-suggestion logic.",
                                               "instructions":  [
                                                                    "Add AI clustering, theme extraction, summary, and action-suggestion logic.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Smarter stabilization insights. Evidence is captured for AI Hypercare Stabilization Command Center."
                                           },
                                           {
                                               "externalId":  "TC-HYP-008",
                                               "testCaseName":  "TC-HYP-008 - Validate Build Step 8",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Hypercare Stabilization Command Center",
                                               "actionTitle":  "Build daily dashboard, sponsor pack, heatmap, and action tracker.",
                                               "instructions":  [
                                                                    "Build daily dashboard, sponsor pack, heatmap, and action tracker.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Operational command-center view. Evidence is captured for AI Hypercare Stabilization Command Center."
                                           },
                                           {
                                               "externalId":  "TC-HYP-009",
                                               "testCaseName":  "TC-HYP-009 - Validate Build Step 9",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Hypercare Stabilization Command Center",
                                               "actionTitle":  "Validate using dress rehearsal, mock cutover, or recent historical issue data.",
                                               "instructions":  [
                                                                    "Validate using dress rehearsal, mock cutover, or recent historical issue data.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Calibrated clusters and reporting. Evidence is captured for AI Hypercare Stabilization Command Center."
                                           },
                                           {
                                               "externalId":  "TC-HYP-010",
                                               "testCaseName":  "TC-HYP-010 - Validate Build Step 10",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Hypercare Stabilization Command Center",
                                               "actionTitle":  "Run live hypercare with daily human review and AMS handover tracking.",
                                               "instructions":  [
                                                                    "Run live hypercare with daily human review and AMS handover tracking.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Controlled stabilization and transition. Evidence is captured for AI Hypercare Stabilization Command Center."
                                           }
                                       ]
                     },
        "sources":  [
                        {
                            "label":  "Internal source document: AI_Hypercare_Stabilization_Command_Center_Customer_Ready_Solution_Design_No_Images.md",
                            "note":  "Customer-ready AI Hypercare Stabilization Command Center solution design pack from the Downloads folder.",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Documentation repository pending",
        "nextStep":  "Confirm go-live wave and hypercare window. Define issue taxonomy, process ownership, and exit criteria. Connect sample incident, alert, action, and KPI data. Validate clusters and daily pack against dress rehearsal or prior wave data. Run live hypercare with daily command-center review."
    },
    {
        "id":  "clean-core-ai-governance-service",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Clean Core AI Governance Service",
        "detailAliases":  [
                              "clean-core-ai-governance-service-side",
                              "ai-clean-core-governance"
                          ],
        "status":  "Customer accelerator",
        "pattern":  "AI",
        "category":  "AI",
        "tagLabel":  "AI",
        "description":  "Customizations and extensions are difficult to assess, govern, and modernize without a consistent policy and evidence-based backlog.",
        "function":  "Deliver Clean Core AI Governance Service using this customer-ready approach: Inventory custom objects and extension patterns, classify them against policy, enrich with usage and business criticality, then recommend remediation paths while keeping governance human-led where required.",
        "summary":  "AI-assisted clean core governance: identify risky customizations, prioritize remediation, and keep SAP extensibility upgrade-ready.",
        "executiveSummary":  [
            {
                "label":  "Purpose",
                "text":  "Use AI to classify custom code, extensions, integrations, and deviation patterns against clean-core policy, usage, and business risk."
            },
            {
                "label":  "Outcome",
                "text":  "Create a fact-based remediation backlog, reduce upgrade friction, improve cloud readiness, and strengthen architecture governance."
            },
            {
                "label":  "How AI helps",
                "text":  "AI categorizes custom objects, identifies clean-core deviations, recommends remediation paths, flags unused or high-risk extensions, and summarizes architecture-board decisions."
            },
            {
                "label":  "Governance",
                "text":  "AI remains assistive. Remediation priorities, waivers, exceptions, and target-state design decisions stay with the architecture governance board."
            }
        ],
        "useCase":  [
            {
                "text":  "AI-assisted clean core governance: identify risky customizations, prioritize remediation, and keep SAP extensibility upgrade-ready."
            },
            {
                "heading":  "Executive Summary",
                "items":  [
                              "Purpose: Use AI to classify custom code, extensions, integrations, and deviation patterns against clean-core policy, usage, and business risk.",
                              "Outcome: Create a fact-based remediation backlog, reduce upgrade friction, improve cloud readiness, and strengthen architecture governance.",
                              "How AI helps: AI categorizes custom objects, identifies clean-core deviations, recommends remediation paths, flags unused or high-risk extensions, and summarizes architecture-board decisions.",
                              "Governance: AI remains assistive. Remediation priorities, waivers, exceptions, and target-state design decisions stay with the architecture governance board."
                          ]
            }
        ],
        "workingExample":  [
                               {
                                   "html":  "\n\u003cp\u003eThe customer starts with One SAP landscape or domain with custom object inventory, usage evidence, architecture ownership, and clean-core principles agreed.. The service connects approved evidence sources, applies deterministic rules first, and uses AI for assisted recommendations with human review.\u003c/p\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDelivery lens\u003c/th\u003e\u003cth\u003eCustomer-ready view\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eRecommended first scope\u003c/td\u003e\u003ctd\u003eOne SAP landscape or domain with custom object inventory, usage evidence, architecture ownership, and clean-core principles agreed.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eGovernance\u003c/td\u003e\u003ctd\u003eAI supports classification and recommendation. Architecture decisions, waivers, and remediation approvals remain board-owned.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n                                  "
                               }
                           ],
        "whenToUse":  [
                          "One SAP landscape or domain with custom object inventory, usage evidence, architecture ownership, and clean-core principles agreed.",
                          "Custom object inventory; extension registry; usage evidence; transport history; architecture decisions; interface catalog; process criticality.",
                          "SAP BTP; SAP AI Core / generative AI hub; SAP Cloud ALM; SAP LeanIX; SAP Signavio; ABAP / custom-code analysis sources.",
                          "AI supports classification and recommendation. Architecture decisions, waivers, and remediation approvals remain board-owned."
                      ],
        "implementation":  [
                               "Confirm clean-core policy scope, target architecture principles, and governance owners.",
                               "Assess landscape, custom asset inventory, usage evidence, and architecture metadata.",
                               "Define policy taxonomy for allowed, restricted, exception, and remediation patterns.",
                               "Stand up SAP BTP governance catalog and security model.",
                               "Configure collectors for custom code, extensions, interfaces, usage, and architecture sources.",
                               "Implement deterministic policy and risk rules first.",
                               "Add AI-assisted pattern classification and remediation recommendation.",
                               "Build clean-core dashboard, waiver register, and architecture-board pack.",
                               "Pilot on one domain or system with architect review.",
                               "Run recurring governance cycles with roadmap and waiver review."
                           ],
        "roadmapImage":  {
                             "src":  "assets/working-examples/ai-release-assurance/Implementation%20Roadmap_Clean%20Core%20AI%20Governance%20Service.png",
                             "alt":  "Clean Core AI Governance Service implementation roadmap",
                             "caption":  "Clean Core AI Governance Service implementation roadmap from the customer-ready solution design pack."
                         },
        "collapsibleSections":  [
                                    {
                                        "title":  "Business Problem",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eChallenge\u003c/th\u003e\u003cth\u003eWhat is happening\u003c/th\u003e\u003cth\u003eBusiness impact\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eCustom extensions are hard to govern\u003c/td\u003e\u003ctd\u003eCustom code, enhancements, interfaces, reports, and side-by-side extensions are distributed across systems and teams.\u003c/td\u003e\u003ctd\u003eUpgrade and transformation risk is difficult to quantify.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eUsage and business value are unclear\u003c/td\u003e\u003ctd\u003eSome custom assets remain unused or low-value, while others are critical but undocumented.\u003c/td\u003e\u003ctd\u003eRemediation effort is not prioritized by business value.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eClean-core policy is inconsistent\u003c/td\u003e\u003ctd\u003eTeams may interpret allowed and restricted extension patterns differently.\u003c/td\u003e\u003ctd\u003eDesign quality varies across projects.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eArchitecture waivers are informal\u003c/td\u003e\u003ctd\u003eExceptions are approved in meetings or documents without lifecycle visibility.\u003c/td\u003e\u003ctd\u003eTechnical debt accumulates.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eModernization backlog is too broad\u003c/td\u003e\u003ctd\u003eA large list of custom objects does not tell the board what to fix first.\u003c/td\u003e\u003ctd\u003eDecision-making becomes slow and subjective.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRISE / S/4HANA programs need evidence\u003c/td\u003e\u003ctd\u003eTransformation teams need a practical view of what to retire, refactor, rebuild, or retain.\u003c/td\u003e\u003ctd\u003eClean-core progress is hard to measure.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Solution Overview",
                                        "html":  "\u003ch3\u003eSolution Capabilities\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eCapability\u003c/th\u003e\u003cth\u003eWhat it does\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eExtension inventory layer\u003c/td\u003e\u003ctd\u003eCollects custom code, enhancements, interfaces, extensions, transports, usage, and architecture metadata.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eClean-core policy model\u003c/td\u003e\u003ctd\u003eDefines allowed, restricted, exception, and remediation patterns for the customer landscape.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI-assisted classification\u003c/td\u003e\u003ctd\u003eClassifies artifacts by extension pattern, risk, usage, support burden, and likely target architecture.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRemediation recommendation engine\u003c/td\u003e\u003ctd\u003eProposes retire, retain with waiver, refactor, move to BTP, or convert to approved pattern.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eArchitecture governance workflow\u003c/td\u003e\u003ctd\u003eRoutes decisions, waivers, and remediation actions through accountable architecture owners.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eClean-core dashboard\u003c/td\u003e\u003ctd\u003eShows risk profile, remediation backlog, waiver aging, and progress by domain or system.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cp\u003eCustomer message: The governance layer turns custom assets into evidence-based architecture decisions without automating waiver or remediation approval.\u003c/p\u003e\n\u003ch3\u003eWhat The Solution Delivers\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDeliverable\u003c/th\u003e\u003cth\u003eCustomer value\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eClean-core risk view\u003c/td\u003e\u003ctd\u003eCustom assets grouped by policy deviation, support risk, usage, criticality, and remediation priority.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExtension pattern classification\u003c/td\u003e\u003ctd\u003eArtifacts categorized by classic customization, enhancement, interface, report, workflow, side-by-side extension, or approved pattern.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRemediation backlog\u003c/td\u003e\u003ctd\u003ePrioritized actions to retire, retain, refactor, rebuild on BTP, convert to ABAP Cloud pattern, or approve with waiver.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eArchitecture-board pack\u003c/td\u003e\u003ctd\u003eDecision-ready view of risks, proposed actions, waivers, dependencies, and progress.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWaiver governance\u003c/td\u003e\u003ctd\u003eException decisions tracked with owner, reason, expiry, and review cadence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eClean-core maturity trend\u003c/td\u003e\u003ctd\u003eQuarterly view of deviation reduction, remediation progress, and remaining risk.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Design Dimensions",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDesign dimension\u003c/th\u003e\u003cth\u003eSolution detail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eBenefits\u003c/td\u003e\u003ctd\u003eImprove upgrade readiness; reduce technical debt; prioritize remediation; standardize extension decisions; strengthen architecture governance.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTarget customers\u003c/td\u003e\u003ctd\u003eCIO; Enterprise Architect; SAP Platform Owner; S/4HANA Program Lead; Clean-Core Lead; RISE/GROW Transformation Lead.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProblem solved\u003c/td\u003e\u003ctd\u003eCustomizations and extensions are difficult to assess, govern, and modernize without a consistent policy and evidence-based backlog.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP / technology tools\u003c/td\u003e\u003ctd\u003eSAP BTP; SAP AI Core / generative AI hub; SAP Cloud ALM; SAP LeanIX; SAP Signavio; ABAP / custom-code analysis sources.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData required\u003c/td\u003e\u003ctd\u003eCustom object inventory; extension registry; usage evidence; transport history; architecture decisions; interface catalog; process criticality.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI capability used\u003c/td\u003e\u003ctd\u003ePattern classification; policy reasoning; risk scoring; remediation suggestion; duplicate/custom asset clustering; board-pack summarization.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eInitial deployment focus\u003c/td\u003e\u003ctd\u003eOne landscape, one business domain, or one extension category with available inventory and architecture ownership.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTarget operating model\u003c/td\u003e\u003ctd\u003eRecurring clean-core governance cycle with policy library, decision workflow, remediation roadmap, and board reporting.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Architecture And Component Design",
                                        "html":  "\u003ch3\u003eArchitecture Summary\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eArchitecture logic\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1. Inventory\u003c/td\u003e\u003ctd\u003eCollect custom objects, extensions, interfaces, transports, usage, and architecture metadata.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2. Classify\u003c/td\u003e\u003ctd\u003eApply clean-core policy rules and AI-assisted pattern recognition.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3. Score\u003c/td\u003e\u003ctd\u003eRank assets by deviation, business criticality, usage, support burden, and transformation risk.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4. Recommend\u003c/td\u003e\u003ctd\u003ePropose remediation path, target architecture pattern, and decision rationale.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5. Govern\u003c/td\u003e\u003ctd\u003eRoute decisions, waivers, and remediation roadmap through the architecture board.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cdiv class=\"working-example-gallery\" aria-label=\"Clean Core AI Governance Service reference architecture\"\u003e\n  \u003cfigure\u003e\n    \u003cimg src=\"assets/working-examples/ai-release-assurance/Clean_Core_AI_Governance_Service.png\" alt=\"Clean Core AI Governance Service reference architecture\" onerror=\"handleMissingExampleImage(this)\" /\u003e\n    \u003cfigcaption\u003eClean Core AI Governance Service reference architecture from the customer-ready solution design pack.\u003c/figcaption\u003e\n  \u003c/figure\u003e\n\u003c/div\u003e\n\u003ch3\u003eReference Architecture Alignment\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eArchitecture area\u003c/th\u003e\u003cth\u003eWhat the image should represent\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSource / Inputs\u003c/td\u003e\u003ctd\u003eCustom code inventory; extension registry; transport history; interface catalog; usage evidence; process criticality; architecture decisions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI \u0026amp; Orchestration\u003c/td\u003e\u003ctd\u003eClean-Core Governance Engine using policy rules, AI pattern classification, scoring, and remediation workflow.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eOutputs / Actions\u003c/td\u003e\u003ctd\u003eRisk dashboard; remediation backlog; architecture-board pack; waiver register; quarterly clean-core roadmap.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePlatform / tool context\u003c/td\u003e\u003ctd\u003eSAP BTP; SAP AI Core / generative AI hub; SAP Cloud ALM; SAP LeanIX; SAP Signavio; ABAP/custom-code sources.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003ch3\u003eLogical Component Design\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eLayer\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003cth\u003eKey components\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eExperience Layer\u003c/td\u003e\u003ctd\u003eDecision view for enterprise architects and governance boards.\u003c/td\u003e\u003ctd\u003eClean-core dashboard\u003cbr\u003e- Remediation backlog\u003cbr\u003e- Waiver register\u003cbr\u003e- Board pack\u003cbr\u003e- Maturity trend\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eApplication Layer\u003c/td\u003e\u003ctd\u003eCoordinates inventory, scoring, remediation workflow, and governance lifecycle.\u003c/td\u003e\u003ctd\u003eCollector orchestration\u003cbr\u003e- Policy rules\u003cbr\u003e- Risk scoring\u003cbr\u003e- Remediation workflow\u003cbr\u003e- Decision history\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI Layer\u003c/td\u003e\u003ctd\u003eSupports extension pattern classification and remediation reasoning.\u003c/td\u003e\u003ctd\u003ePattern classifier\u003cbr\u003e- Similar artifact matching\u003cbr\u003e- Remediation suggestion\u003cbr\u003e- Board summary generator\u003cbr\u003e- Confidence scoring\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData Layer\u003c/td\u003e\u003ctd\u003eStores clean-core evidence and governance records.\u003c/td\u003e\u003ctd\u003eCustom object inventory\u003cbr\u003e- Extension catalog\u003cbr\u003e- Usage evidence\u003cbr\u003e- Waiver register\u003cbr\u003e- Remediation history\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIntegration Layer\u003c/td\u003e\u003ctd\u003eConnects SAP architecture, lifecycle, usage, and code-analysis sources.\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM\u003cbr\u003e- SAP LeanIX\u003cbr\u003e- SAP Signavio\u003cbr\u003e- ABAP/code analysis\u003cbr\u003e- Transport history\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eGovernance Layer\u003c/td\u003e\u003ctd\u003eControls policies, waivers, approvals, and auditability.\u003c/td\u003e\u003ctd\u003ePolicy taxonomy\u003cbr\u003e- Architecture approvals\u003cbr\u003e- Waiver expiry\u003cbr\u003e- Audit trail\u003cbr\u003e- Remediation ownership\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "SAP Capability Alignment",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eSAP capability\u003c/th\u003e\u003cth\u003eRole in solution\u003c/th\u003e\u003cth\u003eCustomer validation needed\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP BTP / CAP\u003c/td\u003e\u003ctd\u003eFoundation for the governance application, APIs, persistence, and side-by-side extension patterns.\u003c/td\u003e\u003ctd\u003eConfirm BTP entitlements, runtime, security model, and whether BTP is the target extension platform.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP AI Core / generative AI hub\u003c/td\u003e\u003ctd\u003eGoverned AI runtime for pattern classification, remediation explanation, and board-summary generation.\u003c/td\u003e\u003ctd\u003eConfirm approved models, privacy controls, prompt logging, and model evaluation approach.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Cloud ALM\u003c/td\u003e\u003ctd\u003eLifecycle and system context for transformation work, clean-core visibility, and roadmap linkage where configured.\u003c/td\u003e\u003ctd\u003eConfirm system scope, API access, project/task usage, and ability to link remediation actions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Cloud ALM System View\u003c/td\u003e\u003ctd\u003ePotential source for system and cloud-readiness context.\u003c/td\u003e\u003ctd\u003eConfirm data availability and whether it aligns to customer clean-core reporting needs.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP LeanIX\u003c/td\u003e\u003ctd\u003eEnterprise architecture context for application, interface, technology, and transformation roadmap alignment.\u003c/td\u003e\u003ctd\u003eConfirm LeanIX scope, fact sheet quality, landscape ownership, and integration needs.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Signavio\u003c/td\u003e\u003ctd\u003eOptional process context for business criticality and process ownership.\u003c/td\u003e\u003ctd\u003eConfirm process model availability and link to affected custom assets.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eABAP / custom-code analysis sources\u003c/td\u003e\u003ctd\u003eSource for custom objects, enhancements, usage, and technical characteristics.\u003c/td\u003e\u003ctd\u003eConfirm extraction method, analysis scope, and privacy/security approvals.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "AI Capability Design",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eAI capability\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003cth\u003eGuardrail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eExtension pattern classification\u003c/td\u003e\u003ctd\u003eClassify each artifact by custom code, enhancement, interface, report, workflow, side-by-side extension, or approved pattern.\u003c/td\u003e\u003ctd\u003eShow evidence and confidence; route uncertain cases to architects.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePolicy reasoning\u003c/td\u003e\u003ctd\u003eCompare artifact characteristics against clean-core policy taxonomy.\u003c/td\u003e\u003ctd\u003ePolicy rules remain deterministic and board-owned.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRisk scoring\u003c/td\u003e\u003ctd\u003eScore by deviation, usage, criticality, support burden, upgrade impact, and security sensitivity.\u003c/td\u003e\u003ctd\u003eScores must be explainable and recalculable.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRemediation suggestion\u003c/td\u003e\u003ctd\u003eRecommend retire, retain with waiver, refactor, move to BTP, or convert to approved extension pattern.\u003c/td\u003e\u003ctd\u003eArchitecture board approves final decision.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eDuplicate and overlap detection\u003c/td\u003e\u003ctd\u003eFind similar custom reports, interfaces, or extensions with overlapping purpose.\u003c/td\u003e\u003ctd\u003eBusiness owners validate consolidation decisions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eBoard-pack summarization\u003c/td\u003e\u003ctd\u003eGenerate concise governance summary for decision meetings.\u003c/td\u003e\u003ctd\u003eArchitect reviews before publication.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Governance And Human Review Model",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eGovernance area\u003c/th\u003e\u003cth\u003eOwner\u003c/th\u003e\u003cth\u003eDecision / control\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003ePolicy ownership\u003c/td\u003e\u003ctd\u003eEnterprise Architecture\u003c/td\u003e\u003ctd\u003eDefines allowed, restricted, and exception patterns.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eArtifact ownership\u003c/td\u003e\u003ctd\u003eApplication Owner\u003c/td\u003e\u003ctd\u003eConfirms business usage and criticality.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRemediation decision\u003c/td\u003e\u003ctd\u003eArchitecture Board\u003c/td\u003e\u003ctd\u003eApproves target pattern, waiver, or modernization action.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWaiver control\u003c/td\u003e\u003ctd\u003eClean-Core Lead\u003c/td\u003e\u003ctd\u003eTracks owner, reason, expiry, and review cadence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTechnical validation\u003c/td\u003e\u003ctd\u003eSAP Platform / Development Lead\u003c/td\u003e\u003ctd\u003eConfirms feasibility and effort band.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRoadmap ownership\u003c/td\u003e\u003ctd\u003eTransformation / PMO Lead\u003c/td\u003e\u003ctd\u003eAligns remediation with release and migration roadmap.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI controls\u003c/td\u003e\u003ctd\u003eAI / Platform Owner\u003c/td\u003e\u003ctd\u003eManages prompt versions, thresholds, model evaluation, and audit evidence.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Implementation Roadmap Detail",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStage\u003c/th\u003e\u003cth\u003eFocus\u003c/th\u003e\u003cth\u003eOutput\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1. Policy and Scope Baseline\u003c/td\u003e\u003ctd\u003eConfirm clean-core principles, landscape scope, owners, and decision process.\u003c/td\u003e\u003ctd\u003eGovernance scope and policy baseline agreed.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2. Inventory Foundation\u003c/td\u003e\u003ctd\u003eCollect custom assets, usage evidence, interface context, and architecture metadata.\u003c/td\u003e\u003ctd\u003eWorking clean-core evidence catalog.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3. Rules and AI Classification\u003c/td\u003e\u003ctd\u003eConfigure policy rules, pattern classification, risk scoring, and remediation suggestions.\u003c/td\u003e\u003ctd\u003eExplainable clean-core risk model.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4. Governance Pilot\u003c/td\u003e\u003ctd\u003eReview one domain or system through architecture board and remediation planning.\u003c/td\u003e\u003ctd\u003eValidated backlog, waiver model, and board pack.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5. Operating Model Maturity\u003c/td\u003e\u003ctd\u003eRun quarterly cycles, track waivers, and align remediation with transformation roadmap.\u003c/td\u003e\u003ctd\u003eRepeatable clean-core governance service.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cp\u003eValidation principle: Use historical or rehearsal data first to calibrate scoring and recommendations before relying on the solution in a live operating window.\u003c/p\u003e"
                                    },
                                    {
                                        "title":  "Data Foundation Required",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eData area\u003c/th\u003e\u003cth\u003eWhy it matters\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eCustom asset inventory\u003c/td\u003e\u003ctd\u003eCore list of objects, enhancements, reports, interfaces, and extensions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eUsage evidence\u003c/td\u003e\u003ctd\u003eSeparates actively used critical assets from unused or low-value customizations.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eArchitecture policy taxonomy\u003c/td\u003e\u003ctd\u003eDefines allowed patterns and exception criteria.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eBusiness and process criticality\u003c/td\u003e\u003ctd\u003eHelps prioritize remediation by impact.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTransport and change history\u003c/td\u003e\u003ctd\u003eShows volatility and maintenance burden.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWaiver and decision history\u003c/td\u003e\u003ctd\u003eMaintains governance traceability.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Non-Functional Requirements",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eArea\u003c/th\u003e\u003cth\u003eRequirement\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSecurity\u003c/td\u003e\u003ctd\u003eRBAC; least privilege; restricted access to code, usage, and architecture decision data.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAuditability\u003c/td\u003e\u003ctd\u003eLog classifications, scores, decisions, waivers, approvers, and remediation status.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePerformance\u003c/td\u003e\u003ctd\u003eBatch inventory refresh is usually sufficient; dashboard should support architecture-board cadence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResilience\u003c/td\u003e\u003ctd\u003eCollector failures should not block governance; missing data should be flagged clearly.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eModel governance\u003c/td\u003e\u003ctd\u003eDeterministic policy rules, confidence thresholds, prompt versioning, and architect review.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExplainability\u003c/td\u003e\u003ctd\u003eEvery risk score and remediation suggestion must show drivers and evidence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData privacy\u003c/td\u003e\u003ctd\u003eMask or restrict sensitive usage, user, or code metadata where required.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExtensibility\u003c/td\u003e\u003ctd\u003eCollector design should support ABAP, BTP, Integration Suite, architecture, and process sources.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Suggested Build Stack",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDomain\u003c/th\u003e\u003cth\u003ePreferred choice\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eApp / orchestration\u003c/td\u003e\u003ctd\u003eSAP BTP with CAP\u003c/td\u003e\u003ctd\u003eGovernance catalog, APIs, workflows, and dashboard services.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI runtime\u003c/td\u003e\u003ctd\u003eSAP AI Core / generative AI hub\u003c/td\u003e\u003ctd\u003ePattern classification, remediation explanation, board summaries, and prompt governance.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eArchitecture context\u003c/td\u003e\u003ctd\u003eSAP LeanIX\u003c/td\u003e\u003ctd\u003eApplication, interface, and transformation roadmap alignment.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProcess context\u003c/td\u003e\u003ctd\u003eSAP Signavio\u003c/td\u003e\u003ctd\u003eBusiness process criticality and process ownership where available.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eLifecycle context\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM\u003c/td\u003e\u003ctd\u003eSystem, project, task, and governance linkage where configured.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWorkflow\u003c/td\u003e\u003ctd\u003eSAP Build Process Automation or architecture-board workflow\u003c/td\u003e\u003ctd\u003eWaiver review, remediation approval, and decision tracking.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData / persistence\u003c/td\u003e\u003ctd\u003eSAP HANA Cloud or BTP persistence\u003c/td\u003e\u003ctd\u003eClean-core catalog, scoring history, and waiver register.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExtraction sources\u003c/td\u003e\u003ctd\u003eABAP analysis, transport history, usage data, extension registry\u003c/td\u003e\u003ctd\u003eEvidence for classification and remediation planning.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Cloud ALM Export Package",
                                        "exports":  [
                                                        "requirement",
                                                        "user-stories",
                                                        "test-cases"
                                                    ],
                                        "html":  "\u003cp\u003eUse these exports to seed the implementation backlog, user stories, and validation scripts for this offering.\u003c/p\u003e\u003cdiv class=\"detail-table-wrap\"\u003e\u003ctable class=\"detail-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eExport\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eRequirement\u003c/td\u003e\u003ctd\u003eCreates the parent Cloud ALM requirement for the service offering.\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eUser stories\u003c/td\u003e\u003ctd\u003eCreates delivery-ready stories based on customer-ready deliverables.\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eTest cases\u003c/td\u003e\u003ctd\u003eCreates validation scripts aligned to the ten-step implementation plan.\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Customer Readiness Checks",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eReadiness area\u003c/th\u003e\u003cth\u003eWhat should be confirmed\u003c/th\u003e\u003cth\u003eAction before pilot\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eClean-core policy\u003c/td\u003e\u003ctd\u003eAllowed, restricted, exception, and target extension patterns are agreed.\u003c/td\u003e\u003ctd\u003eDefine policy before scoring.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eCustom asset inventory\u003c/td\u003e\u003ctd\u003eInitial inventory can be extracted or imported.\u003c/td\u003e\u003ctd\u003eConfirm extraction path and scope.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eUsage evidence\u003c/td\u003e\u003ctd\u003eUsage and business value data is available or can be approximated.\u003c/td\u003e\u003ctd\u003eCollect usage signals before prioritization.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eArchitecture ownership\u003c/td\u003e\u003ctd\u003eBoard, domain architects, and application owners are named.\u003c/td\u003e\u003ctd\u003eConfirm decision rights.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWaiver process\u003c/td\u003e\u003ctd\u003eException approval, expiry, and review cadence are defined.\u003c/td\u003e\u003ctd\u003eCreate waiver register before pilot decisions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTarget architecture\u003c/td\u003e\u003ctd\u003eBTP, ABAP Cloud, and side-by-side patterns are understood.\u003c/td\u003e\u003ctd\u003eAlign remediation options with target architecture.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSecurity approvals\u003c/td\u003e\u003ctd\u003eAccess to code, transports, and usage data is approved.\u003c/td\u003e\u003ctd\u003eConfirm privacy and access rules.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Data And Integration Detail",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eData object\u003c/th\u003e\u003cth\u003eSuggested minimum fields\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eCustom asset\u003c/td\u003e\u003ctd\u003eObject ID; type; package; system; owner; last change; usage signal.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExtension record\u003c/td\u003e\u003ctd\u003ePattern; technology; target process; integration points; security sensitivity.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eUsage evidence\u003c/td\u003e\u003ctd\u003eExecution count; active users; business owner; last used date; criticality.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eInterface\u003c/td\u003e\u003ctd\u003eInterface ID; source; target; protocol; business process; owner.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eArchitecture decision\u003c/td\u003e\u003ctd\u003eDecision ID; principle; waiver status; approver; expiry; rationale.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRemediation item\u003c/td\u003e\u003ctd\u003eArtifact; proposed action; effort band; dependency; target date; owner.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRisk score\u003c/td\u003e\u003ctd\u003eDeviation; usage; criticality; support burden; upgrade impact; confidence.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Next Steps And Sources",
                                        "html":  "\u003ch3\u003eRecommended Next Steps\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eAction\u003c/th\u003e\u003cth\u003eOutput\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1\u003c/td\u003e\u003ctd\u003eConfirm clean-core policy scope and first landscape/domain.\u003c/td\u003e\u003ctd\u003eScope agreed.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2\u003c/td\u003e\u003ctd\u003eExtract or import custom asset inventory and usage evidence.\u003c/td\u003e\u003ctd\u003eBaseline evidence pack.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3\u003c/td\u003e\u003ctd\u003eDefine scoring rules and remediation decision categories.\u003c/td\u003e\u003ctd\u003eExplainable governance model.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4\u003c/td\u003e\u003ctd\u003eReview AI-assisted classifications with architects.\u003c/td\u003e\u003ctd\u003eValidated scoring and recommendation quality.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003eRun architecture-board pilot and publish remediation roadmap.\u003c/td\u003e\u003ctd\u003eBoard-approved clean-core backlog.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    }
                                ],
        "cloudAlm":  {
                         "tags":  [
                                      "AI",
                                      "Clean Core AI Governance Service",
                                      "SAP BTP",
                                      "SAP Cloud ALM"
                                  ],
                         "businessProcess":  "Architecture Governance / Clean Core / Transformation",
                         "workstream":  "Clean Core AI Governance Service",
                         "requirement":  {
                                             "externalId":  "REQ-CCG-001",
                                             "title":  "Clean Core AI Governance Service",
                                             "description":  "\u003cp\u003eUse AI-assisted governance to identify risky customizations and extensions, score clean-core deviations, and prioritize remediation.\u003c/p\u003e\u003ch2\u003eProblem Solved\u003c/h2\u003e\u003cp\u003eCustomizations and extensions are difficult to assess, govern, and modernize without a consistent policy and evidence-based backlog.\u003c/p\u003e\u003ch2\u003eData Required\u003c/h2\u003e\u003cp\u003eCustom object inventory; extension registry; usage evidence; transport history; architecture decisions; interface catalog; process criticality.\u003c/p\u003e",
                                             "status":  "Not Started",
                                             "priority":  "High",
                                             "owner":  "",
                                             "source":  "Internal",
                                             "tags":  "AI; Clean Core AI Governance Service; SAP BTP; SAP Cloud ALM",
                                             "plannedRelease":  "",
                                             "businessProcess":  "Architecture Governance / Clean Core / Transformation"
                                         },
                         "userStories":  [
                                             {
                                                 "externalId":  "US-CCG-001",
                                                 "title":  "US-CCG-001 - Clean-core risk view",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Clean-core risk view",
                                                 "soThat":  "Improve upgrade readiness; reduce technical debt; prioritize remediation; standardize extension decisions; strengthen architecture governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Custom assets grouped by policy deviation, support risk, usage, criticality, and remediation priority.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-CCG-002",
                                                 "title":  "US-CCG-002 - Extension pattern classification",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Extension pattern classification",
                                                 "soThat":  "Improve upgrade readiness; reduce technical debt; prioritize remediation; standardize extension decisions; strengthen architecture governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Artifacts categorized by classic customization, enhancement, interface, report, workflow, side-by-side extension, or approved pattern.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-CCG-003",
                                                 "title":  "US-CCG-003 - Remediation backlog",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Remediation backlog",
                                                 "soThat":  "Improve upgrade readiness; reduce technical debt; prioritize remediation; standardize extension decisions; strengthen architecture governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Prioritized actions to retire, retain, refactor, rebuild on BTP, convert to ABAP Cloud pattern, or approve with waiver.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-CCG-004",
                                                 "title":  "US-CCG-004 - Architecture-board pack",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Architecture-board pack",
                                                 "soThat":  "Improve upgrade readiness; reduce technical debt; prioritize remediation; standardize extension decisions; strengthen architecture governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Decision-ready view of risks, proposed actions, waivers, dependencies, and progress.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-CCG-005",
                                                 "title":  "US-CCG-005 - Waiver governance",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Waiver governance",
                                                 "soThat":  "Improve upgrade readiness; reduce technical debt; prioritize remediation; standardize extension decisions; strengthen architecture governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Exception decisions tracked with owner, reason, expiry, and review cadence.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-CCG-006",
                                                 "title":  "US-CCG-006 - Clean-core maturity trend",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Clean-core maturity trend",
                                                 "soThat":  "Improve upgrade readiness; reduce technical debt; prioritize remediation; standardize extension decisions; strengthen architecture governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Quarterly view of deviation reduction, remediation progress, and remaining risk.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             }
                                         ],
                         "testCases":  [
                                           {
                                               "externalId":  "TC-CCG-001",
                                               "testCaseName":  "TC-CCG-001 - Validate Build Step 1",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate Clean Core AI Governance Service",
                                               "actionTitle":  "Confirm clean-core policy scope, target architecture principles, and governance owners.",
                                               "instructions":  [
                                                                    "Confirm clean-core policy scope, target architecture principles, and governance owners.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Clear governance baseline. Evidence is captured for Clean Core AI Governance Service."
                                           },
                                           {
                                               "externalId":  "TC-CCG-002",
                                               "testCaseName":  "TC-CCG-002 - Validate Build Step 2",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate Clean Core AI Governance Service",
                                               "actionTitle":  "Assess landscape, custom asset inventory, usage evidence, and architecture metadata.",
                                               "instructions":  [
                                                                    "Assess landscape, custom asset inventory, usage evidence, and architecture metadata.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Known data-readiness gaps. Evidence is captured for Clean Core AI Governance Service."
                                           },
                                           {
                                               "externalId":  "TC-CCG-003",
                                               "testCaseName":  "TC-CCG-003 - Validate Build Step 3",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate Clean Core AI Governance Service",
                                               "actionTitle":  "Define policy taxonomy for allowed, restricted, exception, and remediation patterns.",
                                               "instructions":  [
                                                                    "Define policy taxonomy for allowed, restricted, exception, and remediation patterns.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Common decision language. Evidence is captured for Clean Core AI Governance Service."
                                           },
                                           {
                                               "externalId":  "TC-CCG-004",
                                               "testCaseName":  "TC-CCG-004 - Validate Build Step 4",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate Clean Core AI Governance Service",
                                               "actionTitle":  "Stand up SAP BTP governance catalog and security model.",
                                               "instructions":  [
                                                                    "Stand up SAP BTP governance catalog and security model.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Secure solution foundation. Evidence is captured for Clean Core AI Governance Service."
                                           },
                                           {
                                               "externalId":  "TC-CCG-005",
                                               "testCaseName":  "TC-CCG-005 - Validate Build Step 5",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate Clean Core AI Governance Service",
                                               "actionTitle":  "Configure collectors for custom code, extensions, interfaces, usage, and architecture sources.",
                                               "instructions":  [
                                                                    "Configure collectors for custom code, extensions, interfaces, usage, and architecture sources.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Connected clean-core evidence. Evidence is captured for Clean Core AI Governance Service."
                                           },
                                           {
                                               "externalId":  "TC-CCG-006",
                                               "testCaseName":  "TC-CCG-006 - Validate Build Step 6",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate Clean Core AI Governance Service",
                                               "actionTitle":  "Implement deterministic policy and risk rules first.",
                                               "instructions":  [
                                                                    "Implement deterministic policy and risk rules first.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Explainable scoring baseline. Evidence is captured for Clean Core AI Governance Service."
                                           },
                                           {
                                               "externalId":  "TC-CCG-007",
                                               "testCaseName":  "TC-CCG-007 - Validate Build Step 7",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate Clean Core AI Governance Service",
                                               "actionTitle":  "Add AI-assisted pattern classification and remediation recommendation.",
                                               "instructions":  [
                                                                    "Add AI-assisted pattern classification and remediation recommendation.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Smarter architecture decision support. Evidence is captured for Clean Core AI Governance Service."
                                           },
                                           {
                                               "externalId":  "TC-CCG-008",
                                               "testCaseName":  "TC-CCG-008 - Validate Build Step 8",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate Clean Core AI Governance Service",
                                               "actionTitle":  "Build clean-core dashboard, waiver register, and architecture-board pack.",
                                               "instructions":  [
                                                                    "Build clean-core dashboard, waiver register, and architecture-board pack.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Operational governance view. Evidence is captured for Clean Core AI Governance Service."
                                           },
                                           {
                                               "externalId":  "TC-CCG-009",
                                               "testCaseName":  "TC-CCG-009 - Validate Build Step 9",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate Clean Core AI Governance Service",
                                               "actionTitle":  "Pilot on one domain or system with architect review.",
                                               "instructions":  [
                                                                    "Pilot on one domain or system with architect review.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Validated scoring and remediation logic. Evidence is captured for Clean Core AI Governance Service."
                                           },
                                           {
                                               "externalId":  "TC-CCG-010",
                                               "testCaseName":  "TC-CCG-010 - Validate Build Step 10",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate Clean Core AI Governance Service",
                                               "actionTitle":  "Run recurring governance cycles with roadmap and waiver review.",
                                               "instructions":  [
                                                                    "Run recurring governance cycles with roadmap and waiver review.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Sustainable clean-core operating model. Evidence is captured for Clean Core AI Governance Service."
                                           }
                                       ]
                     },
        "sources":  [
                        {
                            "label":  "Internal source document: Clean_Core_AI_Governance_Service_Customer_Ready_Solution_Design_No_Images.md",
                            "note":  "Customer-ready Clean Core AI Governance Service solution design pack from the Downloads folder.",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Documentation repository pending",
        "nextStep":  "Confirm clean-core policy scope and first landscape/domain. Extract or import custom asset inventory and usage evidence. Define scoring rules and remediation decision categories. Review AI-assisted classifications with architects. Run architecture-board pilot and publish remediation roadmap."
    },
    {
        "id":  "ai-integration-operations-shield",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "AI Integration Operations Shield",
        "detailAliases":  [
                              "ai-integration-operations-shield-side",
                              "ai-integration-shield"
                          ],
        "status":  "Customer accelerator",
        "pattern":  "AI",
        "category":  "AI",
        "tagLabel":  "AI",
        "description":  "Integration operations teams lack a unified, business-aware view of failures, probable cause, runbooks, and recurring patterns.",
        "function":  "Deliver AI Integration Operations Shield using this customer-ready approach: Connect Integration Suite logs, Cloud ALM monitoring, ITSM incidents, interface catalog, runbooks, and dependency context into one operations shield while keeping governance human-led where required.",
        "summary":  "AI-powered SAP integration operations: detect failures faster, explain probable causes, and guide recovery before business impact grows.",
        "executiveSummary":  [
            {
                "label":  "Purpose",
                "text":  "Use AI to correlate integration logs, error patterns, interface dependencies, incidents, and runbooks into one operations shield for critical SAP integrations."
            },
            {
                "label":  "Outcome",
                "text":  "Reduce MTTR, repeat incidents, manual troubleshooting effort, and business disruption across high-value interfaces."
            },
            {
                "label":  "How AI helps",
                "text":  "AI clusters integration errors, ranks probable causes, retrieves relevant runbooks, detects anomalies, identifies recurring issue patterns, and summarizes business impact."
            },
            {
                "label":  "Governance",
                "text":  "AI remains assistive. Automated recovery actions, sensitive payload handling, major incident decisions, and customer-facing updates stay under human review."
            }
        ],
        "useCase":  [
            {
                "text":  "AI-powered SAP integration operations: detect failures faster, explain probable causes, and guide recovery before business impact grows."
            },
            {
                "heading":  "Executive Summary",
                "items":  [
                              "Purpose: Use AI to correlate integration logs, error patterns, interface dependencies, incidents, and runbooks into one operations shield for critical SAP integrations.",
                              "Outcome: Reduce MTTR, repeat incidents, manual troubleshooting effort, and business disruption across high-value interfaces.",
                              "How AI helps: AI clusters integration errors, ranks probable causes, retrieves relevant runbooks, detects anomalies, identifies recurring issue patterns, and summarizes business impact.",
                              "Governance: AI remains assistive. Automated recovery actions, sensitive payload handling, major incident decisions, and customer-facing updates stay under human review."
                          ]
            }
        ],
        "workingExample":  [
                               {
                                   "html":  "\n\u003cp\u003eThe customer starts with Top business-critical interfaces with defined owners, SLAs, message-monitoring access, and runbook history.. The service connects approved evidence sources, applies deterministic rules first, and uses AI for assisted recommendations with human review.\u003c/p\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDelivery lens\u003c/th\u003e\u003cth\u003eCustomer-ready view\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eRecommended first scope\u003c/td\u003e\u003ctd\u003eTop business-critical interfaces with defined owners, SLAs, message-monitoring access, and runbook history.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eGovernance\u003c/td\u003e\u003ctd\u003eAI proposes probable cause and recovery guidance. Production recovery actions, retries, and communication remain human-controlled unless explicitly approved.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n                                  "
                               }
                           ],
        "whenToUse":  [
                          "Top business-critical interfaces with defined owners, SLAs, message-monitoring access, and runbook history.",
                          "Message logs; error codes; interface catalog; payload metadata; dependencies; runbooks; incident history; SLA/criticality; recent changes.",
                          "SAP Integration Suite; SAP Cloud ALM; SAP BTP; SAP AI Core / generative AI hub; optional Advanced Event Mesh; ITSM and observability tools.",
                          "AI proposes probable cause and recovery guidance. Production recovery actions, retries, and communication remain human-controlled unless explicitly approved."
                      ],
        "implementation":  [
                               "Confirm critical interfaces, owners, SLAs, and business-process impact.",
                               "Assess logs, monitoring, runbooks, incident history, and payload-sensitivity rules.",
                               "Define canonical interface and error ontology.",
                               "Stand up SAP BTP application shell, masking layer, and access model.",
                               "Configure Integration Suite, SAP Cloud ALM, ITSM, and observability connectors.",
                               "Implement deterministic severity, SLA, criticality, and routing rules first.",
                               "Add AI clustering, probable-cause ranking, runbook retrieval, and summarization.",
                               "Build interface cockpit, failure detail view, and recurring-pattern board.",
                               "Validate against historical failures and known major incidents.",
                               "Pilot on top critical interfaces with human-controlled recovery actions."
                           ],
        "roadmapImage":  {
                             "src":  "assets/working-examples/ai-release-assurance/Implementation%20Roadmap_AI%20Integration%20Operations%20Shield.png",
                             "alt":  "AI Integration Operations Shield implementation roadmap",
                             "caption":  "AI Integration Operations Shield implementation roadmap from the customer-ready solution design pack."
                         },
        "collapsibleSections":  [
                                    {
                                        "title":  "Business Problem",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eChallenge\u003c/th\u003e\u003cth\u003eWhat is happening\u003c/th\u003e\u003cth\u003eBusiness impact\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eIntegration failures are distributed\u003c/td\u003e\u003ctd\u003eErrors appear across Integration Suite, Cloud ALM, middleware, APIs, event flows, and ITSM.\u003c/td\u003e\u003ctd\u003eOperators lose time switching tools.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eLogs are technical, not business-friendly\u003c/td\u003e\u003ctd\u003eError messages do not always show process impact, customer impact, or resolver ownership.\u003c/td\u003e\u003ctd\u003eEscalation is slower.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRepeat failures are not fixed structurally\u003c/td\u003e\u003ctd\u003eSimilar failures are resolved repeatedly without identifying recurring root cause.\u003c/td\u003e\u003ctd\u003eMTTR improves slowly and backlog grows.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRunbooks are inconsistent\u003c/td\u003e\u003ctd\u003eSome interfaces have good recovery steps; others rely on expert memory.\u003c/td\u003e\u003ctd\u003eSupport risk rises when key people are unavailable.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePayload sensitivity limits AI use\u003c/td\u003e\u003ctd\u003eMessage payloads may contain sensitive commercial or personal data.\u003c/td\u003e\u003ctd\u003eMasking and safe context design are required.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eInterface criticality is unclear\u003c/td\u003e\u003ctd\u003eAll failures may look urgent unless business process criticality and SLA are connected.\u003c/td\u003e\u003ctd\u003eTeams may prioritize noisy interfaces over critical ones.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Solution Overview",
                                        "html":  "\u003ch3\u003eSolution Capabilities\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eCapability\u003c/th\u003e\u003cth\u003eWhat it does\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eInterface health cockpit\u003c/td\u003e\u003ctd\u003eShows failure rate, affected flows, business impact, SLA risk, and recovery status.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eCanonical error ontology\u003c/td\u003e\u003ctd\u003eNormalizes error classes, interface types, systems, dependencies, and resolver ownership.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI-assisted probable cause\u003c/td\u003e\u003ctd\u003eRanks likely cause using error history, interface context, recent changes, and similar incidents.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRunbook retrieval and guidance\u003c/td\u003e\u003ctd\u003eFinds approved recovery steps and highlights gaps where runbooks are missing.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResolver recommendation\u003c/td\u003e\u003ctd\u003eSuggests the right operations, integration, application, or external partner resolver.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRecurring-pattern backlog\u003c/td\u003e\u003ctd\u003eIdentifies structural fixes, monitoring improvements, and engineering backlog items.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cp\u003eCustomer message: The shield accelerates diagnosis and recovery guidance without automatically executing production actions.\u003c/p\u003e\n\u003ch3\u003eWhat The Solution Delivers\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDeliverable\u003c/th\u003e\u003cth\u003eCustomer value\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eInterface health dashboard\u003c/td\u003e\u003ctd\u003eFailure count, impact, trend, SLA risk, affected processes, and ownership in one view.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eFailure correlation\u003c/td\u003e\u003ctd\u003eRelated errors grouped across interface, system, dependency, and time window.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProbable-cause ranking\u003c/td\u003e\u003ctd\u003eLikely cause displayed with evidence, similar incidents, and confidence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRecovery guidance\u003c/td\u003e\u003ctd\u003eApproved runbooks and next-best actions shown for human execution.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResolver routing\u003c/td\u003e\u003ctd\u003eRecommended owner or resolver group based on interface, error pattern, and dependency.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eStructural improvement backlog\u003c/td\u003e\u003ctd\u003eRecurring patterns converted into engineering fixes, monitoring improvements, and runbook gaps.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Design Dimensions",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDesign dimension\u003c/th\u003e\u003cth\u003eSolution detail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eBenefits\u003c/td\u003e\u003ctd\u003eReduce MTTR; improve business continuity; reduce dependency on experts; prevent repeat failures; strengthen integration operations governance.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTarget customers\u003c/td\u003e\u003ctd\u003eCIO; Integration Operations Lead; AMS Lead; Enterprise Architect; Integration Architect; API/B2B Operations Lead.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProblem solved\u003c/td\u003e\u003ctd\u003eIntegration operations teams lack a unified, business-aware view of failures, probable cause, runbooks, and recurring patterns.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP / technology tools\u003c/td\u003e\u003ctd\u003eSAP Integration Suite; SAP Cloud ALM; SAP BTP; SAP AI Core / generative AI hub; optional Advanced Event Mesh; ITSM and observability tools.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData required\u003c/td\u003e\u003ctd\u003eMessage logs; error codes; interface catalog; payload metadata; dependencies; runbooks; incident history; SLA/criticality; recent changes.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI capability used\u003c/td\u003e\u003ctd\u003eError clustering; probable-cause ranking; runbook retrieval; anomaly detection; resolver recommendation; incident summarization.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eInitial deployment focus\u003c/td\u003e\u003ctd\u003eTop 20 business-critical interfaces or one critical integration domain.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eTarget operating model\u003c/td\u003e\u003ctd\u003eReusable integration operations shield with interface ontology, recovery guidance, recurring-pattern backlog, and service dashboards.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Architecture And Component Design",
                                        "html":  "\u003ch3\u003eArchitecture Summary\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eArchitecture logic\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1. Capture\u003c/td\u003e\u003ctd\u003eCollect message failures, monitoring signals, incident data, interface metadata, runbooks, and recent changes.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2. Normalize\u003c/td\u003e\u003ctd\u003eMap errors into a common interface and error ontology with ownership and business criticality.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3. Correlate\u003c/td\u003e\u003ctd\u003eGroup related failures across system, flow, dependency, time window, and business process.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4. Recommend\u003c/td\u003e\u003ctd\u003eRank probable cause, retrieve recovery steps, and suggest resolver path.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5. Improve\u003c/td\u003e\u003ctd\u003eTrack recurring patterns and feed structural fixes into engineering backlog.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cdiv class=\"working-example-gallery\" aria-label=\"AI Integration Operations Shield reference architecture\"\u003e\n  \u003cfigure\u003e\n    \u003cimg src=\"assets/working-examples/ai-release-assurance/AI_Integration_Operations_Shield.png\" alt=\"AI Integration Operations Shield reference architecture\" onerror=\"handleMissingExampleImage(this)\" /\u003e\n    \u003cfigcaption\u003eAI Integration Operations Shield reference architecture from the customer-ready solution design pack.\u003c/figcaption\u003e\n  \u003c/figure\u003e\n\u003c/div\u003e\n\u003ch3\u003eReference Architecture Alignment\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eArchitecture area\u003c/th\u003e\u003cth\u003eWhat the image should represent\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSource / Inputs\u003c/td\u003e\u003ctd\u003eIntegration Suite logs; Cloud ALM monitoring; interface catalog; ITSM incidents; runbooks; dependency context; recent changes.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI \u0026amp; Orchestration\u003c/td\u003e\u003ctd\u003eIntegration Operations Shield using SAP BTP app services, AI retrieval/ranking, rules, and workflow controls.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eOutputs / Actions\u003c/td\u003e\u003ctd\u003eProbable cause; recovery guidance; resolver routing; health cockpit; recurring-pattern backlog.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePlatform / tool context\u003c/td\u003e\u003ctd\u003eSAP Integration Suite; SAP Cloud ALM; SAP BTP; SAP AI Core / generative AI hub; optional Advanced Event Mesh; ITSM.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003ch3\u003eLogical Component Design\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eLayer\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003cth\u003eKey components\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eExperience Layer\u003c/td\u003e\u003ctd\u003eDecision view for integration operations and service managers.\u003c/td\u003e\u003ctd\u003eInterface cockpit\u003cbr\u003e- Failure detail view\u003cbr\u003e- Recovery guidance\u003cbr\u003e- Resolver routing\u003cbr\u003e- Recurring-pattern board\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eApplication Layer\u003c/td\u003e\u003ctd\u003eCoordinates log ingestion, enrichment, correlation, and action tracking.\u003c/td\u003e\u003ctd\u003eLog ingestion\u003cbr\u003e- Error ontology\u003cbr\u003e- Dependency enrichment\u003cbr\u003e- Probable-cause service\u003cbr\u003e- Backlog generator\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI Layer\u003c/td\u003e\u003ctd\u003eSupports clustering, retrieval, probable-cause ranking, and summarization.\u003c/td\u003e\u003ctd\u003eError clustering\u003cbr\u003e- Runbook retrieval\u003cbr\u003e- Cause ranking\u003cbr\u003e- Anomaly detection\u003cbr\u003e- Incident summary\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData Layer\u003c/td\u003e\u003ctd\u003eMaintains integration operations evidence and interface context.\u003c/td\u003e\u003ctd\u003eInterface catalog\u003cbr\u003e- Error history\u003cbr\u003e- Runbook index\u003cbr\u003e- Incident history\u003cbr\u003e- SLA/criticality model\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIntegration Layer\u003c/td\u003e\u003ctd\u003eConnects SAP integration, monitoring, ITSM, and observability sources.\u003c/td\u003e\u003ctd\u003eIntegration Suite\u003cbr\u003e- SAP Cloud ALM\u003cbr\u003e- ITSM\u003cbr\u003e- Observability tools\u003cbr\u003e- Event/message sources\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eGovernance Layer\u003c/td\u003e\u003ctd\u003eControls production safety, sensitive data, and recovery approvals.\u003c/td\u003e\u003ctd\u003eRBAC\u003cbr\u003e- Payload masking\u003cbr\u003e- Action approvals\u003cbr\u003e- Audit trail\u003cbr\u003e- Safe automation rules\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "SAP Capability Alignment",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eSAP capability\u003c/th\u003e\u003cth\u003eRole in solution\u003c/th\u003e\u003cth\u003eCustomer validation needed\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Integration Suite\u003c/td\u003e\u003ctd\u003ePrimary integration platform context for integration flows, APIs, message processing, monitoring, and event-driven integration.\u003c/td\u003e\u003ctd\u003eConfirm tenant scope, message monitoring access, retention, adapter coverage, and operations ownership.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Cloud ALM\u003c/td\u003e\u003ctd\u003eSAP-native operations and integration monitoring context where configured.\u003c/td\u003e\u003ctd\u003eConfirm monitoring scenarios, API access, alert data quality, and linkage to ITSM.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP BTP / CAP\u003c/td\u003e\u003ctd\u003eApplication foundation for the operations shield, APIs, persistence, and dashboards.\u003c/td\u003e\u003ctd\u003eConfirm runtime, identity model, destinations, and secure access to integration sources.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP AI Core / generative AI hub\u003c/td\u003e\u003ctd\u003eGoverned AI runtime for error clustering, probable-cause explanation, retrieval support, and summarization.\u003c/td\u003e\u003ctd\u003eConfirm AI entitlement, approved models, payload safety, prompt logging, and data residency.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eSAP Build Process Automation\u003c/td\u003e\u003ctd\u003eOptional workflow for approvals, recovery action routing, and recurring-pattern backlog.\u003c/td\u003e\u003ctd\u003eConfirm which recovery steps require approval and which remain manual.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAdvanced Event Mesh\u003c/td\u003e\u003ctd\u003eOptional event-driven signal source and event-distribution context for high-volume integration landscapes.\u003c/td\u003e\u003ctd\u003eConfirm event landscape, monitoring requirements, and critical event streams.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eCustomer ITSM / observability tools\u003c/td\u003e\u003ctd\u003eOperational systems for incidents, resolver ownership, escalation, and technical telemetry.\u003c/td\u003e\u003ctd\u003eConfirm APIs, field mapping, and rules for write-back.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "AI Capability Design",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eAI capability\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003cth\u003eGuardrail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eError clustering\u003c/td\u003e\u003ctd\u003eGroup similar failures across interfaces, systems, time windows, and dependency paths.\u003c/td\u003e\u003ctd\u003eShow representative errors and allow operator correction.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProbable-cause ranking\u003c/td\u003e\u003ctd\u003eRank likely causes using error text, history, recent changes, dependency context, and runbooks.\u003c/td\u003e\u003ctd\u003eOperators validate before recovery action.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRunbook retrieval\u003c/td\u003e\u003ctd\u003eFind approved recovery steps and known fixes for similar issues.\u003c/td\u003e\u003ctd\u003eUse only approved sources for production guidance.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAnomaly detection\u003c/td\u003e\u003ctd\u003eHighlight unusual spikes or new error patterns.\u003c/td\u003e\u003ctd\u003eEscalate anomalies for operations review.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResolver recommendation\u003c/td\u003e\u003ctd\u003eSuggest integration, application, basis, network, security, or partner resolver group.\u003c/td\u003e\u003ctd\u003eLow-confidence recommendations route to triage lead.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIncident summarization\u003c/td\u003e\u003ctd\u003eCreate business-readable summary of impact, probable cause, and next action.\u003c/td\u003e\u003ctd\u003eHuman review before customer or executive communication.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRecurring-pattern analysis\u003c/td\u003e\u003ctd\u003eIdentify structural fixes, missing runbooks, unstable dependencies, and monitoring gaps.\u003c/td\u003e\u003ctd\u003eReviewed in integration governance cadence.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Governance And Human Review Model",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eGovernance area\u003c/th\u003e\u003cth\u003eOwner\u003c/th\u003e\u003cth\u003eDecision / control\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eProduction recovery\u003c/td\u003e\u003ctd\u003eIntegration Operations Lead\u003c/td\u003e\u003ctd\u003eApproves recovery actions, retries, and escalation.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eBusiness impact\u003c/td\u003e\u003ctd\u003eProcess Owner / Service Manager\u003c/td\u003e\u003ctd\u003eConfirms business severity and communication priority.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRunbook ownership\u003c/td\u003e\u003ctd\u003eIntegration Owner\u003c/td\u003e\u003ctd\u003eApproves runbook content and recovery steps.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResolver routing\u003c/td\u003e\u003ctd\u003eOperations Triage Lead\u003c/td\u003e\u003ctd\u003eReviews low-confidence ownership suggestions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eStructural backlog\u003c/td\u003e\u003ctd\u003eIntegration Architect\u003c/td\u003e\u003ctd\u003ePrioritizes recurring-pattern fixes and monitoring improvements.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePayload safety\u003c/td\u003e\u003ctd\u003eSecurity / Data Owner\u003c/td\u003e\u003ctd\u003eApproves masking, retention, and AI-safe data design.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI controls\u003c/td\u003e\u003ctd\u003eAI / Platform Owner\u003c/td\u003e\u003ctd\u003eManages model, prompt, threshold, and evaluation controls.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Implementation Roadmap Detail",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStage\u003c/th\u003e\u003cth\u003eFocus\u003c/th\u003e\u003cth\u003eOutput\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1. Critical Interface Discovery\u003c/td\u003e\u003ctd\u003eConfirm interface scope, owners, business impact, SLAs, and data sources.\u003c/td\u003e\u003ctd\u003ePilot interface set and readiness view.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2. Operations Foundation\u003c/td\u003e\u003ctd\u003eCreate BTP shell, interface ontology, masking, access controls, and connectors.\u003c/td\u003e\u003ctd\u003eWorking integration-operations data foundation.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3. Intelligence and Recovery Guidance\u003c/td\u003e\u003ctd\u003eConfigure rules, clustering, probable-cause ranking, and runbook retrieval.\u003c/td\u003e\u003ctd\u003eExplainable recovery recommendation engine.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4. Interface Shield Pilot\u003c/td\u003e\u003ctd\u003eRun on critical interfaces with operator review and action tracking.\u003c/td\u003e\u003ctd\u003eValidated MTTR and recurrence insights.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5. Scale and Continuous Improvement\u003c/td\u003e\u003ctd\u003eExpand interface scope, mature runbooks, and convert recurring patterns into engineering backlog.\u003c/td\u003e\u003ctd\u003eRepeatable integration operations shield.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e\n\u003cp\u003eValidation principle: Use historical or rehearsal data first to calibrate scoring and recommendations before relying on the solution in a live operating window.\u003c/p\u003e"
                                    },
                                    {
                                        "title":  "Data Foundation Required",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eData area\u003c/th\u003e\u003cth\u003eWhy it matters\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eInterface catalog\u003c/td\u003e\u003ctd\u003eDefines systems, flows, owners, criticality, SLA, and dependencies.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eMessage logs and error codes\u003c/td\u003e\u003ctd\u003eCore evidence for failure clustering and probable-cause ranking.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePayload metadata\u003c/td\u003e\u003ctd\u003eSupports correlation without exposing sensitive payload content.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRunbooks and known fixes\u003c/td\u003e\u003ctd\u003eProvides approved recovery guidance.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIncident history\u003c/td\u003e\u003ctd\u003eConnects operational failures to resolution and business impact.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRecent change context\u003c/td\u003e\u003ctd\u003eHelps identify failure patterns linked to deployments or configuration changes.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Non-Functional Requirements",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eArea\u003c/th\u003e\u003cth\u003eRequirement\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eSecurity\u003c/td\u003e\u003ctd\u003eRBAC; least privilege; secure destinations; strict masking of payloads and sensitive integration metadata.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAuditability\u003c/td\u003e\u003ctd\u003eLog probable-cause recommendation, retrieved runbook, operator action, approval, and outcome.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePerformance\u003c/td\u003e\u003ctd\u003eNear-real-time refresh for critical interfaces; batch analytics for recurring-pattern reporting.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eResilience\u003c/td\u003e\u003ctd\u003eQueue-based ingestion, retry handling, connector health checks, and manual fallback.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eModel governance\u003c/td\u003e\u003ctd\u003ePrompt versioning, confidence thresholds, output review, and periodic accuracy sampling.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eProduction safety\u003c/td\u003e\u003ctd\u003eAI should not execute recovery actions unless explicitly approved and controlled.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExplainability\u003c/td\u003e\u003ctd\u003eEach cause ranking must show evidence, matched history, and confidence.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExtensibility\u003c/td\u003e\u003ctd\u003eSupport additional middleware, API platforms, event streams, and observability sources.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Suggested Build Stack",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eDomain\u003c/th\u003e\u003cth\u003ePreferred choice\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eApp / orchestration\u003c/td\u003e\u003ctd\u003eSAP BTP with CAP\u003c/td\u003e\u003ctd\u003eOperations shield APIs, data model, dashboard, and orchestration services.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eAI runtime\u003c/td\u003e\u003ctd\u003eSAP AI Core / generative AI hub\u003c/td\u003e\u003ctd\u003eError clustering, runbook retrieval, probable-cause explanation, and prompt governance.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIntegration platform\u003c/td\u003e\u003ctd\u003eSAP Integration Suite\u003c/td\u003e\u003ctd\u003eSource for integration flows, message monitoring, logs, and event/API context.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eOperations monitoring\u003c/td\u003e\u003ctd\u003eSAP Cloud ALM\u003c/td\u003e\u003ctd\u003eSAP-native operations and integration monitoring context where configured.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eWorkflow\u003c/td\u003e\u003ctd\u003eSAP Build Process Automation or ITSM workflow\u003c/td\u003e\u003ctd\u003eRecovery approvals, resolver routing, and recurring-pattern backlog.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eEvent context\u003c/td\u003e\u003ctd\u003eAdvanced Event Mesh where used\u003c/td\u003e\u003ctd\u003eEvent-stream operations and event-driven critical signals.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eData / persistence\u003c/td\u003e\u003ctd\u003eSAP HANA Cloud or BTP persistence\u003c/td\u003e\u003ctd\u003eInterface catalog, error history, runbook index, and recommendation log.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eExternal integration\u003c/td\u003e\u003ctd\u003eITSM, observability, partner/B2B tools\u003c/td\u003e\u003ctd\u003eRetain the customer operations ecosystem.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Cloud ALM Export Package",
                                        "exports":  [
                                                        "requirement",
                                                        "user-stories",
                                                        "test-cases"
                                                    ],
                                        "html":  "\u003cp\u003eUse these exports to seed the implementation backlog, user stories, and validation scripts for this offering.\u003c/p\u003e\u003cdiv class=\"detail-table-wrap\"\u003e\u003ctable class=\"detail-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eExport\u003c/th\u003e\u003cth\u003ePurpose\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eRequirement\u003c/td\u003e\u003ctd\u003eCreates the parent Cloud ALM requirement for the service offering.\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eUser stories\u003c/td\u003e\u003ctd\u003eCreates delivery-ready stories based on customer-ready deliverables.\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eTest cases\u003c/td\u003e\u003ctd\u003eCreates validation scripts aligned to the ten-step implementation plan.\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Customer Readiness Checks",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eReadiness area\u003c/th\u003e\u003cth\u003eWhat should be confirmed\u003c/th\u003e\u003cth\u003eAction before pilot\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eCritical interface catalog\u003c/td\u003e\u003ctd\u003eTop interfaces, owners, business impact, and SLAs are defined.\u003c/td\u003e\u003ctd\u003eBuild minimum viable catalog before pilot.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eMessage log access\u003c/td\u003e\u003ctd\u003eLogs and error metadata can be extracted safely.\u003c/td\u003e\u003ctd\u003eConfirm retention, API/export path, and access approvals.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003ePayload masking\u003c/td\u003e\u003ctd\u003eSensitive fields and payload rules are known.\u003c/td\u003e\u003ctd\u003eImplement masking before AI processing.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRunbook quality\u003c/td\u003e\u003ctd\u003eKnown fixes and recovery steps exist for pilot interfaces.\u003c/td\u003e\u003ctd\u003eCreate or clean runbooks for critical flows.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIncident linkage\u003c/td\u003e\u003ctd\u003eFailures can be linked to incidents and outcomes.\u003c/td\u003e\u003ctd\u003eMap ITSM fields and resolver ownership.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRecovery governance\u003c/td\u003e\u003ctd\u003eActions, retries, and customer communication have owners.\u003c/td\u003e\u003ctd\u003eDefine human approval gates before go-live.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eMonitoring maturity\u003c/td\u003e\u003ctd\u003eCloud ALM, Integration Suite, or observability signals are reliable enough for operations.\u003c/td\u003e\u003ctd\u003eNormalize monitoring data before AI scoring.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Data And Integration Detail",
                                        "html":  "\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eData object\u003c/th\u003e\u003cth\u003eSuggested minimum fields\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003eInterface\u003c/td\u003e\u003ctd\u003eInterface ID; source; target; protocol; owner; criticality; SLA; business process.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eMessage failure\u003c/td\u003e\u003ctd\u003eMessage ID; flow; error code; timestamp; status; retry count; correlation key.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eError class\u003c/td\u003e\u003ctd\u003eClass; description; known causes; resolver group; severity; recovery path.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRunbook\u003c/td\u003e\u003ctd\u003eRunbook ID; interface; approved steps; owner; last reviewed; restrictions.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eIncident\u003c/td\u003e\u003ctd\u003eIncident ID; linked failure; impact; resolver; resolution; closure code.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eDependency\u003c/td\u003e\u003ctd\u003eSystem; API; certificate; network; partner; schedule; recent change.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003eRecommendation\u003c/td\u003e\u003ctd\u003eProbable cause; evidence; confidence; runbook; resolver; outcome.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    },
                                    {
                                        "title":  "Next Steps And Sources",
                                        "html":  "\u003ch3\u003eRecommended Next Steps\u003c/h3\u003e\n\u003cdiv class=\"detail-table-wrap\"\u003e\n  \u003ctable class=\"detail-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eAction\u003c/th\u003e\u003cth\u003eOutput\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e1\u003c/td\u003e\u003ctd\u003eSelect top business-critical interfaces for the pilot.\u003c/td\u003e\u003ctd\u003ePilot scope agreed.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e2\u003c/td\u003e\u003ctd\u003eValidate message logs, interface catalog, runbooks, and incident history.\u003c/td\u003e\u003ctd\u003eBaseline evidence pack.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e3\u003c/td\u003e\u003ctd\u003eDefine interface/error ontology and payload-masking rules.\u003c/td\u003e\u003ctd\u003eSafe data and classification model.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e4\u003c/td\u003e\u003ctd\u003eBack-test probable-cause and runbook suggestions on historical failures.\u003c/td\u003e\u003ctd\u003eCalibrated recommendation quality.\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003eRun live pilot with human-controlled recovery actions.\u003c/td\u003e\u003ctd\u003eMeasured MTTR and repeat-failure insights.\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e"
                                    }
                                ],
        "cloudAlm":  {
                         "tags":  [
                                      "AI",
                                      "AI Integration Operations Shield",
                                      "SAP BTP",
                                      "SAP Cloud ALM"
                                  ],
                         "businessProcess":  "Integration Operations / Application Operations",
                         "workstream":  "AI Integration Operations Shield",
                         "requirement":  {
                                             "externalId":  "REQ-IOS-001",
                                             "title":  "AI Integration Operations Shield",
                                             "description":  "\u003cp\u003eUse AI-assisted operations intelligence to correlate SAP integration failures, dependencies, runbooks, and recurring patterns.\u003c/p\u003e\u003ch2\u003eProblem Solved\u003c/h2\u003e\u003cp\u003eIntegration operations teams lack a unified, business-aware view of failures, probable cause, runbooks, and recurring patterns.\u003c/p\u003e\u003ch2\u003eData Required\u003c/h2\u003e\u003cp\u003eMessage logs; error codes; interface catalog; payload metadata; dependencies; runbooks; incident history; SLA/criticality; recent changes.\u003c/p\u003e",
                                             "status":  "Not Started",
                                             "priority":  "High",
                                             "owner":  "",
                                             "source":  "Internal",
                                             "tags":  "AI; AI Integration Operations Shield; SAP BTP; SAP Cloud ALM",
                                             "plannedRelease":  "",
                                             "businessProcess":  "Integration Operations / Application Operations"
                                         },
                         "userStories":  [
                                             {
                                                 "externalId":  "US-IOS-001",
                                                 "title":  "US-IOS-001 - Interface health dashboard",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Interface health dashboard",
                                                 "soThat":  "Reduce MTTR; improve business continuity; reduce dependency on experts; prevent repeat failures; strengthen integration operations governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Failure count, impact, trend, SLA risk, affected processes, and ownership in one view.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-IOS-002",
                                                 "title":  "US-IOS-002 - Failure correlation",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Failure correlation",
                                                 "soThat":  "Reduce MTTR; improve business continuity; reduce dependency on experts; prevent repeat failures; strengthen integration operations governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Related errors grouped across interface, system, dependency, and time window.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-IOS-003",
                                                 "title":  "US-IOS-003 - Probable-cause ranking",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Probable-cause ranking",
                                                 "soThat":  "Reduce MTTR; improve business continuity; reduce dependency on experts; prevent repeat failures; strengthen integration operations governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Likely cause displayed with evidence, similar incidents, and confidence.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-IOS-004",
                                                 "title":  "US-IOS-004 - Recovery guidance",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Recovery guidance",
                                                 "soThat":  "Reduce MTTR; improve business continuity; reduce dependency on experts; prevent repeat failures; strengthen integration operations governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Approved runbooks and next-best actions shown for human execution.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-IOS-005",
                                                 "title":  "US-IOS-005 - Resolver routing",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Resolver routing",
                                                 "soThat":  "Reduce MTTR; improve business continuity; reduce dependency on experts; prevent repeat failures; strengthen integration operations governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Recommended owner or resolver group based on interface, error pattern, and dependency.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-IOS-006",
                                                 "title":  "US-IOS-006 - Structural improvement backlog",
                                                 "persona":  "an implementation owner",
                                                 "want":  "Structural improvement backlog",
                                                 "soThat":  "Reduce MTTR; improve business continuity; reduce dependency on experts; prevent repeat failures; strengthen integration operations governance.",
                                                 "acceptanceCriteria":  [
                                                                            "Recurring patterns converted into engineering fixes, monitoring improvements, and runbook gaps.",
                                                                            "Owner, evidence, and status are captured.",
                                                                            "Human review is available for low-confidence or high-risk outcomes."
                                                                        ]
                                             }
                                         ],
                         "testCases":  [
                                           {
                                               "externalId":  "TC-IOS-001",
                                               "testCaseName":  "TC-IOS-001 - Validate Build Step 1",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Integration Operations Shield",
                                               "actionTitle":  "Confirm critical interfaces, owners, SLAs, and business-process impact.",
                                               "instructions":  [
                                                                    "Confirm critical interfaces, owners, SLAs, and business-process impact.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Clear operations pilot boundary. Evidence is captured for AI Integration Operations Shield."
                                           },
                                           {
                                               "externalId":  "TC-IOS-002",
                                               "testCaseName":  "TC-IOS-002 - Validate Build Step 2",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Integration Operations Shield",
                                               "actionTitle":  "Assess logs, monitoring, runbooks, incident history, and payload-sensitivity rules.",
                                               "instructions":  [
                                                                    "Assess logs, monitoring, runbooks, incident history, and payload-sensitivity rules.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Known readiness gaps. Evidence is captured for AI Integration Operations Shield."
                                           },
                                           {
                                               "externalId":  "TC-IOS-003",
                                               "testCaseName":  "TC-IOS-003 - Validate Build Step 3",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Integration Operations Shield",
                                               "actionTitle":  "Define canonical interface and error ontology.",
                                               "instructions":  [
                                                                    "Define canonical interface and error ontology.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Common operations data structure. Evidence is captured for AI Integration Operations Shield."
                                           },
                                           {
                                               "externalId":  "TC-IOS-004",
                                               "testCaseName":  "TC-IOS-004 - Validate Build Step 4",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Integration Operations Shield",
                                               "actionTitle":  "Stand up SAP BTP application shell, masking layer, and access model.",
                                               "instructions":  [
                                                                    "Stand up SAP BTP application shell, masking layer, and access model.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Secure solution foundation. Evidence is captured for AI Integration Operations Shield."
                                           },
                                           {
                                               "externalId":  "TC-IOS-005",
                                               "testCaseName":  "TC-IOS-005 - Validate Build Step 5",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Integration Operations Shield",
                                               "actionTitle":  "Configure Integration Suite, SAP Cloud ALM, ITSM, and observability connectors.",
                                               "instructions":  [
                                                                    "Configure Integration Suite, SAP Cloud ALM, ITSM, and observability connectors.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Connected operations evidence. Evidence is captured for AI Integration Operations Shield."
                                           },
                                           {
                                               "externalId":  "TC-IOS-006",
                                               "testCaseName":  "TC-IOS-006 - Validate Build Step 6",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Integration Operations Shield",
                                               "actionTitle":  "Implement deterministic severity, SLA, criticality, and routing rules first.",
                                               "instructions":  [
                                                                    "Implement deterministic severity, SLA, criticality, and routing rules first.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Explainable operations baseline. Evidence is captured for AI Integration Operations Shield."
                                           },
                                           {
                                               "externalId":  "TC-IOS-007",
                                               "testCaseName":  "TC-IOS-007 - Validate Build Step 7",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Integration Operations Shield",
                                               "actionTitle":  "Add AI clustering, probable-cause ranking, runbook retrieval, and summarization.",
                                               "instructions":  [
                                                                    "Add AI clustering, probable-cause ranking, runbook retrieval, and summarization.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Smarter recovery support. Evidence is captured for AI Integration Operations Shield."
                                           },
                                           {
                                               "externalId":  "TC-IOS-008",
                                               "testCaseName":  "TC-IOS-008 - Validate Build Step 8",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Integration Operations Shield",
                                               "actionTitle":  "Build interface cockpit, failure detail view, and recurring-pattern board.",
                                               "instructions":  [
                                                                    "Build interface cockpit, failure detail view, and recurring-pattern board.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Operational integration view. Evidence is captured for AI Integration Operations Shield."
                                           },
                                           {
                                               "externalId":  "TC-IOS-009",
                                               "testCaseName":  "TC-IOS-009 - Validate Build Step 9",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Integration Operations Shield",
                                               "actionTitle":  "Validate against historical failures and known major incidents.",
                                               "instructions":  [
                                                                    "Validate against historical failures and known major incidents.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Calibrated recommendations. Evidence is captured for AI Integration Operations Shield."
                                           },
                                           {
                                               "externalId":  "TC-IOS-010",
                                               "testCaseName":  "TC-IOS-010 - Validate Build Step 10",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate AI Integration Operations Shield",
                                               "actionTitle":  "Pilot on top critical interfaces with human-controlled recovery actions.",
                                               "instructions":  [
                                                                    "Pilot on top critical interfaces with human-controlled recovery actions.",
                                                                    "Capture implementation evidence and note deviations."
                                                                ],
                                               "expectedResult":  "Controlled adoption before scale. Evidence is captured for AI Integration Operations Shield."
                                           }
                                       ]
                     },
        "sources":  [
                        {
                            "label":  "Internal source document: AI_Integration_Operations_Shield_Customer_Ready_Solution_Design_No_Images.md",
                            "note":  "Customer-ready AI Integration Operations Shield solution design pack from the Downloads folder.",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Documentation repository pending",
        "nextStep":  "Select top business-critical interfaces for the pilot. Validate message logs, interface catalog, runbooks, and incident history. Define interface/error ontology and payload-masking rules. Back-test probable-cause and runbook suggestions on historical failures. Run live pilot with human-controlled recovery actions."
    },
    {
        "id":  "checklist-acc-016-developer",
        "laneKey":  "developer",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Brazil NFe Integration with SEFAZ \u0026 E-Document Cockpit",
        "status":  "Customer accelerator",
        "pattern":  "Taxation",
        "description":  "Product GAP for Inbound Nota Fiscal (Electronic)",
        "function":  "Product GAP for Inbound Nota Fiscal (Electronic)",
        "summary":  "Product GAP for Inbound Nota Fiscal (Electronic)",
        "useCase":  "Product GAP for Inbound Nota Fiscal (Electronic)",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through Developer extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected Developer lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-016",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "checklist-acc-021-inapp",
        "laneKey":  "inapp",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Custom Layout for Review Booklets using Manage KPIs and Reports app",
        "detailAliases":  [
                              "custom-layout-for-review-booklets-using-manage-kpi-and-reports-app"
                          ],
        "status":  "Customer accelerator",
        "pattern":  "Review Booklet",
        "description":  "Create a customer-specific Review Booklet layout in SAP S/4HANA Cloud Public Edition so business users can consume multiple analytical reports in one guided SAP Fiori experience.",
        "function":  "Build a governed Review Booklet reporting pack using Manage KPIs and Reports, Review Booklet Designer, released analytical queries, and software collections.",
        "summary":  "This customer accelerator defines how to create a customer-specific Review Booklet layout in SAP S/4HANA Cloud Public Edition so business users can consume multiple analytical reports in one guided SAP Fiori experience instead of relying on manual Excel packs or disconnected reports.",
        "useCase":  [
                        {
                            "text":  "Create a structured customer reporting pack using Manage KPIs and Reports and Review Booklet Designer."
                        },
                        {
                            "heading":  "It helps business users",
                            "items":  [
                                          "Review live SAP S/4HANA analytical data in one place.",
                                          "Combine multiple analytical queries into one guided reporting booklet.",
                                          "Replace manual Excel reporting packs with governed SAP Fiori reporting.",
                                          "Use common filters such as company code, fiscal year, period, ledger, currency, customer, supplier, cost center, profit center, or project.",
                                          "Switch between row sets, column sets, and page layouts without rebuilding reports.",
                                          "Drill from summary pages into detailed analytical apps or related SAP Fiori apps.",
                                          "Keep reporting layout changes inside clean-core in-app extensibility.",
                                          "Move the reporting asset through design, test, and production using SAP Cloud ALM and software collections."
                                      ]
                        }
                    ],
        "workingExample":  [
                               {
                                   "html":  `
                                     <div class="working-example">
                                       <p>The finance team needed a reporting pack that matched the monthly review process, but the standard SAP Review Booklet did not fully reflect its internal balance sheet, P&amp;L, variance, and drilldown structure.</p>
                                       <p>Instead of building a custom app or relying on Excel, the team used the Review Booklet Designer inside Manage KPIs and Reports. They copied the SAP-delivered Review Booklet, adapted the layout, configured business pages, rows, columns, filters, variables, styles, and navigation, then published it as a Fiori reporting tile.</p>
                                       <p>The result was a clean-core, key-user extensibility solution where finance users could open one guided booklet, apply common filters, review live SAP data, and drill into details during month-end reporting.</p>
                                       <div class="working-example-gallery" aria-label="Review Booklet working example screenshots">
                                         <figure>
                                           <img src="assets/working-examples/review-booklet/01-specialized-group-financial-statements.png" alt="Specialized Group Financial Statements Review Booklet with common filters and mirror report tabs." onerror="handleMissingExampleImage(this)" />
                                           <figcaption>Review Booklet opened as a guided Fiori reporting tile with shared filters.</figcaption>
                                         </figure>
                                         <figure>
                                           <img src="assets/working-examples/review-booklet/02-review-pages-overview.png" alt="Review Booklet pages showing overview, profit and loss by time, margin waterfall, and profit center waterfall views." onerror="handleMissingExampleImage(this)" />
                                           <figcaption>Business pages arranged for overview, P&amp;L, variance, and drilldown review.</figcaption>
                                         </figure>
                                         <figure>
                                           <img src="assets/working-examples/review-booklet/03-chart-and-layout-options.png" alt="Review Booklet examples with chart type selection, assets and liabilities layout, and separate rows and columns." onerror="handleMissingExampleImage(this)" />
                                           <figcaption>Layout options for tables, charts, row sets, column sets, and split reporting views.</figcaption>
                                         </figure>
                                       </div>
                                       <h3>How it was implemented in simple steps</h3>
                                       <ol class="working-example-steps">
                                         <li>Confirmed the reporting gap: the standard booklet layout did not match business review needs.</li>
                                         <li>Selected Review Booklet Designer as the standard SAP in-app extensibility option.</li>
                                         <li>Copied the SAP-delivered Group Financial Statements Review Booklet.</li>
                                         <li>Configured custom business pages for Balance Sheet, P&amp;L, Variance Review, and Drilldown.</li>
                                         <li>Assigned analytical queries, row sets, column sets, filters, variables, semantic styles, and navigation targets.</li>
                                         <li>Tested the booklet with real reporting periods, authorizations, filters, and reconciled totals.</li>
                                         <li>Published the final version as a Fiori tile for business users.</li>
                                       </ol>
                                     </div>
                                   `
                               }
                           ],
        "whenToUse":  [
                          {
                              "text":  "Use this when finance, procurement, sales, operations, or management reporting teams need a custom analytical reporting layout inside SAP Fiori."
                          },
                          {
                              "heading":  "Choose this when",
                              "items":  [
                                            "The requirement is mainly a reporting layout or reporting pack gap.",
                                            "The customer needs one guided review experience instead of many separate reports.",
                                            "The required data is available through released SAP analytical queries or custom analytical queries.",
                                            "Business users need pages, page groups, filters, variables, row sets, column sets, formatting, and navigation.",
                                            "The solution should stay clean-core using SAP-delivered in-app extensibility.",
                                            "The customer wants reusable reporting design without custom code.",
                                            "The reporting pack is consumed interactively by business users in SAP Fiori."
                                        ]
                          },
                          {
                              "heading":  "Do not choose this when",
                              "items":  [
                                            "The requirement needs transactional updates or write-back.",
                                            "The customer needs custom ABAP logic inside the reporting app.",
                                            "The data is not available through released analytical content.",
                                            "The customer needs complex cross-system reporting or external data blending.",
                                            "The customer needs SAC planning, BW-style modelling, scheduled story distribution, or pixel-perfect statutory forms.",
                                            "The calculation must be created inside the Review Booklet itself instead of in the underlying analytical query."
                                        ]
                          }
                      ],
        "implementation":  [
                               "Confirm the reporting requirement, business owner, target users, reporting frequency, key KPIs, required filters, and whether the scope is an as-is Excel/report replacement or a to-be analytical redesign.",
                               "Confirm the SAP scope and release: SAP S/4HANA Cloud Public Edition, Review Booklet Designer availability, Manage KPIs and Reports access, and whether required Review Booklet features are available in the customer tenant release.",
                               "Map the current process in Signavio: Excel packs, standard reports, manual filters, reconciliation steps, offline adjustments, review meetings, approval points, and downstream reporting consumers.",
                               "Design the to-be process in Signavio: user opens Review Booklet tile, enters variables, reviews page groups, drills into details, exports if allowed, records follow-up actions, and completes management review.",
                               "Create the SAP Cloud ALM requirement, for example: REQ-ANA-RB-001 - Custom Review Booklet Layout for Customer Reporting Requirements.",
                               "Create SAP Cloud ALM user stories for analytical query validation, booklet layout design, filter design, variable design, navigation, authorization, transport, testing, training, and go-live.",
                               "Confirm the analytical source for each booklet page using released SAP analytical queries, Query Browser, View Browser, or Custom Analytical Queries and Services.",
                               "If standard queries are not sufficient, create or copy a custom analytical query using released data sources only. Put restricted measures, calculated measures, filters, hierarchies, and parameters in the query layer, not in the Review Booklet.",
                               "Define the Review Booklet naming convention, for example: RB_FIN_REVIEW_V1 - Finance Review Booklet - Monthly Management Pack.",
                               {
                                   "text":  "Define page groups, for example:",
                                   "items":  [
                                                 "PG_10_Executive Summary",
                                                 "PG_20_Revenue and Margin",
                                                 "PG_30_Cost Review",
                                                 "PG_40_Customer Analysis",
                                                 "PG_50_Project or Service Review",
                                                 "PG_90_Detail Drilldown"
                                             ]
                               },
                               {
                                   "text":  "Define business pages, for example:",
                                   "items":  [
                                                 "BP_110_KPI Overview",
                                                 "BP_210_Revenue by Customer",
                                                 "BP_220_Margin by Product Group",
                                                 "BP_310_Cost by Cost Center",
                                                 "BP_410_Customer Profitability",
                                                 "BP_510_Project Financial Review",
                                                 "BP_910_Line Item Drilldown"
                                             ]
                               },
                               "Create or copy the Review Booklet in Manage KPIs and Reports -> Review Booklets.",
                               "Maintain booklet ID, name, description, owner, version, change reason, business area, and SAP Cloud ALM requirement reference.",
                               "Add analytical queries as data providers. Use one data provider per underlying analytical query.",
                               {
                                   "text":  "Define row sets, for example:",
                                   "items":  [
                                                 "Company code",
                                                 "Profit center",
                                                 "Cost center",
                                                 "Customer",
                                                 "Customer group",
                                                 "Product group",
                                                 "Segment",
                                                 "Project",
                                                 "Supplier",
                                                 "G/L account hierarchy"
                                             ]
                               },
                               {
                                   "text":  "Define column sets, for example:",
                                   "items":  [
                                                 "Actual current period",
                                                 "Actual year-to-date",
                                                 "Prior period",
                                                 "Prior year",
                                                 "Budget or plan, only if available",
                                                 "Absolute variance",
                                                 "Variance percentage",
                                                 "Quantity and amount view",
                                                 "Local currency and group currency view"
                                             ]
                               },
                               "Define global variables and filters such as company code, fiscal year, posting period, ledger, currency, controlling area, sales organization, purchasing organization, profit center, or project.",
                               "Keep mandatory variables visible unless a safe default is agreed with the business owner. Hide only non-mandatory variables where this improves usability.",
                               "Use booklet-level variables for values that must apply across all pages. Use page-level filters only when the filter applies to one specific reporting page.",
                               "Configure formatting for totals, subtotals, actuals, plans, variances, negative values, exception values, and contribution margin levels.",
                               "Configure navigation targets only where the user needs to move from summary analysis to a detailed analytical app or related SAP Fiori app.",
                               "Create the Fiori tile or assign the booklet to the relevant business catalog, depending on the available release and launchpad setup.",
                               {
                                   "text":  "Confirm business roles for:",
                                   "items":  [
                                                 "Analytics specialist / key user",
                                                 "Business report viewer",
                                                 "Security administrator",
                                                 "Test user",
                                                 "Release or transport owner",
                                                 "Business process owner"
                                             ]
                               },
                               "Validate authorization prerequisites, especially Review Booklet Designer access and business catalog assignment such as SAP_CORE_BC_EXT_RVB_PC where applicable.",
                               "Test happy path: user opens tile, enters variables, reviews pages, switches row and column sets, applies filters, validates totals, drills down, and exits cleanly.",
                               "Test exception paths: missing mandatory variables, unauthorized data, empty result set, invalid filter combinations, large data volume, failed navigation, and unavailable query.",
                               "Test security: user can only access the tile, booklet, reports, pages, and data they are authorized to see.",
                               "Test reconciliation: totals must match the agreed source analytical query, standard SAP report, or business-approved reconciliation baseline.",
                               "Test export behavior if Excel or PDF export is allowed. Confirm export from the final customer-created app, not only from preview mode.",
                               "Test transport and release movement: custom analytical queries, Review Booklet, tile or catalog assignment, and role changes must move in the correct sequence.",
                               "Test downstream impact: confirm no finance, procurement, sales, or operational process is changed unintentionally because this is a reporting-only asset.",
                               "Prepare go-live checklist: approved design, activated queries, tested booklet, security assigned, Cloud ALM test cases passed, defects closed, software collection imported, smoke test complete, and business owner sign-off captured.",
                               "Create final setup notes with screenshots, design workbook, data provider matrix, page matrix, filter matrix, test evidence, security matrix, transport sequence, and known limitations.",
                               "Link the GitHub source code only if developer extensibility or BTP code is introduced. For pure in-app extensibility, use GitHub only for documentation, templates, screenshots, setup notes, and Cloud ALM import files."
                           ],
        "collapsibleSections":  [
                                    {
                                        "title":  "Cloud ALM Requirement And User Story Template",
                                        "exports":  [
                                                        "requirement",
                                                        "user-stories"
                                                    ],
                                        "html":  `
                                          <h3>Requirement</h3>
                                          <dl class="field-list">
                                            <div><dt>Requirement ID</dt><dd><code class="detail-code">REQ-ANA-RB-001</code></dd></div>
                                            <div><dt>Requirement Name</dt><dd><code class="detail-code">Custom Review Booklet Layout for Customer Reporting Requirements</code></dd></div>
                                            <div><dt>Business Process Area</dt><dd>Analytics / Embedded Analytics / Management Reporting</dd></div>
                                            <div><dt>SAP Scope</dt><dd>SAP S/4HANA Cloud Public Edition</dd></div>
                                            <div><dt>Extensibility Lane</dt><dd>In-App Extensibility / Embedded Analytics</dd></div>
                                            <div><dt>Primary App</dt><dd>Manage KPIs and Reports</dd></div>
                                            <div><dt>Primary Capability</dt><dd>Review Booklet Designer</dd></div>
                                            <div><dt>Related Capability</dt><dd>Custom Analytical Queries and Services</dd></div>
                                            <div><dt>Business Owner</dt><dd>[Enter business owner]</dd></div>
                                            <div><dt>IT Owner</dt><dd>[Enter IT owner]</dd></div>
                                            <div><dt>Process Owner</dt><dd>[Enter process owner]</dd></div>
                                            <div><dt>Priority</dt><dd>High / Medium / Low</dd></div>
                                            <div><dt>Release</dt><dd>[Enter SAP release or project release]</dd></div>
                                          </dl>
                                          <h3>Business Need</h3>
                                          <p>Business users need a guided SAP Fiori reporting booklet that combines multiple analytical pages, filters, variables, row sets, column sets, formatting, and navigation into one governed reporting experience.</p>
                                          <h3>Problem Statement</h3>
                                          <p>Current reporting is performed using manual Excel packs, disconnected analytical reports, repeated filter entry, offline adjustments, and inconsistent reconciliation. This creates delays, manual effort, data inconsistency, and weak governance over management reporting.</p>
                                          <h3>Target Outcome</h3>
                                          <p>Create a clean-core Review Booklet in SAP S/4HANA Cloud Public Edition that allows users to open one Fiori tile, enter common variables, review structured reporting pages, drill into details, and reconcile figures to approved analytical sources.</p>
                                          <h3>User Stories</h3>
                                          <h4>US-RB-001: Analytical Source Validation</h4>
                                          <p>As an analytics specialist, I want to confirm the analytical query for each booklet page so that every page uses released and approved SAP analytical content.</p>
                                          <ul>
                                            <li>Source query is identified for every page.</li>
                                            <li>Query is available in Query Browser, View Browser, or Custom Analytical Queries and Services.</li>
                                            <li>Required fields, measures, variables, and filters are confirmed.</li>
                                            <li>Query results reconcile to the agreed source report.</li>
                                          </ul>
                                          <h4>US-RB-002: Custom Analytical Query Creation</h4>
                                          <p>As an analytics specialist, I want to create a custom analytical query where standard content is insufficient so that the Review Booklet can show customer-specific measures and dimensions.</p>
                                          <ul>
                                            <li>Only released data sources are used.</li>
                                            <li>Calculated and restricted measures are created in the query layer.</li>
                                            <li>Query preview returns expected data.</li>
                                            <li>Query is exposed for analytical consumption where required.</li>
                                            <li>Query authorization is validated for business users.</li>
                                          </ul>
                                          <h4>US-RB-003: Review Booklet Layout Design</h4>
                                          <p>As a business report owner, I want a structured Review Booklet layout so that users can review key reporting areas in a guided sequence.</p>
                                          <ul>
                                            <li>Booklet has approved name, description, owner, and version.</li>
                                            <li>Page groups are created according to the design.</li>
                                            <li>Business pages are created under the correct page groups.</li>
                                            <li>Row sets and column sets are assigned.</li>
                                            <li>Layout is approved by the business owner.</li>
                                          </ul>
                                          <h4>US-RB-004: Filters And Variables</h4>
                                          <p>As a report consumer, I want common variables and filters so that I can run the booklet for the correct reporting context.</p>
                                          <ul>
                                            <li>Mandatory variables are visible.</li>
                                            <li>Default values are documented and approved.</li>
                                            <li>Booklet-level variables apply consistently across pages.</li>
                                            <li>Page-level filters apply only to intended pages.</li>
                                            <li>Invalid or missing variable handling is tested.</li>
                                          </ul>
                                          <h4>US-RB-005: Navigation And Drilldown</h4>
                                          <p>As a report consumer, I want to drill from summary pages into detailed analytical views or related SAP Fiori apps so that I can investigate variances.</p>
                                          <ul>
                                            <li>Navigation target is defined for each drilldown requirement.</li>
                                            <li>Semantic object and action are confirmed where applicable.</li>
                                            <li>Navigation works for authorized users.</li>
                                            <li>Navigation fails safely for unauthorized users.</li>
                                            <li>Context transfer is tested and documented.</li>
                                          </ul>
                                          <h4>US-RB-006: Authorization And Access</h4>
                                          <p>As a security administrator, I want correct role assignments so that only authorized users can design, test, transport, or consume the Review Booklet.</p>
                                          <ul>
                                            <li>Designer role is assigned only to key users.</li>
                                            <li>Business viewer role is assigned to consumers.</li>
                                            <li>Data restrictions are validated.</li>
                                            <li>Review Booklet access is visible in Manage KPIs and Reports for designers.</li>
                                            <li>Unauthorized users cannot access restricted data.</li>
                                          </ul>
                                          <h4>US-RB-007: Transport And Release Movement</h4>
                                          <p>As a release owner, I want the Review Booklet and dependent objects moved through the landscape in the correct sequence so that production deployment is controlled.</p>
                                          <ul>
                                            <li>Software collection includes required extension items.</li>
                                            <li>Dependencies are checked before export.</li>
                                            <li>Import sequence is documented.</li>
                                            <li>Test tenant import is validated before production.</li>
                                            <li>Production smoke test is completed.</li>
                                          </ul>
                                          <h4>US-RB-008: Business Testing And Go-Live</h4>
                                          <p>As a business owner, I want end-to-end testing and sign-off so that the reporting booklet is ready for production use.</p>
                                          <ul>
                                            <li>Happy-path test is passed.</li>
                                            <li>Exception-path test is passed.</li>
                                            <li>Reconciliation test is passed.</li>
                                            <li>Authorization test is passed.</li>
                                            <li>Export test is passed if export is allowed.</li>
                                            <li>Business sign-off is captured in SAP Cloud ALM.</li>
                                          </ul>
                                        `
                                    },
                                    {
                                        "title":  "Role And Authorization Matrix",
                                        "html":  `
                                          <div class="detail-table-wrap">
                                            <table class="detail-table">
                                              <thead><tr><th>Role</th><th>Responsibility</th><th>Required Access</th><th>Validation</th></tr></thead>
                                              <tbody>
                                                <tr><td>Analytics Specialist / Key User</td><td>Creates or copies Review Booklet, configures pages, variables, row sets, column sets, formatting, and navigation.</td><td>Manage KPIs and Reports, Review Booklet Designer, relevant analytics catalogs such as Review Booklet catalog where applicable.</td><td>User can see Review Booklets area and edit booklet.</td></tr>
                                                <tr><td>Custom Analytical Query Designer</td><td>Creates or adapts custom analytical queries using released data sources.</td><td>Custom Analytical Queries and Services, Query Browser, View Browser.</td><td>User can create, preview, and expose query.</td></tr>
                                                <tr><td>Business Report Viewer</td><td>Consumes the final Review Booklet from SAP Fiori launchpad.</td><td>Assigned tile/catalog for the customer-created app and authorization for underlying analytical data.</td><td>User can open tile and view only authorized data.</td></tr>
                                                <tr><td>Security Administrator</td><td>Maintains business roles, catalogs, restrictions, and user assignments.</td><td>Maintain Business Roles / Identity and access administration.</td><td>User access matches role design.</td></tr>
                                                <tr><td>Test User</td><td>Executes business test cases using representative business authorization.</td><td>Same access as intended business consumer.</td><td>Test results reflect real business access.</td></tr>
                                                <tr><td>Release / Transport Owner</td><td>Moves extension items through software collection and import process.</td><td>Export Software Collection / Import Collection.</td><td>Software collection export/import completed without unresolved dependencies.</td></tr>
                                                <tr><td>Business Process Owner</td><td>Approves report design, reconciliation, and go-live readiness.</td><td>Viewer access plus approval responsibility in SAP Cloud ALM.</td><td>Sign-off captured.</td></tr>
                                                <tr><td>Support Owner</td><td>Supports post-go-live issues and known limitations.</td><td>Display access to setup notes, test evidence, and role design.</td><td>Support handover completed.</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                          <h3>Authorization checks to include</h3>
                                          <ul>
                                            <li>Designer can access Manage KPIs and Reports.</li>
                                            <li>Designer can access Review Booklet Designer.</li>
                                            <li>Designer can maintain or copy Review Booklet.</li>
                                            <li>Query designer can maintain custom analytical queries.</li>
                                            <li>Viewer can access final tile but cannot edit design.</li>
                                            <li>Viewer sees only authorized company codes, ledgers, profit centers, or other restricted data.</li>
                                            <li>Unauthorized user cannot access tile or underlying query data.</li>
                                            <li>Transport owner can export and import software collections.</li>
                                            <li>Role changes are documented and approved.</li>
                                          </ul>
                                        `
                                    },
                                    {
                                        "title":  "Executable Test Script",
                                        "exports":  [
                                                        "test-cases"
                                                    ],
                                        "html":  `
                                          <div class="detail-table-wrap">
                                            <table class="detail-table">
                                              <thead><tr><th>Test ID</th><th>Test Scenario</th><th>Preconditions</th><th>Steps</th><th>Expected Result</th><th>Status</th></tr></thead>
                                              <tbody>
                                                <tr><td>TC-RB-001</td><td>Open Review Booklet Designer</td><td>Designer role assigned</td><td>Open Manage KPIs and Reports and navigate to Review Booklets.</td><td>Review Booklets area is visible and accessible.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-002</td><td>Create or copy Review Booklet</td><td>Source booklet or design available</td><td>Create new booklet or copy existing booklet.</td><td>Booklet shell is created with name, description, and owner.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-003</td><td>Add data provider</td><td>Analytical query identified</td><td>Add approved analytical query as data provider.</td><td>Query is added without error.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-004</td><td>Validate query result</td><td>Query contains test data</td><td>Preview query or related page.</td><td>Results match source analytical query.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-005</td><td>Configure page groups</td><td>Design approved</td><td>Create page groups in agreed sequence.</td><td>Page groups appear in correct order.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-006</td><td>Configure business pages</td><td>Page matrix approved</td><td>Create pages under each page group.</td><td>Pages are assigned to correct groups.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-007</td><td>Configure row sets</td><td>Required dimensions available</td><td>Add row sets such as company code, customer, product, cost center.</td><td>Row set switching works.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-008</td><td>Configure column sets</td><td>Required measures available</td><td>Add column sets such as actual, YTD, prior year, variance.</td><td>Column set switching works.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-009</td><td>Configure global variables</td><td>Variables identified</td><td>Add fiscal year, period, company code, ledger, currency.</td><td>Variables appear at runtime.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-010</td><td>Mandatory variable validation</td><td>Mandatory variables configured</td><td>Run booklet without required value.</td><td>System prevents execution or prompts for required value.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-011</td><td>Page-level filter validation</td><td>Page-level filter configured</td><td>Open filtered page and compare to unfiltered page.</td><td>Filter affects only intended page.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-012</td><td>Formatting validation</td><td>Formatting rules configured</td><td>Review totals, subtotals, variances, negative values.</td><td>Formatting appears as designed.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-013</td><td>Navigation validation</td><td>Navigation target configured</td><td>Select relevant value and trigger navigation.</td><td>Correct target app opens where authorized.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-014</td><td>Unauthorized navigation</td><td>Restricted user available</td><td>Trigger navigation without target authorization.</td><td>Access is blocked safely.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-015</td><td>Viewer access</td><td>Viewer role assigned</td><td>Open final Fiori tile as business user.</td><td>Booklet opens in display mode.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-016</td><td>Data restriction</td><td>Restricted test user available</td><td>Run booklet for restricted company code/profit center.</td><td>User sees only authorized data.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-017</td><td>Empty result set</td><td>Filter combination with no data</td><td>Run booklet with no-data filter.</td><td>Empty state appears without failure.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-018</td><td>Invalid filter combination</td><td>Invalid values available</td><td>Run booklet with invalid combination.</td><td>System handles error clearly.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-019</td><td>Large data volume</td><td>High-volume filter available</td><td>Run booklet for broad data range.</td><td>Booklet loads within acceptable performance threshold.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-020</td><td>Reconciliation</td><td>Source report available</td><td>Compare totals against source analytical query or approved report.</td><td>Values match or variance is explained.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-021</td><td>Export behavior</td><td>Export allowed</td><td>Export from final customer-created app.</td><td>Export works according to agreed policy.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-022</td><td>Transport dependency check</td><td>Software collection prepared</td><td>Add booklet and dependencies, run dependency check.</td><td>No unresolved dependencies remain.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-023</td><td>Test tenant import</td><td>Export completed</td><td>Import software collection into test tenant.</td><td>Booklet and dependencies are available.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-024</td><td>Production smoke test</td><td>Production import completed</td><td>Open tile, run default variable set, check key page.</td><td>Booklet works in production.</td><td>Not Started</td></tr>
                                                <tr><td>TC-RB-025</td><td>Downstream process check</td><td>Business users available</td><td>Confirm no transactional or operational process changed.</td><td>Reporting-only scope is confirmed.</td><td>Not Started</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                          <h3>Defect severity guide</h3>
                                          <ul>
                                            <li>High: Booklet cannot open, data is incorrect, unauthorized data is visible, transport fails.</li>
                                            <li>Medium: One page, filter, navigation, or export function fails but core booklet works.</li>
                                            <li>Low: Label, formatting, ordering, or documentation issue.</li>
                                          </ul>
                                        `
                                    },
                                    {
                                        "title":  "Transport / Release Checklist",
                                        "html":  `
                                          <h3>Before Export</h3>
                                          <ul>
                                            <li>Confirm all custom analytical queries are activated.</li>
                                            <li>Confirm Review Booklet is saved as final or ready for release according to tenant process.</li>
                                            <li>Confirm Fiori tile or application assignment is complete.</li>
                                            <li>Confirm role and catalog changes are documented.</li>
                                            <li>Confirm dependencies are known: queries, booklet, tile, catalogs, roles, custom fields if any.</li>
                                            <li>Confirm SAP Cloud ALM user stories and test cases are linked.</li>
                                            <li>Confirm business owner has approved movement to test.</li>
                                          </ul>
                                          <h3>Software Collection</h3>
                                          <ul>
                                            <li>Create or update software collection.</li>
                                            <li>Add custom analytical queries.</li>
                                            <li>Add Review Booklet object where available as transportable extension item.</li>
                                            <li>Add related tile/application configuration where applicable.</li>
                                            <li>Add dependent custom fields or analytical objects if used.</li>
                                            <li>Run dependency check.</li>
                                            <li>Resolve missing dependencies.</li>
                                            <li>Record collection name, version, export date, source tenant, and owner.</li>
                                          </ul>
                                          <h3>Test Tenant Import</h3>
                                          <ul>
                                            <li>Import software collection into test tenant.</li>
                                            <li>Confirm import log has no unresolved errors.</li>
                                            <li>Assign test users and roles.</li>
                                            <li>Open Manage KPIs and Reports and confirm booklet exists.</li>
                                            <li>Open final Fiori tile and confirm booklet is accessible.</li>
                                            <li>Run smoke test with default variables.</li>
                                            <li>Run reconciliation test.</li>
                                            <li>Run authorization test.</li>
                                            <li>Record evidence in SAP Cloud ALM.</li>
                                          </ul>
                                          <h3>Production Import</h3>
                                          <ul>
                                            <li>Confirm change approval.</li>
                                            <li>Confirm production import window.</li>
                                            <li>Confirm rollback or mitigation plan.</li>
                                            <li>Import software collection.</li>
                                            <li>Validate import log.</li>
                                            <li>Assign or confirm production roles.</li>
                                            <li>Open tile as business viewer.</li>
                                            <li>Run production smoke test.</li>
                                            <li>Capture screenshot evidence.</li>
                                            <li>Notify business owner and support owner.</li>
                                          </ul>
                                          <h3>Post Import</h3>
                                          <ul>
                                            <li>Confirm SAP Cloud ALM deployment task is complete.</li>
                                            <li>Close transport task only after smoke test passes.</li>
                                            <li>Update final setup notes.</li>
                                            <li>Record known limitations and support contacts.</li>
                                            <li>Move unresolved minor defects to hypercare backlog.</li>
                                          </ul>
                                        `
                                    },
                                    {
                                        "title":  "Go-Live Acceptance Criteria",
                                        "html":  `
                                          <h3>Functional Readiness</h3>
                                          <ul>
                                            <li>Review Booklet is created or copied successfully.</li>
                                            <li>All required page groups and pages are available.</li>
                                            <li>All required data providers are assigned.</li>
                                            <li>Row sets and column sets work as designed.</li>
                                            <li>Booklet-level and page-level filters work correctly.</li>
                                            <li>Mandatory variables are visible and validated.</li>
                                            <li>Formatting is applied for totals, subtotals, variances, and exceptions.</li>
                                            <li>Navigation targets work for authorized users.</li>
                                            <li>Export behavior is tested if export is allowed.</li>
                                          </ul>
                                          <h3>Data Readiness</h3>
                                          <ul>
                                            <li>All values reconcile to approved analytical query or source report.</li>
                                            <li>Variances are documented and approved.</li>
                                            <li>Currency, ledger, fiscal year, period, and company code logic are validated.</li>
                                            <li>Authorization-based data restrictions are confirmed.</li>
                                            <li>No unauthorized data exposure is found.</li>
                                          </ul>
                                          <h3>Security Readiness</h3>
                                          <ul>
                                            <li>Designer access is restricted to authorized key users.</li>
                                            <li>Viewer access is assigned to business consumers.</li>
                                            <li>Security administrator has approved role design.</li>
                                            <li>Test user results match expected production access.</li>
                                            <li>Access to underlying analytical queries is validated.</li>
                                          </ul>
                                          <h3>Release Readiness</h3>
                                          <ul>
                                            <li>Software collection is exported and imported successfully.</li>
                                            <li>Dependencies are checked and resolved.</li>
                                            <li>Production import is completed.</li>
                                            <li>Production smoke test is passed.</li>
                                            <li>Cloud ALM deployment task is updated.</li>
                                            <li>Business owner is notified.</li>
                                          </ul>
                                          <h3>Business Readiness</h3>
                                          <ul>
                                            <li>Business owner approves layout and content.</li>
                                            <li>Process owner confirms the to-be process.</li>
                                            <li>Test cases are passed or accepted with documented exceptions.</li>
                                            <li>Training or quick reference material is available.</li>
                                            <li>Support owner accepts handover.</li>
                                            <li>Hypercare process is confirmed.</li>
                                          </ul>
                                          <h3>Final Sign-Off</h3>
                                          <div class="detail-table-wrap">
                                            <table class="detail-table">
                                              <thead><tr><th>Sign-Off Area</th><th>Owner</th><th>Evidence Required</th><th>Status</th></tr></thead>
                                              <tbody>
                                                <tr><td>Functional Design</td><td>Business Owner</td><td>Approved page matrix and layout screenshots.</td><td>Pending</td></tr>
                                                <tr><td>Data Reconciliation</td><td>Process Owner</td><td>Reconciliation workbook or test evidence.</td><td>Pending</td></tr>
                                                <tr><td>Security</td><td>Security Owner</td><td>Role matrix and user test evidence.</td><td>Pending</td></tr>
                                                <tr><td>Transport</td><td>Release Owner</td><td>Import logs and smoke test evidence.</td><td>Pending</td></tr>
                                                <tr><td>Support Handover</td><td>Support Owner</td><td>Setup notes and known limitations.</td><td>Pending</td></tr>
                                                <tr><td>Go-Live Approval</td><td>Project Owner</td><td>SAP Cloud ALM approval or sign-off record.</td><td>Pending</td></tr>
                                              </tbody>
                                            </table>
                                          </div>
                                          <h3>Go-live decision</h3>
                                          <ul>
                                            <li>Go: all high-severity tests passed, no unauthorized data exposure, reconciliation approved, production smoke test passed.</li>
                                            <li>Conditional Go: only low-severity cosmetic issues remain and business owner accepts them.</li>
                                            <li>No-Go: incorrect data, missing authorization control, failed import, failed smoke test, or unresolved high-severity defect.</li>
                                          </ul>
                                        `
                                    }
                                ],
        "cloudAlm":  {
                         "businessProcess":  "Analytics / Embedded Analytics / Management Reporting",
                         "workstream":  "Analytics / Embedded Analytics",
                         "tags":  [
                                      "Review Booklet",
                                      "Manage KPIs and Reports",
                                      "In-App Extensibility",
                                      "Embedded Analytics"
                                  ],
                         "requirement":  {
                                             "externalId":  "REQ-ANA-RB-001",
                                             "title":  "Custom Review Booklet Layout for Customer Reporting Requirements",
                                             "description":  "<p>Create a customer-specific Review Booklet in SAP S/4HANA Cloud Public Edition using Manage KPIs and Reports and Review Booklet Designer.</p><h2>Business Need</h2><p>Business users need one guided SAP Fiori reporting pack that replaces manual Excel packs and disconnected analytical reports.</p><h2>Target Outcome</h2><p>Users open one Fiori tile, enter common variables, review approved page groups, drill into details, and reconcile figures to approved analytical sources.</p>",
                                             "status":  "Not Started",
                                             "priority":  "High",
                                             "source":  "External",
                                             "businessProcess":  "Analytics / Embedded Analytics / Management Reporting"
                                         },
                         "userStories":  [
                                             {
                                                 "externalId":  "US-RB-001",
                                                 "title":  "US-RB-001 - Analytical source validation",
                                                 "persona":  "an analytics specialist",
                                                 "want":  "to confirm the analytical query for each booklet page",
                                                 "soThat":  "every page uses released and approved SAP analytical content",
                                                 "acceptanceCriteria":  [
                                                                            "Source query is identified for every page.",
                                                                            "Query is available in Query Browser, View Browser, or Custom Analytical Queries and Services.",
                                                                            "Required fields, measures, variables, and filters are confirmed.",
                                                                            "Query result reconciles to the approved baseline."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-RB-002",
                                                 "title":  "US-RB-002 - Custom analytical query creation",
                                                 "persona":  "an analytics specialist",
                                                 "want":  "to create a custom analytical query where standard content is insufficient",
                                                 "soThat":  "the Review Booklet can show customer-specific measures and dimensions",
                                                 "acceptanceCriteria":  [
                                                                            "Only released data sources are used.",
                                                                            "Calculated and restricted measures are created in the query layer.",
                                                                            "Query preview returns expected data.",
                                                                            "Query authorization is validated for business users."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-RB-003",
                                                 "title":  "US-RB-003 - Review Booklet layout design",
                                                 "persona":  "a business report owner",
                                                 "want":  "a structured Review Booklet layout",
                                                 "soThat":  "users can review key reporting areas in a guided sequence",
                                                 "acceptanceCriteria":  [
                                                                            "Booklet has approved name, description, owner, and version.",
                                                                            "Page groups are created according to design.",
                                                                            "Business pages are assigned to correct page groups.",
                                                                            "Row sets and column sets are assigned.",
                                                                            "Layout is approved by business owner."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-RB-004",
                                                 "title":  "US-RB-004 - Filters and variables",
                                                 "persona":  "a report consumer",
                                                 "want":  "common variables and filters",
                                                 "soThat":  "I can run the booklet for the correct reporting context",
                                                 "acceptanceCriteria":  [
                                                                            "Mandatory variables are visible.",
                                                                            "Default values are documented and approved.",
                                                                            "Booklet-level variables apply consistently across pages.",
                                                                            "Page-level filters apply only to intended pages.",
                                                                            "Invalid or missing variable behavior is tested."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-RB-005",
                                                 "title":  "US-RB-005 - Navigation and drilldown",
                                                 "persona":  "a report consumer",
                                                 "want":  "to drill from summary pages into detailed analytical views or related SAP Fiori apps",
                                                 "soThat":  "I can investigate variances",
                                                 "acceptanceCriteria":  [
                                                                            "Navigation target is defined for each drilldown requirement.",
                                                                            "Semantic object/action or target app is confirmed where applicable.",
                                                                            "Navigation works for authorized users.",
                                                                            "Navigation fails safely for unauthorized users.",
                                                                            "Context transfer is tested and documented."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-RB-006",
                                                 "title":  "US-RB-006 - Authorization and access",
                                                 "persona":  "a security administrator",
                                                 "want":  "correct role assignments",
                                                 "soThat":  "only authorized users can design, test, transport, or consume the Review Booklet",
                                                 "acceptanceCriteria":  [
                                                                            "Designer role is assigned only to key users.",
                                                                            "Business viewer role is assigned to consumers.",
                                                                            "Data restrictions are validated.",
                                                                            "Review Booklet access is visible in Manage KPIs and Reports for designers.",
                                                                            "Unauthorized users cannot access restricted data."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-RB-007",
                                                 "title":  "US-RB-007 - Transport and release movement",
                                                 "persona":  "a release owner",
                                                 "want":  "the Review Booklet and dependent objects moved through the landscape in the correct sequence",
                                                 "soThat":  "production deployment is controlled",
                                                 "acceptanceCriteria":  [
                                                                            "Software collection includes required extension items.",
                                                                            "Dependencies are checked before export.",
                                                                            "Import sequence is documented.",
                                                                            "Test tenant import is validated before production.",
                                                                            "Production smoke test is completed."
                                                                        ]
                                             },
                                             {
                                                 "externalId":  "US-RB-008",
                                                 "title":  "US-RB-008 - Business testing and go-live",
                                                 "persona":  "a business owner",
                                                 "want":  "end-to-end testing and sign-off",
                                                 "soThat":  "the reporting booklet is ready for production use",
                                                 "acceptanceCriteria":  [
                                                                            "Happy-path test is passed.",
                                                                            "Exception-path test is passed.",
                                                                            "Reconciliation test is passed.",
                                                                            "Authorization test is passed.",
                                                                            "Export test is passed if export is allowed.",
                                                                            "Business sign-off is captured in SAP Cloud ALM."
                                                                        ]
                                             }
                                         ],
                         "testCases":  [
                                           {
                                               "testCaseName":  "RB-001 - Validate Review Booklet Prerequisites and Access",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Confirm tenant and release scope",
                                               "actionTitle":  "Confirm product scope",
                                               "instructions":  [
                                                                    "Log on to the SAP S/4HANA Cloud Public Edition tenant.",
                                                                    "Confirm the project release and target tenant: development, test, or production.",
                                                                    "Confirm Manage KPIs and Reports is available in SAP Fiori launchpad.",
                                                                    "Confirm Review Booklet Designer access is available for the designer role."
                                                                ],
                                               "expectedResult":  "Tenant, release, Manage KPIs and Reports access, and Review Booklet Designer access are confirmed."
                                           },
                                           {
                                               "testCaseName":  "RB-002 - Create or Copy Customer Review Booklet",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Create booklet shell",
                                               "actionTitle":  "Create or copy booklet",
                                               "instructions":  [
                                                                    "Open Manage KPIs and Reports.",
                                                                    "Navigate to Review Booklets.",
                                                                    "Copy the closest SAP-delivered booklet or create a new booklet.",
                                                                    "Maintain the approved booklet ID, name, owner, version, business area, and Cloud ALM requirement reference."
                                                                ],
                                               "expectedResult":  "Customer booklet shell is created and traceable to REQ-ANA-RB-001."
                                           },
                                           {
                                               "testCaseName":  "RB-003 - Add Data Providers and Validate Queries",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Configure analytical queries",
                                               "actionTitle":  "Add and validate data providers",
                                               "instructions":  [
                                                                    "Add one data provider per underlying analytical query.",
                                                                    "Assign the approved analytical query for each provider.",
                                                                    "Preview query results and validate fields, measures, variables, filters, currency, and unit handling.",
                                                                    "Compare totals with the agreed source analytical report."
                                                                ],
                                               "expectedResult":  "All required data providers are assigned and query results reconcile to the approved baseline."
                                           },
                                           {
                                               "testCaseName":  "RB-004 - Configure Page Groups, Pages, Row Sets, and Column Sets",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Configure booklet structure",
                                               "actionTitle":  "Create reporting layout structure",
                                               "instructions":  [
                                                                    "Create approved page groups such as executive summary, revenue and margin, cost review, customer analysis, and detail drilldown.",
                                                                    "Create business pages and assign each page to the correct page group.",
                                                                    "Create row sets and column sets required for the reporting pack.",
                                                                    "Confirm the layout sequence with the business owner."
                                                                ],
                                               "expectedResult":  "Page groups, business pages, row sets, and column sets are available in the approved order."
                                           },
                                           {
                                               "testCaseName":  "RB-005 - Configure Variables, Filters, Formatting, and Navigation",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Configure runtime behavior",
                                               "actionTitle":  "Validate filters, formatting, and navigation",
                                               "instructions":  [
                                                                    "Add global variables such as company code, fiscal year, posting period, ledger, and currency.",
                                                                    "Apply booklet-level filters where values must apply across all pages.",
                                                                    "Apply page-level filters only where a filter is specific to one page.",
                                                                    "Configure totals, subtotals, variances, negative values, and exception formatting.",
                                                                    "Configure navigation targets where users need drilldown."
                                                                ],
                                               "expectedResult":  "Runtime prompts, filters, formatting, and navigation behave as designed."
                                           },
                                           {
                                               "testCaseName":  "RB-006 - Execute Business Viewer Happy Path",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Run end-to-end business flow",
                                               "actionTitle":  "Open tile and review booklet pages",
                                               "instructions":  [
                                                                    "Log on as a business report viewer.",
                                                                    "Open the customer Review Booklet tile from SAP Fiori launchpad.",
                                                                    "Enter approved reporting variables.",
                                                                    "Review the page groups and pages.",
                                                                    "Switch row sets and column sets, apply allowed filters, and drill into details where configured."
                                                                ],
                                               "expectedResult":  "The business user can consume the Review Booklet end to end without design access."
                                           },
                                           {
                                               "testCaseName":  "RB-007 - Validate Security, Exceptions, and Export",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Validate negative and security paths",
                                               "actionTitle":  "Run exception and authorization checks",
                                               "instructions":  [
                                                                    "Run the booklet with a missing mandatory variable.",
                                                                    "Run the booklet as a restricted test user.",
                                                                    "Run the booklet using an invalid or no-data filter combination.",
                                                                    "Test export from the final customer-created app if export is allowed."
                                                                ],
                                               "expectedResult":  "Mandatory variables are enforced, unauthorized data is not exposed, empty or invalid result sets are handled safely, and export follows the agreed policy."
                                           },
                                           {
                                               "testCaseName":  "RB-008 - Transport, Import, and Go-Live Smoke Test",
                                               "priority":  "High",
                                               "status":  "Prepared",
                                               "activityTitle":  "Move through release path",
                                               "actionTitle":  "Validate transport and go-live readiness",
                                               "instructions":  [
                                                                    "Add custom analytical queries, Review Booklet object, tile/application configuration, and dependent extension items to the software collection where applicable.",
                                                                    "Run dependency check and resolve missing dependencies.",
                                                                    "Import into the test tenant and run smoke testing.",
                                                                    "Import into production after approval.",
                                                                    "Run production smoke test and capture business sign-off."
                                                                ],
                                               "expectedResult":  "Transport movement completes successfully and production smoke test passes."
                                           }
                                       ]
                     },
        "sources":  [
                        {
                            "label":  "Open source",
                            "note":  "SAP Help source for creating and maintaining Review Booklets in Manage KPIs and Reports.",
                            "url":  "https://help.sap.com/docs/SAP_S4HANA_CLOUD/a630d57fc5004c6383e7a81efee7a8bb/68b8107b923a4538b42920caa2dee102.html"
                        },
                        {
                            "label":  "Open reference",
                            "note":  "SAP Help reference for the related Review Booklet setup path.",
                            "url":  "https://help.sap.com/docs/SAP_S4HANA_CLOUD/a630d57fc5004c6383e7a81efee7a8bb/d4d4101b03754a84a7d26893911f7dbc.html",
                            "actionLabel":  "Open reference"
                        },
                        {
                            "label":  "SAP Help: Review Booklet Designer",
                            "note":  "Use this to confirm the Review Booklet Designer wizard and maintenance flow.",
                            "url":  "https://help.sap.com/docs/SAP_S4HANA_CLOUD/a630d57fc5004c6383e7a81efee7a8bb/2acb23f7cabc472a8aec1988ed15b1ac.html"
                        },
                        {
                            "label":  "SAP Learning: Creating Review Booklets",
                            "note":  "Use this to understand the Review Booklet structure: data providers, pages, page groups, row sets, column sets, variables, formatting, and navigation.",
                            "url":  "https://learning.sap.com/courses/discovering-sap-s-4hana-embedded-analytics/creating-review-booklets"
                        },
                        {
                            "label":  "SAP Help: Custom Analytical Queries and Services",
                            "note":  "Use this when standard analytical queries do not satisfy the customer reporting requirement.",
                            "url":  "https://help.sap.com/docs/SAP_S4HANA_CLOUD/0f69f8fb28ac4bf48d2b57b9637e81fa/4ef099d254cd4f8a96df001496f53952.html"
                        },
                        {
                            "label":  "SAP Help: Export and Import Software Collections",
                            "note":  "Use this to plan movement from development or customizing tenant to test and production.",
                            "url":  "https://help.sap.com/docs/SAP_S4HANA_CLOUD/0f69f8fb28ac4bf48d2b57b9637e81fa/f0d605f1bddb471ba1de8a3b5a41d71f.html"
                        },
                        {
                            "label":  "SAP KBA preview: Review Booklet tab missing",
                            "note":  "Use this for troubleshooting authorization issues, especially missing Review Booklet access in Manage KPIs and Reports.",
                            "url":  "https://userapps.support.sap.com/sap/support/knowledge/en/3521484"
                        }
                    ],
        "url":  "",
        "linkLabel":  "Documentation repository pending",
        "nextStep":  "Create the customer-ready accelerator pack: design workbook, Review Booklet page matrix, data provider matrix, executable test script, security matrix, transport checklist, go-live checklist, setup notes, screenshots, and Cloud ALM story import template."
    },
    {
        "id":  "checklist-acc-023-side",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Journal Upload for Currencies \u0026 Taxes",
        "status":  "Customer accelerator",
        "pattern":  "CAP",
        "description":  "Upload Journal Entries",
        "function":  "Upload Journal Entries",
        "summary":  "Upload Journal Entries",
        "useCase":  "Upload Journal Entries",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through Side-by-Side extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected Side-by-Side lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-023",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "checklist-acc-026-inapp",
        "laneKey":  "inapp",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Asset History Sheet for Multiple Company Codes",
        "status":  "Customer accelerator",
        "pattern":  "FI-AA",
        "description":  "Asset history Sheet - There is no app that allows us to run the report for multiple company codes. Allows only single company code.",
        "function":  "Asset history Sheet - There is no app that allows us to run the report for multiple company codes. Allows only single company code.",
        "summary":  "Asset history Sheet - There is no app that allows us to run the report for multiple company codes. Allows only single company code.",
        "useCase":  "Asset history Sheet - There is no app that allows us to run the report for multiple company codes. Allows only single company code.",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through In-App extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected In-App lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-026",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "checklist-acc-032-side",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Outgoing Bank Statement - SWIFT/FILE/API Integration using 2YM",
        "status":  "Customer accelerator",
        "pattern":  "Integration",
        "description":  "Missing documentation from SAP as well as misleading documentation about the use of MBC for every customer as it carries a hefty licensing \u0026 Maintenance costs",
        "function":  "Missing documentation from SAP as well as misleading documentation about the use of MBC for every customer as it carries a hefty licensing \u0026 Maintenance costs",
        "summary":  "Missing documentation from SAP as well as misleading documentation about the use of MBC for every customer as it carries a hefty licensing \u0026 Maintenance costs",
        "useCase":  "Missing documentation from SAP as well as misleading documentation about the use of MBC for every customer as it carries a hefty licensing \u0026 Maintenance costs",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through Side-by-Side extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected Side-by-Side lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-032",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "checklist-acc-033-side",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Incoming Bank Statement - SWIFT/FILE/API",
        "status":  "Customer accelerator",
        "pattern":  "Integration",
        "description":  "Enable Custom Fiori which will use the IFLOWS to connect to the BANK API\u0027s to pull the required information",
        "function":  "Enable Custom Fiori which will use the IFLOWS to connect to the BANK API\u0027s to pull the required information",
        "summary":  "Enable Custom Fiori which will use the IFLOWS to connect to the BANK API\u0027s to pull the required information",
        "useCase":  "Enable Custom Fiori which will use the IFLOWS to connect to the BANK API\u0027s to pull the required information",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through Side-by-Side extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected Side-by-Side lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-033",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "checklist-acc-038-inapp",
        "laneKey":  "inapp",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Lease Contracts - reporting requirements",
        "status":  "Customer accelerator",
        "pattern":  "REFX",
        "description":  "No Sunch functionality exists in Cloud",
        "function":  "No Sunch functionality exists in Cloud",
        "summary":  "No Sunch functionality exists in Cloud",
        "useCase":  "No Sunch functionality exists in Cloud",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through In-App extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected In-App lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-038",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "checklist-acc-040-inapp",
        "laneKey":  "inapp",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Lease liability movement reports - multiple contracts",
        "status":  "Customer accelerator",
        "pattern":  "REFX",
        "description":  "Leasing Liabilities Movement Report fr multiple leasing contracts",
        "function":  "Leasing Liabilities Movement Report  fr multiple leasing contracts",
        "summary":  "Leasing Liabilities Movement Report  fr multiple leasing contracts",
        "useCase":  "Leasing Liabilities Movement Report  fr multiple leasing contracts",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through In-App extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected In-App lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-040",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "checklist-acc-041-inapp",
        "laneKey":  "inapp",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "FAGL3KEH for PC Defaults in Public Cloud",
        "status":  "Customer accelerator",
        "pattern":  "CO-PCA",
        "description":  "Using, FAGL3KEH we can only do bank accounts and bank clearing accounts",
        "function":  "Using, FAGL3KEH we can only do bank accounts and bank clearing accounts",
        "summary":  "Using, FAGL3KEH we can only do bank accounts and bank clearing accounts",
        "useCase":  "Using, FAGL3KEH we can only do bank accounts and bank clearing accounts",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through In-App extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected In-App lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-041",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "checklist-acc-049-inapp",
        "laneKey":  "inapp",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "GRDC API - GL_LINEITEMSREAD extended with WBS fields to support GR requirements",
        "status":  "Customer accelerator",
        "pattern":  "GR",
        "description":  "Missing fields in API GL Line Item Read required for Consolidations in GR",
        "function":  "Missing fields in API GL Line Item Read required for Consolidations in GR",
        "summary":  "Missing fields in API GL Line Item Read required for Consolidations in GR",
        "useCase":  "Missing fields in API GL Line Item Read required for Consolidations in GR",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through In-App extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected In-App lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-049",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "checklist-acc-050-side",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Market Rates Management",
        "status":  "Customer accelerator",
        "pattern":  "Integration",
        "description":  "Missing Documentation required for Implementation",
        "function":  "Missing Documentation required for Implementation",
        "summary":  "Missing Documentation required for Implementation",
        "useCase":  "Missing Documentation required for Implementation",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through Side-by-Side extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected Side-by-Side lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-050",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "checklist-acc-051-side",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Blackline",
        "status":  "Customer accelerator",
        "pattern":  "Integration",
        "description":  "Missing Documentation required for Implementation",
        "function":  "Missing Documentation required for Implementation",
        "summary":  "Missing Documentation required for Implementation",
        "useCase":  "Missing Documentation required for Implementation",
        "whenToUse":  "Choose this when the requirement matches the listed public-cloud gap and should be solved through Side-by-Side extensibility.",
        "implementation":  [
                               "Confirm the exact SAP business object, app, API, BAdI, workflow, or reporting surface involved.",
                               "Map the required extension approach to the selected Side-by-Side lane and document why this lane is the right fit.",
                               "Build the accelerator with released public-cloud extension points, APIs, or BTP services only.",
                               "Test happy path, exceptions, authorizations, transport/release movement, and any downstream finance/procurement/reporting impact.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Internal accelerator notes from checklist row acc-051",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "additional-mass-goods-movement-side",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Mass Goods Movement",
        "status":  "Customer accelerator",
        "pattern":  "CAP",
        "description":  "Mass goods movement processing through a custom accelerator.",
        "function":  "Supports high-volume goods movement scenarios where users need a controlled upload or processing layer.",
        "summary":  "A BTP/CAP accelerator concept for mass goods movement execution and validation.",
        "useCase":  "Use this when business users need to process many goods movements with validation, controlled upload, and clear processing feedback.",
        "whenToUse":  "Choose this when the requirement needs a custom BTP/CAP app or service around SAP S/4HANA goods movement APIs.",
        "implementation":  [
                               "Confirm the goods movement types, plants, storage locations, materials, and validation rules.",
                               "Design a CAP service or app to upload, validate, and stage mass goods movement records.",
                               "Connect to released SAP S/4HANA Cloud APIs or integration services for posting and status feedback.",
                               "Test successful postings, rejected records, authorization, error logging, and reconciliation back to SAP.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Additional scenario requested for the accelerator library",
                            "url":  ""
                        }
                    ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id":  "additional-mass-upload-po-sto-side",
        "laneKey":  "side",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Mass Upload - PO \u0026 STO",
        "status":  "Customer accelerator",
        "pattern":  "CAP",
        "description":  "Mass upload accelerator for Purchase Orders and Stock Transport Orders.",
        "function":  "Provides a controlled upload and validation layer for high-volume PO and STO creation or changes.",
        "summary":  "A BTP/CAP accelerator concept for uploading, validating, and processing PO and STO records.",
        "useCase":  "Use this when procurement teams need structured mass upload capability for Purchase Orders or Stock Transport Orders with clear validation and posting feedback.",
        "whenToUse":  "Choose this when the requirement needs a custom BTP/CAP app or service around SAP S/4HANA Cloud PO and STO APIs.",
        "implementation":  [
                               "Confirm the PO and STO business scenarios, required fields, document types, plants, suppliers, and validation rules.",
                               "Design a CAP upload service with templates, staging, validation status, and correction workflow.",
                               "Connect to released SAP S/4HANA Cloud APIs for PO/STO creation or updates.",
                               "Test successful creation, rejected rows, duplicate checks, authorization, error logging, and reconciliation back to SAP.",
                               "Link the GitHub source code and final setup notes when your implementation repository is ready."
                           ],
        "sources":  [
                        {
                            "label":  "Source code pending in your GitHub accelerator repository",
                            "url":  ""
                        },
                        {
                            "label":  "Additional scenario requested for the accelerator library",
                            "url":  ""
                        }
        ],
        "url":  "",
        "linkLabel":  "Source code pending"
    },
    {
        "id": "customer-aging-report-key-date-inapp",
        "laneKey": "inapp",
        "source": "Customer",
        "sourceType": "Customer Accelerator",
        "title": "AP Aging with a Selectable Key Date",
        "status": "Customer accelerator",
        "pattern": "Finance Reporting",
        "description": "AP aging report that ages open items at any key date the user enters; SAP's standard aging apps only age as at today.",
        "function": "Copies SAP's AP aging query with the key date opened as a mandatory input, publishes it as a report app and adds it to the AP analytics catalogs so every user of the standard aging apps gets it.",
        "summary": "A key user (in-app) reporting accelerator: Custom Analytical Query + Manage KPIs and Reports + Custom Catalog Extensions. No code, no BTP, SAP's own aging logic, transported in a software collection.",
        "useCase": "Use this when finance needs AP aging as at a past month end or audit date, and F4401 / F1733 only show today's aging.",
        "workingExample": [
            {
                "html": "<p>A finance user finds <strong>AP Aging (Key Date)</strong> in launchpad search, enters 31 May as the key date and adds Aging Grid to the rows. Changing the key date to 30 June re-ages the same open items one bucket older.</p><p><strong>Demo recording (23 seconds)</strong></p><video controls preload=\"metadata\" playsinline poster=\"assets/working-examples/aging-report-key-date-custom-app/poster.jpg\" style=\"width:100%;max-width:1512px;border:1px solid #dde2de;background:#fff\" src=\"assets/working-examples/aging-report-key-date-custom-app/demo.mp4\"></video>"
            }
        ],
        "whenToUse": "Choose this when the requirement is read-only AP aging at a chosen date, SAP's aging logic is acceptable, and the report should stay inside SAP S/4HANA Cloud with the same users as the standard aging apps.",
        "implementation": [
            "Confirm key dates, bucket width and count, reporting currency, exchange rate type and the AP catalogs in use; save today's F1733 totals as the baseline.",
            "In Custom Analytical Queries (legacy app), create YY1_APFLEXIBLEAGING on the AP flexible aging data source used by C_APFLEXIBLEAGING.",
            "Set the key date to ready for input, mandatory, no default; keep grid width 30, grid count 4, display currency and exchange rate type M as inputs with defaults; add all 11 dimensions and 3 measures; publish.",
            "Run check script 01: the query must expose P_KeyDate while SAP's query exposes P_DateFunction, with identical dimensions and measures.",
            "In Manage KPIs and Reports create a Multidimensional Web Dynpro Report on the query; this generates the IAM app YY1_<id>_AQWG and the launch target.",
            "In Custom Catalog Extensions add the app to SAP_FIN_BC_AP_ANALYTICS_PC (and SAP_FIN_BC_AP_ANALYTIC_AU_PC if used) and publish; remove any old custom link tile with Remove, not Revoke.",
            "Run check scripts 02 and 03: no catalog gaps, no role gaps, launch target found.",
            "Test with a business user who has only finance roles, then export the software collection to test and production; users sign out and in after import."
        ],
        "technicalNotes": {
            "title": "Technical Design And Escalation Notes",
            "bullets": [
                "Key user objects only: Custom Analytical Query YY1_APFLEXIBLEAGING (OData YY1_APFLEXIBLEAGING_CDS), report app from Manage KPIs and Reports (WebDynpro Grid App, FPM_BICS_OVP), Custom Catalog Extensions.",
                "SAP's query C_APFLEXIBLEAGING uses P_DateFunction for the key date (always today); the accelerator query uses P_KeyDate (Edm.DateTime, mandatory, user input). All other parameters, dimensions and measures are identical.",
                "Aging Grid shows 2 x Number of Aging Grid ranges; negative ranges are overdue at the key date, positive ranges not yet due.",
                "A custom link tile to #AnalyticQuery-analyze?bsa_query=... opens only for key users and administrators. Business users need the report app (IAM app ending _AQWG) in a catalog of their role.",
                "Transport: query, report and catalog extensions in the collection that already holds the query; catalog extensions must be Published; Revoke blocks export, Remove exports a deletion.",
                "Limit: legacy Custom Analytical Queries creation is being withdrawn (SAP KBA 3718160) and the current app forces the key date to today; check the tenant first, otherwise raise an SAP incident.",
                "Limit: the Web Dynpro grid runs on desktop and tablet, not phone."
            ],
            "codeTitle": "Read-only check: is the key date a user input? (scripts/01-query-keydate-check.js, shortened)",
            "code": "const read = async (name) => {\n  const xml = await (await fetch(`/sap/opu/odata/sap/${name}_CDS/$metadata`)).text();\n  const doc = new DOMParser().parseFromString(xml, 'text/xml');\n  const par = [...doc.getElementsByTagName('EntityType')]\n    .find((t) => /Parameters$/.test(t.getAttribute('Name')));\n  return [...par.getElementsByTagName('Property')]\n    .filter((p) => p.getAttribute('sap:parameter'))\n    .map((p) => p.getAttribute('Name'));\n};\nconsole.log('custom  ', await read('YY1_APFLEXIBLEAGING'));\n// P_KeyDate, P_AgingGridMeasureInDays, P_NumberOfAgingGridColumns, P_DisplayCurrency, P_ExchangeRateType\nconsole.log('standard', await read('C_APFLEXIBLEAGING'));\n// P_DateFunction, P_AgingGridMeasureInDays, P_NumberOfAgingGridColumns, P_DisplayCurrency, P_ExchangeRateType"
        },
        "collapsibleSections": [
            {
                "title": "Standard SAP Analysis",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>SAP app / object</th><th>Why it does not meet the requirement</th></tr></thead><tbody><tr><td>F4401 Aging Report for Accounts Payable</td><td>Ages at today's date only</td></tr><tr><td>F1733 Aging Analysis (C_APFLEXIBLEAGING)</td><td>Key date is P_DateFunction, which resolves to today</td></tr><tr><td>Custom Analytical Queries (current app)</td><td>Hides the key-date parameter of the aging data source; always today</td></tr><tr><td>Custom link tile to the query</td><td>Business users are not authorised; works only for key users and administrators</td></tr></tbody></table></div>"
            },
            {
                "title": "Object Inventory",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Object</th><th>Type</th><th>Created in</th></tr></thead><tbody><tr><td>YY1_APFLEXIBLEAGING</td><td>Custom Analytical Query</td><td>Custom Analytical Queries (legacy)</td></tr><tr><td>YY1_APFLEXIBLEAGING_CDS / 2CYY1_&lt;id&gt;</td><td>Generated OData service / technical query ID</td><td>on publish</td></tr><tr><td>AP Aging (Key Date)</td><td>Multidimensional Web Dynpro Report</td><td>Manage KPIs and Reports</td></tr><tr><td>YY1_&lt;timestamp&gt;_AQWG</td><td>IAM app, WebDynpro Grid App (generated)</td><td>Manage KPIs and Reports</td></tr><tr><td>SAP_FIN_BC_AP_ANALYTICS_PC, SAP_FIN_BC_AP_ANALYTIC_AU_PC</td><td>Custom Catalog Extensions</td><td>Custom Catalog Extensions</td></tr></tbody></table></div>"
            },
            {
                "title": "Test Script",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>#</th><th>Test</th><th>Expected</th></tr></thead><tbody><tr><td>AGE-001</td><td>Key date = today, same currency and rate type as F1733</td><td>Totals equal the standard baseline</td></tr><tr><td>AGE-002</td><td>Key date = last month end, rows = Aging Grid</td><td>Items aged as at that date</td></tr><tr><td>AGE-003</td><td>Change key date to the next month end</td><td>Same items move to older buckets; paid items drop out</td></tr><tr><td>AGE-004</td><td>Width 15, Number 6</td><td>12 ranges of 15 days</td></tr><tr><td>AGE-006</td><td>Key date blank</td><td>P_KEYDATE is a required field</td></tr><tr><td>AGE-007</td><td>Business user with finance roles only</td><td>Report opens and runs</td></tr><tr><td>AGE-009</td><td>Scripts 01-03 in each tenant</td><td>Key date open; no catalog or role gaps; launch target found</td></tr></tbody></table></div>"
            },
            {
                "title": "Values To Change For A New Customer",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Where</th><th>Reference value</th><th>Change to</th></tr></thead><tbody><tr><td>Query name and description</td><td>YY1_APFLEXIBLEAGING</td><td>Customer-neutral YY1_ name and a clear description</td></tr><tr><td>Display currency default</td><td>reporting currency of the reference build</td><td>Customer reporting currency, set explicitly</td></tr><tr><td>Exchange rate type default</td><td>M</td><td>Finance's reporting rate type</td></tr><tr><td>Grid defaults</td><td>30 days x 4</td><td>Customer buckets</td></tr><tr><td>Catalogs</td><td>SAP_FIN_BC_AP_ANALYTICS_PC, SAP_FIN_BC_AP_ANALYTIC_AU_PC</td><td>Output of script 02</td></tr><tr><td>Scripts 02 and 03</td><td>REPORT_APP_ID, TECHNICAL_QUERY_ID</td><td>Generated IDs in the customer tenant</td></tr></tbody></table></div>"
            },
            {
                "title": "Rebuild Runbook For A New Tenant",
                "html": "<ol><li>Run F1733 for today and save totals; run script 02 to list catalogs and roles.</li><li>Create YY1_APFLEXIBLEAGING in Custom Analytical Queries (legacy) on the AP flexible aging data source; key date = input, mandatory, no default; publish; run script 01.</li><li>Manage KPIs and Reports: create a Multidimensional Web Dynpro Report on the query; note the _AQWG app ID and 2CYY1_ query ID.</li><li>Custom Catalog Extensions: add the app to the AP analytics catalogs and publish (15-25 minutes).</li><li>Remove any old custom link tile (Remove, then Publish).</li><li>Run scripts 02 and 03; test with a business user.</li><li>Export the software collection; import to test and production; users sign out and in; rerun scripts 02 and 03.</li></ol>"
            }
        ],
        "sources": [
            {
                "label": "Implementation notes: AP Aging with a Selectable Key Date",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/aging-report-key-date-custom-app.md"
            },
            {
                "label": "Source files: query definition, report app, catalog extensions, transport manifest, check scripts",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/tree/main/docs/customer-accelerators/source/aging-report-key-date-custom-app"
            },
            {
                "label": "SAP Fiori Apps Library: F4401 Aging Report for Accounts Payable",
                "url": "https://fioriappslibrary.hana.ondemand.com/sap/fix/externalViewer/#/detail/Apps('F4401')"
            },
            {
                "label": "SAP Fiori Apps Library: F1733 Aging Analysis",
                "url": "https://fioriappslibrary.hana.ondemand.com/sap/fix/externalViewer/#/detail/Apps('F1733')"
            }
        ],
        "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/aging-report-key-date-custom-app.md",
        "linkLabel": "Open implementation notes",
        "nextStep": "Check that the customer's development tenant can still create the key-date query, then rebuild with the runbook and run the three check scripts with a business user."
    },
    {
        "id":  "customer-inventory-consumption-sto-inapp",
        "laneKey":  "inapp",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "Inventory vs Consumption Indicator for STO",
        "status":  "Customer accelerator",
        "pattern":  "Procurement Control",
        "description":  "Plant-level material master custom field used to control whether STO processing should allow cost object entry for consumption.",
        "function":  "Introduces a consumption indicator on the material master so the STO flow can distinguish inventory and consumable materials after the system is already live.",
        "summary":  "An in-app extensibility workaround for a live customer system where material group design could no longer be used cleanly to identify consumption materials.",
        "useCase":  "Use this when material master data needs an explicit inventory/consumption indicator by plant or district, and STO account assignment behavior should follow that indicator.",
        "whenToUse":  "Choose this when the customer has already implemented the system and a clean master-data redesign, such as material group classification, is no longer practical.",
        "implementation":  [
                               "Create a material master custom field for Consumption Indicator and enable it for the relevant CDS/API usage so custom logic can read it.",
                               "Maintain the indicator as Yes/No at material plant level for the relevant district plants, excluding SLC or plant 2000 where the logic does not apply.",
                               "Enable the field for API_PRODUCT_SRV, A_ProductPlantType, and I_PRODUCTPLANT so the BAdI can read the product plant value.",
                               "Confirm configuration for item category U and allowed Cost Centre/WBS combinations for Stock Transport Orders.",
                               "Implement the check through BAdI MM_PUR_S4_PO_MODIFY_ACCOUNT because it allows the logic to read material information and control the account-assignment fields.",
                               "Document the caveat that the logic triggers after users enter all required screen parameters, including account assignment values.",
                               "Test inventory materials, consumable materials, cost centre entry, WBS entry, excluded plants, mass maintenance, and transport movement."
                           ],
        "technicalNotes":  {
                               "title":  "BAdI Selection Notes",
                               "bullets":  [
                                               "Chosen BAdI: MM_PUR_S4_PO_MODIFY_ACCOUNT - Modify Purchase Order Account Assignment Data.",
                                               "Implementation name from source PDF: YY1_MM_PUR_S4_PO_MODIFY_ACC.",
                                               "Custom field: Consumption Indicator, checkbox, Product Plant business context, generated field YY1_CONSUMPTIONINDICAT_PLT.",
                                               "Enabled access shown in the source PDF: API_PRODUCT_SRV / A_ProductPlantType and CDS view I_PRODUCTPLANT.",
                                               "Rejected option: MM_PUR_S4_PO_MODIFY_ITEM exposes Account Assignment Indicator but does not allow messages and could not access I_PRODUCTPLANT in this scenario.",
                                               "Rejected option: MM_PUR_S4_PO_CHECK_ALL_ITEMS did not expose the fields required for the validation.",
                                               "Transport reference from the working notes: <transport request> - Inventory vs Consumption.",
                                               "Related configuration references from the notes: 101655 Allow Cost Centre/WBS combination with Item Category U for STO, and 102909 Purchase Order Types.",
                                               "Runtime rule from the PDF: for PO types UB, UD, or ZUD, plant not equal to 2000, and account assignment K or P, read I_PRODUCTPLANT and block if the consumption indicator is initial."
                                           ],
                               "codeTitle":  "Published customer logic from source PDF",
                               "code":  `* This enhancement is to check if the Material is Consumption or Inventory
* & throw an error if Account Assignment K or P is selected for Material Marked as
* Inventory at the districts

DATA ls_message     LIKE LINE OF messages.
DATA lv_consumption TYPE abap_boolean.

READ TABLE purchaseorderitem_table
  WITH KEY purchaseorder     = purchaseordaccountchange-purchaseorder
           purchaseorderitem = purchaseordaccountchange-purchaseorderitem
  ASSIGNING FIELD-SYMBOL(<ls_pur_item>).

IF <ls_pur_item> IS ASSIGNED.

  IF ( purchaseorder-purchaseordertype = 'UB'
    OR purchaseorder-purchaseordertype = 'UD'
    OR purchaseorder-purchaseordertype = 'ZUD' )
  AND <ls_pur_item>-plant <> '2000'
  AND ( <ls_pur_item>-accountassignmentcategory = 'K'
     OR <ls_pur_item>-accountassignmentcategory = 'P' ).

    CLEAR lv_consumption.

    SELECT SINGLE yy1_consumptionindicat_plt
      FROM i_productplant
      WHERE product = @<ls_pur_item>-material
        AND plant   = @<ls_pur_item>-plant
      INTO @lv_consumption.

    IF lv_consumption IS INITIAL.

      CLEAR ls_message.
      ls_message-messagetype = 'E'.
      ls_message-messageid = '00'.
      ls_message-messagenumber = '001'.
      ls_message-messagevariable1 =
        'K/P Acc Asgmt not allowed for Inv. Mat at District'.

      APPEND ls_message TO messages.

    ENDIF.

  ENDIF.

ENDIF.`
                           },
        "sources":  [
                        {
                            "label":  "Customer implementation notes: Inventory vs consumption STO control",
                            "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/content-updates/docs/customer-accelerators/inventory-vs-consumption-sto.md"
                        },
                        {
                            "label":  "Reusable public-cloud accelerator playbook",
                            "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/content-updates/docs/customer-accelerators/reusable-public-cloud-accelerator-playbook.md"
                        },
                        {
                            "label":  "Source document: inv vs consumption.pdf",
                            "url":  ""
                        }
                    ],
        "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/content-updates/docs/customer-accelerators/inventory-vs-consumption-sto.md",
        "linkLabel":  "Open implementation notes"
    },
    {
        "id":  "customer-pr-budget-period-validation-inapp",
        "laneKey":  "inapp",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "PR Budget Period Validation for Public Sector",
        "status":  "Customer accelerator",
        "pattern":  "Procurement Control",
        "description":  "Purchase requisition create/change validation that blocks public-sector PR account assignments when Budget Period is earlier than the current fiscal year.",
        "function":  "Uses Custom Logic in the PR check BAdI to enforce the customer's July-to-June fiscal-year Budget Period rule for PR account assignments.",
        "summary":  "An in-app public-sector procurement control for customers using Fund, Grant, Functional Area, and Budget Period on purchase requisitions.",
        "useCase":  "Use this when a public-sector customer must stop PR create or change where Budget Period is earlier than the current fiscal year.",
        "whenToUse":  "Choose this when Budget Period is available in the purchase requisition account assignment table and the requirement is a hard validation at check/save time.",
        "implementation":  [
                               "Confirm the customer's fiscal-year rule. For the reference customer, July to June means 5 July 2026 belongs to FY2027.",
                               "Implement the PR check in Custom Logic using BAdI MM_PUR_S4_PR_CHECK.",
                               "Confirm PURCHASEREQACCASSGNMT_TABLE is available in the BAdI parameter list.",
                               "Confirm BUDGETPERIOD is available in PURCHASEREQACCASSGNMT_TABLE together with public-sector account assignment fields such as Grant and Functional Area.",
                               "Derive the current fiscal year from the system date at check/save time, not from delivery date.",
                               "Loop through PR account assignment rows, skip deleted rows and blank Budget Period values, then compare Budget Period with the calculated fiscal year.",
                               "Move Budget Period into a string and condense it before numeric validation because the field is exposed as fixed-length character text.",
                               "Raise a short error message such as Custom PR item 00010: BP 2026 < FY 2027 so it remains readable in the SAP message list.",
                               "Test both PR create and PR change; in the reference tenant this BAdI triggered for both paths."
                           ],
        "technicalNotes":  {
                               "title":  "BAdI And Runtime Notes",
                               "bullets":  [
                                               "BAdI used: MM_PUR_S4_PR_CHECK.",
                                               "Validated table: PURCHASEREQACCASSGNMT_TABLE.",
                                               "Validated Budget Period field: BUDGETPERIOD.",
                                               "Additional account assignment fields visible in the tenant include Grant, Functional Area, WBS Element, Project Network, Cost Center, Profit Center, and Fund-related fields.",
                                               "PR create test blocked Budget Period 2026 during FY2027.",
                                               "PR change test blocked Budget Period 2026 during FY2027.",
                                               "Message was shortened after the first test because the longer text was cut off in the SAP message popup.",
                                               "Budget Period is moved to a string and condensed before numeric validation to avoid fixed-length trailing-blank false invalid errors.",
                                               "SAP standard budget consumption date validation can still appear separately and is not suppressed by this enhancement."
                                           ],
                               "codeTitle":  "PR Budget Period validation",
                               "code":  `************************************************************************
* Business Requirement:
* The reference customer is a public-sector organisation and uses Budget Period on Purchase
* Requisition account assignment.
*
* During PR create/change/check, the Budget Period must not be earlier
* than the current customer fiscal year.
*
* Reference customer fiscal year runs from July to June.
* Example: July 2026 belongs to FY2027.
*
* Therefore, if a PR is created or changed in FY2027:
* - Budget Period 2026 must be blocked with a hard error.
* - Budget Period 2027 or later must be allowed.
************************************************************************

DATA: ls_message LIKE LINE OF messages.
DATA: lv_budgetperiod_text TYPE string.

DATA(lv_today) = cl_abap_context_info=>get_system_date( ).
DATA(lv_current_fy) = CONV i( lv_today(4) ).

* Reference customer fiscal year: July to June.
IF lv_today+4(2) >= '07'.
  lv_current_fy = lv_current_fy + 1.
ENDIF.

LOOP AT purchasereqaccassgnmt_table INTO DATA(ls_pr_account).

  IF ls_pr_account-isdeleted = 'X'
     OR ls_pr_account-budgetperiod IS INITIAL.
    CONTINUE.
  ENDIF.

  CLEAR lv_budgetperiod_text.
  lv_budgetperiod_text = ls_pr_account-budgetperiod.
  CONDENSE lv_budgetperiod_text NO-GAPS.

  IF lv_budgetperiod_text CN '0123456789'.

    CLEAR ls_message.
    ls_message-messagetype = 'E'.
    ls_message-messageid = '00'.
    ls_message-messagenumber = '001'.
    ls_message-messagevariable1 =
      |Custom PR item { ls_pr_account-purchaserequisitionitem }: BP invalid|.

    APPEND ls_message TO messages.
    CONTINUE.

  ENDIF.

  IF CONV i( lv_budgetperiod_text ) < lv_current_fy.

    CLEAR ls_message.
    ls_message-messagetype = 'E'.
    ls_message-messageid = '00'.
    ls_message-messagenumber = '001'.
    ls_message-messagevariable1 =
      |Custom PR item { ls_pr_account-purchaserequisitionitem }: BP { lv_budgetperiod_text } < FY { lv_current_fy }|.

    APPEND ls_message TO messages.

  ENDIF.

ENDLOOP.`
                           },
        "sources":  [
                        {
                            "label":  "Customer implementation notes: PR Budget Period validation",
                            "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/content-updates/docs/customer-accelerators/pr-budget-period-validation.md"
                        },
                        {
                            "label":  "SAP Help: Purchase Requisition extensibility",
                            "url":  "https://help.sap.com/docs/SAP_S4HANA_CLOUD"
                        }
                    ],
        "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/content-updates/docs/customer-accelerators/pr-budget-period-validation.md",
        "linkLabel":  "Open implementation notes"
    },
    {
        "id":  "customer-po-budget-period-validation-inapp",
        "laneKey":  "inapp",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "PO Budget Period Validation for Public Sector",
        "status":  "Customer accelerator",
        "pattern":  "Procurement Control",
        "description":  "Line-aware PO change validation that blocks public-sector purchase orders when Budget Period is earlier than the current fiscal year.",
        "function":  "Uses Custom Logic in the purchase order final-check BAdI to enforce a public-sector Budget Period rule without blocking unrelated historical PO lines.",
        "summary":  "A reusable in-app procurement control for customers using Fund, Grant, Functional Area, and Budget Period on PO account assignments.",
        "useCase":  "Use this when a public-sector customer must stop users changing or progressing open PO items with a prior-year Budget Period, while allowing unrelated delivered, invoiced, or unchanged historical items to remain on the same PO.",
        "whenToUse":  "Choose this when Budget Period is available in the PO account assignment context and the requirement is a hard save-time validation rather than a defaulting, substitution, or reporting-only control.",
        "implementation":  [
                               "Confirm the customer fiscal-year rule, for example a July-to-June year where 5 July 2026 belongs to FY2027.",
                               "Confirm whether the validation basis is system save/change date, document date, delivery date, posting date, or a company-code fiscal-year variant. For the reference example, use system save date, not document or delivery date.",
                               "Confirm the business object split: implement PO and PR separately because they use different extensibility contexts.",
                               "For PO change, implement Custom Logic using BAdI BD_MMPUR_FINAL_CHECK_PO and keep the rule line-aware.",
                               "Read current PO item data from PURCHASEORDERITEMS and current account assignment data from PURCHASEORDERACCOUNTING.",
                               "Skip PO items that are completely delivered or finally invoiced, and skip deleted account assignment rows.",
                               "Determine whether the PO item is relevant by comparing current item data with PURCHASEORDERITEMS_DB.",
                               "For account-assignment-only changes, compare the current Budget Period with the saved value from released CDS view I_PurOrdAccountAssignmentAPI01.",
                               "Raise an error only for relevant active account assignments where Budget Period is less than the derived current fiscal year.",
                               "Prefix the message with a customer-specific marker such as Custom check: so support teams can distinguish it from SAP standard budget consumption date messages.",
                               "Treat PO create as a separate design item if the chosen BAdI fires during create but does not expose account assignment rows at create save time."
                           ],
        "technicalNotes":  {
                               "title":  "Reusable Implementation Notes",
                               "bullets":  [
                                               "Primary BAdI for the completed PO change pattern: BD_MMPUR_FINAL_CHECK_PO.",
                                               "Example implementation object: YY1_BD_MMPUR_FINAL_CHECK_PO.",
                                               "Primary account assignment table in the BAdI: PURCHASEORDERACCOUNTING, including BUDGETPERIOD and ISDELETED.",
                                               "Primary item table in the BAdI: PURCHASEORDERITEMS, including ISCOMPLETELYDELIVERED and ISFINALLYINVOICED.",
                                               "PO item ISDELETED is not available in this context; deletion handling is done at account assignment level.",
                                               "PURCHASEORDERACCOUNTING is a table and must be looped into a work area before reading BUDGETPERIOD.",
                                               "PURCHASEORDERACCOUNTING_DB is not exposed in this BAdI; use I_PurOrdAccountAssignmentAPI01 when saved account assignment comparison is needed.",
                                               "The custom error blocks the full PO save, but the check is deliberately scoped to the relevant PO item/account assignment.",
                                               "SAP standard message Budget period 2026 is not valid for the consumption date 07/05/2026 can still appear separately and should not be suppressed by this enhancement.",
                                               "For another customer, parameterise fiscal-year derivation, company-code scope, document types, message text, and whether initial Budget Period should be skipped or blocked."
                                           ],
                               "codeTitle":  "PO change Budget Period validation template",
                               "code":  `DATA: ls_message LIKE LINE OF messages.
DATA: lv_db_budgetperiod TYPE c LENGTH 10.

* Change-only logic. PO create should be designed separately if account rows
* are not available during create in this BAdI.
IF purchaseorder_db-purchaseorder IS INITIAL.
  RETURN.
ENDIF.

DATA(lv_today) = cl_abap_context_info=>get_system_date( ).
DATA(lv_current_fy) = CONV i( lv_today(4) ).

* Example: July to June fiscal year. Replace this with customer-specific
* fiscal-year derivation when required.
IF lv_today+4(2) >= '07'.
  lv_current_fy = lv_current_fy + 1.
ENDIF.

LOOP AT purchaseorderitems INTO DATA(ls_po_item).

  DATA(lv_item_relevant) = ''.

  IF ls_po_item-iscompletelydelivered = 'X'
     OR ls_po_item-isfinallyinvoiced = 'X'.
    CONTINUE.
  ENDIF.

  READ TABLE purchaseorderitems_db INTO DATA(ls_po_item_db)
    WITH KEY purchaseorderitem = ls_po_item-purchaseorderitem.

  IF sy-subrc <> 0.
    lv_item_relevant = 'X'.
  ELSEIF ls_po_item <> ls_po_item_db.
    lv_item_relevant = 'X'.
  ENDIF.

  IF lv_item_relevant IS INITIAL.

    LOOP AT purchaseorderaccounting INTO DATA(ls_acc_check)
      WHERE purchaseorderitem = ls_po_item-purchaseorderitem.

      IF ls_acc_check-isdeleted = 'X'.
        CONTINUE.
      ENDIF.

      CLEAR lv_db_budgetperiod.

      SELECT SINGLE FROM i_purordaccountassignmentapi01
        FIELDS budgetperiod
        WHERE purchaseorder = @ls_acc_check-purchaseorder
          AND purchaseorderitem = @ls_acc_check-purchaseorderitem
          AND accountassignmentnumber = @ls_acc_check-accountassignmentnumber
        INTO @lv_db_budgetperiod.

      IF sy-subrc <> 0
         OR ls_acc_check-budgetperiod <> lv_db_budgetperiod.
        lv_item_relevant = 'X'.
        EXIT.
      ENDIF.

    ENDLOOP.

  ENDIF.

  IF lv_item_relevant IS INITIAL.
    CONTINUE.
  ENDIF.

  LOOP AT purchaseorderaccounting INTO DATA(ls_po_accounting)
    WHERE purchaseorderitem = ls_po_item-purchaseorderitem.

    IF ls_po_accounting-isdeleted = 'X'
       OR ls_po_accounting-budgetperiod IS INITIAL.
      CONTINUE.
    ENDIF.

    IF CONV i( ls_po_accounting-budgetperiod ) < lv_current_fy.

      CLEAR ls_message.
      ls_message-messagetype = 'E'.
      ls_message-messagevariable1 =
        |Custom check: PO item { ls_po_accounting-purchaseorderitem } Budget Period { ls_po_accounting-budgetperiod } < FY { lv_current_fy }|.

      APPEND ls_message TO messages.

    ENDIF.

  ENDLOOP.

ENDLOOP.`
                           },
        "sources":  [
                        {
                            "label":  "Customer implementation notes: PO Budget Period validation",
                            "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/po-budget-period-validation.md"
                        },
                        {
                            "label":  "Reusable public-cloud accelerator playbook",
                            "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/content-updates/docs/customer-accelerators/reusable-public-cloud-accelerator-playbook.md"
                        },
                        {
                            "label":  "SAP Business Accelerator Hub: I_PurOrdAccountAssignmentAPI01",
                            "url":  "https://api.sap.com/cdsviews/I_PurOrdAccountAssignmentAPI01"
                        }
                    ],
        "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/po-budget-period-validation.md",
        "linkLabel":  "Open implementation notes"
    },
    {
        "id":  "customer-ip19-maintenance-report-inapp",
        "laneKey":  "inapp",
        "source":  "Customer",
        "sourceType":  "Customer Accelerator",
        "title":  "IP19 Maintenance Report Requirement",
        "status":  "Customer accelerator",
        "pattern":  "EAM Reporting",
        "description":  "IP19-equivalent maintenance planning report built with Custom CDS, Custom Analytical Query, and Manage KPIs and Reports.",
        "function":  "Creates a planner-friendly maintenance schedule report for SAP S/4HANA Cloud Public Edition and documents the remaining Due Packages release blocker for SAP escalation.",
        "summary":  "A clean-core in-app reporting accelerator that replaces the ECC IP19 planning view with an embedded analytics report and a documented escalation path for Due Packages.",
        "useCase":  "Use this when maintenance planners need a single operational report combining maintenance plan, item, equipment, functional location, work center, planned dates, completion dates, orders, call status, planner group, operation text, and due package context.",
        "whenToUse":  "Choose this when the reporting requirement is read-only, planner-facing, and can be delivered through embedded analytics before moving to developer extensibility for any unreleased SAP data gaps.",
        "implementation":  [
                               "Start from the SAP-delivered Maintenance Plan Scheduling Overview analytical content and confirm the mandatory IP19-equivalent fields with maintenance planners.",
                               "Create analytical cube YY1_IP19_MAINTPLAN_CUBE using I_MaintPlanSchedgOverviewCube as the primary datasource.",
                               "Add associations for equipment text, functional location text, and maintenance order operation text so the report contains planner-friendly descriptions, not only IDs.",
                               "Add NumberOfMaintenancePlanCalls as a measure with SUM aggregation because an analytical cube requires at least one measure.",
                               "Use analytical association cardinalities that can publish in Custom CDS Views; validate the operation text result because I_MaintOrderOperationBasic can have multiple operations.",
                               "Create Custom Analytical Query YY1_Q_IP19_MAINT_SCHED after the cube is fully published, then configure filters for maintenance plan, equipment, functional location, work center, planner group, call status, planned date, maintenance order, and completion date.",
                               "Publish the query through Manage KPIs and Reports as a Web Dynpro Grid Application because it gives planners a cleaner operational report than raw multidimensional analysis.",
                               "Document the Due Packages gap separately: the required package data is visible in Customer Data Browser through I_MAINTTSKLISTSTRGYPACKAGETP, but the CDS object is not available for Custom CDS Views and returned HTTP 403 in ADT.",
                               "Use C_MAINTENANCEITEMDEX_2 to map maintenance item to task list type, task list group, and group counter, then use I_MAINTTSKLISTSTRGYPACKAGETP as the requested released source for Maintenance Package Number and Cycle Text.",
                               "Raise the SAP escalation requesting release of I_MAINTTSKLISTSTRGYPACKAGETP, an equivalent released CDS/API, or direct exposure of Due Packages in I_MaintPlanSchedgOverviewCube."
                           ],
        "technicalNotes":  {
                               "title":  "Technical Design And Escalation Notes",
                               "bullets":  [
                                               "Primary delivered objects: YY1_IP19_MAINTPLAN_CUBE and YY1_Q_IP19_MAINT_SCHED.",
                                               "Delivery surface: Manage KPIs and Reports, Web Dynpro Grid Application artifact.",
                                               "Base analytical provider: I_MaintPlanSchedgOverviewCube.",
                                               "Mandatory delivered fields include maintenance plan, maintenance item, item description, equipment, equipment description, functional location, functional location description, main work center, planned date, completion date, maintenance order, call status, planner group, and operation short text.",
                                               "Business-critical remaining gap: Due Packages. Business confirmed go-live cannot proceed without a supported solution for this field.",
                                               "Due Packages derivation path identified: report maintenance item -> C_MAINTENANCEITEMDEX_2 -> task list type/group/group counter -> I_MAINTTSKLISTSTRGYPACKAGETP -> Maintenance Package Number / Cycle Text / Operation Short Text.",
                                               "Customer Data Browser evidence confirms I_MAINTTSKLISTSTRGYPACKAGETP contains the package data required for the derivation.",
                                               "Extensibility blocker: I_MAINTTSKLISTSTRGYPACKAGETP is visible in Customer Data Browser and searchable in ADT, but unavailable in Custom CDS Views and blocked by HTTP 403 when opened as ADT DDL source.",
                                               "SAP request: release I_MAINTTSKLISTSTRGYPACKAGETP, provide an equivalent released CDS/API, or add Due Packages to I_MaintPlanSchedgOverviewCube / standard maintenance scheduling analytics."
                                           ],
                               "codeTitle":  "Due Packages derivation blueprint",
                               "code":  `Delivered report layer:
- YY1_IP19_MAINTPLAN_CUBE
- YY1_Q_IP19_MAINT_SCHED
- Manage KPIs and Reports Web Dynpro Grid Application

Base cube:
- I_MaintPlanSchedgOverviewCube

Due Packages target derivation:
1. Start with Maintenance Plan and Maintenance Item from the custom report.
2. Use C_MAINTENANCEITEMDEX_2 to obtain:
   - Task List Type
   - Task List Group
   - Group Counter
3. Use I_MAINTTSKLISTSTRGYPACKAGETP to obtain:
   - Maintenance Package Number
   - Cycle Text
   - Operation Short Text
4. Use Cycle Text / package data as the supported basis for Due Packages.

Current blocker:
- I_MAINTTSKLISTSTRGYPACKAGETP is visible in Customer Data Browser.
- It is not available in Custom CDS Views.
- ADT DDL source access returned HTTP 403 Forbidden.

SAP escalation request:
- Release I_MAINTTSKLISTSTRGYPACKAGETP for customer extensibility, or
- provide an equivalent released CDS/API, or
- expose Due Packages directly in I_MaintPlanSchedgOverviewCube.`
                           },
        "sources":  [
                        {
                            "label":  "Customer implementation notes: IP19 maintenance report requirement",
                            "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/content-updates/docs/customer-accelerators/ip19-maintenance-report-requirement.md"
                        },
                        {
                            "label":  "Architecture evidence: delivered IP19 report flow",
                            "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/content-updates/docs/customer-accelerators/ip19_tdd_assets/architecture_flow.png"
                        },
                        {
                            "label":  "Due package derivation evidence",
                            "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/content-updates/docs/customer-accelerators/ip19_tdd_assets/due_package_derivation_flow.png"
                        },
                        {
                            "label":  "Source attachments: IP19 markdown pack and technical design Word document",
                            "url":  ""
                        }
                    ],
        "url":  "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/content-updates/docs/customer-accelerators/ip19-maintenance-report-requirement.md",
        "linkLabel":  "Open implementation notes"
    },
    {
        "id": "customer-sto-mass-upload-developer",
        "laneKey": "developer",
        "source": "Customer",
        "sourceType": "Customer Accelerator",
        "title": "STO Mass Upload",
        "status": "Customer accelerator",
        "pattern": "RAP Mass Processing",
        "description": "Upload hundreds of stock transport orders from Excel, check them against SAP without saving, fix errors in place, then post only the clean ones.",
        "function": "On-stack RAP app that groups spreadsheet lines into STOs, simulates every STO through I_StockTransportOrderTP, shows SAP's messages ME21N-style, and posts in the background with bgPF.",
        "summary": "An on-stack ABAP Cloud (RAP) and SAPUI5 app that turns a planner's STO spreadsheet into checked, posted stock transport orders — no BTP runtime, no integration user.",
        "useCase": "Use this when planners raise stock transport orders in bulk (stock and consumables) from a spreadsheet, need to see every SAP error before anything is saved, and want held lines corrected and re-posted by the business without IT.",
        "workingExample": [
            {
                "html": "<p>Planner uploads the standard template. The app groups lines by Sequence into one STO each, simulates them in SAP, and holds the STOs with errors. The planner opens a held STO, sees SAP's messages per row, fixes the line, adds a line, simulates again and posts.</p><p><strong>Demo recording (83 seconds)</strong></p><video controls preload=\"metadata\" playsinline poster=\"assets/working-examples/rap-apps/demo-01-sto-mass-upload-step1.png\" style=\"width:100%;max-width:1512px;border:1px solid #dde2de;background:#fff\" src=\"assets/working-examples/rap-apps/demo-01-sto-mass-upload.mp4\"></video>"
            }
        ],
        "whenToUse": "Choose this when STO volumes are too high for one-at-a-time entry, the logic must live inside S/4HANA under the customer's transport and role model, and SAP's released STO business object (I_StockTransportOrderTP) covers the fields needed.",
        "implementation": [
            "Confirm the STO document type, supplying plant, purchasing organisation, company code, receiving plants and purchasing groups with the logistics team.",
            "Confirm how consumable STOs are flagged (reference build reads custom field YY1_ConsumptionIndicat_PLT) and which account assignment they need (cost centre or WBS, plus G/L account).",
            "Create the 7 tables (run, item, message, purchasing-group map, and 3 draft tables) in a new package under an open transport.",
            "Create the 8 value-help views and the ZR_ interface views; set the customer's company code and consumable field.",
            "Create the ZC_ projection views and metadata extensions, then the behaviour definitions (managed, with draft) and behaviour classes.",
            "Create ZCL_STOUPL_XLSX (reads the template with XCO), ZCL_STOUPL_ENGINE (simulate and post through I_StockTransportOrderTP) and ZCL_STOUPL_OP (bgPF operation); set the engine constants.",
            "Create and publish service ZUI_STOUPL with OData V4 UI binding ZUI_STOUPL_O4.",
            "Deploy the SAPUI5 app as BSP ZSTOUPL; create the IAM app, business catalog and business role; assign planners.",
            "Maintain the plant-to-purchasing-group map in the app.",
            "Run the test script, then release the transport to test and production with the customer's change approvals."
        ],
        "technicalNotes": {
            "title": "Technical Design And Escalation Notes",
            "bullets": [
                "RAP business object ZR_STOUPLRUN (managed, with draft): Run → Item → Message; actions checkRun, postRun, processRun on the run and postSequence on one STO; determinations parseFile, setRunId, setRowNo, resetStatus.",
                "Every STO is built with EML MODIFY ENTITIES OF I_StockTransportOrderTP (header, items, item notes, account assignment) and checked with COMMIT ENTITIES IN SIMULATION MODE; nothing is saved until Post.",
                "Posting uses COMMIT ENTITIES BEGIN … END; the STO number and item go back on each line.",
                "Background processing: bgPF (cl_bgmc_process_factory) with ZCL_STOUPL_OP implementing if_bgmc_op_single_tx_uncontr; 2,000 lines per chunk, at most 6 chunks; at most 500 lines per STO.",
                "SAP messages are stored per row with group (Header, Item, Account assignment), type, message class and number, as ME21N shows them; early (build) and late (save) messages are both logged.",
                "Delivery address is written to the item through I_PurchaseOrderTP_2 because the STO business object only reads it; SAP does not keep a manual address on STO items in every case.",
                "Customer-specific values: STO type UD, company code / supplying plant / purchasing org 2000, currency AUD, storage location 0001, company code filter in the G/L, cost-centre and WBS value helps, custom field YY1_ConsumptionIndicat_PLT.",
                "Open SAP case 1713786 (High): consumables search help and grid behaviour in the standard product search.",
                "In EML source the child entity is written zr_stouplrun\\\\Item (doubled backslash)."
            ],
            "codeTitle": "Simulate one STO through the released STO business object (ZCL_STOUPL_ENGINE)",
            "code": "MODIFY ENTITIES OF i_stocktransportordertp\n  ENTITY StockTransportOrder\n    CREATE FIELDS ( StockTransportOrderType CompanyCode PurchasingOrganization\n                    PurchasingGroup SupplyingPlant DocumentCurrency )\n    WITH lt_hdr\n    CREATE BY \\_StockTransportOrderItem\n    FIELDS ( Plant Product OrderQuantity OrderQuantityUnit StorageLocation AccountAssignmentCategory )\n    WITH lt_itm\n  ENTITY StockTransportOrderItem\n    CREATE BY \\_STOItemNote FIELDS ( TextObjectType Language PlainLongText ) WITH lt_note\n    CREATE BY \\_STOAccountAssignment FIELDS ( CostCenter WBSElementExternalID GLAccount ) WITH lt_acc\n  MAPPED DATA(ls_mapped) FAILED DATA(ls_failed) REPORTED DATA(ls_reported).\n\nIF iv_mode = 'C'.\n  \" test run: SAP's save checks, nothing is saved\n  COMMIT ENTITIES IN SIMULATION MODE\n    RESPONSE OF i_stocktransportordertp\n    FAILED DATA(ls_cfailed) REPORTED DATA(ls_creported).\nENDIF.\n\n\" Background start (ZCL_STOUPL_ENGINE=>start)\nDATA(lo_process) = cl_bgmc_process_factory=>get_default( )->create( ).\nlo_process->set_name( |STO upload { iv_mode } { lv_chunk + 1 }/{ lv_chunks }| ).\nlo_process->set_operation_tx_uncontrolled( NEW zcl_stoupl_op( iv_run_uuid = iv_run_uuid\n                                                                    iv_mode     = iv_mode\n                                                                    iv_chunk    = lv_chunk\n                                                                    iv_chunks   = lv_chunks ) ).\nlo_process->save_for_execution( )."
        },
        "collapsibleSections": [
            {
                "title": "Business Detail: What The App Does",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Step</th><th>Screen</th><th>What happens</th></tr></thead><tbody><tr><td>1</td><td>Upload</td><td>Choose the .xlsx (or download the template). The file is read on the server with XCO. Each upload gets a temporary ID.</td></tr><tr><td>2</td><td>Upload row</td><td>Lines are grouped by Sequence into one STO each; status chips (1 ready, 2 held) and a one-line message summary (1 duplicate, 6 warnings).</td></tr><tr><td>3</td><td>Simulate</td><td>Background check of every STO in SAP simulation mode; SAP's messages stored per row.</td></tr><tr><td>4</td><td>Messages</td><td>All SAP messages for the upload or one STO, grouped Header / Item / Account assignment.</td></tr><tr><td>5</td><td>Edit Stock Transport Order</td><td>Draft edit of one STO: change any field, Add line, delete lines, Errors-only filter.</td></tr><tr><td>6</td><td>Post</td><td>Clean STOs post in the background; STO numbers on each line; held lines stay; Download Unposted Lines.</td></tr><tr><td>—</td><td>Duplicate check</td><td>Warns when the same product, plant and quantity was uploaded recently.</td></tr><tr><td>—</td><td>Purchasing group map</td><td>Plant-to-purchasing-group map; derived when there is one, must be chosen when there are several.</td></tr></tbody></table></div>"
            },
            {
                "title": "Test Script",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>#</th><th>Test</th><th>Expected</th></tr></thead><tbody><tr><td>1</td><td>Upload template with 3 sequences (2 stock, 1 consumable)</td><td>3 STOs on one upload, not simulated</td></tr><tr><td>2</td><td>Simulate</td><td>Ready or Held with SAP messages; nothing in SAP</td></tr><tr><td>3</td><td>Consumable line without cost centre</td><td>Held: consumables need a cost centre or WBS element</td></tr><tr><td>4</td><td>Plant with two purchasing groups, none given</td><td>Held: choose a purchasing group</td></tr><tr><td>5</td><td>Edit held STO, fix, Add line, simulate</td><td>New row numbered after the last; STO Ready</td></tr><tr><td>6</td><td>Post</td><td>STO numbers on every line; visible in the standard STO app</td></tr><tr><td>7</td><td>Upload the same file again</td><td>Duplicate warning</td></tr><tr><td>8</td><td>2,500-line file</td><td>Two background chunks, no timeout</td></tr><tr><td>9</td><td>User without the role</td><td>No tile; service returns 403</td></tr></tbody></table></div>"
            },
            {
                "title": "Object Inventory",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Layer</th><th>Objects</th></tr></thead><tbody><tr><td>Tables</td><td>ZSTOUPL_RUN, _ITM, _MSG, _PGM; draft tables _RUND, _ITMD, _PGMD</td></tr><tr><td>Data definitions</td><td>ZR_/ZC_STOUPLRUN, ZR_/ZC_STOUPLITEM, ZC_STOUPLMSG, ZR_/ZC_STOUPLPGMAP, ZC_STOUPLUPLOADER, 8 value helps ZI_STOUPL_VH*</td></tr><tr><td>Metadata extensions</td><td>ZC_STOUPLRUN, ZC_STOUPLITEM, ZC_STOUPLPGMAP</td></tr><tr><td>Behaviour</td><td>ZR_/ZC_STOUPLRUN, ZR_/ZC_STOUPLPGMAP; classes ZBP_R_STOUPLRUN, ZBP_R_STOUPLPGMAP</td></tr><tr><td>Engine</td><td>ZCL_STOUPL_ENGINE (978 lines), ZCL_STOUPL_OP, ZCL_STOUPL_XLSX</td></tr><tr><td>Service</td><td>ZUI_STOUPL, binding ZUI_STOUPL_O4 (OData V4 UI)</td></tr><tr><td>Front end</td><td>BSP ZSTOUPL (SAPUI5 freestyle)</td></tr><tr><td>Authorisation</td><td>IAM app ZSTOUPL_EXT, catalog ZSTOUPL_BC_0001</td></tr></tbody></table></div>"
            },
            {
                "title": "Values To Change For A New Customer",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Where</th><th>Reference value</th><th>Change to</th></tr></thead><tbody><tr><td>ZCL_STOUPL_ENGINE constants</td><td>STO type UD, company code / supplying plant / purchasing org 2000, AUD, storage location 0001</td><td>Customer's STO type and org units</td></tr><tr><td>Value helps (G/L, cost centre, WBS)</td><td>where CompanyCode = '2000'</td><td>Customer company code</td></tr><tr><td>ZI_STOUPL_VHPROD</td><td>YY1_ConsumptionIndicat_PLT</td><td>Customer's consumable flag, or remove</td></tr><tr><td>ZBP_R_STOUPLPGMAP</td><td>Plant 2000 → groups 704 Stock, 705 Consumables</td><td>Customer plants and purchasing groups</td></tr><tr><td>Namespace</td><td>Z…STOUPL…</td><td>Customer prefix</td></tr></tbody></table></div>"
            },
            {
                "title": "Rebuild Runbook For A New Tenant",
                "html": "<ol><li>Prerequisites: developer user and role, package, open transport, STO scope active.</li><li>Create the 7 tables (run, item, message, map, then the 3 draft tables); activate.</li><li>Create the value helps and ZR_ views; replace company code and custom field; activate.</li><li>Create ZC_ views and metadata extensions; activate.</li><li>Create behaviour definitions ZR_ then ZC_ for run and map; create the behaviour classes (ADT quick fix), paste sources, activate together.</li><li>Create ZCL_STOUPL_XLSX, ZCL_STOUPL_ENGINE, ZCL_STOUPL_OP; set constants; activate.</li><li>Create and publish service ZUI_STOUPL and binding ZUI_STOUPL_O4.</li><li>Deploy webapp/ as BSP ZSTOUPL; bump applicationVersion each deploy.</li><li>Create IAM app, business catalog and role; assign users.</li><li>Run the test script; release the transport.</li></ol>"
            }
        ],
        "sources": [
            {
                "label": "Implementation notes: STO Mass Upload",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/sto-mass-upload.md"
            },
            {
                "label": "Source code repository: STO Mass Upload (ABAP + SAPUI5)",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/tree/main/docs/developer-accelerators/source/sto-mass-upload"
            },
            {
                "label": "SAP Business Accelerator Hub: Stock Transport Order (I_StockTransportOrderTP)",
                "url": "https://api.sap.com/cdsviews/I_StockTransportOrderTP"
            },
            {
                "label": "SAP Business Accelerator Hub: SAP S/4HANA Cloud Public Edition APIs",
                "url": "https://api.sap.com/products/SAPS4HANACloud/apis/all"
            }
        ],
        "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/sto-mass-upload.md",
        "linkLabel": "Open implementation notes",
        "nextStep": "Confirm STO type, plants, purchasing groups and the consumable flag with the customer, then rebuild in their development tenant with the runbook and run the test script."
    },
    {
        "id": "customer-asset-mass-change-developer",
        "laneKey": "developer",
        "source": "Customer",
        "sourceType": "Customer Accelerator",
        "title": "Asset Mass Change",
        "status": "Customer accelerator",
        "pattern": "RAP Mass Processing",
        "description": "Change many fixed asset masters from one Excel file — only the chosen fields, with time-dependent periods handled correctly.",
        "function": "Change many fixed asset masters from one Excel file — only the chosen fields, with time-dependent periods handled correctly.",
        "summary": "Select assets, choose the fields to change, download them prefilled, change in Excel, check every line, then send each change to SAP through the released fixed asset API.",
        "useCase": "Use this for cost-centre or functional-area realignments, location moves, inventory numbers and depreciation-term changes across many assets, when Public Edition has no mass change for asset master data.",
        "workingExample": [
            {
                "html": "<p>The asset accountant opens the start screen, downloads asset data for the assets in scope with only the fields to change, uploads the changed file, fixes an error in the line editor, saves and simulates, then changes the assets in SAP.</p><p><strong>Demo recording (85 seconds)</strong></p><video controls preload=\"metadata\" playsinline poster=\"assets/working-examples/rap-apps/demo-02-asset-mass-change-step1.png\" style=\"width:100%;max-width:1512px;border:1px solid #dde2de;background:#fff\" src=\"assets/working-examples/rap-apps/demo-02-asset-mass-change.mp4\"></video>"
            }
        ],
        "whenToUse": "Choose this when asset master changes come in batches, must be time-dependent and auditable, and a CPI or BTP mass-change pipeline would be too heavy to build and support.",
        "implementation": [
            "Confirm the company codes, asset classes and fields in scope (general, inventory, origin, account assignment, capitalisation, depreciation terms).",
            "Check each asset class screen layout: fields the layout hides or locks are refused by SAP.",
            "Rebuild the shared asset platform (tables, views, behaviour, ZCL_AMP_CHECK, service, BSP) with the runbook.",
            "Create the Mass Change tile, IAM app ZAMP_EXT including the app service and API_FIXEDASSET, catalog and role.",
            "Set the default company code, ledger and depreciation area in the front end.",
            "Run the test script: no Valid From, back-dated Valid From, new period, update of an existing period, nothing to change.",
            "Release the transport with the customer's change approvals."
        ],
        "technicalNotes": {
            "title": "Technical Design And Escalation Notes",
            "bullets": [
                "Posts through API_FIXEDASSET action FixedAsset(...)/SAP__self.Change, from the browser as the logged-in user (CSRF token, If-Match *), so SAP's checks, authorisations and change documents apply.",
                "Only fields that differ from the downloaded values are sent: SAP refuses derived fields such as profit centre even when unchanged.",
                "Account assignment is time-dependent: Account Assignment Valid From is mandatory, never in the past; an existing start date updates that period (action 02), a new date creates a new period (action 01).",
                "Depreciation terms take Depreciation Valid From (mandatory, not back-dated); area defaults to 01; error if the asset has no terms in area 01.",
                "Checks run on the server in ZCL_AMP_CHECK against released CDS views (I_FixedAsset, I_FixedAssetAssgmt, I_AssetValuationForLedger and master-data views) before anything is sent.",
                "Known limit: assets under construction in the reference tenant lock functional area (SAP message FAA_MD/503)."
            ],
            "codeTitle": "Only changed fields, time-dependent periods, and the A2X call (ext/Api.js)",
            "code": "function onlyChanged(kv) {\n  var before = kv.__before || {}, out = {};\n  Object.keys(kv).forEach(function (k) {\n    if (k === \"__before\") { return; }\n    if ([\"CompanyCode\", \"MasterFixedAsset\", \"FixedAsset\", \"AssgmtValidFrom\", \"AssgmtAction\",\n         \"DeprValidFrom\", \"DeprAction\", \"AssetDepreciationArea\", \"Ledger\"].indexOf(k) >= 0 ||\n        !same(before[k], kv[k])) { out[k] = kv[k]; }\n  });\n  return out;\n}\nfunction changeBody(kv) {\n  kv = onlyChanged(kv);\n  var b = {};\n  var a = pick(kv, ACC, NUMS);          // cost centre, profit centre, plant, location, functional area, ...\n  if (a) { a.ValidityStartDate = kv.AssgmtValidFrom; a.FixedAssetObjectActionCode = kv.AssgmtAction || \"02\";\n           b._AccountAssignment = [a]; }\n  // general, inventory, origin, ledger 0L, valuation area 01 and time-based depreciation terms built the same way\n  return b;\n}\n\n// ext/Api.js — the browser posts each checked line through SAP's released A2X API, as the logged-in user\nvar API = {\n  CHANGE: \"/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/\",\n  CREATE: \"/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/\",\n  RETIRE: \"/sap/opu/odata4/sap/api_fixedassetretirement/srvd_a2x/sap/fixedassetretirement/0001/\",\n  REVAL:  \"/sap/opu/odata4/sap/api_fixedassetrevaluation/srvd_a2x/sap/fixedassetrevaluation/0001/\"\n};\nfunction request(process, kv, lineNo) {\n  if (process === \"CHANGE\") {\n    return { base: API.CHANGE, path: \"FixedAsset(CompanyCode=\" + q(kv.CompanyCode) + \",MasterFixedAsset=\" +\n      q(kv.MasterFixedAsset) + \",FixedAsset=\" + q(kv.FixedAsset || \"0\") + \")/SAP__self.Change\",\n      body: changeBody(kv), ifMatch: true };\n  }\n  if (process === \"CREATE\") {\n    return { base: API.CREATE, path: \"FixedAsset/SAP__self.\" +\n      (kv.MasterFixedAsset ? \"CreateFixedAsset\" : \"CreateMasterFixedAsset\"), body: createBody(kv) };\n  }\n  var b = pick(kv, process === \"RETIRE\" ? RET : REV, NUMS) || {};\n  b.ReferenceDocumentItem = String(lineNo);\n  b.FixedAsset = b.FixedAsset || \"0\";\n  return { base: API[process], path: (process === \"RETIRE\" ? \"FixedAssetRetirement\" : \"FixedAssetRevaluation\") +\n    \"/SAP__self.Post\", body: b };\n}\n// after the call: action recordResult writes status, journal entry / asset number and SAP messages to the line\n"
        },
        "collapsibleSections": [
            {
                "title": "Business Detail: What The App Does",
                "html": "<ul><li><strong>Start screen</strong> — KPI tiles per scenario and all uploads.</li><li><strong>Download Asset Data</strong> — select by company code, asset range, class, cost centre, profit centre, plant, location, functional area; choose key date and fields; optional functional-area fix (assets whose functional area differs from their cost centre's).</li><li><strong>Upload</strong> — one line per asset.</li><li><strong>Line editor</strong> (full screen) — All / Errors / Ready / Changed; edit cells; add or delete lines; download unposted lines.</li><li><strong>Save and Simulate</strong> — server checks; lines Ready or Error.</li><li><strong>Change in SAP</strong> — each Ready line sent to SAP; SAP's messages on the line.</li></ul>"
            },
            {
                "title": "Test Script",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>#</th><th>Test</th><th>Expected</th></tr></thead><tbody><tr><td>1</td><td>Download 5 assets with cost centre and functional area</td><td>File prefilled with today's values</td></tr><tr><td>2</td><td>Change cost centre without Valid From</td><td>Error: Valid From is mandatory</td></tr><tr><td>3</td><td>Valid From in the past</td><td>Error: back-dating not allowed</td></tr><tr><td>4</td><td>Valid From 1st of next period</td><td>Info: new period; line Ready</td></tr><tr><td>5</td><td>Change in SAP</td><td>Line Changed; new period in Manage Fixed Assets</td></tr><tr><td>6</td><td>Line with no changes</td><td>Warning: nothing to change</td></tr></tbody></table></div>"
            },
            {
                "title": "Object Inventory (shared asset platform)",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Layer</th><th>Objects</th></tr></thead><tbody><tr><td>Tables</td><td>ZAMP_RUN, ZAMP_ITM, ZAMP_MSG</td></tr><tr><td>Interface / projection views</td><td>ZR_/ZC_AMPRUN, ZR_/ZC_AMPITEM, ZR_/ZC_AMPMSG</td></tr><tr><td>Helper views</td><td>ZI_AMP_VH (one value help, Kind = BUKRS, ANLKL, ANLN1, KOSTL, PRCTR, WERKS, STORT, FKBER), ZI_AMP_ASSETDL (asset data on a key date), ZD_AMP_RESULT (action parameter)</td></tr><tr><td>Behaviour</td><td>ZR_/ZC_AMPRUN, class ZBP_R_AMPRUN — actions simulate, recount, recordResult</td></tr><tr><td>Checks</td><td>ZCL_AMP_CHECK (798 lines)</td></tr><tr><td>Service</td><td>ZUI_AMP, binding ZUI_AMP_O4 (OData V4 UI)</td></tr><tr><td>Front end</td><td>BSP ZAMP — ext/Api.js, ext/Fields.js, ext/Xlsx.js, ext/Messages.js, Main.controller.js</td></tr><tr><td>Launchpad</td><td>App descriptors ZAMP_UI5R, ZAMP_2…5_UI5R; IAM apps ZAMP_EXT, _CRT_EXT, _RET_EXT, _REV_EXT; catalogs ZAMP_BC_0001–0004</td></tr></tbody></table></div>"
            },
            {
                "title": "Values To Change For A New Customer",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Where</th><th>Reference value</th><th>Change to</th></tr></thead><tbody><tr><td>ext/Fields.js</td><td>Default company code 2000</td><td>The customer's main company code</td></tr><tr><td>ext/Api.js</td><td>Ledger 0L, depreciation area 01</td><td>Leading ledger and book depreciation area</td></tr><tr><td>ext/Fields.js</td><td>Field catalogue and default template</td><td>Fields the customer uses</td></tr><tr><td>ZCL_AMP_CHECK</td><td>RA20 must carry revenue (reference customer policy)</td><td>The new customer's retirement policy</td></tr><tr><td>Asset class layouts</td><td>Assets under construction lock functional area</td><td>Check layouts for each class in scope</td></tr><tr><td>Namespace</td><td>Z…AMP…</td><td>Customer prefix</td></tr></tbody></table></div>"
            },
            {
                "title": "Rebuild Runbook For A New Tenant",
                "html": "<ol><li>Prerequisites: developer user, package, open transport; fixed asset scope items active; confirm API_FIXEDASSET, API_FIXEDASSETRETIREMENT and API_FIXEDASSETREVALUATION exist in the tenant.</li><li>Create tables ZAMP_RUN, _ITM, _MSG from abap/*.tabl.astabl and activate.</li><li>Create ZI_AMP_VH, ZI_AMP_ASSETDL, ZD_AMP_RESULT, then the ZR_ and ZC_ views; activate.</li><li>Create behaviour definitions ZR_/ZC_AMPRUN, class ZBP_R_AMPRUN and ZCL_AMP_CHECK; activate together.</li><li>Create service definition ZUI_AMP and binding ZUI_AMP_O4 (OData V4 – UI); publish.</li><li>Deploy webapp/ as BSP ZAMP (Business Application Studio, or PUT to /sap/opu/odata/UI5/ABAP_REPOSITORY_SRV); bump applicationVersion on every deploy.</li><li>Create one app descriptor per tile, one IAM app per scenario that includes the app service and the SAP asset API service the scenario posts through, one catalog per scenario; add to the asset accountant role.</li><li>Run the scenario test script, then release the transport.</li></ol>"
            }
        ],
        "sources": [
            {
                "label": "Implementation notes: Asset Mass Change",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/asset-mass-change.md"
            },
            {
                "label": "Source code repository: Mass Processing of Assets (ABAP + SAPUI5)",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/tree/main/docs/developer-accelerators/source/mass-processing-of-assets"
            },
            {
                "label": "Shared asset platform: architecture and rebuild runbook",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/mass-processing-of-assets.md"
            },
            {
                "label": "SAP Business Accelerator Hub: API_FIXEDASSET",
                "url": "https://api.sap.com/api/sap-s4-CE_FIXEDASSET_0001-v1/overview"
            }
        ],
        "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/asset-mass-change.md",
        "linkLabel": "Open implementation notes",
        "nextStep": "Confirm the asset classes, company codes and fields in scope, then rebuild in the customer's development tenant with the runbook and run the test script."
    },
    {
        "id": "customer-asset-mass-create-developer",
        "laneKey": "developer",
        "source": "Customer",
        "sourceType": "Customer Accelerator",
        "title": "Asset Mass Create",
        "status": "Customer accelerator",
        "pattern": "RAP Mass Processing",
        "description": "Create many fixed assets — new main assets or sub-numbers — from one Excel file, checked before anything is created.",
        "function": "Create many fixed assets — new main assets or sub-numbers — from one Excel file, checked before anything is created.",
        "summary": "Upload new assets, check class, description and account assignment, then create each one through the released fixed asset API; the new asset number comes back on every line.",
        "useCase": "Use this for project or fleet go-lives and component sub-numbers where tens to hundreds of assets are created at once by finance users.",
        "workingExample": [
            {
                "html": "<p>The accountant uploads a file of new assets. Lines with a class and description create new main assets; a line with an existing main asset creates a sub-number. A line without an asset class is caught by the check, fixed in place and re-simulated.</p><p><strong>Demo recording (53 seconds)</strong></p><video controls preload=\"metadata\" playsinline poster=\"assets/working-examples/rap-apps/demo-03-asset-mass-create-step1.png\" style=\"width:100%;max-width:1512px;border:1px solid #dde2de;background:#fff\" src=\"assets/working-examples/rap-apps/demo-03-asset-mass-create.mp4\"></video>"
            }
        ],
        "whenToUse": "Choose this for ongoing bulk creation by the business. One-off data migration stays in the Migration Cockpit.",
        "implementation": [
            "Confirm asset classes, company codes and the fields each class requires.",
            "Rebuild the shared asset platform with the runbook (skip if already in place for another scenario).",
            "Create the Mass Create tile, IAM app ZAMP_CRT_EXT including the app service and API_FIXEDASSET, catalog and role.",
            "Download the template with the customer's fields and agree it with the asset team.",
            "Run the test script: new main asset, sub-number, missing class, unknown main asset, invalid cost centre.",
            "Release the transport."
        ],
        "technicalNotes": {
            "title": "Technical Design And Escalation Notes",
            "bullets": [
                "Posts through API_FIXEDASSET: FixedAsset/SAP__self.CreateMasterFixedAsset when the line has no asset number, CreateFixedAsset (sub-number) when it names an existing main asset.",
                "The response's MasterFixedAsset and FixedAsset are written back to the line as asset-subnumber.",
                "Checks: company code, asset class exists, description given, main asset exists when given, dates, numbers, cost centre and profit centre valid on the date, plant, location, functional area, segment, WBS, supplier, country, currency.",
                "Capitalisation date and area-01 valuation / time-based depreciation terms are sent under _Ledger (0L) when the file carries them.",
                "Acquisition values are not posted; capitalise through the normal acquisition process."
            ],
            "codeTitle": "Create body (ext/Api.js)",
            "code": "function createBody(kv) {\n  var b = { CompanyCode: kv.CompanyCode };\n  if (kv.MasterFixedAsset) { b.MasterFixedAsset = kv.MasterFixedAsset; } else { b.AssetClass = kv.AssetClass; }\n  b.AssetIsForPostCapitalization = bool(kv.AssetIsForPostCapitalization);\n  var g = pick(kv, GEN, NUMS); if (g) { b._General = g; }\n  var i = pick(kv, INV, NUMS); if (i) { b._Inventory = i; }\n  var o = pick(kv, ORG, NUMS); if (o) { b._Origin = o; }\n  var a = pick(kv, ACC, NUMS); if (a) { b._AccountAssignment = a; }\n  var v = pick(kv, VAL, NUMS), t = pick(kv, TBV, NUMS);\n  if (kv.AssetCapitalizationDate || v || t) {\n    var led = { Ledger: kv.Ledger || \"0L\" };\n    if (kv.AssetCapitalizationDate) { led.AssetCapitalizationDate = kv.AssetCapitalizationDate; }\n    if (v || t) {\n      var val = Object.assign({ AssetDepreciationArea: area(kv.AssetDepreciationArea) }, v || {});\n      if (t) { val._TimeBasedValuation = [t]; }\n      led._Valuation = [val];\n    }\n    b._Ledger = [led];\n  }\n  return b;\n}\n\n// ext/Api.js — the browser posts each checked line through SAP's released A2X API, as the logged-in user\nvar API = {\n  CHANGE: \"/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/\",\n  CREATE: \"/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/\",\n  RETIRE: \"/sap/opu/odata4/sap/api_fixedassetretirement/srvd_a2x/sap/fixedassetretirement/0001/\",\n  REVAL:  \"/sap/opu/odata4/sap/api_fixedassetrevaluation/srvd_a2x/sap/fixedassetrevaluation/0001/\"\n};\nfunction request(process, kv, lineNo) {\n  if (process === \"CHANGE\") {\n    return { base: API.CHANGE, path: \"FixedAsset(CompanyCode=\" + q(kv.CompanyCode) + \",MasterFixedAsset=\" +\n      q(kv.MasterFixedAsset) + \",FixedAsset=\" + q(kv.FixedAsset || \"0\") + \")/SAP__self.Change\",\n      body: changeBody(kv), ifMatch: true };\n  }\n  if (process === \"CREATE\") {\n    return { base: API.CREATE, path: \"FixedAsset/SAP__self.\" +\n      (kv.MasterFixedAsset ? \"CreateFixedAsset\" : \"CreateMasterFixedAsset\"), body: createBody(kv) };\n  }\n  var b = pick(kv, process === \"RETIRE\" ? RET : REV, NUMS) || {};\n  b.ReferenceDocumentItem = String(lineNo);\n  b.FixedAsset = b.FixedAsset || \"0\";\n  return { base: API[process], path: (process === \"RETIRE\" ? \"FixedAssetRetirement\" : \"FixedAssetRevaluation\") +\n    \"/SAP__self.Post\", body: b };\n}\n// after the call: action recordResult writes status, journal entry / asset number and SAP messages to the line\n"
        },
        "collapsibleSections": [
            {
                "title": "Test Script",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>#</th><th>Test</th><th>Expected</th></tr></thead><tbody><tr><td>1</td><td>Class and description, no asset number</td><td>New main asset created</td></tr><tr><td>2</td><td>Existing main asset</td><td>New sub-number created</td></tr><tr><td>3</td><td>Main asset that does not exist</td><td>Error before sending</td></tr><tr><td>4</td><td>No asset class</td><td>Error: asset class is missing</td></tr><tr><td>5</td><td>Cost centre not valid on the date</td><td>Error before sending</td></tr></tbody></table></div>"
            },
            {
                "title": "Object Inventory (shared asset platform)",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Layer</th><th>Objects</th></tr></thead><tbody><tr><td>Tables</td><td>ZAMP_RUN, ZAMP_ITM, ZAMP_MSG</td></tr><tr><td>Interface / projection views</td><td>ZR_/ZC_AMPRUN, ZR_/ZC_AMPITEM, ZR_/ZC_AMPMSG</td></tr><tr><td>Helper views</td><td>ZI_AMP_VH (one value help, Kind = BUKRS, ANLKL, ANLN1, KOSTL, PRCTR, WERKS, STORT, FKBER), ZI_AMP_ASSETDL (asset data on a key date), ZD_AMP_RESULT (action parameter)</td></tr><tr><td>Behaviour</td><td>ZR_/ZC_AMPRUN, class ZBP_R_AMPRUN — actions simulate, recount, recordResult</td></tr><tr><td>Checks</td><td>ZCL_AMP_CHECK (798 lines)</td></tr><tr><td>Service</td><td>ZUI_AMP, binding ZUI_AMP_O4 (OData V4 UI)</td></tr><tr><td>Front end</td><td>BSP ZAMP — ext/Api.js, ext/Fields.js, ext/Xlsx.js, ext/Messages.js, Main.controller.js</td></tr><tr><td>Launchpad</td><td>App descriptors ZAMP_UI5R, ZAMP_2…5_UI5R; IAM apps ZAMP_EXT, _CRT_EXT, _RET_EXT, _REV_EXT; catalogs ZAMP_BC_0001–0004</td></tr></tbody></table></div>"
            },
            {
                "title": "Values To Change For A New Customer",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Where</th><th>Reference value</th><th>Change to</th></tr></thead><tbody><tr><td>ext/Fields.js</td><td>Default company code 2000</td><td>The customer's main company code</td></tr><tr><td>ext/Api.js</td><td>Ledger 0L, depreciation area 01</td><td>Leading ledger and book depreciation area</td></tr><tr><td>ext/Fields.js</td><td>Field catalogue and default template</td><td>Fields the customer uses</td></tr><tr><td>ZCL_AMP_CHECK</td><td>RA20 must carry revenue (reference customer policy)</td><td>The new customer's retirement policy</td></tr><tr><td>Asset class layouts</td><td>Assets under construction lock functional area</td><td>Check layouts for each class in scope</td></tr><tr><td>Namespace</td><td>Z…AMP…</td><td>Customer prefix</td></tr></tbody></table></div>"
            },
            {
                "title": "Rebuild Runbook For A New Tenant",
                "html": "<ol><li>Prerequisites: developer user, package, open transport; fixed asset scope items active; confirm API_FIXEDASSET, API_FIXEDASSETRETIREMENT and API_FIXEDASSETREVALUATION exist in the tenant.</li><li>Create tables ZAMP_RUN, _ITM, _MSG from abap/*.tabl.astabl and activate.</li><li>Create ZI_AMP_VH, ZI_AMP_ASSETDL, ZD_AMP_RESULT, then the ZR_ and ZC_ views; activate.</li><li>Create behaviour definitions ZR_/ZC_AMPRUN, class ZBP_R_AMPRUN and ZCL_AMP_CHECK; activate together.</li><li>Create service definition ZUI_AMP and binding ZUI_AMP_O4 (OData V4 – UI); publish.</li><li>Deploy webapp/ as BSP ZAMP (Business Application Studio, or PUT to /sap/opu/odata/UI5/ABAP_REPOSITORY_SRV); bump applicationVersion on every deploy.</li><li>Create one app descriptor per tile, one IAM app per scenario that includes the app service and the SAP asset API service the scenario posts through, one catalog per scenario; add to the asset accountant role.</li><li>Run the scenario test script, then release the transport.</li></ol>"
            }
        ],
        "sources": [
            {
                "label": "Implementation notes: Asset Mass Create",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/asset-mass-create.md"
            },
            {
                "label": "Source code repository: Mass Processing of Assets (ABAP + SAPUI5)",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/tree/main/docs/developer-accelerators/source/mass-processing-of-assets"
            },
            {
                "label": "Shared asset platform: architecture and rebuild runbook",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/mass-processing-of-assets.md"
            },
            {
                "label": "SAP Business Accelerator Hub: API_FIXEDASSET",
                "url": "https://api.sap.com/api/sap-s4-CE_FIXEDASSET_0001-v1/overview"
            }
        ],
        "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/asset-mass-create.md",
        "linkLabel": "Open implementation notes",
        "nextStep": "Confirm the asset classes, company codes and fields in scope, then rebuild in the customer's development tenant with the runbook and run the test script."
    },
    {
        "id": "customer-asset-mass-retirement-developer",
        "laneKey": "developer",
        "source": "Customer",
        "sourceType": "Customer Accelerator",
        "title": "Asset Mass Retirement",
        "status": "Customer accelerator",
        "pattern": "RAP Mass Processing",
        "description": "Post many asset retirements — with or without revenue, complete or partial — from one Excel file, with the journal entry on every line.",
        "function": "Post many asset retirements — with or without revenue, complete or partial — from one Excel file, with the journal entry on every line.",
        "summary": "Upload the disposal list, check each asset and retirement rule, then post every retirement through the released retirement API; failures stay in the app for finance to fix and re-post.",
        "useCase": "Use this for auctions, fleet replacements and stocktake write-offs where many assets retire on one date.",
        "workingExample": [
            {
                "html": "<p>The accountant uploads a disposal file. One line posts, one fails in SAP because the account is blocked for posting, one is caught by the check before posting. SAP's message is shown on the line; the accountant fixes the line and posts again.</p><p><strong>Demo recording (35 seconds)</strong></p><video controls preload=\"metadata\" playsinline poster=\"assets/working-examples/rap-apps/demo-04-asset-mass-retirement-step1.png\" style=\"width:100%;max-width:1512px;border:1px solid #dde2de;background:#fff\" src=\"assets/working-examples/rap-apps/demo-04-asset-mass-retirement.mp4\"></video>"
            }
        ],
        "whenToUse": "Choose this when finance must see, correct and re-post failed retirements themselves instead of reading a CSV / SFTP / CPI monitor.",
        "implementation": [
            "Confirm retirement transaction types (RA20 with revenue, RA21 without) and the customer's revenue policy.",
            "Rebuild the shared asset platform with the runbook (skip if already in place).",
            "Adjust the RA20 revenue rule in ZCL_AMP_CHECK to the customer's policy.",
            "Create the Mass Retirement tile, IAM app ZAMP_RET_EXT including the app service and API_FIXEDASSETRETIREMENT, catalog and role.",
            "Run the test script: RA21 complete, RA20 with revenue, RA20 without revenue, duplicate asset, retired asset, partial 50%.",
            "Release the transport."
        ],
        "technicalNotes": {
            "title": "Technical Design And Escalation Notes",
            "bullets": [
                "Posts through API_FIXEDASSETRETIREMENT action FixedAssetRetirement/SAP__self.Post, one call per line, as the logged-in user.",
                "Journal entry number is read from SAP's success message (AA/374, FAA_POST/092) and stored on the line.",
                "Checks: asset exists, capitalised, not retired, not repeated in the file; posting date given; document and value dates default; value date not before capitalisation.",
                "Transaction type must be RA20 or RA21; give only one of amount, percentage or quantity; percentage above 0 and at most 100; type 1 (complete) takes none.",
                "RA20 needs a positive revenue amount (currency and revenue type default from the company code); RA21 must not carry revenue — reference-customer rule to review.",
                "Out of scope: inter-company transfers and retirement by transfer."
            ],
            "codeTitle": "Retirement call (ext/Api.js)",
            "code": "var RET = [\"BusinessTransactionType\", \"CompanyCode\", \"MasterFixedAsset\", \"FixedAsset\", \"DocumentDate\", \"PostingDate\",\n  \"AssetValueDate\", \"FxdAstRetirementRevenueType\", \"AstRevenueAmountInTransCrcy\", \"FxdAstRtrmtRevnTransCrcy\",\n  \"FxdAstRtrmtRevnCurrencyRole\", \"FxdAstRevnDetnDeprArea\", \"FixedAssetRetirementType\", \"AstRtrmtAmtInTransCrcy\",\n  \"FxdAstRetirementTransCrcy\", \"FxdAstRetirementRatioInPercent\", \"FixedAssetYearOfAcqnCode\", \"DocumentReferenceID\",\n  \"AccountingDocumentHeaderText\", \"FxdAstRtrmtQuantityInBaseUnit\", \"BaseUnitSAPCode\", \"AccountingDocumentType\",\n  \"TradingPartner\", \"AssignmentReference\", \"DocumentItemText\"];\n\n// ext/Api.js — the browser posts each checked line through SAP's released A2X API, as the logged-in user\nvar API = {\n  CHANGE: \"/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/\",\n  CREATE: \"/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/\",\n  RETIRE: \"/sap/opu/odata4/sap/api_fixedassetretirement/srvd_a2x/sap/fixedassetretirement/0001/\",\n  REVAL:  \"/sap/opu/odata4/sap/api_fixedassetrevaluation/srvd_a2x/sap/fixedassetrevaluation/0001/\"\n};\nfunction request(process, kv, lineNo) {\n  if (process === \"CHANGE\") {\n    return { base: API.CHANGE, path: \"FixedAsset(CompanyCode=\" + q(kv.CompanyCode) + \",MasterFixedAsset=\" +\n      q(kv.MasterFixedAsset) + \",FixedAsset=\" + q(kv.FixedAsset || \"0\") + \")/SAP__self.Change\",\n      body: changeBody(kv), ifMatch: true };\n  }\n  if (process === \"CREATE\") {\n    return { base: API.CREATE, path: \"FixedAsset/SAP__self.\" +\n      (kv.MasterFixedAsset ? \"CreateFixedAsset\" : \"CreateMasterFixedAsset\"), body: createBody(kv) };\n  }\n  var b = pick(kv, process === \"RETIRE\" ? RET : REV, NUMS) || {};\n  b.ReferenceDocumentItem = String(lineNo);\n  b.FixedAsset = b.FixedAsset || \"0\";\n  return { base: API[process], path: (process === \"RETIRE\" ? \"FixedAssetRetirement\" : \"FixedAssetRevaluation\") +\n    \"/SAP__self.Post\", body: b };\n}\n// after the call: action recordResult writes status, journal entry / asset number and SAP messages to the line\n"
        },
        "collapsibleSections": [
            {
                "title": "Test Script",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>#</th><th>Test</th><th>Expected</th></tr></thead><tbody><tr><td>1</td><td>RA21, type 1, capitalised asset</td><td>Posted; journal entry on the line</td></tr><tr><td>2</td><td>RA20 with revenue</td><td>Posted with revenue</td></tr><tr><td>3</td><td>RA20 without revenue</td><td>Error before posting</td></tr><tr><td>4</td><td>Same asset twice</td><td>Second line refused</td></tr><tr><td>5</td><td>Already retired asset</td><td>Error before posting</td></tr><tr><td>6</td><td>Partial 50%</td><td>Posted; 50% remains</td></tr></tbody></table></div>"
            },
            {
                "title": "Object Inventory (shared asset platform)",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Layer</th><th>Objects</th></tr></thead><tbody><tr><td>Tables</td><td>ZAMP_RUN, ZAMP_ITM, ZAMP_MSG</td></tr><tr><td>Interface / projection views</td><td>ZR_/ZC_AMPRUN, ZR_/ZC_AMPITEM, ZR_/ZC_AMPMSG</td></tr><tr><td>Helper views</td><td>ZI_AMP_VH (one value help, Kind = BUKRS, ANLKL, ANLN1, KOSTL, PRCTR, WERKS, STORT, FKBER), ZI_AMP_ASSETDL (asset data on a key date), ZD_AMP_RESULT (action parameter)</td></tr><tr><td>Behaviour</td><td>ZR_/ZC_AMPRUN, class ZBP_R_AMPRUN — actions simulate, recount, recordResult</td></tr><tr><td>Checks</td><td>ZCL_AMP_CHECK (798 lines)</td></tr><tr><td>Service</td><td>ZUI_AMP, binding ZUI_AMP_O4 (OData V4 UI)</td></tr><tr><td>Front end</td><td>BSP ZAMP — ext/Api.js, ext/Fields.js, ext/Xlsx.js, ext/Messages.js, Main.controller.js</td></tr><tr><td>Launchpad</td><td>App descriptors ZAMP_UI5R, ZAMP_2…5_UI5R; IAM apps ZAMP_EXT, _CRT_EXT, _RET_EXT, _REV_EXT; catalogs ZAMP_BC_0001–0004</td></tr></tbody></table></div>"
            },
            {
                "title": "Values To Change For A New Customer",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Where</th><th>Reference value</th><th>Change to</th></tr></thead><tbody><tr><td>ext/Fields.js</td><td>Default company code 2000</td><td>The customer's main company code</td></tr><tr><td>ext/Api.js</td><td>Ledger 0L, depreciation area 01</td><td>Leading ledger and book depreciation area</td></tr><tr><td>ext/Fields.js</td><td>Field catalogue and default template</td><td>Fields the customer uses</td></tr><tr><td>ZCL_AMP_CHECK</td><td>RA20 must carry revenue (reference customer policy)</td><td>The new customer's retirement policy</td></tr><tr><td>Asset class layouts</td><td>Assets under construction lock functional area</td><td>Check layouts for each class in scope</td></tr><tr><td>Namespace</td><td>Z…AMP…</td><td>Customer prefix</td></tr></tbody></table></div>"
            },
            {
                "title": "Rebuild Runbook For A New Tenant",
                "html": "<ol><li>Prerequisites: developer user, package, open transport; fixed asset scope items active; confirm API_FIXEDASSET, API_FIXEDASSETRETIREMENT and API_FIXEDASSETREVALUATION exist in the tenant.</li><li>Create tables ZAMP_RUN, _ITM, _MSG from abap/*.tabl.astabl and activate.</li><li>Create ZI_AMP_VH, ZI_AMP_ASSETDL, ZD_AMP_RESULT, then the ZR_ and ZC_ views; activate.</li><li>Create behaviour definitions ZR_/ZC_AMPRUN, class ZBP_R_AMPRUN and ZCL_AMP_CHECK; activate together.</li><li>Create service definition ZUI_AMP and binding ZUI_AMP_O4 (OData V4 – UI); publish.</li><li>Deploy webapp/ as BSP ZAMP (Business Application Studio, or PUT to /sap/opu/odata/UI5/ABAP_REPOSITORY_SRV); bump applicationVersion on every deploy.</li><li>Create one app descriptor per tile, one IAM app per scenario that includes the app service and the SAP asset API service the scenario posts through, one catalog per scenario; add to the asset accountant role.</li><li>Run the scenario test script, then release the transport.</li></ol>"
            }
        ],
        "sources": [
            {
                "label": "Implementation notes: Asset Mass Retirement",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/asset-mass-retirement.md"
            },
            {
                "label": "Source code repository: Mass Processing of Assets (ABAP + SAPUI5)",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/tree/main/docs/developer-accelerators/source/mass-processing-of-assets"
            },
            {
                "label": "Shared asset platform: architecture and rebuild runbook",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/mass-processing-of-assets.md"
            },
            {
                "label": "SAP Business Accelerator Hub: API_FIXEDASSETRETIREMENT",
                "url": "https://api.sap.com/api/CE_FIXEDASSETRETIREMENT_0001/overview"
            }
        ],
        "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/asset-mass-retirement.md",
        "linkLabel": "Open implementation notes",
        "nextStep": "Confirm the asset classes, company codes and fields in scope, then rebuild in the customer's development tenant with the runbook and run the test script."
    },
    {
        "id": "customer-asset-mass-revaluation-developer",
        "laneKey": "developer",
        "source": "Customer",
        "sourceType": "Customer Accelerator",
        "title": "Asset Mass Revaluation",
        "status": "Customer accelerator",
        "pattern": "RAP Mass Processing",
        "description": "Post a valuer's revaluation for many assets from one Excel file — cost and depreciation, up or down — with the journal entry on every line.",
        "function": "Post a valuer's revaluation for many assets from one Excel file — cost and depreciation, up or down — with the journal entry on every line.",
        "summary": "Upload the revaluation file, check each asset and amount, then post every revaluation through the released revaluation API on the same date.",
        "useCase": "Use this for periodic fair-value revaluations of land, buildings and infrastructure, or index adjustments across an asset class.",
        "workingExample": [
            {
                "html": "<p>The accountant uploads a revaluation file. Two lines post with journal entries. A second file shows what the check catches before posting: the same asset twice, a negative amount, and the year-of-acquisition rule.</p><p><strong>Demo recording (40 seconds)</strong></p><video controls preload=\"metadata\" playsinline poster=\"assets/working-examples/rap-apps/demo-05-asset-mass-revaluation-step1.png\" style=\"width:100%;max-width:1512px;border:1px solid #dde2de;background:#fff\" src=\"assets/working-examples/rap-apps/demo-05-asset-mass-revaluation.mp4\"></video>"
            }
        ],
        "whenToUse": "Choose this when a valuer's report must post on one date with a full audit trail and the finance team must fix and re-post failures themselves.",
        "implementation": [
            "Confirm the depreciation area and transaction types configured for revaluation in the tenant.",
            "Rebuild the shared asset platform with the runbook (skip if already in place).",
            "Create the Mass Revaluation tile, IAM app ZAMP_REV_EXT including the app service and API_FIXEDASSETREVALUATION, catalog and role.",
            "Agree the template with the valuer's report layout (acquisition amount, current-year and prior-year depreciation).",
            "Run the test script: S and H lines, prior-year depreciation without year code 2, invalid debit/credit, line with no amounts.",
            "Release the transport."
        ],
        "technicalNotes": {
            "title": "Technical Design And Escalation Notes",
            "bullets": [
                "Posts through API_FIXEDASSETREVALUATION action FixedAssetRevaluation/SAP__self.Post, one call per line, as the logged-in user.",
                "Debit/credit S (cost up) or H (cost down); acquisition amount, current-year and prior-year depreciation amounts per line.",
                "Checks: asset exists, capitalised, not retired, not repeated; posting date given; value date not before capitalisation; at least one amount; prior-year depreciation needs year-of-acquisition code 2.",
                "Journal entry number is read from SAP's success message and stored on the line with SAP's messages.",
                "Revaluation must be configured for the depreciation area and transaction type; SAP's message appears on the line otherwise."
            ],
            "codeTitle": "Revaluation call (ext/Api.js)",
            "code": "var REV = [\"BusinessTransactionType\", \"CompanyCode\", \"MasterFixedAsset\", \"FixedAsset\", \"DocumentDate\", \"PostingDate\",\n  \"AssetValueDate\", \"DebitCreditCode\", \"FixedAssetYearOfAcqnCode\", \"DocumentReferenceID\", \"AccountingDocumentHeaderText\",\n  \"FxdAstRevalAcqnAmtInFC\", \"FxdAstRevalCYrDeprAmtInFC\", \"FxdAstRevalPrYrDeprAmtInFC\", \"FxdAstRevalFuncnlCrcy\",\n  \"AccountingDocumentType\", \"AssignmentReference\", \"DocumentItemText\"];\n\n// ext/Api.js — the browser posts each checked line through SAP's released A2X API, as the logged-in user\nvar API = {\n  CHANGE: \"/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/\",\n  CREATE: \"/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/\",\n  RETIRE: \"/sap/opu/odata4/sap/api_fixedassetretirement/srvd_a2x/sap/fixedassetretirement/0001/\",\n  REVAL:  \"/sap/opu/odata4/sap/api_fixedassetrevaluation/srvd_a2x/sap/fixedassetrevaluation/0001/\"\n};\nfunction request(process, kv, lineNo) {\n  if (process === \"CHANGE\") {\n    return { base: API.CHANGE, path: \"FixedAsset(CompanyCode=\" + q(kv.CompanyCode) + \",MasterFixedAsset=\" +\n      q(kv.MasterFixedAsset) + \",FixedAsset=\" + q(kv.FixedAsset || \"0\") + \")/SAP__self.Change\",\n      body: changeBody(kv), ifMatch: true };\n  }\n  if (process === \"CREATE\") {\n    return { base: API.CREATE, path: \"FixedAsset/SAP__self.\" +\n      (kv.MasterFixedAsset ? \"CreateFixedAsset\" : \"CreateMasterFixedAsset\"), body: createBody(kv) };\n  }\n  var b = pick(kv, process === \"RETIRE\" ? RET : REV, NUMS) || {};\n  b.ReferenceDocumentItem = String(lineNo);\n  b.FixedAsset = b.FixedAsset || \"0\";\n  return { base: API[process], path: (process === \"RETIRE\" ? \"FixedAssetRetirement\" : \"FixedAssetRevaluation\") +\n    \"/SAP__self.Post\", body: b };\n}\n// after the call: action recordResult writes status, journal entry / asset number and SAP messages to the line\n"
        },
        "collapsibleSections": [
            {
                "title": "Test Script",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>#</th><th>Test</th><th>Expected</th></tr></thead><tbody><tr><td>1</td><td>S, acquisition amount only</td><td>Posted; journal entry on the line</td></tr><tr><td>2</td><td>H with current-year depreciation</td><td>Posted</td></tr><tr><td>3</td><td>Prior-year depreciation without year code 2</td><td>Error before posting</td></tr><tr><td>4</td><td>Debit/credit X</td><td>Error before posting</td></tr><tr><td>5</td><td>No amounts</td><td>Error before posting</td></tr></tbody></table></div>"
            },
            {
                "title": "Object Inventory (shared asset platform)",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Layer</th><th>Objects</th></tr></thead><tbody><tr><td>Tables</td><td>ZAMP_RUN, ZAMP_ITM, ZAMP_MSG</td></tr><tr><td>Interface / projection views</td><td>ZR_/ZC_AMPRUN, ZR_/ZC_AMPITEM, ZR_/ZC_AMPMSG</td></tr><tr><td>Helper views</td><td>ZI_AMP_VH (one value help, Kind = BUKRS, ANLKL, ANLN1, KOSTL, PRCTR, WERKS, STORT, FKBER), ZI_AMP_ASSETDL (asset data on a key date), ZD_AMP_RESULT (action parameter)</td></tr><tr><td>Behaviour</td><td>ZR_/ZC_AMPRUN, class ZBP_R_AMPRUN — actions simulate, recount, recordResult</td></tr><tr><td>Checks</td><td>ZCL_AMP_CHECK (798 lines)</td></tr><tr><td>Service</td><td>ZUI_AMP, binding ZUI_AMP_O4 (OData V4 UI)</td></tr><tr><td>Front end</td><td>BSP ZAMP — ext/Api.js, ext/Fields.js, ext/Xlsx.js, ext/Messages.js, Main.controller.js</td></tr><tr><td>Launchpad</td><td>App descriptors ZAMP_UI5R, ZAMP_2…5_UI5R; IAM apps ZAMP_EXT, _CRT_EXT, _RET_EXT, _REV_EXT; catalogs ZAMP_BC_0001–0004</td></tr></tbody></table></div>"
            },
            {
                "title": "Values To Change For A New Customer",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Where</th><th>Reference value</th><th>Change to</th></tr></thead><tbody><tr><td>ext/Fields.js</td><td>Default company code 2000</td><td>The customer's main company code</td></tr><tr><td>ext/Api.js</td><td>Ledger 0L, depreciation area 01</td><td>Leading ledger and book depreciation area</td></tr><tr><td>ext/Fields.js</td><td>Field catalogue and default template</td><td>Fields the customer uses</td></tr><tr><td>ZCL_AMP_CHECK</td><td>RA20 must carry revenue (reference customer policy)</td><td>The new customer's retirement policy</td></tr><tr><td>Asset class layouts</td><td>Assets under construction lock functional area</td><td>Check layouts for each class in scope</td></tr><tr><td>Namespace</td><td>Z…AMP…</td><td>Customer prefix</td></tr></tbody></table></div>"
            },
            {
                "title": "Rebuild Runbook For A New Tenant",
                "html": "<ol><li>Prerequisites: developer user, package, open transport; fixed asset scope items active; confirm API_FIXEDASSET, API_FIXEDASSETRETIREMENT and API_FIXEDASSETREVALUATION exist in the tenant.</li><li>Create tables ZAMP_RUN, _ITM, _MSG from abap/*.tabl.astabl and activate.</li><li>Create ZI_AMP_VH, ZI_AMP_ASSETDL, ZD_AMP_RESULT, then the ZR_ and ZC_ views; activate.</li><li>Create behaviour definitions ZR_/ZC_AMPRUN, class ZBP_R_AMPRUN and ZCL_AMP_CHECK; activate together.</li><li>Create service definition ZUI_AMP and binding ZUI_AMP_O4 (OData V4 – UI); publish.</li><li>Deploy webapp/ as BSP ZAMP (Business Application Studio, or PUT to /sap/opu/odata/UI5/ABAP_REPOSITORY_SRV); bump applicationVersion on every deploy.</li><li>Create one app descriptor per tile, one IAM app per scenario that includes the app service and the SAP asset API service the scenario posts through, one catalog per scenario; add to the asset accountant role.</li><li>Run the scenario test script, then release the transport.</li></ol>"
            }
        ],
        "sources": [
            {
                "label": "Implementation notes: Asset Mass Revaluation",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/asset-mass-revaluation.md"
            },
            {
                "label": "Source code repository: Mass Processing of Assets (ABAP + SAPUI5)",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/tree/main/docs/developer-accelerators/source/mass-processing-of-assets"
            },
            {
                "label": "Shared asset platform: architecture and rebuild runbook",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/mass-processing-of-assets.md"
            },
            {
                "label": "SAP Business Accelerator Hub: API_FIXEDASSETREVALUATION",
                "url": "https://api.sap.com/products/SAPS4HANACloud/apis/all"
            }
        ],
        "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/asset-mass-revaluation.md",
        "linkLabel": "Open implementation notes",
        "nextStep": "Confirm the asset classes, company codes and fields in scope, then rebuild in the customer's development tenant with the runbook and run the test script."
    },
    {
        "id": "integration-sac-planning-side",
        "laneKey": "side",
        "source": "Customer",
        "sourceType": "Integration Product",
        "title": "SAC Planning: Top-Down to Bottom-Up to S/4HANA Plan Data",
        "status": "Integration product",
        "pattern": "Planning and Budgeting",
        "description": "Budget planning in SAP Analytics Cloud: load a top-down envelope, collect bottom-up plans per team, consolidate them in one hub, approve one version and pull it into S/4HANA financial plan data.",
        "function": "One hub model with a source dimension, one model per planning team, three data actions (spread, push, approve), a planning story, and the standard SAP_COM_0087 pull into ACDOCP with test run and full load.",
        "summary": "A BTP integration product on SAP Analytics Cloud and S/4HANA Cloud standard integration. No custom code: SAC models, data actions and stories, plus a pull configuration in Manage Financial Plan Data Jobs. Each consolidation step clears only the data it owns, so one team's push can never wipe another team's plan.",
        "useCase": "Use this when the organisation plans its annual budget in SAC with a board-approved envelope and detailed bottom-up plans from project, operations, staff or contract owners, and the approved plan must land in S/4HANA for budget checks and plan/actual reporting.",
        "workingExample": [
            {
                "html": "<p><strong>Overview</strong> — each team plans in its own model; push data actions copy every model into one consolidation model; only the live budget version is sent to S/4HANA, and after the first send only the changes go.</p><img src=\"assets/working-examples/sac-planning/architecture-overview.png\" alt=\"Overview — bottom-up copy design\" style=\"width:100%;border:1px solid #dde2de;background:#fff\" /><p><strong>Architecture</strong> — one row per model, one column per budget phase. The consolidation model is the only model S/4HANA reads; the mid-year review starts from a copy of the live budget and only the difference goes to S/4HANA.</p><img src=\"assets/working-examples/sac-planning/architecture.svg\" alt=\"Architecture — versions by model and budget phase\" style=\"width:100%;border:1px solid #dde2de;background:#fff\" /><p><strong>Demo</strong> — the demo builds the core path (envelope, bottom-up push, approval, S/4HANA pull) with neutral demo objects.</p><p>An envelope of 2,040,000 is loaded by file and spread to twelve months. The project team's plan (600,000 on one WBS element) is pushed into the hub, a cost-centre owner raises one line by 10,000, finance approves, and S/4HANA posts 48 monthly plan lines (2,050,000) to the plan category with budget period 2027, after a clean test run.</p><p><strong>Demo recording (2 minutes, 19 steps)</strong></p><video controls preload=\"metadata\" playsinline poster=\"assets/working-examples/sac-planning/poster.jpg\" style=\"width:100%;max-width:1512px;border:1px solid #dde2de;background:#fff\" src=\"assets/working-examples/sac-planning/demo.mp4\"></video>"
            }
        ],
        "whenToUse": "Choose this when planning runs in SAP Analytics Cloud, several teams plan in different shapes, finance needs one approved version, and S/4HANA Cloud must hold that version as financial plan data (ACDOCP) for availability control and reporting.",
        "implementation": [
            "Agree the version chain (Envelope, Draft, Approved), the fiscal year months, the plan category and budget period in S/4HANA, and one source member per planning team.",
            "Build the hub model PLN_DEMO_HUB from the envelope template: Version, Date (month), G/L, cost centre, WBS, source and AMOUNT; tick Allow Export and API Access.",
            "Build one bottom-up model per team (PLN_DEMO_PROJ in the demo) with the same dimensions except source.",
            "Load the envelope by file with Version mapped as a default value, then lock the Envelope version.",
            "Create the data actions: spread (envelope to monthly Draft), push per team (delete own source, then cross-model copy), approve (Draft to Approved).",
            "Create the planning story with three Data Action Starters and an input table; optionally schedule pushes as SAC calendar tasks.",
            "In SAC App Integration create an OAuth client for the data export service; in S/4HANA create the communication system and SAP_COM_0087 arrangement and check the connection.",
            "In Manage Financial Plan Data Jobs create the tenant, configuration, mapping (G/L, cost centre, WBS, Date to FISCALYEARPERIOD, fixed company code, plan category, currency, budget period) and the filter Version = public.Approved.",
            "Run a test job in Schedule Financial Plan Data Jobs, then the live job, and verify in Financial Plan Data against SAC Approved."
        ],
        "technicalNotes": {
            "title": "Technical Design And Escalation Notes",
            "bullets": [
                "SAC objects: planning models PLN_DEMO_HUB and PLN_DEMO_PROJ, data actions PLN_DEMO_DA_SPREAD, PLN_DEMO_DA_PUSH_PROJ, PLN_DEMO_DA_APPROVE, story PLN_DEMO_STORY.",
                "S/4HANA objects: SAP_COM_0087 arrangement, tenant ID, configuration DEMO_PLN_HUB (target ACDOCP, full load), application jobs in F7902. Role needs business catalog SAP_FIN_BC_OH_PLN_PC with change access.",
                "Every DELETE in a data action sits under MEMBERSET [d/PLN_SRC] = its own source; this is what stops one push wiping another team's plan.",
                "Budget period is mandatory and not derived: send it. Functional area is not derived on import: map it if needed. Profit centre and segment are derived.",
                "Full load replaces only what the same configuration posted; earlier file loads into the same category add up. Delete them with F4074 before the first SAC load.",
                "The SAC Date (YYYYMM) is converted with the fiscal year variant; a period code instead of a date fails with 'Period ... doesn't exist in fiscal year variant' - use a PPPYYYY property with attribute mapping."
            ],
            "codeTitle": "Push data action, step 1: clear only the rows this action owns (data-actions/PLN_DEMO_DA_PUSH_PROJ.md)",
            "code": "CONFIG.TIME_HIERARCHY = CALENDARYEAR\nCONFIG.GENERATE_UNBOOKED_DATA = OFF\n\nMEMBERSET [d/Measures] = \"AMOUNT\"\nMEMBERSET [d/Date] = \"202607\" TO \"202706\"\nMEMBERSET [d/PLN_SRC] = \"PROJ\"\n\nDELETE()\n// step 2: Cross-Model Copy PLN_DEMO_PROJ (Version = Draft) -> PLN_DEMO_HUB, PLN_SRC default value PROJ"
        },
        "collapsibleSections": [
            {
                "title": "Standard SAP Analysis",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>SAP option</th><th>Use in this accelerator</th></tr></thead><tbody><tr><td>SAC planning models, data actions, stories</td><td>Used: the planning engine</td></tr><tr><td>SAP_COM_0087 + Manage / Schedule Financial Plan Data Jobs (F7902)</td><td>Used: S/4HANA pulls Approved with test run, full load and job log</td></tr><tr><td>SAC export job to S/4HANA</td><td>Not used: the pull scenario is SAP's route for financial plan data</td></tr><tr><td>Import Financial Plan Data (file)</td><td>Fallback only; no link to the SAC version</td></tr><tr><td>Delete Financial Plan Data - with Timestamp (F4074)</td><td>Recovery of a wrong load</td></tr></tbody></table></div>"
            },
            {
                "title": "Object Inventory",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Object</th><th>Type</th><th>Where</th></tr></thead><tbody><tr><td>PLN_DEMO_HUB</td><td>Planning model (consolidation hub)</td><td>SAC</td></tr><tr><td>PLN_DEMO_PROJ</td><td>Planning model (bottom-up projects)</td><td>SAC</td></tr><tr><td>PLN_DEMO_DA_SPREAD / _PUSH_PROJ / _APPROVE</td><td>Data actions</td><td>SAC</td></tr><tr><td>PLN_DEMO_STORY</td><td>Story with 3 Data Action Starters</td><td>SAC</td></tr><tr><td>OAuth client</td><td>App Integration, client credentials</td><td>SAC</td></tr><tr><td>SAP_COM_0087 arrangement</td><td>Communication arrangement</td><td>S/4HANA</td></tr><tr><td>DEMO_PLN_HUB</td><td>Plan data configuration, mapping, filter</td><td>S/4HANA</td></tr><tr><td>Test and live jobs</td><td>Application jobs (F7902)</td><td>S/4HANA</td></tr></tbody></table></div>"
            },
            {
                "title": "Version Chain And Data Flow",
                "html": "<ol><li><strong>Envelope</strong>: file load, source TOPDOWN, locked.</li><li><strong>Draft</strong>: spread fills cost-centre months; each team's push replaces its own source; planners adjust and publish.</li><li><strong>Approved</strong>: copy of Draft on sign-off, locked.</li><li><strong>S/4HANA</strong>: pull reads Approved only; full load replaces the previous pull.</li></ol>"
            },
            {
                "title": "Test Script",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>#</th><th>Test</th><th>Expected</th></tr></thead><tbody><tr><td>PLN-002</td><td>Run spread</td><td>Draft cost-centre lines = envelope / 12 per month; WBS envelope not spread</td></tr><tr><td>PLN-003</td><td>Run project push</td><td>PROJ lines 120,000 and 480,000; TOPDOWN unchanged</td></tr><tr><td>PLN-004</td><td>Run push twice</td><td>No doubling</td></tr><tr><td>PLN-007</td><td>Run approve</td><td>Approved = Draft = 2,050,000</td></tr><tr><td>PLN-009</td><td>S/4 test run</td><td>48 records read, simulation successful, nothing posted</td></tr><tr><td>PLN-010</td><td>S/4 live run</td><td>Plan data posted successfully, 48 records</td></tr><tr><td>PLN-011</td><td>Financial Plan Data</td><td>12 x 110,000.00 and 12 x 60,833.33, budget period 2027</td></tr><tr><td>PLN-012</td><td>Second live run</td><td>S/4 totals unchanged</td></tr></tbody></table></div>"
            },
            {
                "title": "Values To Change For A New Customer",
                "html": "<div class=\"detail-table-wrap\"><table class=\"detail-table\"><thead><tr><th>Where</th><th>Demo value</th><th>Change to</th></tr></thead><tbody><tr><td>Object names</td><td>PLN_DEMO_*</td><td>Customer naming standard</td></tr><tr><td>Fiscal year months in scripts</td><td>202607-202706</td><td>Customer fiscal year</td></tr><tr><td>Source members</td><td>TOPDOWN, PROJ, OPS</td><td>One per planning team</td></tr><tr><td>Company code / plan category / budget period</td><td>2000 / PLN / 2027</td><td>Customer values</td></tr><tr><td>Pull filter</td><td>Version = public.Approved</td><td>Same, or a dated approved version</td></tr></tbody></table></div>"
            }
        ],
        "sources": [
            {
                "label": "Implementation notes: SAC Planning with S/4HANA plan data integration",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/integration-products/sac-planning.md"
            },
            {
                "label": "Source files: model definitions, data actions, upload templates, pull mapping, story layout, checks",
                "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/tree/main/docs/integration-products/source/sac-planning"
            },
            {
                "label": "SAP Help: Integration of SAP Analytics Cloud planning with SAP S/4HANA Cloud (plan data)",
                "url": "https://help.sap.com/docs/SAP_S4HANA_CLOUD"
            },
            {
                "label": "SAP Help: SAP Analytics Cloud data actions and advanced formulas",
                "url": "https://help.sap.com/docs/SAP_ANALYTICS_CLOUD"
            }
        ],
        "url": "https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/integration-products/sac-planning.md",
        "linkLabel": "Open implementation notes",
        "nextStep": "Agree the version chain, planning teams and S/4HANA plan category, then rebuild in the customer's test tenants with the runbook and run the test script."
    }
];

window.unmappedCustomerAccelerators = {
    "id":  "acc-028",
    "title":  "Asset History Sheet for Multiple Company Codes"
};

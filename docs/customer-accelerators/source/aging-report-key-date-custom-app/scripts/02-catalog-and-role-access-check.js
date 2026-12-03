/*
 * 02 - Catalog and role access check (read only)
 *
 * Run in the browser console of the SAP Fiori launchpad, signed in as an
 * administrator who can open Maintain Business Roles. It answers:
 *   1. Which business catalogs hold the standard AP aging apps (F4401, F1733)?
 *   2. Is the key-date report app in every one of those catalogs?
 *   3. Which business roles carry those catalogs, and is the key-date report
 *      app active in each of them?
 *   4. Are there other custom "aging" entries in those catalogs that are not
 *      report apps (for example an old custom link tile) that should be retired?
 *
 * Uses the read-only OData service behind Maintain Business Roles
 * (APS_IAM_BROLE2_SRV). Nothing is changed in the tenant.
 */
(async () => {
  // ---- values to change for a new customer --------------------------------
  const REPORT_APP_ID = 'YY1_0000000000000_AQWG';      // IAM app ID of the key-date report app
  const STANDARD_FIORI_IDS = ['F4401', 'F1733'];       // apps whose users must also get the report
  const EXTRA_CATALOGS = ['SAP_FIN_BC_AP_ANALYTIC_AU_PC']; // other catalogs that must hold the report
                                                       // (reference build: the country AP analytics catalog)
  const NAME_HINT = /aging|ageing/i;                   // used to spot other custom aging entries
  // ---------------------------------------------------------------------------

  const BASE = '/sap/opu/odata/sap/APS_IAM_BROLE2_SRV/';
  const get = async (path) => {
    const out = [];
    let skip = 0;
    for (;;) {
      const sep = path.includes('?') ? '&' : '?';
      const res = await fetch(`${BASE}${path}${sep}$format=json&$top=500&$skip=${skip}`, {
        credentials: 'include',
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error(`${path} -> HTTP ${res.status}`);
      const rows = (await res.json()).d.results;
      out.push(...rows);
      if (rows.length < 500) return out;
      skip += 500;
    }
  };
  const q = (v) => `'${String(v).replace(/'/g, "''")}'`;

  // 1. catalogs that hold the standard apps
  const stdFilter = STANDARD_FIORI_IDS.map((id) => `FioriID eq ${q(id)}`).join(' or ');
  const stdRows = await get(`APS_IAM_BR_BC_APP?$filter=${encodeURIComponent(stdFilter)}&$select=BusinessCatalogID,FioriID`);
  const targetCatalogs = [...new Set([...stdRows.map((r) => r.BusinessCatalogID), ...EXTRA_CATALOGS])].sort();

  // 2. catalogs that hold the report app
  const appRows = await get(`APS_IAM_BR_BC_APP?$filter=${encodeURIComponent(`AppID eq ${q(REPORT_APP_ID)}`)}&$select=BusinessCatalogID,ApplicationText,FioriID`);
  const appCatalogs = new Set(appRows.map((r) => r.BusinessCatalogID));
  const catalogGaps = targetCatalogs.filter((c) => !appCatalogs.has(c));

  // 3. roles that carry the target catalogs, and app activation per role
  const roleRows = [];
  for (const cat of targetCatalogs) {
    const rows = await get(`APS_IAM_BR_BC_MDV?$filter=${encodeURIComponent(`CatalogID eq ${q(cat)}`)}&$select=BusinessRoleUUID,BusinessRoleID,CatalogID`);
    roleRows.push(...rows);
  }
  const activation = await get(`APS_IAM_BR_APP?$filter=${encodeURIComponent(`AppId eq ${q(REPORT_APP_ID)}`)}&$select=parent_uuid,ActiveInd`);
  const activeRoles = new Set(activation.filter((a) => a.ActiveInd).map((a) => String(a.parent_uuid).toLowerCase()));
  const byRole = new Map();
  for (const r of roleRows) {
    const key = r.BusinessRoleID;
    if (!byRole.has(key)) {
      byRole.set(key, { role: key, catalogs: [], reportAppActive: activeRoles.has(String(r.BusinessRoleUUID).toLowerCase()) });
    }
    byRole.get(key).catalogs.push(r.CatalogID);
  }
  const roles = [...byRole.values()].map((r) => ({ ...r, catalogs: r.catalogs.join(', ') }))
    .sort((a, b) => a.role.localeCompare(b.role));
  const roleGaps = roles.filter((r) => !r.reportAppActive).map((r) => r.role);

  // 4. other custom aging entries in the same catalogs
  const others = [];
  for (const cat of targetCatalogs) {
    const rows = await get(`APS_IAM_BR_BC_APP?$filter=${encodeURIComponent(`BusinessCatalogID eq ${q(cat)}`)}&$select=BusinessCatalogID,AppID,ApplicationText,IsCustomerApp`);
    rows.filter((r) => r.IsCustomerApp && r.AppID !== REPORT_APP_ID && NAME_HINT.test(r.ApplicationText || ''))
      .forEach((r) => others.push({
        catalog: r.BusinessCatalogID,
        appId: r.AppID,
        text: r.ApplicationText,
        kind: /_AQWG$/.test(r.AppID)
          ? 'report app (Web Dynpro grid)'
          : 'not a grid report app - review it (custom link tile or KPI app)'
      }));
  }

  console.log('Catalogs that hold the standard aging apps:', targetCatalogs);
  console.log('Catalogs missing the key-date report app:', catalogGaps);
  console.table(roles);
  console.log('Roles where the key-date report app is not active:', roleGaps);
  console.table(others);
  return {
    targetCatalogs,
    catalogGaps,
    roleCount: roles.length,
    roleGaps,
    otherCustomAgingEntries: others.length,
    result: catalogGaps.length === 0 && roleGaps.length === 0 ? 'PASS' : 'GAPS FOUND'
  };
})();

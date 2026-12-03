/*
 * 03 - Launch target check (read only)
 *
 * Run in the browser console of the SAP Fiori launchpad, signed in as the
 * user you want to check (for example a business tester). It lists the
 * launchpad target mappings this user can reach for semantic object
 * AnalyticQuery and shows whether one of them opens the key-date query.
 *
 *   found = true  -> the user can launch the report from a tile or search
 *   found = false -> the report app is not in any catalog of the user's roles
 *                    (or the launchpad cache is old: sign out and in again)
 *
 * Nothing is changed in the tenant.
 */
(async () => {
  // ---- value to change for a new customer ---------------------------------
  const TECHNICAL_QUERY_ID = '2CYY1_XXXXXXXXXXXXXX'; // from Manage KPIs and Reports > report > data source
  // ---------------------------------------------------------------------------

  const url = '/sap/bc/ui2/start_up?so=AnalyticQuery&action=*&systemAliasesFormat=object&shellType=FLP&depth=0';
  const res = await fetch(url, { credentials: 'include', headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`start_up -> HTTP ${res.status}`);
  const mappings = (await res.json()).targetMappings || {};

  const rows = Object.entries(mappings).map(([key, m]) => {
    const params = (m.signature && m.signature.parameters) || {};
    const text = JSON.stringify(params) + JSON.stringify(m);
    return {
      key,
      title: m.text,
      applicationType: m.applicationType,
      opensQuery: text.includes(TECHNICAL_QUERY_ID),
      desktop: !!(m.formFactors && m.formFactors.desktop),
      tablet: !!(m.formFactors && m.formFactors.tablet),
      phone: !!(m.formFactors && m.formFactors.phone)
    };
  });

  const hit = rows.filter((r) => r.opensQuery);
  console.table(rows);
  const result = {
    query: TECHNICAL_QUERY_ID,
    found: hit.length > 0,
    targets: hit.map((h) => ({ title: h.title, type: h.applicationType, desktop: h.desktop, tablet: h.tablet, phone: h.phone }))
  };
  console.log('Launch target check', result);
  return result;
})();

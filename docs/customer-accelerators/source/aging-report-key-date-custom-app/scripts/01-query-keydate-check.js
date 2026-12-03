/*
 * 01 - Query key-date check (read only)
 *
 * Run in the browser console of the SAP Fiori launchpad of the tenant
 * (any page of the tenant launchpad, path /ui). It reads the OData
 * metadata of the custom key-date query and of the standard SAP aging query
 * and reports which key-date parameter each one exposes.
 *
 * Expected result:
 *   custom query   -> P_KeyDate (user input)
 *   standard query -> P_DateFunction (date function, resolves to today)
 *
 * Nothing is changed in the tenant.
 */
(async () => {
  const QUERIES = {
    custom: 'YY1_APFLEXIBLEAGING',   // change to the customer's query name
    standard: 'C_APFLEXIBLEAGING'    // SAP-delivered aging query (F1733)
  };

  const readParams = async (name) => {
    const res = await fetch(`/sap/opu/odata/sap/${name}_CDS/$metadata`, { credentials: 'include' });
    if (!res.ok) return { name, status: res.status, params: [], measures: [], dimensions: [] };
    const doc = new DOMParser().parseFromString(await res.text(), 'text/xml');
    const types = [...doc.getElementsByTagName('EntityType')];
    const paramType = types.find((t) => /Parameters$/.test(t.getAttribute('Name')));
    const resultType = types.find((t) => t.getAttribute('sap:semantics') === 'aggregate');
    const props = (t) => (t ? [...t.getElementsByTagName('Property')] : []);
    return {
      name,
      status: res.status,
      params: props(paramType)
        .filter((p) => p.getAttribute('sap:parameter'))
        .map((p) => ({
          name: p.getAttribute('Name'),
          type: p.getAttribute('Type'),
          label: p.getAttribute('sap:label'),
          mandatory: p.getAttribute('sap:parameter') === 'mandatory'
        })),
      dimensions: props(resultType)
        .filter((p) => p.getAttribute('sap:aggregation-role') === 'dimension')
        .map((p) => p.getAttribute('Name')),
      measures: props(resultType)
        .filter((p) => p.getAttribute('sap:aggregation-role') === 'measure')
        .map((p) => p.getAttribute('Name'))
    };
  };

  const custom = await readParams(QUERIES.custom);
  const standard = await readParams(QUERIES.standard);

  const hasKeyDate = (q) => q.params.some((p) => /^P_KeyDate$/i.test(p.name));
  const hasDateFn = (q) => q.params.some((p) => /^P_DateFunction$/i.test(p.name));

  console.table(custom.params);
  console.table(standard.params);
  const verdict = {
    customQuery: custom.name,
    customMetadataStatus: custom.status,
    customHasKeyDateInput: hasKeyDate(custom),
    standardQuery: standard.name,
    standardUsesDateFunction: hasDateFn(standard),
    sameDimensions: JSON.stringify(custom.dimensions) === JSON.stringify(standard.dimensions),
    sameMeasures: JSON.stringify(custom.measures) === JSON.stringify(standard.measures)
  };
  console.log('Key-date check', verdict);
  return verdict;
})();

-- Reconciliation idea for a story or Datasphere view (pseudo-SQL over the SAC fact export).
-- Expected after the demo: Envelope 2,040,000 | Draft 2,050,000 | Approved 2,050,000
SELECT VERSION, PLN_SRC, SUM(AMOUNT) AS AMOUNT
FROM   PLN_DEMO_HUB_FACTS
WHERE  DATE BETWEEN '202607' AND '202706'
GROUP  BY VERSION, PLN_SRC
ORDER  BY VERSION, PLN_SRC;

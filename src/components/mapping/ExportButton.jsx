import { memo, useState, useCallback } from 'react';
import { controls, resultMap } from '../../utils/mappingData';

/**
 * Export dropdown button — JSON or CSV download.
 */
const ExportButton = memo(() => {
  const [open, setOpen] = useState(false);

  const toggle = useCallback(() => setOpen((o) => !o), []);

  const downloadBlob = useCallback((content, filename, mime) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const exportJSON = useCallback(() => {
    const merged = controls.map((c) => ({
      ...c,
      result: resultMap[c['CCF ID']] || null,
    }));
    downloadBlob(JSON.stringify(merged, null, 2), 'ccf_cis_mapping.json', 'application/json');
    setOpen(false);
  }, [downloadBlob]);

  const exportCSV = useCallback(() => {
    const header = 'CCF_ID,CCF_Name,Domain,Safeguard_ID,Framework,Mapping,Reason\n';
    const rows = [];
    for (const c of controls) {
      const r = resultMap[c['CCF ID']];
      if (!r) continue;
      for (const m of r.mappings ?? []) {
        rows.push(
          [
            c['CCF ID'],
            `"${(c['Control Name'] || '').replace(/"/g, '""')}"`,
            `"${(c['Control Domain'] || '').replace(/"/g, '""')}"`,
            m.safeguard_id,
            `"${(m.framework || '').replace(/"/g, '""')}"`,
            m.mapping,
            `"${(m.reason || '').replace(/"/g, '""')}"`,
          ].join(',')
        );
      }
    }
    downloadBlob(header + rows.join('\n'), 'ccf_cis_mapping.csv', 'text/csv');
    setOpen(false);
  }, [downloadBlob]);

  return (
    <div className="export-wrapper">
      <button className="export-btn" onClick={toggle}>
        Export Mapping (JSON/CSV)
      </button>
      {open && (
        <div className="export-dropdown">
          <button className="export-option" onClick={exportJSON}>
            📄 Export as JSON
          </button>
          <button className="export-option" onClick={exportCSV}>
            📊 Export as CSV
          </button>
        </div>
      )}
    </div>
  );
});

ExportButton.displayName = 'ExportButton';
export default ExportButton;

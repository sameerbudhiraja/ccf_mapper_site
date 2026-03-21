import { memo, useEffect } from "react";

/**
 * Right-side detail drawer shown when a CCF node is clicked.
 * Props: control, result, onClose
 */
const DetailPanel = memo(({ control, result, onClose }) => {
  // Close on Escape
  useEffect(() => {
    if (!control) return;
    const handler = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [control, onClose]);

  if (!control || !result) return null;

  return (
    <div className="detail-panel">
      <div className="detail-panel-header">
        <h3>
          {control["CCF ID"]}: {control["Control Name"]}
        </h3>
        <button
          type="button"
          className="detail-panel-close"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>
      </div>

      <div className="detail-panel-domain">{control["Control Domain"]}</div>

      <div className="detail-panel-desc">{control["Control Description"]}</div>

      <div className="detail-panel-divider" />

      <h4 className="detail-panel-subtitle">
        Mappings ({result.total_mapped})
      </h4>

      <div className="detail-panel-list">
        {(result.mappings ?? []).map((m) => (
          <div key={m.safeguard_id} className="detail-mapping-item">
            <div className="detail-mapping-header">
              <span className="detail-sg-id">{m.safeguard_id}</span>
              {m.mapping_origin_label && (
                <span
                  className={`detail-origin-badge ${m.mapping_origin === "judge_added" ? "detail-origin-added" : "detail-origin-kept"}`}
                >
                  {m.mapping_origin_label}
                </span>
              )}
            </div>
            <div className="detail-framework">{m.framework}</div>
            <div className="detail-reason">{m.reason}</div>
          </div>
        ))}
      </div>
    </div>
  );
});

DetailPanel.displayName = "DetailPanel";
export default DetailPanel;

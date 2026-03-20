import { memo } from "react";
import { DOMAIN_COLORS, domainColor } from "../../utils/mappingData";

/**
 * Legend overlay — bottom-left of the canvas.
 * Props: activeDomain, onDomainClick, domains[]
 */
const Legend = memo(({ activeDomain, onDomainClick, domains }) => {
  return (
    <div className="legend-panel">
      <div className="legend-section">
        <div className="legend-title">Domains</div>
        <div className="legend-domains">
          {domains.map((d) => (
            <button
              key={d}
              className={`legend-domain-btn ${activeDomain === d ? "legend-domain-active" : ""}`}
              onClick={() => onDomainClick(d)}
              title={d}
            >
              <span
                className="legend-dot"
                style={{ backgroundColor: domainColor(d) }}
              />
              <span className="legend-domain-text">{d}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="legend-section">
        <div className="legend-title">Edge Types</div>
        <div className="legend-edges">
          <div className="legend-edge-item">
            <span className="legend-edge-line legend-edge-full" />
            <span>FULL</span>
          </div>
          <div className="legend-edge-item">
            <span className="legend-edge-line legend-edge-partial" />
            <span>PARTIAL</span>
          </div>
          <div className="legend-edge-item">
            <span className="legend-edge-line legend-edge-none" />
            <span>NONE</span>
          </div>
        </div>
      </div>

      <div className="legend-section">
        <div className="legend-title">Interaction Guides</div>
        <div className="legend-hints">
          <div className="legend-hint">
            <span className="legend-hint-icon">→</span>
            <span>Interaction connections</span>
          </div>
          <div className="legend-hint">
            <span className="legend-hint-icon">↔</span>
            <span>Interaction guides outline</span>
          </div>
        </div>
      </div>
    </div>
  );
});

Legend.displayName = "Legend";
export default Legend;

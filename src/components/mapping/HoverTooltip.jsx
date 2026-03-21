import { memo } from "react";

/**
 * Floating tooltip card shown on CCF-node hover.
 * Props: control, mappings, position, visible, domainColor
 */
const HoverTooltip = memo(
  ({ control, mappings, position, visible, domainColor }) => {
    if (!visible || !control) return null;

    const { x, y } = position ?? { x: 0, y: 0 };

    return (
      <div
        className={`hover-tooltip ${visible ? "hover-tooltip-visible" : ""}`}
        style={{
          left: x + 20,
          top: y - 10,
        }}
      >
        <div className="tooltip-header">
          <span
            className="tooltip-domain-dot"
            style={{ background: domainColor }}
          />
          <strong className="tooltip-title">
            CCF Control {control["CCF ID"]}: {control["Control Name"]}
          </strong>
        </div>
        <div className="tooltip-domain">
          <span className="tooltip-label">Domain:</span>{" "}
          {control["Control Domain"]}
        </div>
        <div className="tooltip-desc">
          <span className="tooltip-label">Desc:</span>{" "}
          {control["Control Description"]?.length > 140
            ? control["Control Description"].slice(0, 140) + "…"
            : control["Control Description"]}
        </div>
        {mappings && mappings.length > 0 && (
          <div className="tooltip-mappings">
            <span className="tooltip-label">
              Mapped to {mappings.length} Safeguard
              {mappings.length > 1 ? "s" : ""}:
            </span>
            <div className="tooltip-badges">
              {mappings.map((m, index) => {
                const suffix = index === mappings.length - 1 ? "" : ",";
                return (
                  <span
                    key={m.safeguard_id}
                    className={`tooltip-badge tooltip-badge-${m.mapping.toLowerCase()}`}
                  >
                    {m.safeguard_id}
                    {m.mapping_origin === "judge_added" ? " (+)" : ""}
                    {suffix}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  },
);

HoverTooltip.displayName = "HoverTooltip";
export default HoverTooltip;

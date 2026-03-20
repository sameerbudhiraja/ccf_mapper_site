import { memo } from "react";
import { Handle, Position } from "@xyflow/react";

/**
 * Custom node for a CIS Safeguard.
 * data: { safeguardId, label, dimmed, glowing, highlighted }
 */
const CISSafeguardNode = memo(({ data }) => {
  const {
    safeguardId,
    label,
    dimmed = false,
    glowing = false,
    highlighted = false,
  } = data;

  const cls = [
    "cis-node-card",
    dimmed ? "cis-node-dimmed" : "",
    glowing ? "cis-node-glow" : "",
    highlighted ? "cis-node-highlighted" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls}>
      <Handle type="target" position={Position.Left} className="cis-handle" />
      <div className="cis-node-inner">
        <span className="cis-shield-icon">≡</span>
        <div className="cis-node-text">
          <span className="cis-node-id">{safeguardId}</span>
          <span className="cis-node-name">{label}</span>
        </div>
      </div>
    </div>
  );
});

CISSafeguardNode.displayName = "CISSafeguardNode";
export default CISSafeguardNode;

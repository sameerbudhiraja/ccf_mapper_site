import { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import {
  getControlJudgeStats,
  getConfidenceLevel,
} from "../../utils/mappingData";

/**
 * Custom node for a CCF internal control.
 * data: { ccfId, controlName, domainColor, dimmed, glowing, selected }
 */
const CCFControlNode = memo(({ data }) => {
  const {
    ccfId,
    controlName,
    domainColor = "#94A3B8",
    dimmed = false,
    glowing = false,
    selected = false,
  } = data;

  // Get judge statistics for this control
  const stats = getControlJudgeStats(ccfId);
  const hasJudgeData = stats.total > 0;

  // Determine badge styling based on judge status
  let badgeStyle = {};
  let badgeLabel = "";

  if (hasJudgeData) {
    const autoPercent =
      stats.total > 0 ? (stats.autoApproved / stats.total) * 100 : 0;

    if (stats.flagged > 0 || stats.rejected > 0) {
      badgeStyle = {
        backgroundColor: "#fef3c7",
        color: "#92400e",
        borderColor: "#f59e0b",
      };
      badgeLabel = `Flagged: ${stats.flagged}`;
    } else if (autoPercent === 100) {
      badgeStyle = {
        backgroundColor: "#dcfce7",
        color: "#166534",
        borderColor: "#22c55e",
      };
      badgeLabel = `✓ ${stats.autoApproved}`;
    }
  }

  const cardClass = [
    "ccf-node-card",
    dimmed ? "ccf-node-dimmed" : "",
    glowing ? "ccf-node-glow" : "",
    selected ? "ccf-node-selected" : "",
    hasJudgeData && stats.flagged > 0 ? "ccf-node-caution" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cardClass}>
      <div className="ccf-node-inner">
        <span
          className="ccf-domain-dot"
          style={{ backgroundColor: domainColor }}
        >
          {ccfId?.slice(0, 1) || "C"}
        </span>
        <div className="ccf-node-text">
          <span className="ccf-node-id">{ccfId}</span>
          <span className="ccf-node-name">{controlName}</span>
        </div>
        {hasJudgeData && (
          <div className="ccf-node-badge" style={badgeStyle}>
            {badgeLabel}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} className="ccf-handle" />
    </div>
  );
});

CCFControlNode.displayName = "CCFControlNode";
export default CCFControlNode;

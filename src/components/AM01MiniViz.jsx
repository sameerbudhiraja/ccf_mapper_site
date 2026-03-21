import { ReactFlow, Background, MarkerType, Position } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import "./AM01MiniViz.css";

const nodes = [
  {
    id: "am01",
    position: { x: 40, y: 75 },
    sourcePosition: Position.Right,
    data: {
      label: (
        <div className="am01-node am01-node--ccf">
          <div className="am01-node__title">AM-01</div>
          <div className="am01-node__subtitle">Inventory Management</div>
        </div>
      ),
    },
    style: {
      border: "none",
      padding: 0,
      background: "transparent",
      width: 290,
    },
  },
  {
    id: "cis11",
    position: { x: 420, y: 20 },
    targetPosition: Position.Left,
    data: {
      label: (
        <div className="am01-node am01-node--cis am01-node--approved">
          <div className="am01-node__title">CIS 1.1</div>
          <div className="am01-node__subtitle">
            Inventory and Control of Enterprise Assets
          </div>
          <div className="am01-node__meta">
            <span className="am01-badge am01-badge--partial">PARTIAL</span>
            <span className="am01-confidence">0.92</span>
            <span className="am01-verdict am01-verdict--approved">
              APPROVED
            </span>
          </div>
        </div>
      ),
    },
    style: {
      border: "none",
      padding: 0,
      background: "transparent",
      width: 345,
    },
  },
  {
    id: "cis66",
    position: { x: 420, y: 130 },
    targetPosition: Position.Left,
    data: {
      label: (
        <div className="am01-node am01-node--cis am01-node--flagged">
          <div className="am01-node__title">CIS 6.6</div>
          <div className="am01-node__subtitle">
            Manage Security Configuration of End-User Devices
          </div>
          <div className="am01-node__meta">
            <span className="am01-badge am01-badge--partial">PARTIAL</span>
            <span className="am01-confidence">0.68</span>
            <span className="am01-verdict am01-verdict--approved">
              APPROVED
            </span>
          </div>
        </div>
      ),
    },
    style: {
      border: "none",
      padding: 0,
      background: "transparent",
      width: 345,
    },
  },
];

const edges = [
  {
    id: "e-am01-cis11",
    source: "am01",
    target: "cis11",
    style: { stroke: "#22c55e", strokeWidth: 2 },
    labelStyle: { fill: "#166534", fontWeight: 600, fontSize: 11 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#22c55e" },
  },
  {
    id: "e-am01-cis66",
    source: "am01",
    target: "cis66",
    style: { stroke: "#f59e0b", strokeWidth: 2 },
    labelStyle: { fill: "#92400e", fontWeight: 600, fontSize: 11 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#f59e0b" },
  },
];

function AM01MiniViz() {
  return (
    <div className="am01-mini-viz">
      <div className="am01-mini-viz__canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          preventScrolling={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background gap={18} size={1} color="#e2e8f0" />
        </ReactFlow>
      </div>
      <div className="am01-mini-viz__caption">
        AM-01 mapped to CIS Controls v8.1 — live result from the pipeline
      </div>
    </div>
  );
}

export default AM01MiniViz;

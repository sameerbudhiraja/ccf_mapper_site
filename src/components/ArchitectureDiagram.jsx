import {
  ReactFlow,
  Background,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import "./ArchitectureDiagram.css";

/* Custom node component */
function PipelineNode({ data }) {
  const baseClass = "pipeline-node";
  let statusClass = "";

  if (data.type === "judge") {
    statusClass = "pipeline-node--judge";
  } else if (data.type === "review") {
    statusClass = "pipeline-node--review";
  } else if (data.accent) {
    statusClass = "pipeline-node--accent";
  }

  const cls = statusClass ? `${baseClass} ${statusClass}` : baseClass;

  return (
    <div className={cls}>
      <Handle
        type="target"
        position={Position.Left}
        className="pipeline-handle"
      />
      {data.subtitle && (
        <div className="pipeline-node__label">{data.subtitle}</div>
      )}
      {data.label}
      <Handle
        type="source"
        position={Position.Right}
        className="pipeline-handle"
      />
      {/* LEFT */}
      <Handle type="source" position={Position.Left} id="left" />

      {/* RIGHT */}
      <Handle type="source" position={Position.Right} id="right" />

      {/* TOP */}
      <Handle type="source" position={Position.Top} id="top" />

      {/* BOTTOM */}
      <Handle type="target" position={Position.Bottom} id="bottom" />
    </div>
  );
}

const nodeTypes = { pipeline: PipelineNode };

const initialNodes = [
  // Inputs (Top Row)
  {
    id: "1",
    type: "pipeline",
    position: { x: 70, y: 100 },
    data: { label: "External Frameworks", subtitle: "Input" },
  },
  {
    id: "4",
    type: "pipeline",
    position: { x: 500, y: 40 },
    data: { label: "Internal Controls", subtitle: "Adobe CCF" },
  },

  // Processing (Middle Row)
  {
    id: "2",
    type: "pipeline",
    position: { x: 300, y: 240 },
    data: {
      label: "PageIndex",
      subtitle: "Vectorless RAG",
      accent: true,
    },
  },
  {
    id: "3",
    type: "pipeline",
    position: { x: 500, y: 200 },
    data: { label: "Structured JSON", subtitle: "Extracted Controls" },
  },
  {
    id: "5",
    type: "pipeline",
    position: { x: 750, y: 200 },
    data: { label: "LangChain LCEL", subtitle: "Chain Composition" },
  },
  {
    id: "7",
    type: "pipeline",
    position: { x: 1000, y: 200 },
    data: { label: "Mapping Output", subtitle: "FULL / PARTIAL / NONE" },
  },

  // LLM (Bottom Row)
  {
    id: "6",
    type: "pipeline",
    position: { x: 750, y: 360 },
    data: { label: "Qwen3.5", subtitle: "Ollama Inference", accent: true },
  },

  // Validation & Review (Right Side)
  {
    id: "9",
    type: "pipeline",
    position: { x: 1240, y: 200 },
    data: {
      label: "Judge LLM",
      subtitle: "Validation",
      type: "judge",
    },
  },
  {
    id: "8",
    type: "pipeline",
    position: { x: 1400, y: 330 },
    data: {
      label: "Human Review",
      subtitle: "Accept | Reject | Dismiss",
      type: "review",
    },
  },

  // Final Output
  {
    id: "10",
    type: "pipeline",
    position: { x: 1650, y: 200 },
    data: { label: "Final Output", subtitle: "Approved Mappings" },
  },
];

const initialEdges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
    style: { stroke: "#e85d04", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    style: { stroke: "#111", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
  {
    id: "e3-5",
    source: "3",
    target: "5",
    style: { stroke: "#111", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
  {
    id: "e4-5",
    source: "4",
    target: "5",
    type: "smoothstep",
    style: { stroke: "#111", strokeDasharray: "5 5" },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
  {
    id: "e6-5",
    source: "6",
    target: "5",
    sourceHandle: "top",
    targetHandle: "bottom",
    animated: true,
    type: "bezier",
    style: { stroke: "#6366f1", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
  {
    id: "e6-7",
    source: "6",
    target: "9",
    sourceHandle: "right",
    targetHandle: "bottom",
    animated: true,
    type: "bezier",
    style: { stroke: "#6366f1", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
  {
    id: "e6-3-feedback",
    source: "6",
    target: "3",
    sourceHandle: "left",
    type: "smoothstep",
    style: { stroke: "#6366f1", strokeDasharray: "4 4" },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
  {
    id: "e5-7",
    source: "5",
    target: "7",
    style: { stroke: "#111", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
  {
    id: "e7-9",
    source: "7",
    target: "9",
    style: { stroke: "#111", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
  {
    id: "e9-8",
    source: "9",
    target: "8",
    animated: true,
    type: "smoothstep",
    style: { stroke: "#FF0000", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
  {
    id: "e8-10",
    source: "8",
    target: "10",
    style: { stroke: "#111", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed },
  },
];

function ArchitectureDiagram() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  return (
    <section className="architecture-diagram" id="architecture">
      <div className="architecture-diagram__inner">
        <div className="section__number">05</div>
        <h2 className="section__heading">Architecture</h2>
        <p className="prose">
          The full pipeline — from PDF ingestion through Vectorless RAG
          extraction, LLM mapping, quality control via Judge LLM, and optional
          human review. Pan and zoom to explore.
        </p>
      </div>

      <div className="architecture-diagram__card">
        <div className="architecture-diagram__flow">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.3 }}
            proOptions={{ hideAttribution: true }}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable={false}
            panOnDrag
            zoomOnScroll
            minZoom={0.5}
            maxZoom={2}
          >
            <Background color="#000000ff" gap={20} size={1} />
          </ReactFlow>
        </div>
        <div className="architecture-diagram__label">
          Interactive Pipeline Diagram — Pan and zoom to explore
        </div>
      </div>
    </section>
  );
}

export default ArchitectureDiagram;

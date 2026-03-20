import { useEffect } from "react";
import {
  ReactFlow,
  Background,
  useNodesState,
  useEdgesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import mermaid from "mermaid";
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
      {data.subtitle && (
        <div className="pipeline-node__label">{data.subtitle}</div>
      )}
      {data.label}
    </div>
  );
}

const nodeTypes = { pipeline: PipelineNode };

const initialNodes = [
  {
    id: "1",
    type: "pipeline",
    position: { x: 50, y: 170 },
    data: { label: "PDF Frameworks", subtitle: "Input" },
  },
  {
    id: "2",
    type: "pipeline",
    position: { x: 220, y: 170 },
    data: { label: "PageIndex", subtitle: "Vectorless RAG", accent: true },
  },
  {
    id: "3",
    type: "pipeline",
    position: { x: 400, y: 170 },
    data: { label: "Structured JSON", subtitle: "Extracted Controls" },
  },
  {
    id: "4",
    type: "pipeline",
    position: { x: 400, y: 60 },
    data: { label: "Internal Controls", subtitle: "CCF Library" },
  },
  {
    id: "5",
    type: "pipeline",
    position: { x: 580, y: 170 },
    data: { label: "LangChain LCEL", subtitle: "Chain Composition" },
  },
  {
    id: "6",
    type: "pipeline",
    position: { x: 580, y: 280 },
    data: { label: "Ollama LLM", subtitle: "Local Inference", accent: true },
  },
  {
    id: "7",
    type: "pipeline",
    position: { x: 760, y: 170 },
    data: { label: "Mapping Output", subtitle: "FULL / PARTIAL / NONE" },
  },
  {
    id: "9",
    type: "pipeline",
    position: { x: 940, y: 170 },
    data: {
      label: "Judge LLM",
      subtitle: "Confidence & Validation",
      type: "judge",
    },
  },
  {
    id: "8",
    type: "pipeline",
    position: { x: 940, y: 280 },
    data: {
      label: "Human Review",
      subtitle: "Flagged Items Only",
      type: "review",
    },
  },
  {
    id: "10",
    type: "pipeline",
    position: { x: 1100, y: 225 },
    data: { label: "Final Output", subtitle: "Approved Mappings" },
  },
];

const initialEdges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
    style: { stroke: "#e85d04" },
  },
  { id: "e2-3", source: "2", target: "3", style: { stroke: "#111" } },
  { id: "e3-5", source: "3", target: "5", style: { stroke: "#111" } },
  { id: "e4-5", source: "4", target: "5", style: { stroke: "#111" } },
  { id: "e5-6", source: "5", target: "6", style: { stroke: "#111" } },
  { id: "e6-7", source: "6", target: "7", style: { stroke: "#111" } },
  { id: "e7-9", source: "7", target: "9", style: { stroke: "#111" } },
  {
    id: "e9-8",
    source: "9",
    target: "8",
    label: "Low Confidence",
    style: { stroke: "#f59e0b" },
  },
  {
    id: "e9-10",
    source: "9",
    target: "10",
    label: "High Confidence",
    style: { stroke: "#10b981" },
  },
  {
    id: "e8-10",
    source: "8",
    target: "10",
    label: "Reviewed & Approved",
    style: { stroke: "#111" },
  },
];

function SequenceDiagramRenderer() {
  useEffect(() => {
    const renderDiagram = async () => {
      await mermaid.contentLoaderAsync?.();
      await mermaid.run();
    };
    renderDiagram();
  }, []);

  const diagramCode = `sequenceDiagram
  participant CLI as \`src/pipeline.py\`
  participant Map as \`mapping_loop.run_mapping()\`
  participant LLMMap as LangChain mapping chain
  participant LLM as Ollama (via LangChain)
  participant Judge as \`JudgeLoop.run()\`
  participant LLMJudge as LangChain judge chain
  participant Queue as \`queue_builder\`
  participant Review as \`human_review_cli\`
  participant Final as \`final_output_builder\`

  CLI->>Map: run mapping over internal controls
  Map->>Map: result_path = \`src/mapping/results/<CCF_ID>.json\`
  Note over Map: If file exists: skip mapping (resumable)
  Map->>LLMMap: invoke(chain_input)
  LLMMap->>LLM: prompt -> model completion (LLM output JSON-ish)
  LLMMap->>Map: parse/normalize mappings
  Map->>Map: write mapping result JSON
  Note over Map: saves: \`internal_control_id\`, \`internal_control_name\`, \`mappings[]\`, etc.

  CLI->>Judge: (optional) \`--run-judge\`
  Judge->>Judge: judge_path = \`output/judge_results/<CCF_ID>_judge.json\`
  Note over Judge: If file exists: skip judging (resumable)
  Judge->>LLMJudge: invoke(judge_payload)
  LLMJudge->>LLM: judge prompt -> completion
  LLMJudge->>Judge: parse verdict JSON
  Judge->>Judge: write \`*_judge.json\`

  CLI->>Queue: (optional) \`--run-review\`
  Queue->>Queue: build \`accepted_results\`, \`review_queue\`, \`quarantine_queue\`
  Queue->>Queue: write to \`output/review_queue/*.json\`

  CLI->>Review: open interactive session
  Review->>Review: reviewer fills \`human_decision\` / \`human_note\`
  Review->>Queue: persist updates back to \`output/review_queue/*.json\`

  CLI->>Final: (optional) \`--build-final\`
  Final->>Final: build \`final_output.json\`, \`rejected_results.json\`, \`audit_trail.json\`, \`statistics.json\``;

  return (
    <div className="sequence-diagram-wrapper">
      <div
        className="mermaid"
        style={{
          display: "flex",
          justifyContent: "center",
          overflowX: "auto",
          backgroundColor: "#f5f5f5",
          padding: "1.5rem",
          borderRadius: "0.5rem",
        }}
      >
        {diagramCode}
      </div>
    </div>
  );
}

function PipelineLegend() {
  return (
    <div className="pipeline-legend">
      <div className="legend-title">Pipeline Node Legend</div>
      <div className="legend-items">
        <div className="legend-item">
          <div
            className="legend-swatch"
            style={{ backgroundColor: "#f5f5f5", border: "2px solid #111" }}
          ></div>
          <span>Standard Processing Stage</span>
        </div>
        <div className="legend-item">
          <div
            className="legend-swatch"
            style={{ backgroundColor: "#fed7aa", border: "2px solid #f97316" }}
          ></div>
          <span>Key Infrastructure (Vectorless RAG, LLM)</span>
        </div>
        <div className="legend-item">
          <div
            className="legend-swatch"
            style={{ backgroundColor: "#fef3c7", border: "2px solid #f59e0b" }}
          ></div>
          <span>Quality Control (Judge LLM)</span>
        </div>
        <div className="legend-item">
          <div
            className="legend-swatch"
            style={{ backgroundColor: "#fed7aa", border: "2px solid #dc2626" }}
          ></div>
          <span>Human Oversight (Review Stage)</span>
        </div>
      </div>
    </div>
  );
}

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

      <PipelineLegend />

      <div className="code-block architecture-diagram__sequence">
        <div className="code-block__header">
          sequenceDiagram — mapping + quality control + human review
        </div>
        <SequenceDiagramRenderer />
      </div>
    </section>
  );
}

export default ArchitectureDiagram;

import { useMemo, useState, useCallback, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ReactFlow,
  Controls,
  Background,
  MarkerType,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import CCFControlNode from "../components/mapping/CCFControlNode";
import CISSafeguardNode from "../components/mapping/CISSafeguardNode";
import DomainGroupNode from "../components/mapping/DomainGroupNode";
import SafeguardGroupNode from "../components/mapping/SafeguardGroupNode";
import HoverTooltip from "../components/mapping/HoverTooltip";
import DetailPanel from "../components/mapping/DetailPanel";
import Legend from "../components/mapping/Legend";
import ExportButton from "../components/mapping/ExportButton";
import {
  controls,
  resultMap,
  domainGroups,
  safeguardGroups,
  domainColor,
  CIS_GROUP_LABELS,
} from "../utils/mappingData";
import { BENCHMARKS, formatPercent } from "../data/benchmarks";
import "./MappingVisualization.css";

// ─── Node Types ──────────────────────────────────────────────────────────────
const nodeTypes = {
  ccfControlNode: CCFControlNode,
  cisSafeguardNode: CISSafeguardNode,
  domainGroupNode: DomainGroupNode,
  safeguardGroupNode: SafeguardGroupNode,
};

// ─── Layout constants ────────────────────────────────────────────────────────
const LEFT_X = 220;
const RIGHT_X = 980;
const NODE_HEIGHT = 52;
const NODE_GAP = 12;
const GROUP_GAP = 32;
const GROUP_PAD = 16;
const CCF_NODE_W = 240;
const CIS_NODE_W = 260;
const GROUP_LABEL_H = 28;
const INITIAL_VIEWPORT = { x: 190, y: 40, zoom: 0.72 };

// ─── Safeguard label helpers ─────────────────────────────────────────────────
const safeguardLabel = (id) => {
  const num = parseInt(id, 10);
  return CIS_GROUP_LABELS[num] || `CIS ${id}`;
};

// ─── Build all nodes & edges ─────────────────────────────────────────────────
function buildGraph() {
  const nodes = [];
  const edges = [];

  // ───── LEFT COLUMN: Domain Groups + CCF Controls ─────
  let leftY = 60;
  const domainList = Object.keys(domainGroups);

  for (const domain of domainList) {
    const items = domainGroups[domain];
    const color = domainColor(domain);
    const groupId = `dg-${domain}`;
    const groupH =
      GROUP_LABEL_H +
      GROUP_PAD +
      items.length * (NODE_HEIGHT + NODE_GAP) -
      NODE_GAP +
      GROUP_PAD;

    nodes.push({
      id: groupId,
      type: "domainGroupNode",
      position: { x: LEFT_X, y: leftY },
      data: { label: domain, domainColor: color },
      style: { width: CCF_NODE_W + GROUP_PAD * 2, height: groupH },
      draggable: false,
      selectable: false,
    });

    let innerY = GROUP_LABEL_H + GROUP_PAD;
    for (const ctrl of items) {
      const ccfId = ctrl["CCF ID"];
      nodes.push({
        id: ccfId,
        type: "ccfControlNode",
        position: { x: GROUP_PAD, y: innerY },
        parentId: groupId,
        extent: "parent",
        data: {
          ccfId,
          controlName: ctrl["Control Name"],
          domainColor: color,
        },
        style: { width: CCF_NODE_W },
        draggable: false,
      });
      innerY += NODE_HEIGHT + NODE_GAP;
    }

    leftY += groupH + GROUP_GAP;
  }

  // ───── RIGHT COLUMN: Safeguard Groups + CIS Nodes ─────
  let rightY = 60;
  const sgNums = Object.keys(safeguardGroups)
    .map(Number)
    .sort((a, b) => a - b);

  for (const gn of sgNums) {
    const group = safeguardGroups[gn];
    const groupId = `sg-${gn}`;
    const groupH =
      GROUP_LABEL_H +
      GROUP_PAD +
      group.items.length * (NODE_HEIGHT + NODE_GAP) -
      NODE_GAP +
      GROUP_PAD;

    nodes.push({
      id: groupId,
      type: "safeguardGroupNode",
      position: { x: RIGHT_X, y: rightY },
      data: { label: `${gn}. ${group.groupLabel}` },
      style: { width: CIS_NODE_W + GROUP_PAD * 2, height: groupH },
      draggable: false,
      selectable: false,
    });

    let innerY = GROUP_LABEL_H + GROUP_PAD;
    for (const sg of group.items) {
      nodes.push({
        id: `cis-${sg.id}`,
        type: "cisSafeguardNode",
        position: { x: GROUP_PAD, y: innerY },
        parentId: groupId,
        extent: "parent",
        data: {
          safeguardId: sg.id,
          label: safeguardLabel(sg.id),
        },
        style: { width: CIS_NODE_W },
        draggable: false,
      });
      innerY += NODE_HEIGHT + NODE_GAP;
    }

    rightY += groupH + GROUP_GAP;
  }

  // ───── EDGES ─────
  for (const ctrl of controls) {
    const ccfId = ctrl["CCF ID"];
    const result = resultMap[ccfId];
    if (!result) continue;

    for (const m of result.mappings ?? []) {
      const mt = m.mapping;
      if (mt === "NONE") continue; // hide NONE by default
      const isJudgeAdded = m.mapping_origin === "judge_added";

      const edgeId = `${ccfId}--${m.safeguard_id}`;
      edges.push({
        id: edgeId,
        source: ccfId,
        target: `cis-${m.safeguard_id}`,
        type: "default",
        animated: false,
        style: {
          stroke: isJudgeAdded ? "#ea580c" : "#7c3aed",
          strokeWidth: 1.6,
          opacity: 0.5,
          strokeDasharray: isJudgeAdded ? "6 4" : undefined,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 15,
          height: 15,
          color: isJudgeAdded ? "#ea580c" : "#7c3aed",
        },
        data: {
          mapping: mt,
          ccfId,
          safeguardId: m.safeguard_id,
          mappingOrigin: m.mapping_origin,
        },
      });
    }
  }

  return { nodes, edges };
}

// ─── Inner component (needs ReactFlowProvider above) ─────────────────────────
function MappingVisualizationInner() {
  const reactFlowInstance = useReactFlow();

  // Build initial graph
  const { nodes: initNodes, edges: initEdges } = useMemo(
    () => buildGraph(),
    [],
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initEdges);

  // ─── State ──────────────────────────
  const [hoveredCCF, setHoveredCCF] = useState(null);
  const [selectedCCF, setSelectedCCF] = useState(null);
  const [activeDomain, setActiveDomain] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // ─── Fit view on mount ──────────────
  useEffect(() => {
    const t = setTimeout(() => {
      reactFlowInstance.setViewport(INITIAL_VIEWPORT, { duration: 0 });
    }, 200);
    return () => clearTimeout(t);
  }, [reactFlowInstance]);

  // ─── Derive the active highlight node (selected wins over hovered) ──
  const activeId = selectedCCF || hoveredCCF;

  // connected safeguard IDs for the active CCF node
  const connectedSafeguards = useMemo(() => {
    if (!activeId) return new Set();
    const r = resultMap[activeId];
    if (!r) return new Set();
    return new Set(r.mappings?.map((m) => `cis-${m.safeguard_id}`) ?? []);
  }, [activeId]);

  // ─── Domain filter helper ──────────
  const matchesDomain = useCallback(
    (node) => {
      if (!activeDomain) return true;
      if (node.type === "ccfControlNode") {
        const ctrl = controls.find((c) => c["CCF ID"] === node.data.ccfId);
        return ctrl && ctrl["Control Domain"] === activeDomain;
      }
      // Domain groups
      if (node.type === "domainGroupNode") {
        return node.data.label === activeDomain;
      }
      // Right-side nodes are not domain-filtered
      return true;
    },
    [activeDomain],
  );

  // ─── Update nodes with highlight/dim/glow ──────────
  useEffect(() => {
    setNodes((nds) =>
      nds.map((n) => {
        if (n.type === "domainGroupNode" || n.type === "safeguardGroupNode")
          return n;

        const isDomainMatch = matchesDomain(n);

        // Active-node highlighting
        let dimmed = false;
        let highlighted = false;
        if (activeId) {
          if (n.id === activeId) {
            highlighted = true;
          } else if (connectedSafeguards.has(n.id)) {
            highlighted = true;
          } else {
            dimmed = true;
          }
        }

        // domain overrides
        if (activeDomain && !isDomainMatch) dimmed = true;

        return {
          ...n,
          data: {
            ...n.data,
            dimmed,
            highlighted,
            selected: n.id === selectedCCF,
          },
        };
      }),
    );
  }, [
    activeId,
    connectedSafeguards,
    activeDomain,
    matchesDomain,
    selectedCCF,
    setNodes,
  ]);

  // ─── Update edges with highlight/dim ──────────
  useEffect(() => {
    setEdges((eds) =>
      eds.map((e) => {
        const baseStyle = {
          stroke: "#9ca3af",
          strokeWidth: 1.6,
          opacity: 0.5,
          filter: "none",
        };

        if (!activeId) {
          return {
            ...e,
            animated: false,
            style: { ...e.style, ...baseStyle },
            markerEnd: {
              ...e.markerEnd,
              color: "#9ca3af",
            },
          };
        }

        const isConnected = e.data?.ccfId === activeId;
        const highlightColor =
          e.data?.mappingOrigin === "judge_added" ? "#ea580c" : "#7c3aed";
        const highlightDash = e.data?.mappingOrigin === "judge_added";

        return {
          ...e,
          animated: isConnected,
          style: {
            ...e.style,
            stroke: isConnected ? highlightColor : "#9ca3af",
            strokeWidth: isConnected ? 2.2 : 1.4,
            opacity: isConnected ? 0.98 : 0.24,
            strokeDasharray: highlightDash ? "6 4" : undefined,
            filter: isConnected
              ? "drop-shadow(0 0 5px rgba(124, 58, 237, 0.45))"
              : "none",
          },
          markerEnd: {
            ...e.markerEnd,
            color: isConnected ? highlightColor : "#9ca3af",
          },
        };
      }),
    );
  }, [activeId, setEdges]);

  // ─── Event handlers ──────────
  const onNodeMouseEnter = useCallback(
    (event, node) => {
      if (node.type !== "ccfControlNode") return;
      if (selectedCCF) return; // don't override selection
      setHoveredCCF(node.id);
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        setTooltipPos({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
      }
    },
    [selectedCCF],
  );

  const onNodeMouseMove = useCallback((event) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setTooltipPos({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });
    }
  }, []);

  const onNodeMouseLeave = useCallback(() => {
    if (!selectedCCF) setHoveredCCF(null);
  }, [selectedCCF]);

  const onNodeClick = useCallback((_event, node) => {
    if (node.type !== "ccfControlNode") return;
    setSelectedCCF((prev) => (prev === node.id ? null : node.id));
    setHoveredCCF(null);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedCCF(null);
    setHoveredCCF(null);
  }, []);

  const onDomainClick = useCallback((d) => {
    setActiveDomain((prev) => (prev === d ? null : d));
  }, []);

  const closeDetail = useCallback(() => {
    setSelectedCCF(null);
  }, []);

  // ─── Tooltip data ──────────
  const tooltipControl = useMemo(() => {
    const id = hoveredCCF || (selectedCCF && !hoveredCCF ? null : null);
    if (!id) return null;
    return controls.find((c) => c["CCF ID"] === id) || null;
  }, [hoveredCCF, selectedCCF]);

  const tooltipMappings = useMemo(() => {
    const id = hoveredCCF;
    if (!id) return [];
    return resultMap[id]?.mappings ?? [];
  }, [hoveredCCF]);

  // ─── Detail panel data ──────────
  const detailControl = useMemo(() => {
    if (!selectedCCF) return null;
    return controls.find((c) => c["CCF ID"] === selectedCCF) || null;
  }, [selectedCCF]);

  const detailResult = useMemo(() => {
    if (!selectedCCF) return null;
    return resultMap[selectedCCF] || null;
  }, [selectedCCF]);

  // ─── Domain list for legend ──────────
  const domainList = useMemo(() => Object.keys(domainGroups), []);

  return (
    <div className="mapping-page" ref={containerRef}>
      {/* ── HEADER BAR ── */}
      <header className="mapping-header">
        <div className="mapping-header-left">
          <Link to="/" className="mapping-back-link">
            ← Back to article
          </Link>
          <h1 className="mapping-title">
            CCF to CIS Critical Security Safeguards (v8) Mapping
          </h1>
        </div>
        <div className="mapping-header-actions">
          <ExportButton />
        </div>
      </header>

      {/* ── STATS BAR ── */}
      <div className="mapping-stats-bar">
        <div className="mapping-quality-summary">
          <div className="quality-title">
            Reported quality (after judge step on 50 controls)
          </div>
          <div className="quality-metrics">
            <span className="quality-metric">
              Micro precision {formatPercent(BENCHMARKS.microPrecision)}
            </span>
            <span className="quality-metric">
              Micro recall {formatPercent(BENCHMARKS.microRecall)}
            </span>
            <span className="quality-metric">
              Micro F1 {formatPercent(BENCHMARKS.microF1)}
            </span>
            <span className="quality-metric">
              Macro precision {formatPercent(BENCHMARKS.macroPrecision)}
            </span>
            <span className="quality-metric">
              Macro recall {formatPercent(BENCHMARKS.macroRecall)}
            </span>
            <span className="quality-metric">
              Macro F1 {formatPercent(BENCHMARKS.macroF1)}
            </span>
            <span className="quality-metric">
              Exact match {formatPercent(BENCHMARKS.exactMatch)}
            </span>
            <span className="quality-metric">
              Acceptable coverage {formatPercent(BENCHMARKS.acceptableCoverage)}
            </span>
          </div>
          <div className="quality-help">
            <strong>Micro</strong> aggregates every control-safeguard pair;{" "}
            <strong>macro</strong> averages per control.
          </div>
          <div className="quality-help">
            <strong>Exact match ({formatPercent(BENCHMARKS.exactMatch)}):</strong>{" "}
            For {formatPercent(BENCHMARKS.exactMatch)} of controls, the
            automated result aligns exactly with expected mapping outcomes.
          </div>
          <div className="quality-help">
            <strong>
              Acceptable coverage ({formatPercent(BENCHMARKS.acceptableCoverage)}):
            </strong>{" "}
            For {formatPercent(BENCHMARKS.acceptableCoverage)} of controls, the
            output is either exact or practically acceptable with minimal/no
            correction.
          </div>
        </div>
      </div>

      {/* ── REACT FLOW CANVAS ── */}
      <div className="mapping-canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          onNodeMouseEnter={onNodeMouseEnter}
          onNodeMouseMove={onNodeMouseMove}
          onNodeMouseLeave={onNodeMouseLeave}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          defaultViewport={INITIAL_VIEWPORT}
          minZoom={0.2}
          maxZoom={2}
          proOptions={{ hideAttribution: true }}
          nodesDraggable={false}
          onlyRenderVisibleElements
          zoomOnScroll={false}
          panOnScroll
          panOnScrollSpeed={0.7}
        >
          <Controls
            showInteractive={false}
            className="mapping-controls"
            position="top-right"
          />
          <Background variant="dots" gap={30} color="#000000" />
        </ReactFlow>

        {/* ── HOVER TOOLTIP ── */}
        <HoverTooltip
          visible={!!tooltipControl}
          control={tooltipControl}
          mappings={tooltipMappings}
          position={tooltipPos}
          domainColor={
            tooltipControl
              ? domainColor(tooltipControl["Control Domain"])
              : "#94A3B8"
          }
        />

        {/* ── LEGEND ── */}
        <Legend
          domains={domainList}
          activeDomain={activeDomain}
          onDomainClick={onDomainClick}
        />
      </div>

      {/* ── DETAIL PANEL ── */}
      {selectedCCF && detailControl && (
        <DetailPanel
          control={detailControl}
          result={detailResult}
          onClose={closeDetail}
        />
      )}
    </div>
  );
}

// ─── Wrapper with ReactFlowProvider ──────────────────────────────────────────
export default function MappingVisualization() {
  return (
    <ReactFlowProvider>
      <MappingVisualizationInner />
    </ReactFlowProvider>
  );
}

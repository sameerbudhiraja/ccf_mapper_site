/**
 * Data loading and merging utilities for the CCF → CIS Mapping Visualizer.
 *
 * Only CCF controls that have a matching result file are included.
 */

import controlsRaw from "../data/adobe_internal_controls.json";

// Eagerly import every result file produced by the mapper
const resultModules = import.meta.glob("../data/result_data/*.json", {
  eager: true,
});

// ---------------------------------------------------------------------------
// 1. Build resultMap  { 'AM-01': { ...resultJson } }
// ---------------------------------------------------------------------------
const resultMap = {};
for (const [path, mod] of Object.entries(resultModules)) {
  const data = mod.default ?? mod;
  const id = data.internal_control_id; // e.g. "AM-01"
  if (id) resultMap[id] = data;
}

// ---------------------------------------------------------------------------
// 2. Filter controls → only those with a result file
// ---------------------------------------------------------------------------
const controls = controlsRaw.filter((c) => resultMap[c["CCF ID"]]);

// ---------------------------------------------------------------------------
// 3. Domain color palette (extended to cover all domains)
// ---------------------------------------------------------------------------
const DOMAIN_COLORS = {
  "Asset Management": "#3B82F6",
  Cryptography: "#8B5CF6",
  "Audit Logs": "#F97316",
  "Identity and Access Management": "#22C55E",
  "Business Continuity": "#06B6D4",
  "Backup Management": "#14B8A6",
  "Configuration Management": "#EF4444",
  "Change Management": "#F59E0B",
  "Customer Managed Security": "#6366F1",
  "Data Management": "#EC4899",
  "Entity Management": "#78716C",
  "Incident Response": "#DC2626",
  "Mobile Device Management": "#0EA5E9",
  "Network Operations": "#A855F7",
  "People Resources": "#84CC16",
  "Physical Security": "#F472B6",
  "Risk Management": "#FB923C",
  "Security Monitoring": "#2DD4BF",
  "Third Party Management": "#818CF8",
  "Vulnerability Management": "#E11D48",
  "Training and Awareness": "#FBBF24",
  "Security Operations": "#34D399",
  "Logging and Monitoring": "#FB7185",
};

function domainColor(domain) {
  return DOMAIN_COLORS[domain] || "#94A3B8";
}

// ---------------------------------------------------------------------------
// 4. Collect unique safeguards from ALL result files
// ---------------------------------------------------------------------------
// safeguardMeta[safeguard_id] = { id, framework, groupNum, groupLabel }
const safeguardMeta = {};

// CIS Controls v8.1 — group labels by integer prefix
const CIS_GROUP_LABELS = {
  1: "Inventory and Control of Enterprise Assets",
  2: "Inventory and Control of Software Assets",
  3: "Data Protection",
  4: "Secure Configuration of Enterprise Assets and Software",
  5: "Account Management",
  6: "Access Control Management",
  7: "Continuous Vulnerability Management",
  8: "Audit Log Management",
  9: "Email and Web Browser Protections",
  10: "Malware Defenses",
  11: "Data Recovery",
  12: "Network Infrastructure Management",
  13: "Network Monitoring and Defense",
  14: "Security Awareness and Skills Training",
  15: "Service Provider Management",
  16: "Application Software Security",
  17: "Incident Response Management",
  18: "Penetration Testing",
};

for (const result of Object.values(resultMap)) {
  for (const m of result.mappings ?? []) {
    if (!safeguardMeta[m.safeguard_id]) {
      const groupNum = parseInt(m.safeguard_id, 10);
      safeguardMeta[m.safeguard_id] = {
        id: m.safeguard_id,
        framework: m.framework,
        groupNum,
        groupLabel: CIS_GROUP_LABELS[groupNum] || `Control ${groupNum}`,
      };
    }
  }
}

// Sort safeguards numerically
const safeguards = Object.values(safeguardMeta).sort((a, b) => {
  const [aM, aS] = a.id.split(".").map(Number);
  const [bM, bS] = b.id.split(".").map(Number);
  return aM - bM || aS - bS;
});

// Group safeguards by groupNum
const safeguardGroups = {};
for (const sg of safeguards) {
  if (!safeguardGroups[sg.groupNum]) {
    safeguardGroups[sg.groupNum] = {
      groupNum: sg.groupNum,
      groupLabel: sg.groupLabel,
      items: [],
    };
  }
  safeguardGroups[sg.groupNum].items.push(sg);
}

// ---------------------------------------------------------------------------
// 5. Group controls by domain
// ---------------------------------------------------------------------------
const domainGroups = {};
for (const c of controls) {
  const d = c["Control Domain"];
  if (!domainGroups[d]) domainGroups[d] = [];
  domainGroups[d].push(c);
}

// ---------------------------------------------------------------------------
// 6. Judge and Confidence Helpers
// ---------------------------------------------------------------------------

/**
 * Get judge verdict and confidence for a specific mapping
 * Returns: { verdict: 'APPROVED'|'FLAGGED'|'REJECTED', confidence: 0-1 }
 */
function getMappingJudgeInfo(mapping) {
  const verdict = mapping.judge_verdict ?? "APPROVED"; // default to approved if no judge data
  const confidence =
    mapping.confidence ?? (verdict === "APPROVED" ? 0.85 : 0.5);
  return { verdict, confidence };
}

/**
 * Categorize confidence level (used for coloring)
 */
function getConfidenceLevel(confidence) {
  if (confidence >= 0.8) return "HIGH";
  if (confidence >= 0.6) return "MEDIUM";
  return "LOW";
}

/**
 * Get status badge for a mapping (based on judge verdict/confidence)
 */
function getMappingStatus(mapping) {
  const { verdict, confidence } = getMappingJudgeInfo(mapping);

  if (verdict === "APPROVED") {
    if (confidence >= 0.8) return "Auto-Approved";
    return "Approved (Lower Confidence)";
  }
  if (verdict === "FLAGGED") return "Flagged";
  return "Rejected";
}

/**
 * Calculate control-level statistics
 * Returns: { autoApproved: #, flagged: #, rejected: #, total: # }
 */
function getControlJudgeStats(controlId) {
  const result = resultMap[controlId];
  if (!result || !result.mappings) {
    return { autoApproved: 0, flagged: 0, rejected: 0, total: 0 };
  }

  let autoApproved = 0,
    flagged = 0,
    rejected = 0;

  for (const m of result.mappings) {
    const { verdict, confidence } = getMappingJudgeInfo(m);

    if (verdict === "APPROVED" && confidence >= 0.8) {
      autoApproved++;
    } else if (verdict === "FLAGGED") {
      flagged++;
    } else {
      rejected++;
    }
  }

  return {
    autoApproved,
    flagged,
    rejected,
    total: result.mappings.length,
  };
}

/**
 * Calculate global statistics across all controls
 */
function getGlobalJudgeStats() {
  let globalAutoApproved = 0,
    globalFlagged = 0,
    globalRejected = 0,
    globalTotal = 0;

  for (const result of Object.values(resultMap)) {
    const stats = getControlJudgeStats(result.internal_control_id);
    globalAutoApproved += stats.autoApproved;
    globalFlagged += stats.flagged;
    globalRejected += stats.rejected;
    globalTotal += stats.total;
  }

  return {
    autoApproved: globalAutoApproved,
    flagged: globalFlagged,
    rejected: globalRejected,
    total: globalTotal,
    autoApprovedPercent:
      globalTotal > 0
        ? Math.round((globalAutoApproved / globalTotal) * 100)
        : 0,
    flaggedPercent:
      globalTotal > 0 ? Math.round((globalFlagged / globalTotal) * 100) : 0,
    rejectedPercent:
      globalTotal > 0 ? Math.round((globalRejected / globalTotal) * 100) : 0,
  };
}

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------
export {
  controls,
  resultMap,
  domainGroups,
  safeguards,
  safeguardGroups,
  safeguardMeta,
  domainColor,
  DOMAIN_COLORS,
  CIS_GROUP_LABELS,
  getMappingJudgeInfo,
  getConfidenceLevel,
  getMappingStatus,
  getControlJudgeStats,
  getGlobalJudgeStats,
};

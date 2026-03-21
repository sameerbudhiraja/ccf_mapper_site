/**
 * Data loading and merging utilities for the CCF → CIS Mapping Visualizer.
 *
 * The /mapping page is intentionally scoped to the tested 50 controls only:
 * - mapper outputs: data/first_result_using_llm/*.json
 * - judge outputs:  data/judge_results/*_judge.json
 */

import controlsRaw from "../data/internal_controls/adobe_internal_controls.json";
import cisExpectedRaw from "../data/correct_mapping/CIS_expected_mapping.csv?raw";

// Eagerly import only the tested result files
const rawResultModules = import.meta.glob(
  "../data/first_result_using_llm/*.json",
  {
    eager: true,
  },
);

// Eagerly import judge outputs for the same tested controls
const judgeModules = import.meta.glob("../data/judge_results/*_judge.json", {
  eager: true,
});

// ---------------------------------------------------------------------------
// 1. Build resultMap { 'AM-01': { ...resultJson + judge enrichments } }
// ---------------------------------------------------------------------------

const VERDICT_MAP = {
  KEEP: "APPROVED",
  WARN: "FLAGGED",
  REJECT: "REJECTED",
};

const RATING_TO_CONFIDENCE = {
  STRONG: 0.9,
  ACCEPTABLE: 0.7,
  WEAK: 0.5,
};

function normalizeJudgeVerdict(rawVerdict) {
  if (!rawVerdict) return "APPROVED";
  return VERDICT_MAP[rawVerdict] || "APPROVED";
}

function ratingToConfidence(rating) {
  if (!rating) return 0.85;
  return RATING_TO_CONFIDENCE[rating] ?? 0.85;
}

function sortSafeguardIds(a, b) {
  const [aM, aS] = a.split(".").map(Number);
  const [bM, bS] = b.split(".").map(Number);
  return aM - bM || aS - bS;
}

const rawResultMap = {};
for (const mod of Object.values(rawResultModules)) {
  const data = mod.default ?? mod;
  const id = data.internal_control_id;
  if (id) rawResultMap[id] = data;
}

const judgeMap = {};
for (const [path, mod] of Object.entries(judgeModules)) {
  const data = mod.default ?? mod;
  const id =
    data.internal_control_id ||
    path.split("/").pop()?.replace("_judge.json", "");
  if (id) judgeMap[id] = data;
}

const resultMap = {};
for (const [id, judge] of Object.entries(judgeMap)) {
  const rawResult = rawResultMap[id];
  const rawBySafeguardId = Object.fromEntries(
    (rawResult?.mappings ?? []).map((mapping) => [
      mapping.safeguard_id,
      mapping,
    ]),
  );

  const finalMappings = [];
  const seenSafeguards = new Set();

  for (const judgeEntry of judge.per_mapping_verdicts ?? []) {
    const safeguardId = judgeEntry.external_id;
    if (!safeguardId || seenSafeguards.has(safeguardId)) continue;
    if (judgeEntry.verdict === "REJECT") continue;

    const rawMapping = rawBySafeguardId[safeguardId];
    finalMappings.push({
      safeguard_id: safeguardId,
      framework: rawMapping?.framework || "CIS Controls v8.1",
      mapping: rawMapping?.mapping || "COVERAGE",
      reason: rawMapping?.reason || judgeEntry.judge_note || "",
      judge_verdict: normalizeJudgeVerdict(judgeEntry.verdict),
      confidence: ratingToConfidence(judgeEntry.rationale_rating),
      judge_note: judgeEntry.judge_note,
      rule_violations: judgeEntry.rule_violations ?? [],
      mapping_origin: "judge_kept",
      mapping_origin_label: "Kept after judge",
      external_title: judgeEntry.external_title || null,
    });
    seenSafeguards.add(safeguardId);
  }

  for (const missing of judge.false_negatives ?? []) {
    const safeguardId = missing.external_id;
    if (!safeguardId || seenSafeguards.has(safeguardId)) continue;

    finalMappings.push({
      safeguard_id: safeguardId,
      framework: "CIS Controls v8.1",
      mapping: "COVERAGE",
      reason: missing.reason_should_be_included || "Added by judge review.",
      judge_verdict: "APPROVED",
      confidence: 0.85,
      judge_note: missing.reason_should_be_included || null,
      rule_violations: [],
      mapping_origin: "judge_added",
      mapping_origin_label: "Added by judge",
      external_title: missing.external_title || null,
    });
    seenSafeguards.add(safeguardId);
  }

  resultMap[id] = {
    internal_control_id: id,
    internal_control_name: rawResult?.internal_control_name || null,
    processed_at: rawResult?.processed_at || null,
    total_mapped: finalMappings.length,
    mappings: finalMappings,
    overall_judge_verdict: normalizeJudgeVerdict(judge.overall_verdict),
    overall_judge_confidence: judge.overall_confidence,
    quarantine_reason: judge.quarantine_reason || null,
    recovery_hint: judge.recovery_hint || null,
  };
}

// ---------------------------------------------------------------------------
// 2. Filter controls → only those with a result file
// ---------------------------------------------------------------------------
const controls = controlsRaw.filter((c) => judgeMap[c["CCF ID"]]);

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
// 4. Collect safeguards from CIS universe + final result files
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

const cisUniverseSafeguardIds = new Set(
  cisExpectedRaw.match(/\b\d+\.\d+\b/g) ?? [],
);

// CIS v8.1 includes 16.4, which may be absent in local reference CSV rows.
const REQUIRED_CIS_SAFEGUARD_IDS = ["16.4"];
for (const safeguardId of REQUIRED_CIS_SAFEGUARD_IDS) {
  cisUniverseSafeguardIds.add(safeguardId);
}

for (const result of Object.values(resultMap)) {
  for (const mapping of result.mappings ?? []) {
    cisUniverseSafeguardIds.add(mapping.safeguard_id);
  }
}

for (const safeguardId of [...cisUniverseSafeguardIds].sort(sortSafeguardIds)) {
  const groupNum = parseInt(safeguardId, 10);
  safeguardMeta[safeguardId] = {
    id: safeguardId,
    framework: "CIS Controls v8.1",
    groupNum,
    groupLabel: CIS_GROUP_LABELS[groupNum] || `Control ${groupNum}`,
  };
}

const safeguards = Object.values(safeguardMeta).sort((a, b) =>
  sortSafeguardIds(a.id, b.id),
);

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
    return {
      autoApproved: 0,
      flagged: 0,
      rejected: 0,
      addedByJudge: 0,
      keptAfterJudge: 0,
      total: 0,
    };
  }

  let autoApproved = 0,
    flagged = 0,
    rejected = 0,
    addedByJudge = 0,
    keptAfterJudge = 0;

  for (const m of result.mappings) {
    if (m.mapping_origin === "judge_added") addedByJudge++;
    if (m.mapping_origin === "judge_kept") keptAfterJudge++;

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
    addedByJudge,
    keptAfterJudge,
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

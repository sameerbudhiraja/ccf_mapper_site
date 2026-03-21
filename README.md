## Pipeline Sequence Diagram

```mermaid
sequenceDiagram
  participant CLI as `src/pipeline.py`
  participant Map as `mapping_loop.run_mapping()`
  participant LLMMap as LangChain mapping chain
  participant LLM as Ollama (via LangChain)
  participant Judge as `JudgeLoop.run()`
  participant LLMJudge as LangChain judge chain
  participant Queue as `queue_builder`
  participant Review as `human_review_cli`
  participant Final as `final_output_builder`

  CLI->>Map: run mapping over internal controls
  Map->>Map: result_path = `src/mapping/results/<CCF_ID>.json`
  Note over Map: If file exists: skip mapping (resumable)
  Map->>LLMMap: invoke(chain_input)
  LLMMap->>LLM: prompt -> model completion (LLM output JSON-ish)
  LLMMap->>Map: parse/normalize mappings
  Map->>Map: write mapping result JSON
  Note over Map: saves: `internal_control_id`, `internal_control_name`, `mappings[]`, etc.

  CLI->>Judge: (optional) `--run-judge`
  Judge->>Judge: judge_path = `output/judge_results/<CCF_ID>_judge.json`
  Note over Judge: If file exists: skip judging (resumable)
  Judge->>LLMJudge: invoke(judge_payload)
  LLMJudge->>LLM: judge prompt -> completion
  LLMJudge->>Judge: parse verdict JSON
  Judge->>Judge: write `*_judge.json`

  CLI->>Queue: (optional) `--run-review`
  Queue->>Queue: build `accepted_results`, `review_queue`, `quarantine_queue`
  Queue->>Queue: write to `output/review_queue/*.json`

  CLI->>Review: open interactive session
  Review->>Review: reviewer fills `human_decision` / `human_note`
  Review->>Queue: persist updates back to `output/review_queue/*.json`

  CLI->>Final: (optional) `--build-final`
  Final->>Final: build `final_output.json`, `rejected_results.json`, `audit_trail.json`, `statistics.json`
```

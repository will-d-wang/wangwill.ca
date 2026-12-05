---
title: Critical Data/ETL Pipeline Architecture, Explained
tags: ['Data Engineering', 'ETL', 'Architecture', 'gatech', 'OMSCS']
authors: [Dingan]
description: "A single diagram walking through a critical data pipeline end to end: sources, ingestion, storage, transform, serving, and the orchestration and data-quality layers that keep it correct under failure."
date: "2026-12-05"
readingTime: "6 min read"
published: true
---

Most "data pipeline" diagrams stop at Extract → Transform → Load. That is
the easy 80%. The other 20% — the part that makes a pipeline safe to call
**critical** — is what happens when a task fails halfway through, a source
schema changes without warning, or a bad batch needs to be replayed without
duplicating every row downstream. This diagram follows one pipeline end to
end and calls out the two cross-cutting layers, orchestration and data
quality/reliability, that turn a script into infrastructure you can trust.

<!--truncate-->

![Critical data/ETL pipeline architecture: sources (databases via CDC, APIs and logs, Kafka event streams) are extracted by an ingestion layer, land in a raw immutable storage zone, are transformed by Spark or dbt, and are served from a curated warehouse to BI dashboards, ML feature stores, and downstream APIs. A data-quality/reliability layer on the left and an orchestration layer on the right flank the whole ingest-to-serve path.](/images/etl-pipeline-architecture.svg)

## The spine: ingest → store → transform → serve

- **Ingestion** pulls from sources on a schedule (batch) or continuously
  (change-data-capture, event streams) and validates schema *at the door* —
  rejecting or quarantining anything that does not match the contract, rather
  than letting it corrupt a downstream table.
- **Raw / landing zone** keeps an immutable copy of what was received, before
  any transformation. This is what makes the pipeline replayable: if
  transform logic has a bug, you reprocess from raw instead of re-pulling
  from a source that may no longer have the data.
- **Transform (ETL/ELT)** cleans, joins, and models data into analytics-ready
  tables. Classic ETL transforms before loading; most modern stacks load raw
  data first and transform in-warehouse with SQL (ELT, e.g. dbt) so the raw
  source of truth stays intact and transformations stay versionable.
- **Serving** is the curated layer — a warehouse or lakehouse (Delta/Iceberg)
  that dashboards, feature stores, and downstream jobs actually query.
  Partitioning by a time or key column here is the single biggest lever for
  both cost and query latency.

## Why "critical" needs two more layers

A pipeline that runs on the happy path is not the same as a pipeline that
survives a bad day. Two concerns have to wrap every stage above, not just
sit at one point in the flow:

**Orchestration** turns the stages into a DAG an engine actually manages:
automatic retries with backoff when a task fails, backfill to reprocess
history when transform logic changes, a lineage graph across every task
dependency, and alerting on an SLA miss before a stakeholder notices the
dashboard is stale.

**Data quality & reliability** is what keeps a rerun from doing damage:
schema contracts enforced at ingestion, freshness/volume/null-duplicate
checks on published tables, a dead-letter queue so one malformed record
doesn't stall the whole batch, and idempotent, partition-scoped writes so
replaying a day of data produces the same result instead of duplicate rows.

Most outages in practice are not "the join logic was wrong" — they are "the
upstream schema changed," "the job died halfway through a partition and
reran non-idempotently," or "nobody was watching freshness until a
stakeholder noticed first." The orchestration and reliability layers above
are what catch those before they do.

## Batch vs. streaming, and where I've actually touched this

Batch (hourly/daily, bounded chunks) is simpler, cheaper, and the right
default. Streaming (Kafka, unbounded events processed in seconds) trades
that simplicity for low latency — reach for it only when the business
genuinely needs near-real-time results. A common production pattern is
hybrid: stream for a fresh-but-approximate view, batch to correct and
backfill overnight.

My own exposure to this stack splits into two places: production
stream-processing infrastructure — operating Kafka and Event Hubs under SRE
principles in a prior role — and the batch/distributed-processing side,
which I first worked with hands-on in the Georgia Tech OMSCS course
[CSE 6242: Data and Visual Analytics](https://omscs.gatech.edu/cse-6242-data-visual-analytics),
using PySpark for large-scale data processing. Neither is the same as
owning a production ETL/DataOps pipeline end to end, which is why this post
is the architecture I'd design and the reliability patterns I'd insist on,
not a claim of having run one at this scale in production.

## Further reading

- [Introduction to Data Engineering](/blog/big_data) — the ETL/ELT and
  lake/warehouse/lakehouse concepts this diagram builds on.
- [Scalable Efficient Big Data Pipeline Architecture](https://www.ml4devs.com/articles/scalable-efficient-big-data-analytics-machine-learning-pipeline-architecture-on-cloud/)
- [CSE 6242 course home page](https://poloclub.github.io/#cse6242)

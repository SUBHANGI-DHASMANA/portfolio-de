export type MetadataTableSpec = {
  tableName: string;
  purpose: string;
  columns: { name: string; description: string }[];
};

export type PipelineStepSpec = {
  step: string;
  activityType: string;
  detail: string;
};

export type QualityRuleSpec = {
  table: string;
  constraint: string;
  action: "ON MISMATCH DROP" | "ON MISMATCH FAIL";
  rationale: string;
};

export type EngineeringIssueSpec = {
  id: string;
  title: string;
  symptom: string;
  rootCause: string;
  resolution: string;
};

export type CaseStudyMedia = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
};

export type ProjectCaseStudy = {
  subtitle: string;
  domain: string;
  platform: string;
  readTime: string;
  overview: string[];
  workspace: {
    workspaceName: string;
    lakehouseName: string;
    schemas: string[];
    datasetSource: string;
    entities: string[];
    day2Simulation: string;
  };
  controlLayer: {
    intro: string;
    tables: MetadataTableSpec[];
  };
  orchestration: {
    pipelineName: string;
    intro: string;
    image: CaseStudyMedia;
    steps: PipelineStepSpec[];
  };
  bronzeLayer: {
    notebookName: string;
    intro: string;
    highlights: string[];
    technicalColumns: { column: string; description: string }[];
  };
  silverLayer: {
    intro: string;
    lineageImage: CaseStudyMedia;
    declarativeMlv: {
      title: string;
      views: string[];
      description: string;
      qualityRules: QualityRuleSpec[];
    };
    statefulScd2: {
      title: string;
      notebookName: string;
      targetTables: string[];
      trackingColumns: string[];
      steps: string[];
    };
  };
  goldLayer: {
    intro: string;
    tables: { name: string; role: string; grainOrJoin: string }[];
    biIntegration: string;
  };
  engineeringIssues: EngineeringIssueSpec[];
};

export type Project = {
  slug?: string;
  title: string;
  domain?: string;
  desc: string;
  metric: string;
  tags: string[];
  github?: string;
  pipeline: string[];
  featured?: boolean;
  caseStudy?: ProjectCaseStudy;
};

export const projects: Project[] = [
  {
    slug: "metadata-driven-medallion-fabric-scd2",
    title: "Metadata-Driven Medallion Lakehouse & SCD Type 2 in Microsoft Fabric",
    domain: "Omnichannel Retail & E-Commerce",
    desc: "Built an end-to-end metadata-driven Medallion Lakehouse on Microsoft Fabric combining Data Factory orchestration, parameterized PySpark Bronze ingestion with Delta MERGE & CDF, hybrid Silver processing (Declarative Materialized Lake Views with data quality CHECK constraints + stateful PySpark SCD Type 2 dimensions), and Gold MLVs feeding Power BI Direct Lake.",
    metric: "Metadata-Driven Bronze–Silver–Gold | Hybrid MLV + Stateful SCD2 | Direct Lake BI",
    tags: [
      "Microsoft Fabric",
      "OneLake & Delta Lake",
      "PySpark",
      "Data Factory",
      "Materialized Lake Views",
      "SCD Type 2",
      "Change Data Feed (CDF)",
      "Power BI Direct Lake",
      "Data Quality Constraints",
    ],
    pipeline: [
      "Meta Config (meta.ingestion_config)",
      "Fabric Data Factory (pl_metadata_medallion_master)",
      "Bronze Delta MERGE + CDF (03_ingest_bronze)",
      "Hybrid Silver (MLVs + SCD2 Dimensions)",
      "Gold MLVs & Power BI Direct Lake",
    ],
    featured: true,
    caseStudy: {
      subtitle:
        "Designing a production-grade, metadata-driven Bronze–Silver–Gold Lakehouse on Microsoft Fabric with hybrid declarative Materialized Lake Views, atomic PySpark SCD Type 2 dimension tracking, and Direct Lake BI.",
      domain: "Omnichannel Retail & E-Commerce",
      platform: "Microsoft Fabric",
      readTime: "7 min technical deep dive",
      overview: [
        "Modern retail analytics demands both agility for onboarding new source feeds and strict historical accuracy for slowly changing business entities such as customers and sales agents. Instead of hardcoding separate ingestion pipelines per entity, this architecture implements a configuration-driven Medallion Lakehouse inside a single schema-enabled Microsoft Fabric Lakehouse (`RetailMedallionLH`).",
        "The solution blends two complementary paradigms in the Silver layer: declarative Materialized Lake Views (MLVs) with native SQL data quality CHECK constraints for cleansed transactional facts, paired with stateful PySpark notebooks executing SHA-256 hash comparison and atomic Delta MERGE statements for SCD Type 2 dimension history.",
      ],
      workspace: {
        workspaceName: "Retail_Medallion_Portfolio",
        lakehouseName: "RetailMedallionLH",
        schemas: ["meta", "bronze", "silver", "gold"],
        datasetSource:
          "Official Microsoft Fabric Contoso retail sample CSVs from microsoft/fabric-samples (docs-samples/data-engineering/MaterializedLakeViews/tutorial)",
        entities: [
          "orders",
          "sales",
          "location",
          "agent",
          "agent_commissions",
        ],
        day2Simulation:
          "Executed a controlled Day-2 UPDATE simulation on source records to verify end-to-end SCD Type 2 expiration of prior records (effective_to, is_current = false) and insertion of new active versions.",
      },
      controlLayer: {
        intro:
          "All pipeline behavior is externalized into the `meta` schema so onboarding a new source file requires inserting a metadata row rather than modifying orchestration code.",
        tables: [
          {
            tableName: "meta.ingestion_config",
            purpose:
              "Drives dynamic Data Factory routing, incremental vs. full load semantics, primary key resolution, and Change Data Feed activation.",
            columns: [
              { name: "entity_name", description: "Logical source entity identifier (orders, sales, location, agent, agent_commissions)." },
              { name: "source_path", description: "OneLake Files landing path for raw Contoso CSV files." },
              { name: "target_table", description: "Destination schema-qualified Bronze Delta table (e.g., bronze.orders)." },
              { name: "load_type", description: "Ingestion strategy flag: FULL overwrite or INCREMENTAL Delta MERGE." },
              { name: "primary_key", description: "Single or composite natural key columns used for deduplication and MERGE predicates." },
              { name: "enable_cdf", description: "Boolean flag enabling delta.enableChangeDataFeed = true on target tables." },
              { name: "is_active", description: "Operational toggle used by Data Factory Filter activity to include/skip entities." },
            ],
          },
          {
            tableName: "meta.pipeline_audit_log",
            purpose:
              "Provides immutable operational observability across every batch execution, capturing row counts and failure diagnostics.",
            columns: [
              { name: "batch_id", description: "Unique Data Factory pipeline run / batch execution identifier." },
              { name: "entity_name", description: "Entity processed during the notebook execution." },
              { name: "target_table", description: "Target Lakehouse Delta table written." },
              { name: "status", description: "Execution outcome (SUCCEEDED / FAILED)." },
              { name: "rows_read", description: "Source record count read from raw CSV." },
              { name: "rows_written", description: "Net records written or merged into Delta storage." },
              { name: "run_timestamp", description: "UTC timestamp of batch execution." },
              { name: "error_message", description: "Captured exception stack/message when a failure occurs." },
            ],
          },
        ],
      },
      orchestration: {
        pipelineName: "pl_metadata_medallion_master",
        intro:
          "A single Fabric Data Factory pipeline coordinates metadata lookup, active-entity filtering, parameterized Bronze notebook execution, stateful Silver SCD Type 2 processing, and declarative Materialized Lake View graph refreshes.",
        image: {
          src: "/fabric-project-1/pipeline.png",
          alt: "Microsoft Fabric Data Factory pipeline pl_metadata_medallion_master showing Lookup_Active_Entities, ForEach_Entity with Run_Bronze_Ingest, Run_Silver_SCD2, and Refresh Materialized Lake View",
          title: "Fabric Data Factory: pl_metadata_medallion_master",
          caption:
            "End-to-end execution graph in Microsoft Fabric Data Factory: Lookup_Active_Entities → Filter (is_active == true) → ForEach_Entity (03_ingest_bronze) → Run_Silver_SCD2 (nb_03_silver_scd2) → Refresh materialized lake view.",
          width: 2322,
          height: 730,
        },
        steps: [
          {
            step: "1. Lookup_Active_Entities",
            activityType: "Lookup (Lakehouse Table Mode)",
            detail:
              "Reads all rows from meta.ingestion_config directly using Lakehouse Table mode.",
          },
          {
            step: "2. Filter",
            activityType: "Filter Activity",
            detail:
              "Evaluates `is_active == true` on the Lookup output array so disabled entities are skipped cleanly without T-SQL pushdown.",
          },
          {
            step: "3. ForEach_Entity → Run_Bronze_Ingest",
            activityType: "ForEach + Notebook (03_ingest_bronze)",
            detail:
              "Iterates over active entities and passes 7 runtime parameters (entity_name, source_path, target_table, load_type, primary_key, enable_cdf, batch_id) into notebook `03_ingest_bronze`.",
          },
          {
            step: "4. Run_Silver_SCD2",
            activityType: "Notebook (nb_03_silver_scd2)",
            detail:
              "Executes stateful PySpark SCD Type 2 logic against Bronze dimension tables with Change Data Feed & SHA-256 hash tracking.",
          },
          {
            step: "5. Refresh materialized lake view",
            activityType: "Materialized Lake View Refresh",
            detail:
              "Triggers Fabric's managed dependency DAG refresh across Silver MLVs and Gold analytics tables.",
          },
        ],
      },
      bronzeLayer: {
        notebookName: "03_ingest_bronze",
        intro:
          "Rather than relying on brittle schema inference, `03_ingest_bronze` enforces explicit PySpark `StructType` definitions for all 5 Contoso entities, enriches every row with ingestion lineage metadata, deduplicates composite keys, and persists ACID Delta tables with Change Data Feed enabled.",
        highlights: [
          "Explicit PySpark `StructType` schemas tailored for `orders`, `sales`, `location`, `agent`, and `agent_commissions` to prevent silent type drift.",
          "Composite-key deduplication prior to Delta write to guarantee deterministic `MERGE` behavior.",
          "Supports both `FULL` loads and `INCREMENTAL` Delta `MERGE` driven directly by `meta.ingestion_config.load_type`.",
          "Sets `delta.enableChangeDataFeed = true` on Bronze Delta tables and writes execution telemetry to `meta.pipeline_audit_log`.",
        ],
        technicalColumns: [
          { column: "_ingest_ts", description: "UTC timestamp capturing when the record entered the Bronze Lakehouse." },
          { column: "_batch_id", description: "Data Factory run ID linking every Bronze row to `meta.pipeline_audit_log`." },
          { column: "_source_file", description: "Exact OneLake file path captured via Spark input file metadata." },
        ],
      },
      silverLayer: {
        intro:
          "The Silver layer uses a hybrid architecture: declarative Materialized Lake Views handle joins, cleansing, and strict quality gates for high-volume sales facts, while PySpark handles stateful SCD Type 2 history for dimensions.",
        lineageImage: {
          src: "/fabric-project-1/mlv.png",
          alt: "Microsoft Fabric Manage Materialized Lake Views lineage DAG showing bronze orders, sales, location feeding silver sales_consolidated, silver sales_cleaned, gold fact_sales, gold agg_regional_performance, and gold agg_agent_commissions alongside silver dim_customer_scd2 and dim_agent_scd2",
          title: "RetailMedallionLH Materialized Lake Views Lineage",
          caption:
            "Managed lineage graph inside RetailMedallionLH: Bronze sources flow into declarative Silver MLVs (sales_consolidated → sales_cleaned) and combine with SCD Type 2 dimensions (dim_customer_scd2, dim_agent_scd2) to power Gold star-schema & aggregate MLVs.",
          width: 2706,
          height: 1406,
        },
        declarativeMlv: {
          title: "Declarative Materialized Lake Views & Data Quality Gates",
          views: ["silver.sales_consolidated", "silver.sales_cleaned"],
          description:
            "`silver.sales_consolidated` unifies `bronze.orders`, `bronze.sales`, and `bronze.location`, and `silver.sales_cleaned` enforces declarative `CHECK` constraints with Change Data Feed enabled before records ever reach Gold.",
          qualityRules: [
            {
              table: "silver.sales_cleaned",
              constraint: "Quantity > 0",
              action: "ON MISMATCH DROP",
              rationale: "Filters invalid zero or negative unit quantities without halting batch processing.",
            },
            {
              table: "silver.sales_cleaned",
              constraint: "Sales >= 0",
              action: "ON MISMATCH DROP",
              rationale: "Drops negative revenue anomalies before downstream financial aggregations.",
            },
            {
              table: "silver.sales_cleaned",
              constraint: "Customer_ID IS NOT NULL",
              action: "ON MISMATCH FAIL",
              rationale: "Hard-stops the pipeline if referential customer keys arrive missing.",
            },
            {
              table: "silver.sales_cleaned",
              constraint: "Order_ID IS NOT NULL",
              action: "ON MISMATCH FAIL",
              rationale: "Protects transactional grain integrity by failing on orphan order records.",
            },
          ],
        },
        statefulScd2: {
          title: "Stateful SCD Type 2 Engine in PySpark",
          notebookName: "nb_03_silver_scd2",
          targetTables: ["silver.dim_customer_scd2", "silver.dim_agent_scd2"],
          trackingColumns: ["surrogate_key", "effective_from", "effective_to", "is_current"],
          steps: [
            "Window deduplication (`ROW_NUMBER()`) partitioned by natural/composite business keys ordered by `_ingest_ts` descending.",
            "Deterministic SHA-256 `row_hash` computed across tracked Type 2 attributes to detect true attribute changes.",
            "Atomic `mergeKey` Delta `MERGE` pattern: emits both an update row (expiring the current active version by setting `effective_to` and `is_current = false`) and a `NULL` mergeKey insert row (opening the new active version with `is_current = true`) in a single ACID transaction.",
            "Validated end-to-end with a Day-2 `UPDATE` simulation verifying historical version preservation.",
          ],
        },
      },
      goldLayer: {
        intro:
          "Gold tables are modeled as declarative Materialized Lake Views inside `RetailMedallionLH`, automatically refreshed at the end of `pl_metadata_medallion_master` and consumed directly by Power BI without data duplication.",
        tables: [
          {
            name: "gold.fact_sales",
            role: "Central analytics fact table",
            grainOrJoin:
              "Joins `silver.sales_cleaned` with active/point-in-time dimension keys from `silver.dim_customer_scd2` and `silver.dim_agent_scd2`.",
          },
          {
            name: "gold.agg_agent_commissions",
            role: "Agent payout & commission mart",
            grainOrJoin:
              "Joins sales performance and agent commission schedules on the composite key `(Agent_ID, Product_Category)`.",
          },
          {
            name: "gold.agg_regional_performance",
            role: "Executive regional KPI rollup",
            grainOrJoin:
              "Aggregates revenue, volume, and customer cohorts across geographic regions from `fact_sales` and `dim_customer_scd2`.",
          },
        ],
        biIntegration:
          "Feeds a Power BI Direct Lake semantic model directly from OneLake Delta Parquet files—delivering in-memory VertiPaq query speed with zero Import refresh lag or DirectQuery translation overhead.",
      },
      engineeringIssues: [
        {
          id: "01",
          title: "Data Factory Lookup Disables T-SQL Query (Preview) on Direct Lakehouse Connections",
          symptom:
            "Attempting to push a `WHERE is_active = 1` SQL query inside the Data Factory `Lookup` activity failed because `T-SQL Query (Preview)` is disabled on direct Lakehouse connections.",
          rootCause:
            "Direct Lakehouse connector endpoints in Fabric Data Factory only expose table/file reads unless routed explicitly through the Lakehouse SQL Analytics Endpoint.",
          resolution:
            "Switched `Lookup_Active_Entities` to `Table` mode targeting `meta.ingestion_config`, followed immediately by a native Data Factory `Filter` activity (`is_active == true`)—keeping the pipeline purely Lakehouse-native (with SQL Analytics Endpoint documented as an alternative).",
        },
        {
          id: "02",
          title: "Parallel ForEach Spark Notebooks Triggered TooManyRequestsForCapacity (HTTP 430)",
          symptom:
            "Running all 5 entities concurrently inside `ForEach_Entity` caused intermittent notebook launch failures with HTTP 430 `TooManyRequestsForCapacity`.",
          rootCause:
            "Each parallel notebook activity spawned an independent Spark session simultaneously, exhausting available Fabric capacity vCores while idle interactive notebook sessions were also occupying slots.",
          resolution:
            "Stopped idle interactive notebook sessions to reclaim capacity and switched `ForEach_Entity` to `Sequential` execution (or Spark High Concurrency mode when sharing a single Spark session across notebooks).",
        },
        {
          id: "03",
          title: "Composite Key Cardinality Violation in agent_commissions During SCD2 MERGE",
          symptom:
            "Delta `MERGE` raised a cardinality violation (`Cannot perform Merge as multiple source rows matched and attempted to modify the same target row`) when processing `agent_commissions`.",
          rootCause:
            "Commission rates in `agent_commissions` are uniquely keyed by the composite `(Agent_ID, Product_Category)` rather than `Agent_ID` alone, and duplicate source rows existed per key.",
          resolution:
            "Updated key definitions to `(Agent_ID, Product_Category)` and enforced `ROW_NUMBER()` window deduplication over the composite key before executing the atomic `mergeKey` SCD2 `MERGE`.",
        },
      ],
    },
  },
  {
    title: "CDC-Based Retail Data Pipeline with Agentic PostgreSQL and Databricks",
    desc: "Ingested Change Data Capture (CDC) data from an Agentic PostgreSQL source into the Bronze schema on Databricks Lakehouse. Transformed data into Silver entity and One Big Table (OBT) tables using DBT incremental mode. Modeled a Gold-layer Star Schema with fact and dimension tables, orchestrating the full Bronze-Silver-Gold flow with Apache Airflow.",
    metric: "Bronze-Silver-Gold Medallion Flow with Incremental DBT & Airflow",
    tags: [
      "Databricks",
      "Delta Lake",
      "DBT",
      "Change Data Capture (CDC)",
      "Agentic PostgreSQL",
      "Metadata Pipeline",
      "Apache Airflow",
      "Star Schema",
    ],
    github: "https://github.com/SUBHANGI-DHASMANA/lakehouse-dbt",
    pipeline: [
      "Agentic PostgreSQL (CDC)",
      "Databricks Bronze Lakehouse",
      "DBT Incremental Silver (OBT)",
      "Gold Star Schema (Fact/Dims)",
      "Apache Airflow Orchestration",
    ],
    featured: true,
  },
  {
    title: "AI Agent-Powered Customer Service Chatbot with Databricks RAG",
    desc: "Built an autonomous Agentic AI chatbot on Databricks using Retrieval-Augmented Generation (RAG). Integrated Databricks-Qwen3-Next-80B-A3B-Instruct LLM, Vector Search, Delta Lake, and Unity Catalog to consolidate 500+ PDFs and CSVs into an enterprise knowledge base. Deployed as a Model Serving endpoint with chat UI, custom SQL UDFs for tool-calling, and MLflow for trace logging.",
    metric: "500+ PDFs & CSVs Consolidated | Model Serving with MLflow Tracing",
    tags: [
      "Databricks",
      "RAG",
      "LLMs",
      "Vector Search",
      "Delta Lake",
      "Unity Catalog",
      "MLflow",
      "AI Agent",
      "SQL UDFs",
      "Qwen3-Next-80B",
    ],
    github: "https://github.com/SUBHANGI-DHASMANA/customer-service-e2e-agentic-solution",
    pipeline: [
      "500+ PDFs & CSVs Ingest",
      "Delta Lake & Unity Catalog",
      "Databricks Vector Search",
      "Qwen3 LLM + SQL Tool-Calling",
      "Model Serving & MLflow Trace",
    ],
    featured: true,
  },
  {
    title: "FinPulse: Retail Demand Intelligence & Markdown Optimizer",
    desc: "Engineered an automated demand intelligence pipeline on Google Cloud to accelerate transaction data ingestion and SKU risk clustering. Integrated a Gemini LLM natural language interface to simulate markdown scenarios and optimize warehouse inventory scheduling.",
    metric: "22x Processing Speedup",
    tags: ["GCP", "NVIDIA RAPIDS (cuDF/cuML)", "BigQuery", "Scikit-Learn K-Means", "Gemini API"],
    github: "https://github.com/SUBHANGI-DHASMANA/FinPulse",
    pipeline: [
      "Transaction Data",
      "cuDF / RAPIDS Acceleration",
      "BigQuery Warehouse",
      "SKU Risk Clustering",
      "Gemini Interface",
    ],
  },
  {
    title: "Realtime ClickStream Lakehouse",
    desc: "Engineered a Spark Declarative Pipeline (Lakeflow) on Databricks to process real-time clickstreams. Automated sessionization rules, applied data quality pipelines to remove bot traffic, and constructed gold delta tables for dynamic pricing models.",
    metric: "100K+ Events/Min Raw Stream",
    tags: [
      "Databricks Lakeflow",
      "Apache Spark",
      "Delta Lake",
      "Data Quality Rules",
      "Sessionization Engine",
    ],
    github: "https://github.com/SUBHANGI-DHASMANA/ClickStream-Lakehouse",
    pipeline: [
      "Raw Click Event Stream",
      "Spark Stream Ingest",
      "Sessionization Rules",
      "Bot Filter (Quality Gate)",
      "Materialized Gold Tables",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

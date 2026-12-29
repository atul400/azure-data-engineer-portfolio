export const skillCategories = [
  {
    id: 'azure',
    title: 'Microsoft Azure',
    subtitle: 'Cloud ingestion, storage, orchestration & security',
    accent: 'azure',
    skills: [
      'Azure Data Factory',
      'Azure Databricks',
      'ADLS Gen2',
      'Azure Blob Storage',
      'Azure SQL Database',
      'Azure Key Vault',
      'Self-Hosted Integration Runtime',
      'Azure DevOps',
    ],
  },
  {
    id: 'big-data',
    title: 'Big Data',
    subtitle: 'Distributed processing & lakehouse engineering',
    accent: 'cyan',
    skills: [
      'Apache Spark',
      'PySpark',
      'Spark SQL',
      'Delta Lake',
      'Medallion Architecture',
      'Batch Processing',
      'Incremental Loading',
      'Data Transformation',
      'Data Modelling',
      'Data Quality',
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Languages, scripting & API data integration',
    accent: 'sky',
    skills: ['Python', 'SQL', 'Bash', 'REST APIs', 'JSON'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational modeling & performance tuning',
    accent: 'teal',
    skills: [
      'SQL Server',
      'MySQL',
      'Azure SQL',
      'Query Optimization',
      'Schema Design',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps',
    subtitle: 'Delivery automation, collaboration & reliability',
    accent: 'indigo',
    skills: [
      'Git',
      'Azure DevOps',
      'CI/CD',
      'Agile/Scrum',
      'Monitoring',
      'Troubleshooting',
    ],
  },
  {
    id: 'concepts',
    title: 'Data Engineering Concepts',
    subtitle: 'Core production pipeline design patterns',
    accent: 'emerald',
    skills: [
      'ETL/ELT',
      'Full and Incremental Loads',
      'Watermark-Based Loading',
      'CDC Fundamentals',
      'Deduplication',
      'Data Reconciliation',
      'Error Handling',
      'Retry Mechanisms',
      'Idempotent Pipelines',
      'Data Validation',
    ],
  },
]

export const workflowSteps = [
  {
    step: '01',
    title: 'Requirement Analysis',
    description:
      'Align with business analysts and stakeholders on KPIs, SLAs, freshness expectations, and compliance constraints.',
  },
  {
    step: '02',
    title: 'Source System Assessment',
    description:
      'Inspect relational schemas, APIs, flat files, volumes, keys, and change-capture behavior across source systems.',
  },
  {
    step: '03',
    title: 'Data Ingestion',
    description:
      'Build metadata-driven, parameterized Azure Data Factory pipelines using SHIR or linked services for secure extraction.',
  },
  {
    step: '04',
    title: 'Raw Data Storage',
    description:
      'Land immutable raw datasets into ADLS Gen2 Bronze zones organized by source, entity, and ingestion partition.',
  },
  {
    step: '05',
    title: 'Data Transformation',
    description:
      'Cleanse, standardize, deduplicate, and enrich datasets using scalable PySpark and Spark SQL jobs on Databricks.',
  },
  {
    step: '06',
    title: 'Data Quality Validation',
    description:
      'Enforce schema, null, duplicate, and business-rule checks while routing invalid records to quarantine storage.',
  },
  {
    step: '07',
    title: 'Delta Lake Processing',
    description:
      'Apply ACID upserts, incremental merges, schema management, and optimized layouts across Silver Delta tables.',
  },
  {
    step: '08',
    title: 'Business Data Modelling',
    description:
      'Curate analytics-ready Gold datasets designed for consistent reporting, reconciliation, and downstream consumption.',
  },
  {
    step: '09',
    title: 'Pipeline Monitoring',
    description:
      'Configure retries, alerts, run-log auditing, and troubleshooting workflows to ensure reliable operational visibility.',
  },
  {
    step: '10',
    title: 'Production Deployment',
    description:
      'Promote tested pipelines and notebooks through Git and Azure DevOps CI/CD following UAT sign-off.',
  },
]

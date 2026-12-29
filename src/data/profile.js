export const profile = {
  name: 'Atul Suryavanshi',
  initials: 'AS',
  role: 'Azure Data Engineer',
  headline: "Hi, I'm Atul Suryavanshi.",
  titleLine: 'Azure Data Engineer | Azure Databricks | PySpark | Azure Data Factory',
  footerTagline: 'Azure Data Engineer | Cloud Data Engineering | Databricks',
  email: 'atul20498@gmail.com',
  phone: '+91-7219418174',
  phoneHref: 'tel:+917219418174',
  location: 'Mumbai, India',
  linkedin: 'https://linkedin.com/in/atulsuryavanshi',
  // Replace this placeholder with your actual GitHub profile URL when available.
  github: 'https://github.com/atul400',
  githubPlaceholder: 'https://github.com/your-github-username',
  experienceYears: '4+ Years',
  currentCompany: 'Kiya.ai',
  currentPosition: 'Data Engineer',
  employmentDuration: 'June 2022 – Present',
  resumePath: '/resume.pdf',
  heroDescription: [
    'I am an Azure Data Engineer with 4+ years of experience designing and developing scalable cloud-based data engineering solutions. I specialize in building production-grade ETL/ELT pipelines using Azure Data Factory, Azure Databricks, PySpark, Delta Lake, and Azure Data Lake Storage Gen2.',
    'My experience includes banking and financial services data platforms, data integration, pipeline optimization, data quality, and secure cloud data processing.',
  ],
  heroBadges: [
    '4+ Years Experience',
    'Azure Data Engineering',
    'Banking & Financial Services',
    'Databricks & PySpark',
    'Cloud Data Platforms',
  ],
  aboutParagraphs: [
    'I am an Azure Data Engineer with 4+ years of experience building and maintaining production-grade data pipelines and cloud-based data platforms.',
    'Currently working at Kiya.ai, I have experience working on banking and insurance data engineering solutions, integrating data from multiple source systems into Azure Data Lake Storage Gen2.',
    'My technical expertise includes Azure Data Factory, Azure Databricks, PySpark, SQL, Python, Delta Lake, and Medallion Architecture.',
    'I enjoy solving complex data engineering challenges, improving pipeline performance, implementing reusable ingestion frameworks, and building secure and reliable data platforms.',
    'I am continuously expanding my expertise in cloud data engineering and modern lakehouse technologies while exploring international career opportunities in Europe.',
  ],
  aboutCards: [
    {
      value: '4+ Years',
      label: 'Professional Experience',
      detail: 'Production cloud data pipelines & enterprise platforms',
      icon: 'briefcase',
    },
    {
      value: 'Azure',
      label: 'Cloud Data Engineering',
      detail: 'ADF, ADLS Gen2, Key Vault, SHIR & Azure DevOps',
      icon: 'cloud',
    },
    {
      value: 'Banking',
      label: 'Financial Services',
      detail: 'Customer, account, transaction, policy & claims data',
      icon: 'landmark',
    },
    {
      value: 'Databricks',
      label: 'Big Data Processing',
      detail: 'PySpark, Spark SQL, Delta Lake & Medallion layers',
      icon: 'layers',
    },
  ],
  experience: [
    {
      company: 'Kiya.ai',
      position: 'Data Engineer',
      location: 'Mumbai, India',
      duration: 'June 2022 – Present',
      domain: 'Banking & Insurance Data Platforms',
      responsibilities: [
        'Developed and maintained Azure Data Factory pipelines to ingest customer profile, account, and transaction data from flat files, relational databases, and REST APIs into ADLS Gen2.',
        'Implemented Medallion Architecture using Delta Lake to manage raw, cleansed, and business-ready datasets.',
        'Developed PySpark notebooks in Azure Databricks for cleansing, validation, deduplication, and transformation.',
        'Implemented metadata-driven and parameterized ADF ingestion frameworks.',
        'Configured SHIR for secure connectivity between on-premises banking databases and Azure Data Factory.',
        'Collaborated with business analysts, QA teams, and source-system teams.',
        'Participated in UAT validation and investigated data mismatches.',
      ],
      achievements: [
        {
          metric: '~35%',
          title: 'Faster Pipeline Execution',
          detail: 'Approximately 35% improvement in pipeline execution time.',
        },
        {
          metric: '~40%',
          title: 'Lower Maintenance Overhead',
          detail: 'Approximately 40% reduction in insurance pipeline maintenance overhead.',
        },
        {
          metric: '~20%',
          title: 'Compute Cost Reduction',
          detail: 'Approximately 20% reduction in cloud compute costs.',
        },
      ],
    },
  ],
  education: [
    {
      degree: 'PG Diploma in Advanced Computing',
      institution: 'C-DAC, Mumbai',
      scoreLabel: 'GPA / Percentage',
      score: '69.50%',
      focus: 'Software Engineering, Databases, Distributed Computing & Data Systems',
    },
    {
      degree: 'Bachelor of Engineering in Mechanical Engineering',
      institution: 'Shivaji University',
      scoreLabel: 'GPA / Percentage',
      score: '80.19%',
      focus: 'Engineering Fundamentals, Analytical Problem Solving & Systems Design',
    },
  ],
  achievements: [
    {
      title: 'Startup Mahakumbh 2024 Representative',
      category: 'National Enterprise Showcase',
      year: '2024',
      description:
        'Represented enterprise technology solutions and showcased data and VR solutions to senior government officials, including former Railway Minister Shri Piyush Goyal.',
      highlights: [
        'Enterprise Data Solutions',
        'VR Technology Demonstration',
        'Senior Government Engagement',
      ],
    },
  ],
  europeOpportunities: {
    heading: 'Open to International Opportunities',
    description:
      'I am interested in contributing to modern cloud data engineering teams and enterprise data platform initiatives across Europe.',
    targetCountries: [
      { name: 'Germany', code: 'DE', note: 'Primary Focus' },
      { name: 'Netherlands', code: 'NL', note: 'Primary Focus' },
      { name: 'Ireland', code: 'IE', note: 'Open to Explore' },
      { name: 'Sweden', code: 'SE', note: 'Open to Explore' },
      { name: 'Denmark', code: 'DK', note: 'Open to Explore' },
    ],
    focusSkills: [
      'Azure Data Factory',
      'Azure Databricks',
      'PySpark',
      'SQL',
      'Delta Lake',
      'Cloud Data Architecture',
    ],
  },
  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
  // Optional: configure a Formspree/Web3Forms endpoint via Vite env vars in .env
  // e.g. VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxx
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
}

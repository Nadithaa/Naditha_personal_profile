import { ProfileConfig } from '../types';

export const portfolioConfig: ProfileConfig = {
  name: "Naditha Gallella",
  roleTitle: "Cloud, DevOps and Systems Infrastructure Engineer",
  location: "San Francisco, CA (Open to Worldwide Remote)",
  availability: "Available for Senior Infrastructure and DevOps Roles",
  email: "naditha100@gmail.com",
  github: "https://github.com/Nadithaa",
  linkedin: "https://linkedin.com/in/naditha-gallella",
  youtube: "https://youtube.com/@ITCrow-h6h",
  youtubeHandle: "@ITCrow-h6h",
  youtubeChannel: {
    channelName: "IT Crow",
    handle: "@ITCrow-h6h",
    channelId: "UCbMiQZta4IASXhD0l5ZF-kA",
    uploadsPlaylistId: "UUbMiQZta4IASXhD0l5ZF-kA",
    channelUrl: "https://www.youtube.com/@ITCrow-h6h",
    avatarUrl: "https://yt3.googleusercontent.com/Sd5bepDrBd7V08nzNy3eXksHPOmlHux4LxrTVYZ4czjPI7-XvQFJfTtm2Bf_BfmWhk2vurW_AOg=s900-c-k-c0x00ffffff-no-rj",
    tagline: "Breaking down AWS infrastructure, security, and cloud networking concepts into clear, step-by-step demonstrations.",
    videos: [
      {
        id: "ThEBIl5HLrU",
        title: "AWS S3 Tutorial | How to Configure S3 Storage and S3 Life cycle policies ( Step-by-Step Guide )",
        thumbnail: "https://i.ytimg.com/vi/ThEBIl5HLrU/hqdefault.jpg"
      },
      {
        id: "53_Uf-wk8T4",
        title: "AWS EC2 Tutorial for Beginners: Launch Your First Instance",
        thumbnail: "https://i.ytimg.com/vi/53_Uf-wk8T4/hqdefault.jpg"
      },
      {
        id: "pbgkz5Ls8kQ",
        title: "AWS Regions & Availability Zones Explained! (Cloud Basics for Beginners)",
        thumbnail: "https://i.ytimg.com/vi/pbgkz5Ls8kQ/hqdefault.jpg"
      },
      {
        id: "H57nsKBQPV4",
        title: "AWS WAF Tutorial | How to Configure Web Application Firewall Step-by-Step",
        thumbnail: "https://i.ytimg.com/vi/H57nsKBQPV4/hqdefault.jpg"
      },
      {
        id: "RHbhm5bj2h8",
        title: "Stop Confusing Security Groups & NACLs in AWS! Full Configuration & Demo",
        thumbnail: "https://i.ytimg.com/vi/RHbhm5bj2h8/hqdefault.jpg"
      },
      {
        id: "qc0XLGZkF6o",
        title: "How to Read AWS IAM Policies (Allow vs. Deny Explained!)",
        thumbnail: "https://i.ytimg.com/vi/qc0XLGZkF6o/hqdefault.jpg"
      },
      {
        id: "QMcqZ_vIXfE",
        title: "Which AWS Tool Should I Use? Console, CLI, or SDK Explained",
        thumbnail: "https://i.ytimg.com/vi/QMcqZ_vIXfE/hqdefault.jpg"
      }
    ]
  },

  heroHeadline: "I engineer resilient cloud systems, secure networks, and hardware",
  heroSubheadline: "Hands-on systems engineer passionate about infrastructure reliability. I bridge physical computer hardware, Hyper-V virtualization, and network firewalls with automated AWS cloud deployments.",
  ctaText: "Get in touch",

  about: {
    bioLead: "I am a systems and cloud engineer who builds and troubleshoots infrastructure from on-premises hardware to multi-cloud.",
    paragraphs: [
      "My engineering journey started on the physical layer—managing on-premises data center racks, cabling servers, and administering Windows Server, Active Directory, and Linux hosts. Today, that foundation drives how I manage enterprise infrastructure across AWS, Microsoft Azure, and Oracle Cloud while hardening SonicWall network perimeters, configuring NAT/access rules and VPN tunnels, and monitoring hybrid environments with PRTG.",
      "Rather than treating the cloud as an abstract black box, I approach every workload with a clear understanding of what runs underneath—DNS resolution, firewall rule paths, Domain Controllers, GPO enforcement, and Kubernetes pod health. Whether I am onboarding new log sources into Rapid7 or AlienVault OSSIM SIEM for SOC 2 readiness, configuring Entra ID SSO, or maintaining versioned Confluence runbooks, I build systems that stay observable, documented, and dependable."
    ],
    highlights: [
      {
        title: "Multi-Cloud & On-Prem Operations",
        description: "Day-to-day administration across AWS, Azure, and Oracle Cloud alongside on-premises data centers, Linux servers, and Windows Hyper-V clusters."
      },
      {
        title: "Security, SIEM & Identity",
        description: "Hands-on SonicWall firewalls (NAT/access rules, VPN tunnels), AWS Security Hub, Entra ID & SSO, Rapid7 & AlienVault OSSIM SIEM, and SOC 2 best practices."
      },
      {
        title: "Monitoring, K8s & Documentation",
        description: "Proactive PRTG network monitoring for on-prem and cloud devices, Kubernetes pod management, and versioned Confluence runbooks built for audits."
      }
    ],
    homelabSpecs: [
      {
        label: "Cloud & Containers",
        spec: "AWS (VPC, Security Hub, CloudFormation), Microsoft Azure, Oracle Cloud (OCI), Kubernetes Pods, Docker, Terraform"
      },
      {
        label: "Systems, Identity & Data Center",
        spec: "Windows Server (AD DS, Domain Controllers, GPO), Linux Administration, Hyper-V (150+ VMs), On-Prem Data Center Mgmt"
      },
      {
        label: "Firewalls, SIEM & Compliance",
        spec: "SonicWall Firewalls (NAT, Access Rules, VPN), Rapid7 SIEM, AlienVault OSSIM, Entra ID & SSO, DNS, SOC 2 Best Practices"
      },
      {
        label: "Monitoring, Docs & Ops Tooling",
        spec: "PRTG Network Monitoring (On-Prem & Cloud), Confluence Documentation & Versioning, PowerShell, Linux CLI, Jira, SharePoint"
      }
    ]
  },

  certifications: [
    {
      id: "aws-ai-practitioner",
      title: "AWS Certified AI Practitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "October 2026",
      badgeImage: "./badges/aws-ai-practitioner.png",
      accentColor: "#FF9900"
    },
    {
      id: "azure-ai-fundamentals",
      title: "Microsoft Certified: Azure AI Fundamentals",
      issuer: "Microsoft",
      date: "February 2023",
      badgeImage: "./badges/azure-ai-fundamentals.png",
      accentColor: "#00A4EF"
    },
    {
      id: "aws-solutions-architect-associate",
      title: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services (AWS)",
      date: "April 2021",
      badgeImage: "./badges/aws-saa.png",
      accentColor: "#00f0ff"
    }
  ],

  // Core Philosophy Tagline Reveal text
  taglineRevealLines: [
    "Systems and cloud engineer focused on dependable infrastructure, practical security, and clean automation across on-prem and multi-cloud environments."
  ],

  // 4-Column "Core Expertise & Tech Stack" Grid
  expertiseStack: [
    {
      category: "CLOUD & CONTAINERS",
      headline: "Multi-Cloud & Kubernetes",
      items: [
        "AWS (VPC, Security Hub, CloudFormation)",
        "Microsoft Azure",
        "Oracle Cloud (OCI)",
        "Kubernetes Pod Management",
        "Docker",
        "Terraform"
      ]
    },
    {
      category: "SYSTEMS & DATA CENTER",
      headline: "Enterprise Compute & OS",
      items: [
        "Windows Server (AD DS, DC, GPO)",
        "Linux System Administration",
        "Windows Hyper-V (150+ VMs)",
        "On-Prem Data Center Management"
      ]
    },
    {
      category: "SECURITY, SIEM & IDENTITY",
      headline: "Firewalls, SIEM & Compliance",
      items: [
        "SonicWall Firewalls (NAT, Access, VPN)",
        "Rapid7 & AlienVault OSSIM SIEM",
        "AWS Security Hub",
        "Microsoft Entra ID & SSO",
        "SOC 2 Best Practices"
      ]
    },
    {
      category: "MONITORING & NETOPS",
      headline: "Observability, DNS & Docs",
      items: [
        "PRTG Network Monitoring",
        "Networking & DNS (Internal / External)",
        "Confluence Documentation & Versioning",
        "PowerShell & Linux CLI",
        "Jira & SharePoint"
      ]
    }
  ],

  // Realistic, interview-defensible metrics
  metrics: [
    {
      label: "Managed VMs",
      value: "150+",
      subtext: "Windows & Linux production servers"
    },
    {
      label: "Cloud Platforms",
      value: "3 Clouds",
      subtext: "AWS, Microsoft Azure & Oracle Cloud"
    },
    {
      label: "Certifications",
      value: "3 Active",
      subtext: "AWS SAA, AWS AI & Azure AI"
    },
    {
      label: "Audit Standard",
      value: "SOC 2",
      subtext: "SIEM, GPO & Confluence controls"
    }
  ],

  domains: [
    {
      key: 'cloud',
      label: 'Cloud Computing',
      tagline: 'AWS architecture, VPC networking, and Azure / Oracle Cloud operations',
      iconName: 'Cloud',
      count: 2
    },
    {
      key: 'cicd',
      label: 'Containers and Ops',
      tagline: 'Kubernetes pod management, monitoring, and versioned Confluence documentation',
      iconName: 'Boxes',
      count: 2
    },
    {
      key: 'networking',
      label: 'Networking and Security',
      tagline: 'SonicWall NAT/access rules, VPNs, Rapid7/OSSIM SIEM, Security Hub & Entra SSO',
      iconName: 'ShieldCheck',
      count: 3
    },
    {
      key: 'virtualization',
      label: 'Systems and Monitoring',
      tagline: 'Windows AD/DC/GPO, Linux administration, Hyper-V, and PRTG monitoring',
      iconName: 'Server',
      count: 3
    },
    {
      key: 'hardware',
      label: 'Data Center and IoT',
      tagline: 'On-premises data center management and custom ESP32 rack telemetry',
      iconName: 'Cpu',
      count: 2
    }
  ],

  projects: [
    // 1. Cloud Computing
    {
      id: 'aws-architecture-networking',
      title: 'AWS Architecture Design, VPC Networking & Troubleshooting',
      subtitle: 'Designing multi-AZ VPC topologies, routing paths, and secure cloud connectivity',
      domain: 'cloud',
      role: 'Cloud & Infrastructure Engineer',
      summary: 'I designed and configured AWS architectures covering VPC segmentation, public and private subnets, route tables, NAT and Internet Gateways, Security Groups, NACLs, and DNS. When connectivity or latency issues occurred, I traced packet paths end-to-end across routing, firewall rules, and hybrid links.',
      architectureDetails: [
        'Designed segmented VPC layouts with public/private subnets, route tables, Internet Gateways, and NAT Gateways',
        'Enforced least-privilege traffic control by separating stateful Security Groups from stateless subnet NACLs',
        'Configured internal/external DNS records and troubleshooted name resolution and routing issues using VPC Flow Logs',
        'Supported site-to-site VPN integration between AWS VPCs and on-premises SonicWall firewalls'
      ],
      metrics: [
        { label: 'Core Platform', value: 'AWS VPC' },
        { label: 'Design Model', value: 'Multi-AZ' },
        { label: 'Cert Backed', value: 'AWS SAA' }
      ],
      techStack: ['AWS VPC', 'EC2', 'Route Tables', 'NAT Gateway', 'Security Groups', 'DNS / Route 53'],
      codeSnippet: {
        filename: 'vpc_troubleshoot.sh',
        language: 'bash',
        code: `# Verify subnet route tables & Security Group rules during connectivity checks
aws ec2 describe-route-tables --filters "Name=vpc-id,Values=vpc-xxxxxxxx" \\
  --query "RouteTables[].{ID:RouteTableId,Routes:Routes[].DestinationCidrBlock}"
aws ec2 describe-security-groups --group-ids sg-xxxxxxxx \\
  --query "SecurityGroups[].IpPermissions[].{Port:FromPort,Proto:IpProtocol}"
dig +short app.internal.example.com`
      }
    },
    {
      id: 'multi-cloud-infra-mgmt',
      title: 'Multi-Cloud Infrastructure Management: AWS, Azure & Oracle Cloud',
      subtitle: 'Centralized compute, storage, networking, and IAM administration across three cloud providers',
      domain: 'cloud',
      role: 'Cloud Systems Administrator',
      summary: 'I manage and maintain production services and infrastructure across AWS, Microsoft Azure, and Oracle Cloud Infrastructure (OCI). My responsibilities cover provisioning compute and storage, managing virtual networks and access controls, monitoring resource health, and keeping environments organized and documented.',
      architectureDetails: [
        'Administered compute instances, virtual networks, storage buckets, and IAM roles across AWS, Azure, and OCI',
        'Maintained consistent resource tagging, lifecycle hygiene, and security baselines across cloud accounts',
        'Handled day-to-day provisioning, patching coordination, quota management, and incident troubleshooting',
        'Standardized operational procedures across all three cloud consoles for repeatable team handoffs'
      ],
      metrics: [
        { label: 'Cloud Providers', value: '3 Clouds' },
        { label: 'Scope', value: 'AWS / Azure / OCI' },
        { label: 'Operations', value: 'Day-to-Day' }
      ],
      techStack: ['AWS', 'Microsoft Azure', 'Oracle Cloud (OCI)', 'IAM', 'CloudFormation', 'Terraform']
    },

    // 2. Containers and Ops
    {
      id: 'kubernetes-pod-monitoring',
      title: 'Kubernetes Pod Management & Workload Monitoring',
      subtitle: 'Operating healthy containerized workloads with proactive diagnostics and rollouts',
      domain: 'cicd',
      role: 'Infrastructure & Container Engineer',
      summary: 'I manage and monitor Kubernetes pods and supporting containerized services in production. I inspect pod health, restart counts, logs, and resource utilization to resolve CrashLoopBackOff, ImagePullBackOff, and networking issues quickly while supporting predictable updates.',
      architectureDetails: [
        'Monitored pod status, readiness/liveness probes, container restarts, and CPU/memory consumption',
        'Diagnosed failing pods using kubectl logs, describe events, exec sessions, and service endpoint checks',
        'Managed ConfigMaps, Secrets, Services, and rolling Deployment updates with safe rollback procedures',
        'Coordinated Docker container image maintenance and escalated application-level errors with clear log evidence'
      ],
      metrics: [
        { label: 'Platform', value: 'Kubernetes' },
        { label: 'Focus', value: 'Pod Health' },
        { label: 'Tooling', value: 'kubectl / Docker' }
      ],
      techStack: ['Kubernetes', 'Docker', 'kubectl', 'Linux', 'YAML Manifests', 'Monitoring'],
      codeSnippet: {
        filename: 'pod_diagnostics.sh',
        language: 'bash',
        code: `# Standard Kubernetes pod triage workflow
kubectl get pods -A --field-selector=status.phase!=Running
kubectl describe pod <pod-name> -n <namespace>
kubectl logs <pod-name> -n <namespace> --previous --tail=100
kubectl top pods -n <namespace> --sort-by=memory`
      }
    },
    {
      id: 'confluence-soc2-docs',
      title: 'Confluence Documentation, Versioning & SOC 2 Governance',
      subtitle: 'Audit-ready runbooks, change tracking, and structured knowledge management',
      domain: 'cicd',
      role: 'Systems & Compliance Engineer',
      summary: 'I maintain structured technical documentation in Confluence with strict versioning for infrastructure diagrams, SOPs, firewall changes, and incident runbooks. All documentation follows SOC 2 audit best practices so access reviews, operational changes, and recovery steps remain traceable and verifiable.',
      architectureDetails: [
        'Authored and versioned SOPs, architecture diagrams, onboarding checklists, and server inventories in Confluence',
        'Tracked infrastructure updates with clear change rationale, timestamps, approvers, and rollback instructions',
        'Organized evidence artifacts supporting SOC 2 Trust Services Criteria (access control, change management, monitoring)',
        'Standardized templates so engineers can resolve incidents consistently and pass recurring compliance audits'
      ],
      metrics: [
        { label: 'Knowledge Base', value: 'Confluence' },
        { label: 'Audit Framework', value: 'SOC 2' },
        { label: 'Control Model', value: 'Versioned' }
      ],
      techStack: ['Confluence', 'Jira', 'SharePoint', 'SOC 2', 'Change Control', 'Runbooks']
    },

    // 3. Networking and Security
    {
      id: 'sonicwall-firewall-vpn',
      title: 'SonicWall Firewalls, NAT/Access Rules, VPN Tunnels & DNS',
      subtitle: 'Perimeter rule engineering, encrypted site-to-site VPNs, and DNS administration',
      domain: 'networking',
      role: 'Network & Firewall Engineer',
      summary: 'I configure, maintain, and troubleshoot SonicWall firewalls protecting on-premises offices and cloud links. This includes designing explicit NAT policies, least-privilege Access Rules, site-to-site and remote-access VPN tunnels, and managing internal and external DNS records.',
      architectureDetails: [
        'Configured inbound/outbound Access Rules and NAT policies (port forwarding, 1:1 NAT, outbound SNAT) on SonicWall appliances',
        'Built and maintained site-to-site IPsec VPN tunnels and SSL-VPN access for remote offices and engineers',
        'Managed internal Active Directory DNS zones and external registrar records (A, CNAME, MX, TXT/SPF/DMARC)',
        'Troubleshot packet drops, asymmetric routing, MTU issues, and tunnel phase-1/phase-2 negotiations'
      ],
      metrics: [
        { label: 'Firewall Vendor', value: 'SonicWall' },
        { label: 'Policy Types', value: 'NAT + ACL' },
        { label: 'Connectivity', value: 'Site/SSL VPN' }
      ],
      techStack: ['SonicWall', 'NAT Rules', 'Access Rules', 'IPsec / SSL VPN', 'DNS', 'TCP/IP'],
      codeSnippet: {
        filename: 'dns_vpn_checks.sh',
        language: 'bash',
        code: `# Verify DNS propagation and trace path across VPN tunnel
nslookup portal.example.com 8.8.8.8
dig +short TXT _dmarc.example.com
traceroute -n 10.20.0.10
ping -c 4 -M do -s 1380 10.20.0.10  # Check VPN MTU without fragmentation`
      }
    },
    {
      id: 'siem-rapid7-ossim',
      title: 'SIEM Operations: Rapid7 & AlienVault OSSIM Log Onboarding',
      subtitle: 'Centralized security telemetry, new log source integration, and SOC 2 monitoring',
      domain: 'networking',
      role: 'Security & Infrastructure Engineer',
      summary: 'I manage and maintain both Rapid7 SIEM and AlienVault OSSIM environments to centralize visibility across servers, firewalls, and cloud platforms. I onboard new log sources, validate ingestion pipelines, maintain collector health, and investigate alerts in line with SOC 2 monitoring controls.',
      architectureDetails: [
        'Onboarded new log sources from SonicWall firewalls, Windows Domain Controllers, Linux hosts, and cloud audit logs',
        'Maintained SIEM collectors, agent health, disk retention, and parsing accuracy to prevent silent log gaps',
        'Reviewed security alerts, filtered benign service noise, and escalated suspicious authentication or rule-change events',
        'Supported SOC 2 audit evidence collection demonstrating continuous centralized logging and alert review'
      ],
      metrics: [
        { label: 'SIEM Platforms', value: '2 Systems' },
        { label: 'Core Tools', value: 'Rapid7 / OSSIM' },
        { label: 'Compliance', value: 'SOC 2' }
      ],
      techStack: ['Rapid7 SIEM', 'AlienVault OSSIM', 'Syslog', 'Windows Event Logs', 'SOC 2', 'Log Parsing']
    },
    {
      id: 'aws-security-hub-entra-sso',
      title: 'AWS Security Hub, Microsoft Entra ID & Enterprise SSO',
      subtitle: 'Unified cloud security posture management and identity-driven single sign-on',
      domain: 'networking',
      role: 'Cloud Security & IAM Engineer',
      summary: 'I configured AWS Security Hub to continuously evaluate cloud security posture against best-practice standards and administered Microsoft Entra ID (Azure AD) for user lifecycle management, group permissions, and SAML/OIDC Single Sign-On (SSO) integrations across business applications.',
      architectureDetails: [
        'Enabled and reviewed AWS Security Hub findings to identify misconfigured security groups, IAM policies, and public resources',
        'Configured Entra ID Enterprise Applications with SAML/OIDC SSO to centralize login and MFA enforcement',
        'Managed user onboarding/offboarding, role-based group assignments, and access review documentation',
        'Aligned cloud posture remediation and SSO controls with SOC 2 logical access requirements'
      ],
      metrics: [
        { label: 'Cloud Posture', value: 'Security Hub' },
        { label: 'Identity', value: 'Entra ID / SSO' },
        { label: 'Standard', value: 'Least Privilege' }
      ],
      techStack: ['AWS Security Hub', 'Microsoft Entra ID', 'Entra SSO', 'SAML / OIDC', 'MFA', 'SOC 2']
    },

    // 4. Systems and Monitoring
    {
      id: 'windows-ad-gpo',
      title: 'Windows Server, Active Directory, Domain Controllers & GPO',
      subtitle: 'Enterprise identity infrastructure, policy enforcement, and server administration',
      domain: 'virtualization',
      role: 'Windows Systems Administrator',
      summary: 'I administer Windows Server infrastructure centered on Active Directory Domain Services (AD DS), Domain Controllers, integrated DNS, and Group Policy Objects (GPO). My work enforces consistent security settings, password policies, user access, and desktop configurations across the organization.',
      architectureDetails: [
        'Managed Active Directory users, OUs, security groups, service accounts, and role-based permissions',
        'Maintained Domain Controller health, AD replication checks, FSMO roles awareness, and AD-integrated DNS',
        'Created, tested, and deployed GPO rules for password complexity, account lockout, firewall baselines, and drive mappings',
        'Troubleshot GPO inheritance, login issues, time sync (NTP), and Windows Server patching across production VMs'
      ],
      metrics: [
        { label: 'Core Directory', value: 'AD DS + DC' },
        { label: 'Policy Engine', value: 'GPO Rules' },
        { label: 'Environment', value: '150+ VMs' }
      ],
      techStack: ['Windows Server', 'Active Directory', 'Domain Controllers', 'GPO', 'AD DNS', 'PowerShell'],
      codeSnippet: {
        filename: 'ad_dc_health.ps1',
        language: 'powershell',
        code: `# Routine Active Directory & Domain Controller health check
dcdiag /q
repadmin /replsummary
Get-ADDomainController -Filter * | Select-Object Name, IPv4Address, Site, IsGlobalCatalog
gpresult /r /scope:computer  # Verify applied GPOs on an endpoint`
      }
    },
    {
      id: 'linux-hyperv-admin',
      title: 'Linux System Administration & Hyper-V Virtualization',
      subtitle: 'Hardening, patching, and operating production Linux and virtualized server fleets',
      domain: 'virtualization',
      role: 'Systems Administrator',
      summary: 'I handle day-to-day Linux server administration alongside Windows Hyper-V virtualization managing 150+ production VMs. Tasks include OS hardening, service management, storage maintenance, patching, resource monitoring, and resolving performance or availability incidents.',
      architectureDetails: [
        'Administered Linux servers covering user/SSH hardening, systemd services, package updates, disk space, and log analysis',
        'Operated Windows Hyper-V hosts and VM lifecycles including provisioning, snapshots, resource allocation, and failover awareness',
        'Executed routine maintenance, backups, and security updates with minimal impact on production services',
        'Automated repetitive health checks and administrative tasks using Bash and PowerShell scripts'
      ],
      metrics: [
        { label: 'Fleet Size', value: '150+ VMs' },
        { label: 'OS Platforms', value: 'Linux + Win' },
        { label: 'Hypervisor', value: 'Hyper-V' }
      ],
      techStack: ['Linux', 'Ubuntu / Debian', 'Windows Hyper-V', 'systemd', 'Bash', 'PowerShell']
    },
    {
      id: 'prtg-hybrid-monitoring',
      title: 'PRTG Network Monitoring Across On-Prem & Cloud',
      subtitle: 'Unified uptime, bandwidth, SNMP, and service alerting for hybrid infrastructure',
      domain: 'virtualization',
      role: 'Network & Monitoring Engineer',
      summary: 'I manage and maintain PRTG Network Monitor as the central visibility layer for both on-premises and cloud environments. I onboard new servers, firewalls, switches, and cloud endpoints, tune sensor thresholds to reduce alert fatigue, and maintain reliable escalation notifications.',
      architectureDetails: [
        'Configured new devices and sensors (Ping, SNMP, WMI, HTTP/HTTPS, DNS, bandwidth, disk space, SSL cert expiry)',
        'Monitored hybrid targets spanning on-premises data center gear, SonicWall firewalls, VPN tunnels, and cloud VMs',
        'Maintained PRTG core/probe server health, sensor dependencies, and threshold tuning to minimize false-positive alerts',
        'Set up notification templates so outages and capacity warnings reach the operations team promptly'
      ],
      metrics: [
        { label: 'Monitoring Tool', value: 'PRTG' },
        { label: 'Coverage', value: 'On-Prem + Cloud' },
        { label: 'Alerting', value: 'Proactive' }
      ],
      techStack: ['PRTG', 'SNMP', 'WMI', 'ICMP / HTTP Sensors', 'On-Prem', 'Cloud Monitoring']
    },

    // 5. Data Center and IoT
    {
      id: 'onprem-datacenter-mgmt',
      title: 'On-Premises Data Center & Physical Infrastructure Management',
      subtitle: 'Hands-on server room operations, cabling, hardware health, and maintenance',
      domain: 'hardware',
      role: 'Data Center & Systems Engineer',
      summary: 'I oversee day-to-day operations in the on-premises data center—from physical rack layout, structured cabling, and hardware swaps to server health monitoring, environmental checks, and coordinating safely with cloud and network dependencies.',
      architectureDetails: [
        'Managed physical servers, switches, firewalls, rack organization, structured Ethernet cabling, and port labeling',
        'Tracked hardware health (RAID/disks, PSUs, NICs, firmware) and coordinated component replacements and maintenance windows',
        'Maintained accurate rack inventory, IP addressing maps, and power/UPS documentation in Confluence',
        'Integrated on-premises physical assets into PRTG monitoring and SIEM log collection pipelines'
      ],
      metrics: [
        { label: 'Environment', value: 'On-Prem DC' },
        { label: 'Scope', value: 'Physical + Net' },
        { label: 'Docs', value: 'Confluence' }
      ],
      techStack: ['Data Center Ops', 'Rack & Cabling', 'Server Hardware', 'RAID / UPS', 'Switch Ports', 'Inventory Docs']
    },
    {
      id: 'esp32-environmental-sensor',
      title: 'Custom ESP32 Server Rack Telemetry & Sensor Lab',
      subtitle: 'Personal hardware lab monitoring rack temperature, humidity, and MQTT telemetry',
      domain: 'hardware',
      role: 'Hardware & IoT Builder (Lab Project)',
      summary: 'As a hands-on personal lab project, I designed and assembled an ESP32 microcontroller sensor node to monitor server rack ambient temperature and humidity. It connects over Wi-Fi and publishes telemetry readings via MQTT for dashboarding and threshold alerts.',
      architectureDetails: [
        'Wired and prototyped ESP32 microcontroller circuits with I2C temperature/humidity sensors (BME280)',
        'Wrote C++ firmware managing Wi-Fi reconnection, periodic sensor sampling, and MQTT payload publishing',
        'Used the project to strengthen practical understanding of hardware-to-cloud data flow and alerting',
        'Documented board revisions, schematics, and sensor testing notes on my engineering blog and YouTube lab'
      ],
      metrics: [
        { label: 'Platform', value: 'ESP32' },
        { label: 'Protocol', value: 'MQTT' },
        { label: 'Type', value: 'Hardware Lab' }
      ],
      techStack: ['ESP32', 'C++', 'KiCad', 'MQTT', 'I2C Sensors', 'Hardware Prototyping'],
      codeSnippet: {
        filename: 'telemetry_node.cpp',
        language: 'cpp',
        code: `void publishTelemetry(float temp, float humidity) {
  char payload[128];
  snprintf(payload, sizeof(payload),
    "{\\"rack_id\\":\\"RACK_01\\",\\"temp\\":%.2f,\\"humidity\\":%.2f}",
    temp, humidity);
  mqttClient.publish("telemetry/server_room/rack01", payload);
}`
      }
    }
  ],

  processes: [
    {
      number: "01",
      title: "Audit and Blueprint",
      description: "I begin by mapping infrastructure dependencies, identifying single points of failure, and documenting network boundaries before writing code.",
      tactics: [
        "Infrastructure mapping and dependency graphing",
        "Security boundary and attack surface assessment",
        "Disaster recovery gap analysis and RPO definition"
      ]
    },
    {
      number: "02",
      title: "Automate and Validate",
      description: "I codify servers, networks, and delivery pipelines into repeatable Infrastructure as Code with thorough validation in isolated staging environments.",
      tactics: [
        "Terraform and OpenTofu modular configuration",
        "Docker containerization with multi-stage builds",
        "Zero-downtime staging tests and dry-run drills"
      ]
    },
    {
      number: "03",
      title: "Harden and Continuously Monitor",
      description: "I enforce zero-trust network segmentation, immutable backup retention, and comprehensive metrics telemetry with automated alerting.",
      tactics: [
        "Stateful firewall rules and WireGuard mesh links",
        "Automated backup drills and immutable repository flags",
        "Prometheus and Grafana telemetry monitoring"
      ]
    }
  ],

  blogPosts: [
    {
      id: "zero-downtime-aws-migration",
      volume: "VOL. 01",
      tapeLabel: "AWS-MIG-26",
      title: "Zero-Downtime Migration: Moving 42 Production Workloads to AWS",
      subtitle: "How we executed live cutovers without a minute of SLA penalty using WireGuard mesh, CloudFormation, and dual Aurora replicas.",
      date: "JAN 2026",
      year: 2026,
      readTime: "8 min read",
      category: "Cloud & IaC",
      color: "#00f0ff",
      summary: "Migrating enterprise workloads across hybrid infrastructure cannot rely on weekend maintenance windows when customers run operations 24/7. This article breaks down our shadow routing strategy, continuous CDC database replication, and zero-loss DNS cutovers.",
      excerpt: "When you have 42 on-premises VMs running legacy billing, customer portals, and telemetry collectors, the naive playbook says 'take a 4-hour maintenance window at 2 AM on a Sunday.' But in global commerce, 2 AM UTC is midday in APAC. Here is how we engineered continuous live traffic handoff without dropping a single packet.",
      keyTakeaways: [
        "Established dedicated WireGuard IPsec tunnels with BGP dynamic routing between on-prem Hyper-V and AWS Transit Gateway.",
        "Ran AWS Database Migration Service (DMS) with continuous CDC to keep Aurora PostgreSQL perfectly synced within 120ms.",
        "Lowered Route 53 TTL to 60 seconds 72 hours prior to cutover and validated health-check failover before switching weighted DNS records.",
        "Maintained bi-directional reverse sync for 48 hours post-cutover to allow instant failback if latency anomalies occurred."
      ],
      techStack: ["AWS CloudFormation", "Aurora PostgreSQL", "AWS DMS", "Route 53", "WireGuard", "Hyper-V"],
      codeSnippet: {
        filename: "dns_health_cutover.json",
        language: "json",
        code: `{\n  "RoutingControl": "PrimaryAuroraCluster",\n  "TargetHealthCheck": "arn:aws:route53:::healthcheck/04f981-prod",\n  "FailoverPolicy": "FAILOVER_PRIMARY",\n  "HealthThreshold": 3,\n  "Inverted": false\n}`
      }
    },
    {
      id: "surviving-ransomware-immutable-linux",
      volume: "VOL. 02",
      tapeLabel: "BAK-IMM-25",
      title: "Surviving Modern Ransomware: Hardened Linux & Immutable Storage",
      subtitle: "Architecting an air-gapped, tamper-proof Veeam repository that prevents backup deletion even if domain admin credentials leak.",
      date: "OCT 2025",
      year: 2025,
      readTime: "11 min read",
      category: "Virtualization & Security",
      color: "#34d399",
      summary: "Modern ransomware no longer just encrypts your live hypervisors—it actively discovers and purges your backup shares first. This architecture guide outlines how we deployed Linux XFS immutability flags to make backups structurally impossible to delete or overwrite.",
      excerpt: "The first thing a modern ransomware actor does after gaining Domain Admin is query Active Directory for service accounts containing 'veeam', 'backup', or 'storage'. If your backup server is a domain-joined Windows box, your backups are already gone. Here is the architecture of an isolated Linux hardened repository that turns compromised credentials into harmless errors.",
      keyTakeaways: [
        "Deployed headless Ubuntu 22.04 LTS servers isolated on a non-routable management VLAN with root SSH permanently disabled.",
        "Configured XFS filesystem with chattr +i immutable attributes, enforced by the Linux kernel so even local root cannot delete active backup blocks.",
        "Implemented ephemeral single-use credentials for Veeam Transport Service deployment—passwords are discarded after installation.",
        "Weekly automated SureBackup sandbox boots verify volume bootability and database consistency without touching production."
      ],
      techStack: ["Ubuntu Linux", "XFS Immutability", "Veeam B&R", "Hyper-V", "Air-Gapped VLAN", "Bash"],
      codeSnippet: {
        filename: "verify_immutable_flags.sh",
        language: "bash",
        code: `#!/usr/bin/env bash\n# Audit XFS immutable retention flags on repository mount\nlsattr -d /mnt/veeam_immutable_repo/backups/* | while read -r attr file; do\n  if [[ "$attr" =~ i ]]; then\n    echo "[OK] Immutable flag set: $file"\n  else\n    echo "[ALERT] File NOT protected: $file" >&2\n  fi\ndone`
      }
    },
    {
      id: "hyper-v-s2d-150-vms",
      volume: "VOL. 03",
      tapeLabel: "S2D-ROCE-25",
      title: "Orchestrating 150+ Production VMs: Storage Spaces Direct & RoCEv2",
      subtitle: "Achieving 140,000 IOPS and sub-4-second live migration failover using Storage Spaces Direct, RoCEv2 RDMA, and PowerShell automation.",
      date: "JUN 2025",
      year: 2025,
      readTime: "14 min read",
      category: "Enterprise Virtualization",
      color: "#a78bfa",
      summary: "Running 150+ dense enterprise VMs across a 3-node Windows Hyper-V cluster requires relentless focus on storage latency and bus contention. Discover how dual-port 25GbE Mellanox NICs and hardware RDMA eliminated CPU interrupts during live node maintenance.",
      excerpt: "Storage Spaces Direct (S2D) has a reputation: configured carelessly on consumer switching, it will drop cluster heartbeats and split-brain your disks. But paired with converged 25GbE Mellanox adapters, RoCEv2 RDMA, and strict PFC/ETS flow control, it rivals million-dollar SAN arrays at a fraction of the cost.",
      keyTakeaways: [
        "Engineered dual Mellanox ConnectX-5 25GbE adapters using RoCEv2 RDMA for zero-copy kernel storage fabric.",
        "Configured 3-way mirroring with NVMe write-cache tiering delivering 140,000 sustained 4K random read IOPS.",
        "Implemented Priority Flow Control (PFC) on 802.1p priority 3 with explicit traffic class scheduling to prevent packet loss.",
        "Built automated node maintenance draining scripts in PowerShell that orchestrate failover without dropped TCP sessions."
      ],
      techStack: ["Windows Server Hyper-V", "Storage Spaces Direct", "Mellanox RoCEv2", "PowerShell", "Failover Clustering"],
      codeSnippet: {
        filename: "test_roce_traffic.ps1",
        language: "powershell",
        code: `# Inspect active RDMA counters on converged adapters\nGet-NetAdapterRdma | Where-Object { $_.Enabled -eq $true } | ForEach-Object {\n    $stats = Get-NetAdapterStatistics -Name $_.Name\n    [PSCustomObject]@{\n        Adapter       = $_.Name\n        RdmaActive    = $_.Enabled\n        FramingErrors = $stats.RdmaMissingPackets\n        OutOctets     = [math]::Round($stats.RdmaOutOctets / 1GB, 2)\n    }\n}`
      }
    },
    {
      id: "stopping-lateral-movement-zero-trust",
      volume: "VOL. 04",
      tapeLabel: "8021X-VLAN-25",
      title: "Stopping Lateral Movement: 802.1X Dynamic VLANs & SonicWall",
      subtitle: "Replacing static network trust with dynamic identity steering, automated machine certificates, and instant threat isolation.",
      date: "FEB 2025",
      year: 2025,
      readTime: "9 min read",
      category: "Network & Security",
      color: "#f59e0b",
      summary: "In an enterprise office or datacenter, a rogue device plugged into a conference room RJ45 port should never reach production database subnets. Learn how 802.1X EAP-TLS certificate authentication steers healthy workstations to compliant VLANs while sandboxing unverified hardware.",
      excerpt: "Static VLAN port assignments are an open invitation to lateral movement. If an attacker bypasses the reception desk and connects an Ethernet cable, static access ports trust them by default. By enforcing 802.1X dynamic VLAN assignments, port access is mathematically tied to verified Active Directory machine certificates.",
      keyTakeaways: [
        "Configured Microsoft Active Directory Certificate Services (AD CS) with auto-enrollment for domain computer certificates.",
        "Deployed dual FreeRADIUS servers integrated with Network Policy Server (NPS) responding to Cisco Catalyst switch port queries within 180ms.",
        "Authored SonicWall zero-trust perimeter access policies blocking cross-VLAN broadcast and inter-subnet discovery.",
        "Automated quarantine redirection for endpoints that fail OS patch level or EDR agent health checks."
      ],
      techStack: ["802.1X EAP-TLS", "FreeRADIUS", "SonicWall NSA", "Active Directory GPO", "Cisco Catalyst"],
      codeSnippet: {
        filename: "radius_vlan_steer.conf",
        language: "conf",
        code: `# FreeRADIUS Dynamic VLAN policy rule\npost-auth {\n  if (TLS-Client-Cert-Common-Name =~ /\\.corp\\.internal$/) {\n    update reply {\n      Tunnel-Type = ":=VLAN"\n      Tunnel-Medium-Type = ":=IEEE-802"\n      Tunnel-Private-Group-Id = ":=120" # Corp Workstations\n    }\n  } else {\n    update reply {\n      Tunnel-Private-Group-Id = ":=999" # Quarantine Sandbox\n    }\n  }\n}`
      }
    },
    {
      id: "from-silicon-to-hypervisor-esp32",
      volume: "VOL. 05",
      tapeLabel: "ESP-PCB-24",
      title: "From Silicon to Hypervisor: Custom ESP32 Server Rack Telemetry",
      subtitle: "Schematic design, 2-layer PCB fabrication, transient voltage suppression, and encrypted MQTT streaming to AWS IoT Core.",
      date: "NOV 2024",
      year: 2024,
      readTime: "10 min read",
      category: "Hardware & IoT",
      color: "#f43f5e",
      summary: "When commercial server rack temperature monitors demanded proprietary cloud subscriptions, I designed, etched, and hand-soldered custom ESP32 microcontroller boards with industrial I2C sensors streaming real-time telemetry over mTLS to AWS IoT Core.",
      excerpt: "DevOps doesn't begin at the Kubernetes API—it begins at the wall socket and the server chassis thermals. When thermal hotspots caused unthrottled CPU downclocking in our server room, commercial monitoring solutions quoted $4,500 plus annual licensing. I chose the engineering route: building custom hardware from the silicon up.",
      keyTakeaways: [
        "Designed custom schematic and 2-layer PCB in KiCad featuring TVS diode input protection and buck regulation from 12V rack bus.",
        "Hand-soldered surface mount components (0805 passives and SOIC-8 I2C sensors) and verified low ripple under 15mV on an oscilloscope.",
        "Wrote deterministic FreeRTOS C++ firmware utilizing hardware watchdogs, deep sleep states, and automated Wi-Fi reconnect.",
        "Streamed sensor metrics over encrypted MQTT with client-side X.509 certificates to AWS IoT Core and Prometheus/Grafana."
      ],
      techStack: ["ESP32 Microcontroller", "KiCad PCB Design", "FreeRTOS / C++", "AWS IoT Core", "MQTT over TLS", "Grafana"],
      codeSnippet: {
        filename: "telemetry_publish.cpp",
        language: "cpp",
        code: `// Encrypted MQTT Telemetry Dispatch\nvoid loop() {\n    if (!mqttClient.connected()) reconnectMqtt();\n    mqttClient.loop();\n    \n    float temp = bmeSensor.readTemperature();\n    float hum  = bmeSensor.readHumidity();\n    \n    char buffer[128];\n    snprintf(buffer, sizeof(buffer), \n      "{\\"rack_id\\":\\"RACK-02\\",\\"temp_c\\":%.2f,\\"humidity_pct\\":%.2f}", \n      temp, hum);\n      \n    mqttClient.publish("infra/telemetry/racks", buffer, 1);\n    vTaskDelay(pdMS_TO_TICKS(10000));\n}`
      }
    },
    {
      id: "taming-alert-fatigue-siem-soc2",
      volume: "VOL. 06",
      tapeLabel: "SIEM-SOC2-24",
      title: "Taming Alert Fatigue: Tuning Rapid7 SIEM & OSSIM for SOC 2",
      subtitle: "Filtering 4 million daily security events into actionable signal, achieving SOC 2 audit readiness without on-call burnout.",
      date: "AUG 2024",
      year: 2024,
      readTime: "12 min read",
      category: "SIEM & Compliance",
      color: "#38bdf8",
      summary: "Most security incident and event management (SIEM) tools fail because teams turn on every default detection rule until on-call engineers ignore notifications. This field note explains how correlation pipelines reduced false positives by 94% while satisfying SOC 2 Trust Services Criteria.",
      excerpt: "Every compliance auditor wants you to collect Windows Security Event IDs 4624 (Successful Logon) and 4672 (Special Privileges Assigned). But across 150 production VMs and Active Directory domain controllers, that generates millions of daily logs. If you alert on raw occurrences, your team will mute the Slack channel within 48 hours.",
      keyTakeaways: [
        "Configured NXLog agents on Windows servers to filter out high-volume service account kerberos churn prior to SIEM ingestion.",
        "Built composite correlation rules in Rapid7 InsightIDR detecting abnormal privilege escalation sequences rather than single events.",
        "Integrated AlienVault OSSIM open-source feeds to cross-reference perimeter firewall drops with known threat actor IP pools.",
        "Delivered tamper-evident audit evidence logs satisfying SOC 2 CC6.1 (Logical Access) and CC7.2 (Security Monitoring)."
      ],
      techStack: ["Rapid7 InsightIDR", "AlienVault OSSIM", "SonicWall Logs", "NXLog", "Active Directory", "SOC 2 Type II"],
      codeSnippet: {
        filename: "nxlog_filter.conf",
        language: "conf",
        code: `# Drop benign machine account noise before SIEM ingestion\n<Input eventlog_filtered>\n    Module im_msvistalog\n    Query <QueryList>\\\n            <Query Id="0">\\\n              <Select Path="Security">*\\\n                [System[(EventID=4624 or EventID=4625)]]\\\n                and *[EventData[Data[@Name='TargetUserName'] != 'HEALTHCHECK$']]\\\n              </Select>\\\n            </Query>\\\n          </QueryList>\n</Input>`
      }
    }
  ],

  petProjects: [
    {
      id: "esp32-hardware-lab",
      type: "hardware",
      category: "Embedded Systems & PCB Design",
      badge: "HARDWARE LAB // ESP32 DESIGNS",
      title: "Custom ESP32 Board Revisions & Rack Telemetry",
      tagline: "Designing custom 2-layer and 4-layer PCBs in KiCad for industrial environment sensing, low-power LoRa edge nodes, and server rack metrics.",
      description: "A collection of custom ESP32 board prototypes designed, etched, and hand-soldered for my homelab and server racks. Features isolated I2C sensor buses, transient voltage suppression (TVS), and encrypted mTLS streaming to AWS IoT Core.",
      accentColor: "#00f0ff",
      metrics: [
        { label: "Board Revisions", value: "3 Prototype Gens" },
        { label: "Continuous Draw", value: "18mA" },
        { label: "Sensors Supported", value: "BME280 / INA219" }
      ],
      media: {
        galleryImages: [
          { revision: "Rev 1.2", url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80", caption: "Rev 1.2: Dual-Rail Sensor Board with 0805 Passives & Buck Converter" },
          { revision: "Rev 2.0", url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80", caption: "Rev 2.0: Hand-soldered prototype testing with oscilloscope ripple measurement" },
          { revision: "Rev 2.5", url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80", caption: "Rev 2.5: Server rack DIN-rail enclosure with active OLED telemetry readout" }
        ]
      },
      tags: ["ESP32", "KiCad PCB", "FreeRTOS", "AWS IoT Core", "Hardware Prototyping", "C++"],
      links: [
        { label: "Inspect Board Designs", url: "#/blog", isExternal: false }
      ]
    },
    {
      id: "aws-migration-step-by-step-guide",
      type: "guide",
      category: "Interactive Runbook & Field Guide",
      badge: "MIGRATION PLAYBOOK // STEP-BY-STEP",
      title: "Step-by-Step Production AWS Migration Blueprint",
      tagline: "A battle-tested 4-phase runbook for migrating on-premises virtual machines and databases to AWS with zero unplanned downtime.",
      description: "A comprehensive practical blueprint covering discovery, network transit tunnels, continuous database replication, and cutover day execution. Built from real migrations spanning 42+ enterprise workloads.",
      accentColor: "#38bdf8",
      metrics: [
        { label: "Phases", value: "4 Structured Steps" },
        { label: "Cutover SLA", value: "Zero Downtime" },
        { label: "Rollback Window", value: "< 2 min failback" }
      ],
      media: {
        guideSteps: [
          {
            stepNumber: "01",
            title: "Pre-Flight Discovery & VPC Scaffolding",
            duration: "Week 1 - 2",
            keyTasks: [
              "Run AWS Application Discovery Service on on-prem hypervisors",
              "Provision multi-AZ VPC, subnets, and NAT Gateways via Terraform",
              "Establish IAM least-privilege roles and Security Groups"
            ],
            command: "terraform apply -target=module.vpc_transit_mesh"
          },
          {
            stepNumber: "02",
            title: "Site-to-Site Transit & Encrypted Mesh",
            duration: "Week 3",
            keyTasks: [
              "Configure dual WireGuard IPsec tunnels between Hyper-V and AWS Transit Gateway",
              "Verify BGP route propagation and MTU clamping to 1420 bytes",
              "Validate inter-datacenter latency under 22ms"
            ],
            command: "wg-quick up wg0 && ping -c 5 10.100.0.1"
          },
          {
            stepNumber: "03",
            title: "Continuous Database CDC Streaming",
            duration: "Week 4",
            keyTasks: [
              "Deploy AWS Database Migration Service (DMS) replication instance",
              "Configure Change Data Capture (CDC) from on-prem PostgreSQL to Aurora",
              "Maintain target replica lag consistently under 120ms"
            ],
            command: "aws dms start-replication-task --replication-task-arn ..."
          },
          {
            stepNumber: "04",
            title: "Cutover Day: Weighted DNS & 0-Loss Handoff",
            duration: "Day of Cutover",
            keyTasks: [
              "Lower Route 53 TTL to 60 seconds 72 hours prior to execution",
              "Drain on-prem background workers and execute final CDC validation checkpoint",
              "Shift Route 53 weighted record from 100% on-prem to 100% AWS Aurora",
              "Maintain reverse CDC replication for 48 hours to enable instant failback"
            ],
            command: "aws route53 change-resource-record-sets --hosted-zone-id ..."
          }
        ]
      },
      tags: ["AWS DMS", "Aurora PostgreSQL", "Route 53", "Terraform", "WireGuard", "Cloud Migration"],
      links: [
        { label: "Open Step-by-Step Guide", url: "#/blog", isExternal: false }
      ]
    },
    {
      id: "linux-sysadmin-homelab",
      type: "sysadmin",
      category: "Systems Administration & Linux Kernel",
      badge: "LINUX LAB // SYSADMIN RUNBOOKS",
      title: "Linux Administration & Performance Kernel Tuning",
      tagline: "Real-world sysctl optimization, automated systemd daemon maintenance, immutable XFS storage filesystems, and ZFS replication.",
      description: "Hardening enterprise Linux environments (Ubuntu 22.04 LTS & Debian 12). Custom scripts for memory pressure monitoring, systemd cgroup resource slicing, and kernel network stack tuning for high-throughput packet processing.",
      accentColor: "#34d399",
      metrics: [
        { label: "Kernel Tuning", value: "sysctl 99-net.conf" },
        { label: "Filesystems", value: "XFS + ZFS Pools" },
        { label: "Automation", value: "Systemd + Bash" }
      ],
      media: {
        terminalLogs: [
          {
            command: "sudo sysctl -p /etc/sysctl.d/99-network-tuning.conf",
            output: "net.core.rmem_max = 16777216\nnet.core.wmem_max = 16777216\nnet.ipv4.tcp_rmem = 4096 87380 16777216\nnet.ipv4.tcp_wmem = 4096 65536 16777216\nnet.ipv4.tcp_congestion_control = bbr"
          },
          {
            command: "sudo lsattr -d /mnt/veeam_immutable_repo/backups/vm-cluster-01.vbk",
            output: "----i---------e------- /mnt/veeam_immutable_repo/backups/vm-cluster-01.vbk [IMMUTABLE LOCK ACTIVE]"
          }
        ]
      },
      tags: ["Linux", "Kernel Tuning", "BBR", "Systemd", "ZFS", "Security Hardening"],
      links: [
        { label: "View Sysadmin Notes", url: "#/blog", isExternal: false }
      ]
    },
    {
      id: "software-automation-daemons",
      type: "software",
      category: "Open-Source Tools & Daemons",
      badge: "SOFTWARE LAB // OPEN-SOURCE TOOLING",
      title: "Custom Infrastructure Automation & Telemetry Daemons",
      tagline: "Lightweight Go and Python background daemons for edge heartbeat monitoring, Discord webhook alerting, and automated failover orchestration.",
      description: "Instead of heavy agent stacks that consume 2GB RAM per VM, I build minimal single-binary daemons that gather system thermals, ping latency, and disk IOPS, exporting Prometheus metrics over lightweight endpoints.",
      accentColor: "#a78bfa",
      metrics: [
        { label: "Binary Footprint", value: "< 12MB Go Binary" },
        { label: "Idle CPU Draw", value: "< 0.2%" },
        { label: "Telemetry Export", value: "Prometheus / OpenMetrics" }
      ],
      media: {
        terminalLogs: [
          {
            command: "telemetry-daemon --config=/etc/telemetry.yaml --status",
            output: "[INFO] Edge collector initialized. Exposing metrics on :9100/metrics\n[OK] Server Room Rack 04: 21.4°C | 44.2% RH | 100% Link OK"
          }
        ]
      },
      tags: ["Go (Golang)", "Python", "Prometheus", "Webhooks", "Docker", "Automation"],
      links: [
        { label: "Explore Tooling Suite", url: "#/blog", isExternal: false }
      ]
    }
  ],

  skillCategories: [
    {
      category: "Cloud and Infrastructure",
      skills: [
        { name: "AWS Cloud", level: "Core", tags: ["VPC", "EC2", "Security Hub", "CloudFormation", "Route 53", "IAM"] },
        { name: "Microsoft Azure", level: "Core", tags: ["Azure VMs", "VNet", "Entra ID", "Entra SSO", "Storage"] },
        { name: "Oracle Cloud (OCI)", level: "Hands-On", tags: ["Compute", "VCN Networking", "Storage", "IAM"] },
        { name: "Infrastructure as Code", level: "Hands-On", tags: ["Terraform", "CloudFormation", "Change Control"] }
      ]
    },
    {
      category: "Containers and Documentation",
      skills: [
        { name: "Kubernetes", level: "Core", tags: ["Pod Management", "Pod Monitoring", "kubectl", "Rollouts"] },
        { name: "Docker", level: "Hands-On", tags: ["Containers", "Images", "Compose", "Troubleshooting"] },
        { name: "Confluence & Governance", level: "Core", tags: ["Documentation", "Versioning", "Runbooks", "Jira", "SharePoint"] }
      ]
    },
    {
      category: "Networking, Firewalls and SIEM",
      skills: [
        { name: "SonicWall Firewalls", level: "Core", tags: ["NAT Rules", "Access Rules", "Site-to-Site VPN", "SSL-VPN"] },
        { name: "SIEM & Compliance", level: "Core", tags: ["Rapid7 SIEM", "AlienVault OSSIM", "Log Sources", "SOC 2 Best Practices"] },
        { name: "Networking, DNS & Identity", level: "Core", tags: ["DNS", "TCP/IP", "AWS Security Hub", "Entra SSO", "MFA"] }
      ]
    },
    {
      category: "Systems and Virtualization",
      skills: [
        { name: "Windows Server & AD", level: "Core", tags: ["Active Directory", "Domain Controllers", "GPO Rules", "PowerShell"] },
        { name: "Linux Administration", level: "Core", tags: ["Ubuntu / Debian", "systemd", "SSH Hardening", "CLI"] },
        { name: "Windows Hyper-V", level: "Core", tags: ["150+ VMs", "VM Lifecycle", "Failover", "Snapshots"] }
      ]
    },
    {
      category: "Monitoring, Data Center and IoT",
      skills: [
        { name: "PRTG Network Monitor", level: "Core", tags: ["On-Prem & Cloud", "SNMP / WMI", "Device Onboarding", "Alerting"] },
        { name: "On-Prem Data Center", level: "Core", tags: ["Rack & Cabling", "Server Hardware", "RAID / UPS", "Maintenance"] },
        { name: "ESP32 & Hardware Lab", level: "Lab", tags: ["ESP32", "KiCad", "MQTT", "I2C Sensors"] }
      ]
    }
  ],

  faqs: [
    {
      id: 'faq-1',
      category: 'Cloud and Migrations',
      question: "How do you guarantee zero-downtime during an AWS database migration?",
      answer: "I establish continuous replication prior to cutover using AWS Database Migration Service (DMS) alongside transaction log shipping. The cloud database remains synchronized in real-time with the on-premises source. During the scheduled maintenance window, I switch traffic at the DNS or load balancer level once replication lag reaches zero, ensuring no transactions are dropped."
    },
    {
      id: 'faq-2',
      category: 'Cloud and Migrations',
      question: "Which cloud provider are you most experienced with?",
      answer: "AWS is my primary cloud platform, where I specialize in VPC networking, ECS container services, RDS/Aurora databases, and IAM security. I also manage enterprise workloads on Microsoft Azure and Google Cloud, frequently deploying cross-cloud infrastructure using unified Terraform configurations."
    },
    {
      id: 'faq-3',
      category: 'Networking and Security',
      question: "What is your approach to firewall design and network segmentation?",
      answer: "I apply strict zero-trust principles. Networks are segmented into isolated VLANs (Management, Corporate LAN, DMZ, and IoT). Inter-subnet traffic is denied by default and allowed only through explicit firewall rules on OPNsense or pfSense. Administrative management interfaces are strictly accessible via mutual TLS or authenticated WireGuard VPN tunnels."
    },
    {
      id: 'faq-4',
      category: 'Containers and CI/CD',
      question: "Do you build bare metal Kubernetes clusters or managed cloud Kubernetes?",
      answer: "Both. For cloud environments, managed services like AWS EKS or Azure AKS provide high control plane reliability. For private datacenters or cost-sensitive deployments, I architect self-hosted Kubernetes clusters on Linux nodes with stacked etcd, HAProxy virtual IPs, and GitOps synchronization via ArgoCD."
    },
    {
      id: 'faq-5',
      category: 'Virtualization and Backup',
      question: "How do you protect Windows Hyper-V environments against ransomware?",
      answer: "By enforcing the 3-2-1-1-0 backup rule using Veeam Backup and Replication. Backups are stored on immutable Linux repositories where file retention locks prevent deletion or encryption even with compromised domain credentials. Weekly automated SureBackup drills boot backup images in isolated sandboxes to verify data integrity."
    },
    {
      id: 'faq-6',
      category: 'Hardware and Systems',
      question: "Why do you work with hardware and ESP32 microcontrollers as a DevOps engineer?",
      answer: "Understanding physical computing from the circuit board up provides a holistic view of systems engineering. Designing custom ESP32 boards for server room telemetry involves the same core principles as cloud engineering: power optimization, resilient networking, encrypted telemetry transmission, and graceful failure recovery."
    },
    {
      id: 'faq-7',
      category: 'Collaboration',
      question: "Are you open to full-time remote or contract engineering roles?",
      answer: "Yes. I am actively available for senior infrastructure, cloud, DevOps, and systems engineering positions globally. I have extensive experience operating across distributed time zones and collaborating with engineering teams via standard Git workflows and documentation."
    },
    {
      id: 'faq-8',
      category: 'Collaboration',
      question: "How quickly can you be onboarded into an existing infrastructure codebase?",
      answer: "Typically within 48 to 72 hours. With established experience across Terraform, Docker, AWS, and enterprise networking, I can review existing architectural diagrams, inspect Infrastructure as Code repositories, and begin contributing immediately without disrupting active workflows."
    }
  ]
};

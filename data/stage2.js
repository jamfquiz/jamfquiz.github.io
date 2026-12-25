window.JAMF_STAGES[2] = [
  {
    "id": "j2_q1",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "What is the primary function of Network Threat Prevention in Jamf Security Cloud?",
    "options": [
      "Formatting external USB thumb drives.",
      "Encrypting local APFS file system blocks.",
      "Managing APNs push notification renewals.",
      "Blocking access to phishing domains, malicious downloads, and command-and-control (C2) servers in real time"
    ],
    "answerIndex": 3,
    "explanation": "<p></p>"
  },
  {
    "id": "j2_q2",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Where are quarantined files moved by Jamf Protect when Threat Prevention blocks a malicious executable?",
    "options": [
      "To an isolated, restricted quarantine directory managed by the Jamf Protect daemon where the file's execute permissions are stripped.",
      "Directly into the user's Desktop folder in plaintext.",
      "Uploaded to an unencrypted public GitHub repository.",
      "To the Mac's recovery partition."
    ],
    "answerIndex": 0,
    "explanation": "<p>When Threat Prevention quarantines a file, the daemon terminates the running process, moves the binary into a secured, restricted quarantine location under `/Library/Application Support/JamfProtect/`, strips execute permissions, and logs the SHA-256 hash.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Quarantined files are never placed on the user's Desktop where they could be re-opened.</li><li><strong>C:</strong> Jamf Protect does not upload proprietary files to public websites.</li><li><strong>D:</strong> The recovery partition is reserved for Apple recovery utilities.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Quarantine = Moves file to secure `/Library/Application Support/JamfProtect/` sandbox and removes execute bits.</p>"
  },
  {
    "id": "j2_q3",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "In Jamf Protect, what happens when an endpoint matches an Analytic that has no Action Configuration assigned to it in the active Plan?",
    "options": [
      "The Mac immediately shuts down.",
      "The event is detected locally by the agent, but no alert is sent to the Jamf Protect cloud console or any external SIEM.",
      "An APNs certificate is revoked.",
      "The user is logged out of macOS."
    ],
    "answerIndex": 1,
    "explanation": "<p>Actions define what happens when an Analytic triggers. If an Analytic is enabled in a Plan without an Action Configuration, the agent evaluates the event locally, but has no destination configured to transmit the detection, rendering the alert invisible to administrators.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Missing action configurations do not cause kernel panics or shutdowns.</li><li><strong>C:</strong> APNs certificates are completely independent of Jamf Protect actions.</li><li><strong>D:</strong> Users are not logged out.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> An Analytic without an Action is silent: it detects the behavior locally but forwards the alert nowhere.</p>"
  },
  {
    "id": "j2_q4",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "When an employee connects their work laptop to an unencrypted public Wi-Fi network at a café, which network risk is most prevalent?",
    "options": [
      "Automatic activation of macOS Lockdown Mode",
      "Man-in-the-Middle (MitM) interception and rogue hotspot spoofing",
      "Physical theft of the CPU processor chip from inside the chassis",
      "Hardware Boot ROM tampering"
    ],
    "answerIndex": 1,
    "explanation": "<p>Unsecured public Wi-Fi networks allow attackers to conduct Man-in-the-Middle (MitM) attacks, ARP spoofing, or operate rogue access points ('evil twins'). Jamf Security Cloud monitors for suspicious network attributes and enforces secure encrypted tunnels to protect data in transit.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Lockdown Mode must be enabled manually by the user or configured via MDM; it does not turn on automatically.</li><li><strong>C:</strong> Wireless networks cannot physically extract soldered processor chips.</li><li><strong>D:</strong> Boot ROM is read-only hardware memory that cannot be tampered with over local Wi-Fi.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Public Wi-Fi risks = Man-in-the-Middle (MitM) eavesdropping, rogue hotspots, and DNS spoofing.</p>"
  },
  {
    "id": "j2_q5",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "Which MITRE ATT&CK tactic includes executing malicious <strong>AppleScript (<code>osascript</code>), Bash, or Python scripts</strong>?",
    "options": [
      "Reconnaissance",
      "Credential Access",
      "Execution",
      "Exfiltration"
    ],
    "answerIndex": 2,
    "explanation": "<p>Command and Scripting Interpreter (e.g., osascript, zsh, bash, Python) falls under the Execution tactic—running adversary-controlled code on the endpoint.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Running scripts/commands directly = Execution.</p>"
  },
  {
    "id": "j2_q6",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Which Jamf Protect portal area lets admins manage <strong>user roles (RBAC), SSO/IdP integration, and API clients</strong>?",
    "options": [
      "Insights",
      "Prevent Lists",
      "Telemetry",
      "Administrative"
    ],
    "answerIndex": 3,
    "explanation": "<p>The Administrative section controls tenant access, Role-Based Access Control (RBAC), Identity Provider/SSO login, API credentials, and global configuration.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Use RBAC least privilege so junior analysts can triage alerts without modifying Plans.</p>"
  },
  {
    "id": "j2_q7",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which command shows whether <strong>Gatekeeper</strong> assessments are currently enabled on a Mac?",
    "options": [
      "csrutil status",
      "fdesetup status",
      "spctl --status",
      "log show"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>spctl</code> (System Policy Control) manages and checks Gatekeeper. <code>spctl --status</code> prints <em>assessments enabled</em> when Gatekeeper is active.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> spctl = Gatekeeper; csrutil = SIP; fdesetup = FileVault.</p>"
  },
  {
    "id": "j2_q8",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which macOS encryption cipher is used by <strong>FileVault</strong> to encrypt data on the APFS Data volume?",
    "options": [
      "XTS-AES-256",
      "RC4",
      "DES-56",
      "ROT13"
    ],
    "answerIndex": 0,
    "explanation": "<p>FileVault uses XTS-AES-256 full-volume encryption on macOS APFS volumes, accelerated in hardware by the Apple Silicon / T2 crypto engine.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> XTS-AES-256 is the modern standard disk encryption cipher used by macOS FileVault.</p>"
  },
  {
    "id": "j2_q9",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "Which macOS persistence technique leverages scheduled background scripts located in /etc/periodic?",
    "options": [
      "Apple Push Notifications",
      "FileVault Master Recovery",
      "Secure Boot Enforcement",
      "Periodic Scripts (T1053.003)"
    ],
    "answerIndex": 3,
    "explanation": "<p>Historically derived from BSD Unix, macOS supports periodic maintenance scripts in `/etc/periodic/daily`, `/etc/periodic/weekly`, and `/etc/periodic/monthly`. Adversaries can place malicious scripts in these directories to execute persistence routines on a scheduled basis.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> APNs is Apple's push notification protocol, not a periodic execution folder.</li><li><strong>B:</strong> FileVault Master Recovery unlocks encrypted drives.</li><li><strong>C:</strong> Secure Boot verifies firmware and kernel integrity.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Periodic scripts (/etc/periodic) = BSD Unix scheduled maintenance directories that can be abused for persistence.</p>"
  },
  {
    "id": "j2_q10",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Which Prevent List identifier blocks <strong>every app signed by a specific developer</strong>?",
    "options": [
      "Signing ID",
      "SHA-256 hash",
      "CDHash",
      "Team ID"
    ],
    "answerIndex": 3,
    "explanation": "<p>A Team ID (10-character Apple Developer identifier) applies broadly to all software signed by that developer—useful for banned vendors, risky for huge multi-app vendors.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Broadest → Narrowest: Team ID → Signing ID → CDHash → SHA-256/SHA-1.</p>"
  },
  {
    "id": "j2_q11",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "In the MITRE ATT&CK Enterprise Matrix, what is the fundamental difference between a 'Tactic' and a 'Technique'?",
    "options": [
      "Tactics are defensive controls, whereas Techniques are network protocols.",
      "Tactics are hardware components, whereas Techniques are software applications.",
      "Tactics describe the adversary's technical goal ('Why'), whereas Techniques describe the specific method used to achieve that goal ('How').",
      "Tactics apply only to Windows operating systems, whereas Techniques apply to macOS."
    ],
    "answerIndex": 2,
    "explanation": "<p>In the MITRE ATT&CK taxonomy: Tactics represent the tactical goal or objective of an attacker (e.g., Initial Access, Persistence, Privilege Escalation, Exfiltration). Techniques represent the specific mechanism or operational action an adversary employs to execute that tactic (e.g., creating a LaunchDaemon for persistence).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Both Tactics and Techniques represent adversary behaviors; defensive responses are mapped as Mitigations/Detections.</li><li><strong>B:</strong> Tactics and Techniques are behavioral threat models, not hardware or software classifications.</li><li><strong>D:</strong> MITRE ATT&CK covers multiple platforms including Windows, macOS, Linux, Cloud, and Mobile.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Tactic = Adversary Goal ('Why'). Technique = Adversary Method ('How').</p>"
  },
  {
    "id": "j2_q12",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "A ransomware threat encrypts all user files in <code>~/Documents</code> and drops a ransom note. Which MITRE tactic is this?",
    "options": [
      "Resource Development",
      "Discovery",
      "Impact",
      "Persistence"
    ],
    "answerIndex": 2,
    "explanation": "<p>Actions aimed at disrupting availability, destroying data, or encrypting files for extortion fall under the Impact tactic.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Destruction, wiping, or ransomware encryption = Impact.</p>"
  },
  {
    "id": "j2_q13",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which statement about <strong>MDM Supervision</strong> on iOS and iPadOS is accurate?",
    "options": [
      "Supervision disables hardware Data Protection encryption.",
      "Supervision unlocks deeper organizational controls—such as silent app installs, Lost Mode, and Activation Lock bypass—for company-owned devices.",
      "Supervision allows employees to bypass all security policies anytime.",
      "Supervision only works on devices running macOS."
    ],
    "answerIndex": 1,
    "explanation": "<p>Supervision indicates the device is organization-owned (typically via ABM/ADE), enabling advanced security restrictions, Managed Lost Mode, silent updates, and content filter enforcement.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Supervision = deeper MDM control for org-owned Apple devices.</p>"
  },
  {
    "id": "j2_q14",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Which <strong>two MDM configuration profile payloads</strong> should accompany Jamf Protect deployment to prevent user approval prompts on macOS?",
    "options": [
      "PPPC (Full Disk Access) and System Extensions approval.",
      "Dock Layout and Login Window Banner payloads.",
      "Wi-Fi Guest and Screen Time payloads.",
      "AirPrint and Wallpaper payloads."
    ],
    "answerIndex": 0,
    "explanation": "<p>PPPC grants Full Disk Access silently, and the System Extensions payload pre-approves Jamf's Endpoint Security extension (Team ID <code>483DWKW443</code>) without nagging users.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Deploy PPPC + System Extensions + Plan profile together with the Jamf Protect .pkg.</p>"
  },
  {
    "id": "j2_q15",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "How does a <strong>CIS Benchmark</strong> differ fundamentally from the <strong>MITRE ATT&CK® matrix</strong>?",
    "options": [
      "CIS defines secure configuration baselines (hardening/compliance), while MITRE ATT&CK catalogs adversary behaviors (TTPs) for detection and defense.",
      "They are identical names for the same firewall tool.",
      "MITRE ATT&CK generates .mobileconfig profiles automatically; CIS blocks phishing domains.",
      "CIS is only for Windows servers; MITRE ATT&CK is only for iPads."
    ],
    "answerIndex": 0,
    "explanation": "<p>CIS answers 'How should we configure this Mac securely?' MITRE ATT&CK answers 'How do attackers behave so we can detect them?'</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> CIS = hardening/compliance. MITRE = threat behaviors/detection.</p>"
  },
  {
    "id": "j2_q16",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "What type of attack is represented by a <strong>spearphishing email</strong> containing a fake macOS browser updater DMG?",
    "options": [
      "Exfiltration",
      "Impact",
      "Discovery",
      "Initial Access"
    ],
    "answerIndex": 3,
    "explanation": "<p>Phishing / Drive-by Compromise aims to gain the attacker's first foothold on the target device—mapped to the Initial Access tactic.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> First foothold on the endpoint = Initial Access.</p>"
  },
  {
    "id": "j2_q17",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "What does the Principle of Least Privilege (PoLP) dictate in system administration and access management?",
    "options": [
      "All security logging should be disabled to prevent storage exhaustion.",
      "Users and processes should be granted only the minimum permissions and privileges necessary to perform their required legitimate functions.",
      "Access reviews should only be conducted once every ten years.",
      "All users in an organization should be granted administrative rights to minimize IT support tickets."
    ],
    "answerIndex": 1,
    "explanation": "<p>The Principle of Least Privilege states that accounts and processes must be restricted to only the exact rights and access needed to perform their tasks. For example, standard macOS users should not possess local administrator rights, and applications should only be granted access to the specific folders they need.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Disabling logging severely weakens auditing and violates compliance standards.</li><li><strong>C:</strong> Access reviews must occur frequently to prevent privilege creep.</li><li><strong>D:</strong> Granting everyone admin rights completely violates the Principle of Least Privilege.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Least Privilege = Minimum necessary access rights for users and background processes.</p>"
  },
  {
    "id": "j2_q18",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "A script runs <code>whoami</code>, <code>sw_vers</code>, and lists files inside <code>~/Documents</code> to map the environment. Which MITRE tactic is this?",
    "options": [
      "Credential Access",
      "Persistence",
      "Discovery",
      "Impact"
    ],
    "answerIndex": 2,
    "explanation": "<p>Discovery covers adversary actions used to learn about the host system, OS version, current user, network, and available files before moving further.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Gathering info about the local Mac/network = Discovery.</p>"
  },
  {
    "id": "j2_q19",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Why is <strong>macOS Endpoint Security telemetry</strong> valuable even when no immediate alert fires?",
    "options": [
      "It prevents users from needing passwords.",
      "It enables historical threat hunting, forensic timelines, and incident reconstruction in a SIEM or data lake.",
      "It makes Safari load websites twice as fast.",
      "It replaces FileVault full-disk encryption."
    ],
    "answerIndex": 1,
    "explanation": "<p>Telemetry captures raw process, file, and auth activity regardless of alerts—essential for retrospective hunting if a new indicator of compromise (IOC) is discovered weeks later.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Alerts = known bad/suspicious now. Telemetry = raw flight-recorder data for hunting & forensics.</p>"
  },
  {
    "id": "j2_q20",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Which of the following external destinations can be configured in an Action Configuration to receive Jamf Protect alerts and telemetry?",
    "options": [
      "An Apple TV in the breakroom.",
      "A local Bluetooth receipt printer.",
      "An unencrypted floppy disk.",
      "An Amazon Web Services (AWS) S3 bucket or an HTTP POST Webhook (for SIEMs like Splunk, Microsoft Sentinel, or Elasticsearch)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Action Configurations allow data to be forwarded directly from endpoints or via the cloud console to Amazon S3 buckets, HTTP POST endpoints (webhooks configured for Splunk, Microsoft Sentinel, or Sumo Logic), or traditional Syslog destinations.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Apple TV is a media streaming device.</li><li><strong>B:</strong> Receipt printers are not SIEM ingestion targets.</li><li><strong>C:</strong> Floppy disks are obsolete and unencrypted.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Protect Action destinations = Jamf Cloud Console, AWS S3, and HTTP POST endpoints (SIEM webhooks).</p>"
  },
  {
    "id": "j2_q21",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "When configuring Zero Trust Network Access (ZTNA), what is an 'Application Interconnect' or 'Connector'?",
    "options": [
      "A physical USB adapter sold by Apple.",
      "A replacement for the macOS dock.",
      "A database maintenance script in MySQL.",
      "A lightweight gateway software deployed within an enterprise private network (or cloud VPC) that establishes secure outbound connections to Jamf Security Cloud, routing authorized user traffic to internal apps without opening inbound firewall ports."
    ],
    "answerIndex": 3,
    "explanation": "<p>A ZTNA Connector/Interconnect is deployed inside the organization's private datacenter or AWS/Azure VPC. It initiates an outbound-only connection to Jamf Security Cloud. When an authorized user requests access, Jamf connects the user's micro-tunnel through this connector without opening dangerous inbound ports on the corporate perimeter firewall.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Connectors are software gateways, not physical hardware dongles.</li><li><strong>B:</strong> The Dock is a macOS GUI component.</li><li><strong>C:</strong> MySQL maintenance is unrelated to ZTNA connectivity.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ZTNA Connectors establish outbound-only tunnels to the cloud, eliminating the need to expose open inbound ports on enterprise firewalls.</p>"
  },
  {
    "id": "j2_q22",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which security feature runs Apple's <strong>built-in background malware removal scans</strong> (replacing legacy Malware Removal Tool / MRT)?",
    "options": [
      "Gatekeeper",
      "Content Caching",
      "XProtect Remediator",
      "Setup Assistant"
    ],
    "answerIndex": 2,
    "explanation": "<p>XProtect Remediator runs modular scanning engines automatically in the background to detect and remove known malware families, complementing signature-based XProtect checks.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> XProtect = detect on launch/change. XProtect Remediator = scan and remove infections.</p>"
  },
  {
    "id": "j2_q23",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which <strong>Data Protection class</strong> on iOS/iPadOS ensures a file is decryptable <em>only while the device is unlocked</em>?",
    "options": [
      "Bootstrap Protection",
      "Complete Protection (NSFileProtectionComplete)",
      "No Protection (NSFileProtectionNone)",
      "Protected Until First User Authentication"
    ],
    "answerIndex": 1,
    "explanation": "<p>Complete Protection discards the class key from memory whenever the device locks, so the file cannot be read until the user unlocks the device again.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Default iOS app data uses 'Protected Until First User Authentication' so background tasks still work when locked after first unlock.</p>"
  },
  {
    "id": "j2_q24",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Which team identifier and bundle identifier are associated with the Jamf Protect Endpoint Security system extension?",
    "options": [
      "Team ID: MSFT000000 | Bundle ID: com.microsoft.defender",
      "Team ID: GOOGLE0001 | Bundle ID: com.google.chrome",
      "Team ID: 483C2Y785N | Bundle ID: com.jamf.protect.endpoint",
      "Team ID: 0000000000 | Bundle ID: com.apple.security"
    ],
    "answerIndex": 2,
    "explanation": "<p>When configuring an MDM System Extension approval profile for Jamf Protect, administrators must approve Jamf's Apple Developer Team ID (`483C2Y785N`) and the system extension bundle identifier (`com.jamf.protect.endpoint`).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Microsoft Defender is a competing antivirus product.</li><li><strong>B:</strong> Google Chrome is a web browser, not the Jamf Protect system extension.</li><li><strong>D:</strong> Apple-signed system components do not use third-party developer team IDs.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Developer Team ID for System Extension approvals = `483C2Y785N`.</p>"
  },
  {
    "id": "j2_q25",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "Which Jamf Security Cloud portal section summarizes <strong>blocked phishing hits, risky OS versions, content filter trends, and top impacted users</strong>?",
    "options": [
      "Startup Security Utility",
      "Reports",
      "Prevent Lists",
      "LocalPolicy"
    ],
    "answerIndex": 1,
    "explanation": "<p>Jamf Security Cloud Reports provide executive summaries, threat metrics, data-usage dashboards, and scheduled CSV/PDF exports for compliance tracking.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Lesson 14 covers Jamf Security Cloud Reports—executive visibility, trends, and audits.</p>"
  },
  {
    "id": "j2_q26",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Which outbound network port must remain open for the Jamf Protect agent to communicate with the Jamf Protect cloud?",
    "options": [
      "TCP 23 (Telnet)",
      "TCP 21 (FTP)",
      "TCP 443 (HTTPS / TLS)",
      "UDP 69 (TFTP)"
    ],
    "answerIndex": 2,
    "explanation": "<p>Jamf Protect communicates securely over encrypted HTTPS/WebSocket/MQTT connections on standard port TCP 443.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Blocked outbound port 443 or TLS inspection proxies breaking pinning often cause Macs to fail check-in!</p>"
  },
  {
    "id": "j2_q27",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "What does <strong>Rapid Security Response (RSR)</strong> / background security updates allow Apple to deliver?",
    "options": [
      "Critical security fixes (e.g., for Safari/WebKit) rapidly between regular macOS/iOS point releases.",
      "Custom third-party antivirus signatures from Jamf Security Cloud.",
      "Automatic upgrades from standard user accounts to root.",
      "Complete hardware replacements for damaged Secure Enclave chips."
    ],
    "answerIndex": 0,
    "explanation": "<p>Rapid Security Responses deliver urgent security patches between major/minor OS updates, often requiring only a quick browser relaunch or short restart to close actively exploited flaws.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> RSR = fast targeted security patches between normal OS updates.</p>"
  },
  {
    "id": "j2_q28",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "Which platforms can <strong>Jamf Security Cloud / Jamf Trust</strong> protect beyond macOS?",
    "options": [
      "Only Intel Macs running macOS Catalina.",
      "Only Linux servers.",
      "Only Apple Watch devices.",
      "iOS, iPadOS, Android, and Windows (alongside macOS)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Unlike the macOS-only Jamf Protect agent, Jamf Security Cloud and Jamf Trust provide cross-platform mobile, web, and ZTNA security across iOS, iPadOS, Android, macOS, and Windows.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Cross-platform mobile/web/ZTNA = Jamf Security Cloud.</p>"
  },
  {
    "id": "j2_q29",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "What type of attack is mitigated when Jamf Security Cloud blocks outbound traffic to a newly registered domain known for 'Typosquatting'?",
    "options": [
      "Hardware processor overheating.",
      "Bluetooth audio interference.",
      "Battery charge degradation.",
      "Phishing and credential harvesting targeting users who mistype a legitimate corporate URL (e.g. `g00gle.com` instead of `google.com`)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Typosquatting involves adversaries purchasing misspelled domain names resembling popular services or corporate portals. When users mistype a URL, they land on a deceptive replica site designed to steal login credentials. Jamf Security Cloud identifies and blocks typosquatted domains.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Processor thermal management is handled by hardware governors.</li><li><strong>B:</strong> Audio interference is caused by physical radio frequency noise.</li><li><strong>C:</strong> Battery aging is a physical electrochemical process.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Typosquatting = Misspelled lookalike domains used by attackers to trap users and harvest credentials.</p>"
  },
  {
    "id": "j2_q30",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "What is the primary function of the Secure Enclave in Apple Silicon and Intel Macs with a T2 security chip?",
    "options": [
      "It is a dedicated secure coprocessor that manages sensitive cryptographic operations and biometric data (Touch ID / Face ID) isolated from the main application processor.",
      "It acts as a hardware VPN accelerator for encrypted network traffic.",
      "It caches FileVault encryption keys in volatile RAM for rapid wake-from-sleep.",
      "It functions as a packet-level firewall protecting local network ports."
    ],
    "answerIndex": 0,
    "explanation": "<p>The Secure Enclave is a physically and logically isolated coprocessor with its own dedicated memory, Secure Storage Component, and true random number generator (TRNG). It processes biometric information (Touch ID/Face ID) and manages hardware-bound cryptographic keys without ever exposing plaintext keys to the kernel.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> The Secure Enclave does not accelerate VPN traffic; network processing occurs on the main CPU/network controllers.</li><li><strong>C:</strong> FileVault keys are protected by hardware key derivation within the Secure Enclave, not cached in plaintext in RAM.</li><li><strong>D:</strong> macOS includes an Application Layer Firewall (ALF) and pf, but the Secure Enclave is not a firewall.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Key phrase to spot on the exam: 'Isolated coprocessor protecting biometric data and cryptographic keys'.</p>"
  },
  {
    "id": "j2_q31",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "Under the <strong>Shared Responsibility Model</strong> for cloud and endpoint security, which item is the <strong>organization's</strong> responsibility?",
    "options": [
      "Running Apple's automated notarization cloud servers.",
      "Manufacturing Jamf's underlying cloud data centers.",
      "Properly configuring security policies, scoping MDM profiles, managing user access, and monitoring/responding to alerts.",
      "Fabricating the Secure Enclave silicon inside MacBooks."
    ],
    "answerIndex": 2,
    "explanation": "<p>Vendors (Apple/Jamf) secure the underlying hardware/OS/cloud platform. Customers remain responsible for configuring policies, identity/access, user training, and incident response.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Vendor = security OF the platform. Customer = security IN the platform.</p>"
  },
  {
    "id": "j2_q32",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "In the context of the MITRE ATT&CK framework, what is an 'Indicator of Compromise' (IoC)?",
    "options": [
      "A hardware chip burned into the motherboard during fabrication.",
      "A legal contract signed between Jamf and an enterprise customer.",
      "A certificate issued by Apple to authorize an App Store submission.",
      "An artifact, piece of forensic data, or network trace that indicates a computer system has likely been breached by an adversary."
    ],
    "answerIndex": 3,
    "explanation": "<p>An Indicator of Compromise (IoC) is forensic evidence left on an endpoint or network indicating an active or past compromise. Examples include malicious file hashes (SHA-256), command-and-control IP addresses, specific registry/plist modifications, and suspicious process launch trees.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> The Boot ROM is a hardware chip, not an IoC.</li><li><strong>B:</strong> Commercial enterprise agreements are business contracts, not forensic indicators.</li><li><strong>C:</strong> Developer ID certificates authorize signing, not forensic compromise indicators.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Indicator of Compromise (IoC) = Forensic evidence (file hashes, C2 IP addresses, suspicious plists) signaling system compromise.</p>"
  },
  {
    "id": "j2_q33",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "Why is blocking outbound connections to Command and Control (C2) domains critical for stopping an active compromise?",
    "options": [
      "It prevents FileVault from locking the drive.",
      "It frees up local disk space on the startup drive.",
      "It severs communication between a compromised endpoint and the attacker's infrastructure, preventing data exfiltration and secondary payload downloads",
      "It accelerates macOS software updates."
    ],
    "answerIndex": 2,
    "explanation": "<p></p>"
  },
  {
    "id": "j2_q34",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which privacy permission can an MDM <strong>PPPC profile</strong> silently <strong>ALLOW</strong> without prompting the user?",
    "options": [
      "Camera access",
      "Microphone access",
      "Full Disk Access (SystemPolicyAllFiles)",
      "Screen Recording (direct silent allow)"
    ],
    "answerIndex": 2,
    "explanation": "<p>For user privacy, Apple allows MDM PPPC profiles to silently ALLOW Full Disk Access (critical for Jamf Protect!), Accessibility, and folder policies—while Camera, Microphone, and direct Screen Recording can only be silently DENIED.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Memorize this exam classic: MDM PPPC can ALLOW Full Disk Access, but can only DENY Camera and Microphone.</p>"
  },
  {
    "id": "j2_q35",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "How do Managed Apple Accounts (formerly Managed Apple IDs) differ from personal consumer Apple Accounts?",
    "options": [
      "Managed Apple Accounts are owned and administered by the organization via Apple Business Manager, with consumer features like iCloud Keychain and Find My intentionally restricted.",
      "Managed Apple Accounts bypass macOS FileVault encryption automatically.",
      "Managed Apple Accounts cannot be used to sign into iPadOS devices in Shared iPad deployments.",
      "Managed Apple Accounts are created on device by local end users using their personal credit cards."
    ],
    "answerIndex": 0,
    "explanation": "<p>Managed Apple Accounts are created and owned by the enterprise in Apple Business Manager or federated from Google Workspace / Microsoft Entra ID. They separate corporate data from personal data and disable consumer services like personal purchases, Apple Pay, and consumer iCloud features.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Managed accounts do not alter or bypass local FileVault encryption.</li><li><strong>C:</strong> Managed Apple Accounts are strictly required to use Shared iPad for business and education.</li><li><strong>D:</strong> Managed Apple Accounts require no credit card and are provisioned centrally by administrators.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Managed Apple Accounts = Institution-owned identities created via Apple Business Manager or IdP federation.</p>"
  },
  {
    "id": "j2_q36",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "In the continuous device compliance lifecycle, what step happens <strong>immediately after auditing</strong> identifies non-compliant Macs?",
    "options": [
      "Turn off all Insights checks so the score reaches 100%.",
      "Disable System Integrity Protection across the fleet.",
      "Erase every non-compliant laptop immediately without warning.",
      "Report findings and remediate non-compliant settings (e.g., via MDM profiles/scripts), then re-audit to confirm."
    ],
    "answerIndex": 3,
    "explanation": "<p>The lifecycle is Baseline → Audit → Report → Remediate → Re-audit. Re-auditing verifies the fix actually took effect.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always verify remediation with a follow-up check-in/re-audit.</p>"
  },
  {
    "id": "j2_q37",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "What does it mean when a recommendation in a compliance benchmark is designated as 'Scored'?",
    "options": [
      "Compliance with the setting directly affects the overall numeric evaluation score in an audit assessment, and failure indicates a non-compliant state.",
      "The setting is optional and has no bearing on audit evaluations.",
      "The setting must be configured manually by an Apple Genius.",
      "The setting requires purchasing a commercial scoring license from CIS."
    ],
    "answerIndex": 0,
    "explanation": "<p>In CIS benchmarks, 'Scored' recommendations represent consensus controls where compliance directly factors into the final audit score. A failure to implement a Scored recommendation reduces the total compliance percentage.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Optional or discretionary recommendations are typically designated as 'Not Scored'.</li><li><strong>C:</strong> Apple Genius retail technicians do not configure enterprise benchmark scores.</li><li><strong>D:</strong> Scored does not refer to commercial licensing.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Scored recommendation = Counts toward the official audit score. Not Scored = Informational or discretionary recommendation.</p>"
  },
  {
    "id": "j2_q38",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which macOS security feature prevents an attacker from injecting a rogue dynamic library (<strong>dylib hijacking</strong>) into a running application?",
    "options": [
      "AirDrop Restrictions",
      "Automated Device Enrollment",
      "Hardened Runtime",
      "FileVault Recovery Key"
    ],
    "answerIndex": 2,
    "explanation": "<p>Hardened Runtime protects code integrity at runtime by blocking code injection, unsigned dylib loading, memory tampering, and unauthorized debugging—and is required for notarization.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Sandbox limits what an app can touch; Hardened Runtime protects the app itself from tampering/injection.</p>"
  },
  {
    "id": "j2_q39",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "Malware wants to survive a reboot on macOS. Which mechanism is it <strong>most likely</strong> to abuse?",
    "options": [
      "Enabling FileVault with an escrowed PRK.",
      "Turning on Signed System Volume verification.",
      "Creating a malicious plist file inside ~/Library/LaunchAgents or /Library/LaunchDaemons.",
      "Updating XProtect definitions."
    ],
    "answerIndex": 2,
    "explanation": "<p>Launch Agents (per-user login) and Launch Daemons (system-wide boot) are the most common macOS Persistence mechanisms abused by malware.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Watch for suspicious .plist files in ~/Library/LaunchAgents or /Library/LaunchDaemons.</p>"
  },
  {
    "id": "j2_q40",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "How does <strong>Jamf Trust</strong> protect users when they tap a phishing link inside an <strong>SMS text message</strong> (smishing)?",
    "options": [
      "It forwards the SMS to all contacts.",
      "It disables the device's cellular antenna permanently.",
      "It deletes the user's Apple Account.",
      "It intercepts the web lookup when the browser opens the link, blocks the phishing domain, and warns the user."
    ],
    "answerIndex": 3,
    "explanation": "<p>Even outside corporate email gateways, smishing links open web connections that Jamf Trust's Web Threat Prevention intercepts and blocks in real time.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Phishing arrives via SMS, Slack, WhatsApp, and QR codes—endpoint web protection catches them all!</p>"
  },
  {
    "id": "j2_q41",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "A user downloads a <strong>Developer ID-signed app that was never notarized</strong>. What happens when they double-click it under default macOS Gatekeeper settings?",
    "options": [
      "XProtect permanently deletes the user's home directory.",
      "macOS automatically submits the app to the Mac App Store for human review.",
      "FileVault immediately decrypts the disk and reboots into Recovery.",
      "Gatekeeper blocks it from launching and warns that Apple cannot verify it is free of malicious software."
    ],
    "answerIndex": 3,
    "explanation": "<p>Since macOS Catalina, apps distributed outside the App Store must be both signed with a Developer ID AND notarized by Apple. Unnotarized quarantined apps are blocked by default.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Developer ID signature alone is no longer enough under default Gatekeeper—notarization is also required.</p>"
  },
  {
    "id": "j2_q42",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "Which of the following best exemplifies the concept of 'Assume Breach' in modern enterprise defense architecture?",
    "options": [
      "Surrendering all administrative control to external auditors.",
      "Refusing to install security patches because attackers will find exploits regardless.",
      "Allowing employees to share passwords freely across teams.",
      "Operating under the assumption that adversaries may already be inside the network, necessitating continuous endpoint monitoring, micro-segmentation, and rigorous telemetry collection."
    ],
    "answerIndex": 3,
    "explanation": "<p>'Assume Breach' is a foundational tenet of Zero Trust. Rather than believing an outer firewall will keep all attackers out, security teams assume adversaries will gain access, focusing heavily on rapid detection, least privilege, telemetry (via Jamf Protect), and limiting blast radiuses.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Auditing reviews posture; it does not take over system administration.</li><li><strong>B:</strong> Failing to patch directly violates baseline hygiene.</li><li><strong>C:</strong> Password sharing destroys non-repudiation and violates access control policies.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Assume Breach = Presume adversaries will penetrate the perimeter; focus on containment, real-time detection, and continuous verification.</p>"
  },
  {
    "id": "j2_q43",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "What is the recommended practice when updating a Plan in the Jamf Protect cloud portal?",
    "options": [
      "The administrator must revoke all FileVault recovery keys.",
      "All Macs must be placed into Single App Mode.",
      "Changes saved to a Plan in the Jamf Protect console automatically synchronize to endpoints during their regular check-in cycle without requiring reinstallation of the agent PKG.",
      "Administrators must physically touch every Mac and reinstall macOS."
    ],
    "answerIndex": 2,
    "explanation": "<p>Jamf Protect endpoints periodically check in with the cloud console (or when triggered via `jamfprotect checkin`). When a Plan is updated in the console (e.g. adding a new Analytic or Custom Prevent hash), enrolled endpoints pull the updated configuration silently.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> FileVault recovery keys are unaffected by Jamf Protect plan updates.</li><li><strong>B:</strong> Single App Mode is an iOS kiosk restriction.</li><li><strong>D:</strong> Physical contact is completely unnecessary; cloud management updates over the air.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Plan updates sync automatically over the air during agent check-in; no PKG reinstallation required.</p>"
  },
  {
    "id": "j2_q44",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "What is the main benefit of <strong>On-Device Content Filter (ODCF)</strong> on Apple devices?",
    "options": [
      "It enforces content filtering directly on the endpoint using Apple's Network Extension for fast, privacy-preserving protection without backhauling all web traffic through a proxy.",
      "It bypasses MDM completely.",
      "It disables all cellular radios while roaming.",
      "It installs legacy kernel extensions on iPadOS."
    ],
    "answerIndex": 0,
    "explanation": "<p>ODCF filters connections natively on-device—improving performance, preserving user privacy, and protecting endpoints consistently on or off the corporate network.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ODCF = native on-device filtering with better latency and privacy.</p>"
  },
  {
    "id": "j2_q45",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "How does a <strong>Bootstrap Token</strong> help IT admins manage Apple Silicon and T2 Macs enrolled via MDM?",
    "options": [
      "It replaces TLS certificates on internal web servers.",
      "It enables MDM to automatically grant Secure Tokens to mobile or newly created accounts for FileVault and OS updates.",
      "It stores a user's personal iCloud photos inside Jamf Protect.",
      "It disables Gatekeeper permanently for all downloaded DMG files."
    ],
    "answerIndex": 1,
    "explanation": "<p>A Bootstrap Token escrowed to MDM allows seamless Secure Token provisioning on Apple Silicon/T2 Macs, streamlining FileVault enablement and MDM-triggered macOS software updates.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Bootstrap Token = MDM automation for Secure Tokens, FileVault, and managed software updates.</p>"
  },
  {
    "id": "j2_q46",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Which process handles user-facing notifications (such as alerting a user that a malicious download was quarantined) in Jamf Protect?",
    "options": [
      "Setup Assistant",
      "com.jamf.protect.agent (running in the user GUI session)",
      "com.apple.kernel",
      "com.apple.finder"
    ],
    "answerIndex": 1,
    "explanation": "<p>Jamf Protect utilizes a two-part architecture: `com.jamf.protect.daemon` runs as root in the background handling low-level Endpoint Security events, while `com.jamf.protect.agent` runs in the context of the logged-in user to display native macOS Notification Center alerts when events occur.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Setup Assistant runs only during initial user onboarding.</li><li><strong>C:</strong> The kernel does not present GUI alert banners to users.</li><li><strong>D:</strong> The Finder handles file browsing, not third-party endpoint security notifications.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Daemon (`com.jamf.protect.daemon`) = Root-level security monitoring. Agent (`com.jamf.protect.agent`) = User-session GUI alerts.</p>"
  },
  {
    "id": "j2_q47",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "In Jamf Security Cloud, what does a 'Block Page' convey to an end user when they attempt to visit a restricted website?",
    "options": [
      "An invoice charging the employee for the blocked web request.",
      "A generic 404 Not Found error with no explanation.",
      "A legal summons demanding the user surrender their computer.",
      "A customizable notification informing the user that the requested site violates the organization's acceptable use policy, along with the category and an option to input a bypass code if authorized."
    ],
    "answerIndex": 3,
    "explanation": "<p>When a user navigates to a prohibited site, Jamf Security Cloud intercepts the request and serves a Block Page. The page displays organizational branding, states which policy was triggered (e.g. 'Social Networking is restricted during work hours'), and provides a bypass code field.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Employees are not billed for blocked web traffic.</li><li><strong>B:</strong> While 404 errors occur when files are missing on servers, Jamf provides a clear branded explanation page.</li><li><strong>C:</strong> Block pages are informational policy notices, not legal summons.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Block Page = Clear policy explanation to the user detailing why access was restricted and offering bypass entry if approved.</p>"
  },
  {
    "id": "j2_q48",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "What is the primary role of XProtect Remediator compared to traditional XProtect in modern macOS versions?",
    "options": [
      "XProtect Remediator disables user accounts that have failed password attempts three times.",
      "XProtect Remediator replaces FileVault full-disk encryption with cloud-based key escrow.",
      "XProtect Remediator acts as a proxy for all outgoing HTTPS traffic from Safari.",
      "XProtect Remediator actively scans for, remediates, and removes known malware infections in the background during periodic maintenance and wake cycles."
    ],
    "answerIndex": 3,
    "explanation": "<p>While traditional XProtect acts as a gatekeeper at application launch to block known malware signatures, XProtect Remediator contains a suite of modular remediation tools (such as DubRobber, Bastion, and Trovi) that periodically scan the system in the background and clean up active infections.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Account lockout is managed via PAM or directory services, not XProtect.</li><li><strong>B:</strong> Remediator has no role in disk encryption.</li><li><strong>C:</strong> Remediator is an endpoint malware detection/cleanup tool, not a web proxy.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> XProtect = Pre-launch detection. XProtect Remediator = Post-infection periodic background scan and remediation.</p>"
  },
  {
    "id": "j2_q49",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "What happens when a Jamf Protect Prevent List matches a binary while the Plan's Threat Prevention is set to <strong>Block and Report</strong>?",
    "options": [
      "Execution is blocked, an alert is reported to the portal, and an optional user notification can be displayed.",
      "The Mac permanently shuts down until shipped to Apple.",
      "Only an email digest is sent once per year.",
      "The binary runs normally with elevated root privileges."
    ],
    "answerIndex": 0,
    "explanation": "<p>In Block and Report mode, Threat Prevention terminates/blocks execution, quarantines known malware if applicable, logs an alert, and optionally notifies the user.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Prevent Lists require active Threat Prevention in the assigned Plan.</p>"
  },
  {
    "id": "j2_q50",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Why does Apple recommend <strong>System Extensions</strong> instead of legacy <strong>kernel extensions (kexts)</strong>?",
    "options": [
      "System Extensions bypass all TCC and code-signing requirements.",
      "System Extensions run directly inside Boot ROM before macOS loads.",
      "System Extensions run in isolated user space, improving OS stability and allowing Macs to stay in Full Security.",
      "Kernel extensions are required for modern Jamf Protect and Jamf Trust deployments."
    ],
    "answerIndex": 2,
    "explanation": "<p>Legacy kexts ran in privileged kernel space where bugs could crash macOS (kernel panics) and required lowering Secure Boot to Reduced Security on Apple Silicon. System Extensions execute safely in user space.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> System Extensions = user space + Full Security + Endpoint Security Framework.</p>"
  },
  {
    "id": "j2_q51",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "Why does Jamf Security Cloud support integrating with an <strong>Identity Provider (IdP)</strong> such as Microsoft Entra ID or Okta?",
    "options": [
      "To turn off XProtect updates.",
      "To replace APFS disk encryption on Macs.",
      "To bypass TLS certificate checking.",
      "To authenticate users seamlessly for ZTNA policies and correlate security alerts with user identity and groups."
    ],
    "answerIndex": 3,
    "explanation": "<p>IdP integration enables identity-aware ZTNA access rules, group-based policy scoping, and clearer user attribution in security reports.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Zero Trust requires Identity (IdP) + Device Posture (Jamf Trust/Protect).</p>"
  },
  {
    "id": "j2_q52",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "What is a 'Command and Control' (C2) server, and why is blocking connections to C2 domains critical?",
    "options": [
      "A server controlled by an attacker that sends commands to, and receives stolen data from, compromised machines across the internet.",
      "An Apple retail store server used for Genius Bar appointments.",
      "An authoritative time synchronization server used by Apple.",
      "The main database server hosting the Jamf Pro console."
    ],
    "answerIndex": 0,
    "explanation": "<p>Command and Control (C2) infrastructure is operated by adversaries to manage infected endpoints, deploy secondary payloads, and receive exfiltrated corporate data. Blocking C2 connections severs the communication link between malware and the attacker, neutralizing the threat.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Apple retail servers handle retail scheduling.</li><li><strong>C:</strong> Time servers use NTP and have no malicious intent.</li><li><strong>D:</strong> Jamf Pro is the legitimate administrative MDM console.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Blocking C2 domains prevents compromised devices from receiving attacker commands or exfiltrating stolen data.</p>"
  },
  {
    "id": "j2_q53",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "Which Content Filtering rule overrides a broad blocked category when a <strong>legitimate business website</strong> is wrongly categorized?",
    "options": [
      "A custom Allow (exception) rule for that specific domain/URL.",
      "Turning off TLS verification.",
      "Removing the Jamf Trust app from every device.",
      "Disabling Content Filtering globally for all users."
    ],
    "answerIndex": 0,
    "explanation": "<p>Custom allowlist rules grant narrow exceptions for verified business domains while keeping broad category protection active for everyone else.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Allowlist the exact domain—never turn off an entire security category!</p>"
  },
  {
    "id": "j2_q54",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "A company wants to prevent huge roaming bills for travelling staff using company iPhones. Which Jamf Security Cloud feature helps most?",
    "options": [
      "Enabling Reduced Security in Startup Security Utility.",
      "Disabling FileVault on the executives' MacBooks.",
      "Adding every app's SHA-256 hash to a Prevent List.",
      "Data Policy / Usage caps and the 'Optimised data usage' Content Filtering preset."
    ],
    "answerIndex": 3,
    "explanation": "<p>Data Policy monitors cellular/roaming usage, notifies users approaching thresholds, and can cap/throttle categories; 'Optimised data usage' further limits data-heavy traffic.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Roaming/cellular cost control = Data Policy + Optimised data usage / Block high bandwidth.</p>"
  },
  {
    "id": "j2_q55",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which security architecture feature ensures that the macOS operating system volume cannot be tampered with while the system is running?",
    "options": [
      "Keychain Access Master Key",
      "Signed System Volume (SSV) cryptographically sealed with a Merkle tree hash",
      "FileVault 2 Institutional Key",
      "Application Layer Firewall (ALF)"
    ],
    "answerIndex": 1,
    "explanation": "<p>The Signed System Volume (SSV) mounts the macOS system volume as a read-only snapshot. The kernel continuously validates the volume against a cryptographic seal (a Merkle tree hash rooted in the metadata). If any byte on the system volume is altered, the seal breaks and macOS refuses to boot.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> The Keychain stores passwords and certificates, not OS binaries.</li><li><strong>C:</strong> Institutional Recovery Keys allow IT to unlock FileVault, but do not protect system volume integrity.</li><li><strong>D:</strong> ALF controls incoming network socket connections to apps, not on-disk system files.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Signed System Volume (SSV) = Cryptographically sealed, read-only system snapshot; tampering breaks the seal and halts execution.</p>"
  },
  {
    "id": "j2_q56",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "How does Zero Trust Network Access (ZTNA) in Jamf Security Cloud improve security compared to a traditional enterprise VPN?",
    "options": [
      "ZTNA connects the device directly to the entire corporate subnet with unrestricted network-wide access.",
      "ZTNA eliminates the need for user passwords by broadcasting credentials over open Wi-Fi.",
      "ZTNA establishes micro-tunnels granting access only to specific authorized applications based on validated user identity and verified device security posture, rather than broad network access.",
      "ZTNA requires users to physically plug an Ethernet cable into their device."
    ],
    "answerIndex": 2,
    "explanation": "<p>Traditional VPNs grant broad 'castle-and-moat' network access, meaning a compromised laptop can scan and attack the entire internal LAN. ZTNA creates application-specific micro-tunnels. Users only gain access to the exact enterprise app they are authorized for, provided their device posture is compliant.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Connecting devices to the entire subnet is the dangerous flaw of traditional legacy VPNs.</li><li><strong>B:</strong> ZTNA never broadcasts cleartext credentials.</li><li><strong>D:</strong> ZTNA is cloud-native and operates seamlessly across cellular and Wi-Fi.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Traditional VPN = Broad network access (risky). ZTNA = Micro-tunnels to specific apps based on identity + device posture.</p>"
  },
  {
    "id": "j2_q57",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "A security admin notices an employee installed a <strong>banned messaging app</strong> on an iPhone and wants to stop its network traffic. What should they configure in Jamf Security Cloud?",
    "options": [
      "A macOS Unified Logging predicate.",
      "FileVault Deferred Enablement.",
      "A CIS Level 2 firewall benchmark.",
      "App Blocking using the messaging app's Bundle ID."
    ],
    "answerIndex": 3,
    "explanation": "<p>Jamf Security Cloud App Blocking stops traffic originating from specific applications by matching their unique Bundle ID.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Watchlist = report installs; App Blocking = block traffic by Bundle ID.</p>"
  },
  {
    "id": "j2_q58",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "What is the purpose of <strong>Analytic Sets</strong> in Jamf Protect?",
    "options": [
      "Block mobile phone numbers from sending SMS.",
      "Group related Analytics together so they can be assigned cleanly to specific Plans (e.g., Core macOS, Developers, Executives).",
      "Replace the macOS Login Window with a CAPTCHA.",
      "Store user Wi-Fi passwords in plaintext."
    ],
    "answerIndex": 1,
    "explanation": "<p>Analytic Sets bundle individual Jamf-managed or custom Analytics so admins can apply the right set of detections to each Plan without managing rules one-by-one per Mac.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Analytics → Analytic Sets → Plan → Enrolled Macs.</p>"
  },
  {
    "id": "j2_q59",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "Which Content Filtering preset is designed specifically to curb <strong>streaming video and large downloads</strong> that congest corporate bandwidth?",
    "options": [
      "Active threat only",
      "Block high risk",
      "Block high bandwidth",
      "Passkey enforcement"
    ],
    "answerIndex": 2,
    "explanation": "<p>The <em>Block high bandwidth</em> preset targets bandwidth-heavy categories like video streaming, gaming downloads, and peer-to-peer traffic.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Streaming/downloads = Block high bandwidth. Security threats = Block high risk. Cellular savings = Optimised data usage.</p>"
  },
  {
    "id": "j2_q60",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "On an Apple Silicon Mac, where is the <strong>Secure Boot level</strong> (Full, Reduced, or Permissive) stored?",
    "options": [
      "In a plaintext text file on the user's Desktop.",
      "Per-OS installation in a cryptographically signed LocalPolicy protected by the Secure Enclave.",
      "Inside the browser's History database.",
      "Only on Jamf Protect's cloud servers."
    ],
    "answerIndex": 1,
    "explanation": "<p>Each macOS installation on Apple Silicon has its own signed LocalPolicy sealed by the Secure Enclave, allowing different security policies if multiple OS volumes exist.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Apple Silicon = per-volume LocalPolicy signed by the Secure Enclave.</p>"
  },
  {
    "id": "j2_q61",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "What is the primary benefit of using Jamf Protect over traditional, cross-platform enterprise antivirus tools on macOS?",
    "options": [
      "Jamf Protect requires disabling System Integrity Protection.",
      "Jamf Protect completely replaces the need for macOS software updates.",
      "Jamf Protect is purpose-built exclusively for macOS, leveraging native Apple security APIs (Endpoint Security framework) for minimal CPU/memory overhead and day-zero OS compatibility.",
      "Jamf Protect allows Macs to execute Android APK packages natively."
    ],
    "answerIndex": 2,
    "explanation": "<p>Traditional cross-platform AV agents are often ported from Windows, using heavy kernel hooks or inefficient background polling that causes high battery drain and kernel panics. Jamf Protect is engineered natively in Swift using Apple's Endpoint Security framework, ensuring lightweight performance and immediate compatibility with new macOS releases.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Jamf Protect runs in harmony with SIP and requires SIP to remain enabled.</li><li><strong>B:</strong> No security tool replaces regular OS patching and updates.</li><li><strong>D:</strong> Jamf Protect does not provide an Android runtime environment.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Protect advantage = Apple-native architecture, Endpoint Security framework, minimal performance overhead, zero-day OS readiness.</p>"
  },
  {
    "id": "j2_q62",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "What is the primary role of 'DNS-over-HTTPS' (DoH) or secure DNS routing within the Jamf Trust network architecture?",
    "options": [
      "To bypass Apple Developer ID requirements.",
      "To increase screen resolution on MacBook displays.",
      "To encrypt DNS requests so that local network eavesdroppers cannot see which domains an employee is visiting, while routing queries through Jamf Security Cloud for security inspection.",
      "To reformat internal flash memory."
    ],
    "answerIndex": 2,
    "explanation": "<p>Traditional DNS queries are sent in cleartext (UDP port 53), allowing local coffee shop eavesdroppers or malicious ISPs to snoop on browsing. Jamf Trust encrypts DNS traffic via DoH/secure tunnels to Jamf Security Cloud, ensuring privacy and applying real-time threat filtering.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Developer ID requirements are enforced by Gatekeeper, not DNS.</li><li><strong>B:</strong> Display resolution is managed by display hardware and OS graphics frameworks.</li><li><strong>D:</strong> Disk formatting has no relation to DNS encryption.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Encrypted DNS (DoH) shields user browsing queries from local network snoopers while enforcing security inspection.</p>"
  },
  {
    "id": "j2_q63",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "In Jamf Security Cloud, what is a 'Security Category' versus an 'Acceptable Use Category' in Content Filtering?",
    "options": [
      "There is no difference between them.",
      "Security Categories contain threats like phishing, malware, and command-and-control, while Acceptable Use Categories contain non-malicious but non-work-related sites like social media, gambling, and streaming.",
      "Security Categories apply to Mac computers, while Acceptable Use Categories apply to printers.",
      "Acceptable Use Categories require payment to unlock, while Security Categories are free."
    ],
    "answerIndex": 1,
    "explanation": "<p>Jamf Security Cloud distinguishes between hard security threats and corporate acceptable use policies. Security categories (phishing, spyware, C2) should almost always be blocked permanently, while Acceptable Use categories (social media, games) can be scheduled or tailored by department.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> They serve distinct operational goals (threat defense vs workplace productivity).</li><li><strong>C:</strong> Both categories apply across mobile and desktop operating systems.</li><li><strong>D:</strong> Neither category incurs per-request fees.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Security Categories = Active threats (phishing, C2). Acceptable Use Categories = Productivity/policy (gambling, social media, adult).</p>"
  },
  {
    "id": "j2_q64",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "What does a <strong>CDHash</strong> (Code Directory Hash) uniquely identify in a Jamf Protect Prevent List?",
    "options": [
      "A user's FileVault Personal Recovery Key.",
      "One specific code-signed build/version of a binary.",
      "Every app produced by an entire software company forever.",
      "The MAC address of a MacBook's Wi-Fi chip."
    ],
    "answerIndex": 1,
    "explanation": "<p>A CDHash uniquely fingerprints a single signed release of a binary—ideal when blocking a vulnerable signed version while allowing the patched version.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Vulnerable signed v1.2 (allow patched v1.3) = CDHash.</p>"
  },
  {
    "id": "j2_q65",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "What is the security rationale behind enforcing a short inactivity screen lock timer (e.g. 5 minutes or less) in CIS Benchmarks?",
    "options": [
      "To mitigate unauthorized physical access and shoulder-surfing when an employee steps away from an unattended workstation.",
      "To accelerate GPU hardware cooling cycles.",
      "To force the Mac to check in with Jamf Pro every five minutes.",
      "To download the latest macOS installer automatically."
    ],
    "answerIndex": 0,
    "explanation": "<p>Physical security is an essential tier of defense. If a user walks away from their laptop in an office, café, or airport, an unlocked session allows an attacker immediate physical access to extract data, install malware, or access enterprise sessions. A short screen lock timer locks the session quickly.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> GPU cooling is handled by dynamic thermal management and fans, not screen savers.</li><li><strong>C:</strong> Jamf Pro check-in frequency is determined by MDM polling schedules, not screen lock timers.</li><li><strong>D:</strong> Software updates are scheduled by MDM update policies.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Screen lock timeout = Defense against physical 'walk-up' attacks on unattended computers.</p>"
  },
  {
    "id": "j2_q66",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "A managed phone running an <strong>outdated, vulnerable OS</strong> attempts to open a sensitive company SaaS app. What does a <strong>Zero Trust</strong> policy recommend?",
    "options": [
      "Restrict or deny access based on elevated device risk until the OS is updated to a compliant version.",
      "Promote the user to global administrator.",
      "Turn off the device's passcode requirement.",
      "Allow unrestricted access automatically because the user typed the right password once."
    ],
    "answerIndex": 0,
    "explanation": "<p>Zero Trust evaluates both user identity AND device health posture continuously—blocking or limiting access when a device carries known OS vulnerabilities or active threats.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Valid password alone is NOT enough in Zero Trust if the device posture is unhealthy.</p>"
  },
  {
    "id": "j2_q67",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "What is the main advantage of an escrowed <strong>Personal Recovery Key (PRK)</strong> over an <strong>Institutional Recovery Key (IRK)</strong>?",
    "options": [
      "An IRK cannot be used with Apple Silicon hardware under any circumstances.",
      "A PRK automatically bypasses TCC privacy prompts.",
      "A PRK works even if the Mac has never had FileVault enabled.",
      "Each Mac gets a unique PRK, so leaking one key compromises only a single device instead of the entire fleet."
    ],
    "answerIndex": 3,
    "explanation": "<p>PRKs are unique per Mac and escrowed individually in MDM, minimizing blast radius if a single key is exposed. IRKs are a shared master key/certificate across devices.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> PRK = unique per Mac (best practice). IRK = shared fleet key (higher blast radius).</p>"
  },
  {
    "id": "j2_q68",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "Several employees report receiving the exact same <strong>new phishing webpage</strong>. What is the BEST immediate response in Jamf Security Cloud?",
    "options": [
      "Ask employees to disable TLS warnings in their browsers.",
      "Add the domain/URL to a custom block rule in Content Filtering / Web Threat Prevention so all managed devices are protected immediately.",
      "Switch the entire portal permanently to Log-only mode.",
      "Turn off FileVault on all company MacBooks."
    ],
    "answerIndex": 1,
    "explanation": "<p>Blocking the malicious domain via custom Content Filtering / Threat Prevention rules immediately protects every managed mobile and desktop endpoint across the fleet—even off the corporate network.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Custom block rules allow rapid protection against emerging phishing domains.</p>"
  },
  {
    "id": "j2_q69",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "A malware sample zips up confidential spreadsheets and uploads them via <code>curl</code> to an external cloud bucket. Which MITRE tactic describes the upload step?",
    "options": [
      "Exfiltration",
      "Initial Access",
      "Execution",
      "Defense Evasion"
    ],
    "answerIndex": 0,
    "explanation": "<p>Compressing/archiving data is Collection; transmitting that stolen data out of the organization's network is Exfiltration.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Stealing/staging locally = Collection. Sending data outside = Exfiltration.</p>"
  },
  {
    "id": "j2_q70",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Which Prevent List identifier blocks <strong>only one exact unsigned script or single file version</strong> based on its exact bytes?",
    "options": [
      "SHA-256 / SHA-1 file hash",
      "Team ID",
      "Bundle Category",
      "IP Address range"
    ],
    "answerIndex": 0,
    "explanation": "<p>Cryptographic file hashes (SHA-256 / SHA-1) change completely if even a single byte is altered—making them the narrowest Prevent List selector and great for unsigned files.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Exact bytes / unsigned file = SHA-256.</p>"
  },
  {
    "id": "j2_q71",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "In the macOS Security Compliance Project (mSCP), which file format is used to define customized rule selections in a tailoring file?",
    "options": [
      "Binary Property List (.plist)",
      "YAML (.yaml)",
      "Executable Shell (.sh)",
      "Rich Text Format (.rtf)"
    ],
    "answerIndex": 1,
    "explanation": "<p>mSCP uses YAML (`.yaml`) files for tailoring configurations. Inside a tailoring file, administrators specify which rules are enabled or disabled, and override default parameters (e.g., `system_settings_screen_saver_timeout_value: 300`).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Configuration profiles are plist/XML, but mSCP tailoring definitions use YAML.</li><li><strong>C:</strong> Shell scripts can be generated by mSCP for remediation, but the tailoring input file is YAML.</li><li><strong>D:</strong> RTF is a formatted word processing text format, not used for structured compliance definitions.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> mSCP tailoring file format = YAML (.yaml).</p>"
  },
  {
    "id": "j2_q72",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "What is the primary security function of the Signed System Volume (SSV) in macOS?",
    "options": [
      "It backs up the user's photos to iCloud.",
      "It cryptographically seals the macOS system volume with a Merkle tree hash, preventing startup if any byte of the OS has been modified",
      "It enforces password rotation every 90 days.",
      "It encrypts user documents with AES-128."
    ],
    "answerIndex": 1,
    "explanation": "<p></p>"
  },
  {
    "id": "j2_q73",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "Which feature lets Jamf Security Cloud enforce family-safe search results on platforms like <strong>Google and YouTube</strong>?",
    "options": [
      "System Integrity Protection (SIP).",
      "Safe Search / YouTube Restricted Mode settings in Content Filtering.",
      "Boot ROM LocalPolicy.",
      "Prevent List CDHash matching."
    ],
    "answerIndex": 1,
    "explanation": "<p>Content Filtering policies can enforce Google SafeSearch, Bing SafeSearch, and YouTube Restricted Mode automatically across managed endpoints.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Schools and regulated orgs frequently enable SafeSearch + YouTube Restricted Mode in Content Filtering.</p>"
  },
  {
    "id": "j2_q74",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "What is the primary definition of 'Telemetry' within the Jamf Protect ecosystem?",
    "options": [
      "A monthly invoice sent to the finance team.",
      "A continuous stream of raw endpoint event data (process executions, file writes) forwarded to a data lake or SIEM for threat hunting, regardless of whether an alert was triggered",
      "The hardware battery discharge rate over time.",
      "An alert generated only when ransomware is confirmed on a device."
    ],
    "answerIndex": 1,
    "explanation": "<p></p>"
  },
  {
    "id": "j2_q75",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "What is the primary difference between a CIS Benchmark Level 1 profile and a Level 2 profile for macOS?",
    "options": [
      "Level 1 applies only to iPhones, whereas Level 2 applies exclusively to Mac computers.",
      "Level 1 disables all network access, whereas Level 2 enables automatic patching.",
      "Level 1 provides a foundational security posture with minimal operational impact, whereas Level 2 provides deeper defense-in-depth for high-security environments at the cost of reduced functionality or user convenience.",
      "Level 1 is free of charge, whereas Level 2 requires paid enterprise licensing from Apple."
    ],
    "answerIndex": 2,
    "explanation": "<p>CIS Benchmarks divide recommendations into Level 1 and Level 2 profiles. Level 1 represents practical baseline security that can be implemented widely without severely interrupting user workflows. Level 2 represents higher defense-in-depth controls for sensitive or regulated environments, which may limit certain features (e.g. disabling Bluetooth sharing or remote management).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> CIS publishes distinct benchmarks for macOS and iOS/iPadOS; Level 1 and 2 exist within each benchmark.</li><li><strong>B:</strong> Neither profile disables all network access.</li><li><strong>D:</strong> CIS Benchmark PDFs and guidance documents are openly accessible to the public without Apple licensing fees.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Level 1 = Practical baseline with low business impact. Level 2 = Maximum hardening/defense-in-depth for high-risk environments.</p>"
  },
  {
    "id": "j2_q76",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "What does a <strong>sub-technique identifier</strong> like <code>T1543.001</code> signify in MITRE ATT&CK?",
    "options": [
      "A specific implementation (.001, Launch Agent) nested under a broader parent technique (T1543, Create or Modify System Process).",
      "A Jamf Pro serial number format.",
      "A severity rating out of 1,543 points.",
      "A version number for macOS Sequoia."
    ],
    "answerIndex": 0,
    "explanation": "<p>MITRE ATT&CK IDs follow the pattern Txxxx (Technique) and Txxxx.yyy (Sub-technique). T1543.001 specifically denotes macOS Launch Agent persistence.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Dot suffix (.001, .002) = Sub-technique providing OS-specific precision.</p>"
  },
  {
    "id": "j2_q77",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "What does device 'Supervision' signify in the Apple device management ecosystem?",
    "options": [
      "The device screen is continuously recorded and streamed to the Jamf Pro administrator console.",
      "The device is exempt from FileVault full-disk encryption requirements.",
      "The device has been placed into a reduced performance state to conserve battery longevity.",
      "The device is recognized as organizationally owned, unlocking higher-level management commands, granular restrictions, and silent updates."
    ],
    "answerIndex": 3,
    "explanation": "<p>Supervision indicates that a device is owned by an institution rather than a private consumer. It unlocks advanced management capabilities such as disabling AirDrop, blocking App Store installation, enforcing lost mode, managing activation lock, and applying non-removable profiles.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Apple platforms do not allow continuous hidden screen recording by MDM.</li><li><strong>B:</strong> Supervised devices can—and usually must—enforce FileVault encryption via MDM.</li><li><strong>C:</strong> Low Power Mode handles battery conservation, not Supervision.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Supervision = Institutional ownership flag that unlocks advanced enterprise restrictions and controls.</p>"
  },
  {
    "id": "j2_q78",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "What is an Activation Lock Bypass Code (ALBC), and why is it critical for enterprise fleet management?",
    "options": [
      "An escrowed code generated by MDM that allows an administrator to unlock and wipe a device if an employee departs without removing their personal Apple Account.",
      "A developer key that bypasses Gatekeeper restrictions on macOS.",
      "A token that allows unlimited free downloads from the App Store.",
      "A cryptographic PIN used to disable System Integrity Protection from Recovery Mode."
    ],
    "answerIndex": 0,
    "explanation": "<p>If Activation Lock is enabled on an organization-owned device and the user departs without signing out of their personal Apple Account, the device becomes a brick. The Activation Lock Bypass Code (ALBC) is escrowed by Jamf Pro during enrollment, allowing IT to clear Activation Lock and reuse the device.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Gatekeeper has no connection to Activation Lock.</li><li><strong>C:</strong> Volume purchasing licenses apps, not bypass codes.</li><li><strong>D:</strong> SIP is disabled only in Recovery Mode via terminal commands, not with an ALBC.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ALBC saves devices from becoming bricks when departed employees leave their personal iCloud accounts logged in.</p>"
  },
  {
    "id": "j2_q79",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "What does <strong>Unified Logging</strong> in Jamf Protect allow administrators to do?",
    "options": [
      "Automatically rotate every user's Apple Account password.",
      "Block third-party iOS apps by Bundle ID.",
      "Replace the macOS Login Window.",
      "Filter specific entries from the native macOS os_log database using NSPredicate expressions and forward them to a SIEM or data store."
    ],
    "answerIndex": 3,
    "explanation": "<p>macOS Unified Logging generates enormous volumes of system logs. Jamf Protect lets admins write targeted NSPredicate filters so only high-value security logs leave the endpoint.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Unified Logging = NSPredicate-filtered os_log collection.</p>"
  },
  {
    "id": "j2_q80",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "How are Jamf Protect Analytics aligned with the MITRE ATT&CK framework within the Jamf Protect console?",
    "options": [
      "Analytics only monitor Windows PowerShell commands.",
      "MITRE ATT&CK matrices are converted into PDF receipts sent to the finance team.",
      "Each Analytic is tagged with corresponding MITRE ATT&CK Tactics and Techniques, allowing security teams to filter detections and understand adversary objectives.",
      "Analytics require all Macs to run macOS 10.10 Yosemite."
    ],
    "answerIndex": 2,
    "explanation": "<p>Jamf Protect natively maps its Analytics library to the MITRE ATT&CK Enterprise Matrix for macOS. Each Analytic lists the specific Tactic (e.g. Persistence) and Technique (e.g. T1543.001 LaunchDaemons), making incident response seamless.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Jamf Protect is designed specifically for macOS, not Windows.</li><li><strong>B:</strong> MITRE matrices are threat models, not financial accounting receipts.</li><li><strong>D:</strong> Jamf Protect requires modern versions of macOS supporting System Extensions.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Protect Analytics are tagged directly with MITRE ATT&CK tactics and technique IDs (e.g., T1543.001).</p>"
  },
  {
    "id": "j2_q81",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which macOS security feature prevents untrusted dynamic libraries from being injected into a running process via DYLD environment variables?",
    "options": [
      "Hardened Runtime (Library Validation)",
      "Setup Assistant",
      "Local Network Privacy",
      "FileVault 2"
    ],
    "answerIndex": 0,
    "explanation": "<p>The Hardened Runtime protects an application's process integrity. One of its fundamental flags is Library Validation, which prevents an application from loading dynamic libraries (dylibs) unless they are signed by Apple or by the same developer team ID, neutralizing DYLD_INSERT_LIBRARIES injection attacks.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Setup Assistant is the initial account creation wizard.</li><li><strong>C:</strong> Local Network Privacy controls app access to scan other devices on the LAN.</li><li><strong>D:</strong> FileVault encrypts disk sectors, not memory or process execution.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Hardened Runtime + Library Validation stops attackers from injecting malicious dynamic libraries into legitimate processes.</p>"
  },
  {
    "id": "j2_q82",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "When deploying Jamf Protect via Jamf Pro, which three configuration items are mandatory for proper operation on macOS?",
    "options": [
      "The Jamf Protect Installer PKG, a Jamf Protect Scope profile (containing the tenant URL and registration token), and a System Extension / PPPC approval profile.",
      "An AirPrint profile, a Bluetooth profile, and an Energy Saver profile.",
      "A VPN profile, an Exchange profile, and a Font payload.",
      "A Dock payload, a Wallpaper payload, and an Apple Account login payload."
    ],
    "answerIndex": 0,
    "explanation": "<p>A complete Jamf Protect deployment requires: 1) The agent PKG installer; 2) The Scope configuration profile that registers the agent with the Jamf Protect cloud tenant; and 3) Management profiles that approve the System Extension and grant Full Disk Access via PPPC.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Printers, Bluetooth, and Energy Saver have no relevance to endpoint security agent deployment.</li><li><strong>C:</strong> VPN and Exchange profiles configure networking and email, not endpoint security.</li><li><strong>D:</strong> Dock and Wallpaper payloads are user interface customizations.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Protect Trifecta: Installer PKG + Scope/Enrollment Profile + System Extension & PPPC (Full Disk Access) Profile.</p>"
  },
  {
    "id": "j2_q83",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "What is the purpose of the Jamf Protect Scope configuration profile deployed to client Macs?",
    "options": [
      "It contains the unique tenant URL and registration token that instructs the agent which Jamf Protect cloud instance to communicate with.",
      "It configures the local audio volume.",
      "It uninstalls all third-party web browsers.",
      "It sets the desktop background wallpaper."
    ],
    "answerIndex": 0,
    "explanation": "<p>The Scope configuration profile (downloaded from the Jamf Protect console and deployed via Jamf Pro) contains the cryptographic registration token and endpoint URL for the organization's tenant. Without it, the installed agent does not know where to register or check in.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Audio volume is a local user setting.</li><li><strong>C:</strong> Jamf Protect does not uninstall web browsers.</li><li><strong>D:</strong> Desktop wallpaper is managed via custom settings or branding profiles.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Protect Scope Profile = The registration payload providing the cloud tenant URL and authorization token.</p>"
  },
  {
    "id": "j2_q84",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Which macOS command lists active <strong>System Extensions</strong> (such as Jamf Protect's Endpoint Security extension) to verify deployment?",
    "options": [
      "systemextensionsctl list",
      "whoami",
      "sw_vers",
      "diskutil list"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>systemextensionsctl list</code> displays installed, activated, and enabled System Extensions along with their Team ID and version.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Check <code>systemextensionsctl list</code> when verifying Jamf Protect extension activation.</p>"
  },
  {
    "id": "j2_q85",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "What <strong>alert statuses</strong> are commonly used during Jamf Protect alert triage to track investigation progress?",
    "options": [
      "Encrypted, Decrypted, and Formatted.",
      "Uploaded, Printed, and Archived.",
      "Allowed, Ignored, and Deleted Permanently.",
      "New, In Progress, and Resolved (with analyst notes)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Tracking alert status (e.g., New → In Progress → Resolved) with investigation notes creates an audit trail for SOC teams and compliance reviews.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always leave context notes when resolving alerts!</p>"
  },
  {
    "id": "j2_q86",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "How can an admin roll out a new Jamf Security Cloud Threat Prevention category safely to 5,000 employees?",
    "options": [
      "Enable the category in Log-only mode first (or pilot Active mode on a small IT test group), review event logs, then switch to Active mode.",
      "Remove all Content Filtering rules simultaneously.",
      "Enable Active mode for everyone on Friday evening without testing.",
      "Disable the Jamf Trust app until alerts stop."
    ],
    "answerIndex": 0,
    "explanation": "<p>Phased rollouts (Log-only → pilot group → broad Active enforcement) catch false positives and workflow impacts before affecting the whole organization.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Same safe rollout rule in both portals: Log-only / Report Only → Pilot → Active / Block & Report!</p>"
  },
  {
    "id": "j2_q87",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Can a Jamf Protect administrator assign <strong>different Plans</strong> to different groups of Macs (e.g., testing vs. production)?",
    "options": [
      "Only by disabling System Integrity Protection first.",
      "No — every Mac in a tenant must share one unchangeable Plan.",
      "Yes — multiple Plans can be created and scoped to distinct computer groups via MDM configuration profiles.",
      "Only if the Macs are running Intel CPUs."
    ],
    "answerIndex": 2,
    "explanation": "<p>Organizations routinely maintain separate Plans for Pilot/Test, General Staff, Developers, and High-Risk teams to stage rule updates and Threat Prevention modes safely.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Separate Pilot vs. Production Plans are a Jamf best practice!</p>"
  },
  {
    "id": "j2_q88",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "Which non-profit organization publishes widely recognized, consensus-based security configuration benchmarks for macOS and iOS?",
    "options": [
      "Institute of Electrical and Electronics Engineers (IEEE)",
      "Center for Internet Security (CIS)",
      "World Wide Web Consortium (W3C)",
      "International Organization for Standardization (ISO)"
    ],
    "answerIndex": 1,
    "explanation": "<p>The Center for Internet Security (CIS) develops and maintains the CIS Apple macOS Benchmarks. These benchmarks provide prescriptive, consensus-derived guidance to help organizations establish a hardened baseline for Apple devices.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> IEEE establishes networking and hardware physical layer standards (like 802.11 Wi-Fi).</li><li><strong>C:</strong> W3C defines web markup standards (HTML, CSS, DOM).</li><li><strong>D:</strong> ISO develops broad global management and security standards (like ISO/IEC 27001), but does not author specific macOS configuration benchmarks.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> CIS Benchmarks = The gold standard for consensus-based technical configuration hardening on macOS.</p>"
  },
  {
    "id": "j2_q89",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "A SOC analyst opens a Jamf Protect alert and confirms it matches an <strong>expected, authorized Jamf Pro IT script</strong>. What should the analyst do?",
    "options": [
      "Ignore the Alerts queue entirely for the rest of the month.",
      "Immediately disable Threat Prevention on every Mac in the company.",
      "Mark it resolved with investigation notes—and if noisy, apply narrow tuning/exceptions rather than disabling the whole Analytic globally.",
      "Delete the Analytic from all Plans permanently."
    ],
    "answerIndex": 2,
    "explanation": "<p>Documenting context and narrowly tuning avoids blind spots while eliminating alert fatigue. Disabling a high-value Analytic globally leaves the fleet exposed to real attacks.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Never turn off a strong detection globally because of one approved admin tool!</p>"
  },
  {
    "id": "j2_q90",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "An admin wants to block all versions of a specific signed app (e.g., <code>com.example.torrentapp</code>) while still allowing <strong>other apps from the same developer</strong>. Which Prevent List identifier is best?",
    "options": [
      "Serial Number",
      "SHA-256 of v1.0 only",
      "Signing ID",
      "Team ID"
    ],
    "answerIndex": 2,
    "explanation": "<p>Signing ID targets a specific signed application across updates/versions without blocking unrelated apps sharing the same developer Team ID.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> One app across updates (keep vendor's other apps working) = Signing ID.</p>"
  },
  {
    "id": "j2_q91",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which two directories are protected by SIP by default—and which common location is <strong>NOT</strong> protected by SIP?",
    "options": [
      "/System and /bin are protected; /usr/local is NOT protected.",
      "/usr/local and ~/Downloads are protected; /System is NOT protected.",
      "Only ~/Documents is protected by SIP.",
      "/Applications/Utilities and /System are NOT protected; /tmp is protected."
    ],
    "answerIndex": 0,
    "explanation": "<p>SIP protects OS paths like /System, /bin, /sbin, /usr (with the explicit exception of /usr/local), and pre-installed Apple apps. Tools like Homebrew and third-party CLI utilities install into /usr/local.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Watch out for the /usr/local exception in SIP questions!</p>"
  },
  {
    "id": "j2_q92",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "What permissions must be granted to the Jamf Protect daemon and agent via an MDM PPPC profile to ensure complete monitoring visibility across macOS?",
    "options": [
      "Full Disk Access (SystemPolicyAllFiles)",
      "Bluetooth pairing access",
      "Location Services always-on access",
      "Camera and Microphone recording rights"
    ],
    "answerIndex": 0,
    "explanation": "<p></p>"
  },
  {
    "id": "j2_q93",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "An attacker runs <code>xattr -d com.apple.quarantine /Applications/FakeApp.app</code> on a Mac. Which MITRE ATT&CK tactic does this map to?",
    "options": [
      "Impact",
      "Defense Evasion",
      "Reconnaissance",
      "Exfiltration"
    ],
    "answerIndex": 1,
    "explanation": "<p>Stripping the quarantine attribute bypasses Gatekeeper checks so an untrusted app launches silently—classic Defense Evasion (Subvert Trust Controls).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Bypassing Gatekeeper, disabling logs, or hiding files = Defense Evasion.</p>"
  },
  {
    "id": "j2_q94",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "Which Apple framework gives modern security agents like Jamf Protect safe, user-space visibility to <strong>authorize or block process executions</strong> in real time?",
    "options": [
      "SpriteKit",
      "Endpoint Security Framework (ESF)",
      "Core Audio Framework",
      "AirPlay Framework"
    ],
    "answerIndex": 1,
    "explanation": "<p>Apple's Endpoint Security Framework (ESF) is the modern C API used by System Extensions to subscribe to and authorize/deny process, file, mount, and auth events without kernel extensions.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ESF powers modern macOS EDR tools like Jamf Protect.</p>"
  },
  {
    "id": "j2_q95",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Which of the following information is displayed when executing the command `jamfprotect info` in Terminal?",
    "options": [
      "The Wi-Fi WPA2 pre-shared key.",
      "The user's iCloud password in plaintext.",
      "The complete history of all websites visited by the user over the past year.",
      "Agent version, active Plan name, Plan hash, and connection status to the Jamf Protect cloud."
    ],
    "answerIndex": 3,
    "explanation": "<p>`jamfprotect info` returns vital agent telemetry: the installed software version, the name of the assigned Plan, the cryptographic hash of the current Plan, and whether the agent is successfully connected to the cloud console.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Wi-Fi keys are stored in the Keychain.</li><li><strong>B:</strong> Passwords are never exposed by CLI security commands.</li><li><strong>C:</strong> Browsing history is not printed by `jamfprotect info`.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> `jamfprotect info` = Quick troubleshooting check for agent version, active Plan, and cloud connectivity.</p>"
  },
  {
    "id": "j2_q96",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Medium",
    "question": "Jamf Protect Insights shows 35 Macs are <strong>non-compliant</strong> because the macOS Firewall is off. What happens next automatically?",
    "options": [
      "Insights forces a macOS upgrade to fix it automatically.",
      "Jamf Protect immediately wipes the 35 Macs.",
      "Nothing changes on the Macs automatically—Insights only reports status, so IT must deploy an MDM profile or remediation script (e.g., via Jamf Pro) to enable the firewall.",
      "Apple Support remotely turns on the firewall."
    ],
    "answerIndex": 2,
    "explanation": "<p>Insights is a read-only auditing tool. Remediation requires MDM enforcement (such as a Jamf Pro configuration profile or script), after which Insights re-checks compliance.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Insights = Detect/Report. Jamf Pro / MDM = Fix/Enforce.</p>"
  },
  {
    "id": "j2_q97",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "What does Apple's software notarization service verify before issuing a notarization ticket for a Developer ID app?",
    "options": [
      "That the application meets the design and user experience standards of the Mac App Store.",
      "That the software is free from known malicious code, has been signed with the Hardened Runtime enabled, and does not contain unresolved security issues.",
      "That the organization purchasing the application possesses an active Apple Business Manager account.",
      "That the application code has been encrypted and compiled specifically for Apple Silicon hardware."
    ],
    "answerIndex": 1,
    "explanation": "<p>Notarization is an automated Apple service that scans Developer ID-signed software for malicious components, checks for code-signing flaws, and verifies that the Hardened Runtime is enabled. Once verified, Apple issues a notarization ticket that the developer staples to the app.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Human UI/UX app review only applies to the Mac App Store, whereas notarization is an automated security scan for independent apps distributed outside the App Store.</li><li><strong>C:</strong> Apple Business Manager is for volume purchasing and Automated Device Enrollment, not app notarization.</li><li><strong>D:</strong> Notarization does not encrypt code and supports Universal 2 binaries (both Intel and Apple Silicon).</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Notarization is NOT Mac App Store review; it is an automated Apple security scan for non-App Store Developer ID software.</p>"
  },
  {
    "id": "j2_q98",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Medium",
    "question": "What does <strong>Mobile Threat Defense (MTD)</strong> in Jamf Security Cloud check on managed iOS/iPadOS devices?",
    "options": [
      "Printed paper stock levels.",
      "macOS kernel extensions in /Library/Extensions.",
      "CPU overclocking speeds and fan curves.",
      "OS vulnerabilities, jailbreaks, risky network/Wi-Fi attacks, phishing, malicious links, and risky app configurations."
    ],
    "answerIndex": 3,
    "explanation": "<p>MTD detects device-level risks (outdated/vulnerable OS, jailbreaks), network risks (rogue Wi-Fi, MitM), and app/web threats (phishing, C2, risky apps).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> MTD protects the mobile stack across Device, Network, App, and Web/Phishing vectors.</p>"
  },
  {
    "id": "j2_q99",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Medium",
    "question": "What is the security hazard of leaving the 'Guest User' account enabled with full login rights on an encrypted corporate Mac?",
    "options": [
      "It lowers the Gatekeeper security level to Permissive.",
      "It allows an unauthorized individual in physical possession of the Mac to boot into a Safari-only session without knowing any employee credentials.",
      "It reveals the FileVault Personal Recovery Key on the screen.",
      "It immediately deletes the Jamf Protect agent from the hard drive."
    ],
    "answerIndex": 1,
    "explanation": "<p>When FileVault is enabled, allowing a Guest User lets someone reboot the Mac into a temporary Safari-only guest environment without authenticating to FileVault. CIS Benchmarks recommend disabling the Guest account to prevent unauthorized physical use.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Guest accounts do not alter Gatekeeper policy.</li><li><strong>C:</strong> Recovery keys are never displayed in the login window.</li><li><strong>D:</strong> The Guest environment runs in a temporary volume and cannot delete Jamf Protect.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> CIS recommends disabling the Guest User account to eliminate unauthorized physical access to the device.</p>"
  },
  {
    "id": "j2_q100",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Medium",
    "question": "What security attribute must an application typically possess to open on macOS without triggering a Gatekeeper block or warning prompt?",
    "options": [
      "An APNs push certificate",
      "A valid Apple Developer ID signature and an Apple Notarization ticket",
      "Root privileges granted via sudo",
      "A commercial license key purchased from Jamf"
    ],
    "answerIndex": 1,
    "explanation": "<p></p>"
  }
];

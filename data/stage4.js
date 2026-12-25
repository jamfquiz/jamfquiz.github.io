window.JAMF_STAGES[4] = [
  {
    "id": "j4_q1",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "An admin turns on <strong>Phishing Protection in Log-only mode</strong> inside Jamf Security Cloud. An employee clicks a simulated phishing link on an iPhone. What happens?",
    "options": [
      "The employee's Bundle ID is added to a Prevent List.",
      "The page is blocked immediately and the employee receives a critical alert.",
      "The iPhone is automatically wiped via MDM.",
      "The event is recorded in Jamf Security Cloud logs, but the page is NOT blocked and the employee sees NO Jamf Trust warning."
    ],
    "answerIndex": 3,
    "explanation": "<p>Log-only mode performs passive logging exclusively—zero blocking and zero end-user notification.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Log-only = silent visibility in portal logs only.</p>"
  },
  {
    "id": "j4_q2",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "Why must an administrator approve the Jamf Protect System Extension before the agent can begin receiving Endpoint Security events?",
    "options": [
      "Because the Mac must be reformatted with APFS encrypted case-sensitive format.",
      "Because macOS requires explicit authorization (via MDM profile or user consent) before allowing any third-party code to load into the Endpoint Security subsystem.",
      "Because the Mac must be unlocked with a FileVault master key first.",
      "Because the agent must be signed by Microsoft Corporation."
    ],
    "answerIndex": 1,
    "explanation": "<p>Apple enforces strict security around Endpoint Security extensions. To prevent malware from masquerading as a security tool, macOS requires that all System Extensions be explicitly approved by an administrator via an MDM configuration profile or an interactive local admin prompt.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Drive reformatting is not necessary.</li><li><strong>C:</strong> FileVault recovery keys are not required to approve extensions.</li><li><strong>D:</strong> Jamf Protect extensions are signed by Jamf's Apple Developer ID, not Microsoft.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> System Extensions require explicit approval via an MDM System Extension Policy payload to load silently.</p>"
  },
  {
    "id": "j4_q3",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "A Mac appears online in Jamf Protect's <strong>Computers</strong> page, yet zero Endpoint Security alerts or telemetry events are arriving—even during a safe test alert. What is the <strong>first</strong> thing to verify?",
    "options": [
      "That the user has an active Apple Music subscription.",
      "That Safari SafeSearch is turned on.",
      "That the PPPC (Full Disk Access) and System Extensions MDM profiles are installed and active (via systemextensionsctl list).",
      "That the Mac's wallpaper matches company branding."
    ],
    "answerIndex": 2,
    "explanation": "<p>The agent can check in over HTTPS even if its Endpoint Security extension isn't approved or lacks Full Disk Access. Without active System Extension + PPPC FDA, no ESF events flow.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Online in portal + zero telemetry/alerts = check PPPC (FDA) & System Extension activation!</p>"
  },
  {
    "id": "j4_q4",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "What protocol and service does an MDM solution like Jamf Pro rely on to notify Apple devices that new commands or configuration profiles are waiting?",
    "options": [
      "Simple Network Management Protocol (SNMP)",
      "Network Time Protocol (NTP)",
      "Apple Push Notification service (APNs)",
      "Domain Name System Security Extensions (DNSSEC)"
    ],
    "answerIndex": 2,
    "explanation": "<p>Apple's management architecture requires the Apple Push Notification service (APNs). Jamf Pro does not maintain persistent direct connections to devices; instead, it sends a push notification via APNs, prompting the device to establish a secure HTTPS connection back to Jamf Pro.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> SNMP is a legacy network monitoring protocol not used for Apple MDM communication.</li><li><strong>B:</strong> NTP synchronizes time clocks.</li><li><strong>D:</strong> DNSSEC authenticates DNS responses, not device management check-ins.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> APNs is the wake-up call; the device then checks in directly with Jamf Pro over HTTPS to pull commands.</p>"
  },
  {
    "id": "j4_q5",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "Which of the following actions can be configured in a Jamf Protect Action Configuration to throttle alert volume during an active attack or recurring process event?",
    "options": [
      "Disable the Ethernet network card",
      "Alert Throttling / Batching settings",
      "Revoke the MDM APNs push certificate",
      "Force restart every 5 minutes"
    ],
    "answerIndex": 1,
    "explanation": "<p>Action Configurations provide throttling and batching settings. If a misbehaving process or script triggers an Analytic thousands of times in a minute, throttling prevents the agent from overwhelming network bandwidth or exhausting SIEM ingestion quotas by consolidating repeated alerts.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Network cards are not disabled by Action configurations.</li><li><strong>C:</strong> Revoking APNs would break device management entirely.</li><li><strong>D:</strong> Rebooting loops disrupt users and do not solve alert storms.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Alert Throttling in Action Configurations prevents repetitive alerts from flooding your SIEM or console.</p>"
  },
  {
    "id": "j4_q6",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "What does <strong>alert fatigue</strong> refer to in SOC operations, and how should Jamf Protect admins address it?",
    "options": [
      "Analysts becoming overwhelmed by noisy/unactionable alerts—addressed by verifying authorized tools, tuning rules narrowly, and prioritizing by severity/MITRE context.",
      "Users forgetting their Apple Account passwords.",
      "MacBooks running out of battery during Insights scans.",
      "Turning off all security monitoring forever."
    ],
    "answerIndex": 0,
    "explanation": "<p>Excessive false positives cause analysts to miss real threats. Proper tuning, exceptions for verified admin scripts, and severity triage keep the queue actionable.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Tune narrowly & document—never blind the entire fleet!</p>"
  },
  {
    "id": "j4_q7",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "Which cybersecurity concept describes applying multiple redundant security controls across different layers so that the failure of one control does not expose the entire system?",
    "options": [
      "Defense in Depth",
      "Security through Obscurity",
      "Single Point of Failure",
      "Perimeter Security"
    ],
    "answerIndex": 0,
    "explanation": "<p>Defense in Depth (layered defense) is a core strategy where multiple independent protective mechanisms (such as Secure Boot, System Integrity Protection, Gatekeeper, XProtect, FileVault, and Jamf Protect) work in concert. If an adversary bypasses one barrier, subsequent layers prevent full compromise.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Security through Obscurity relies on secrecy rather than robust cryptographic or access controls, which is an ineffective practice.</li><li><strong>C:</strong> Single Point of Failure is an architectural vulnerability where one failure collapses the entire system.</li><li><strong>D:</strong> Perimeter Security relies on a single outer firewall, which leaves internal assets unprotected if breached.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Defense in Depth = Layered defensive controls so no single security failure results in complete system compromise.</p>"
  },
  {
    "id": "j4_q8",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "How does the macOS Security Compliance Project (mSCP) handle differences between different macOS versions (e.g., Sonoma vs Sequoia)?",
    "options": [
      "It forces all Macs to downgrade to an earlier OS version.",
      "mSCP only supports macOS 10.12 Sierra and has not been updated.",
      "The repository maintains dedicated branches and rule release directories tailored to specific macOS releases, accounting for newly added or renamed settings payloads.",
      "It requires Intel-based Macs and refuses to run on Apple Silicon."
    ],
    "answerIndex": 2,
    "explanation": "<p>Apple introduces new security features and changes System Settings paths across major macOS versions. The mSCP repository maintains dedicated releases and branches for each major macOS version (e.g. Sonoma, Sequoia), ensuring that audit queries and configuration profiles target the correct keys.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> mSCP does not trigger operating system downgrades.</li><li><strong>B:</strong> mSCP is actively maintained for modern macOS releases.</li><li><strong>D:</strong> mSCP is fully compatible with and optimized for Apple Silicon.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always pull the mSCP rule set that corresponds to the specific major version of macOS deployed in your fleet.</p>"
  },
  {
    "id": "j4_q9",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "Which of the following best describes the Zero Trust Network Access (ZTNA) model implemented by Jamf Security Cloud?",
    "options": [
      "Granting unrestricted network-wide access to any device connected to the office Wi-Fi.",
      "Blocking all outbound web browsing for all corporate users.",
      "Requiring employees to physically change their network cables every morning.",
      "Granting identity-aware and posture-aware micro-tunnels to specific private enterprise applications, rather than broad network-level access"
    ],
    "answerIndex": 3,
    "explanation": "<p></p>"
  },
  {
    "id": "j4_q10",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "Which MDM configuration profile payload allows administrators to manage Transparency, Consent, and Control (TCC) permissions without prompting the user?",
    "options": [
      "Restrictions payload",
      "Security & Privacy payload",
      "Privacy Preferences Policy Control (PPPC) payload",
      "Certificate payload"
    ],
    "answerIndex": 2,
    "explanation": "<p>The Privacy Preferences Policy Control (PPPC) payload configures TCC settings. It allows IT administrators to pre-approve permissions such as Full Disk Access, System Policy All Files, Accessibility, and System Policy SysAdmin Files for enterprise tools like Jamf Protect.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> The Restrictions payload controls device features (like disabling AirDrop or camera), but does not grant TCC app access.</li><li><strong>B:</strong> Security & Privacy payload configures FileVault and Firewall, not application TCC permissions.</li><li><strong>D:</strong> The Certificate payload installs trusted identity or CA certificates.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Exam association: TCC permissions (Full Disk Access, Accessibility) = Privacy Preferences Policy Control (PPPC) payload.</p>"
  },
  {
    "id": "j4_q11",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "Which compliance workflow is the <strong>most accurate</strong> when using mSCP + Jamf Pro + Jamf Protect together?",
    "options": [
      "mSCP generates tailored baselines/profiles → Jamf Pro deploys/enforces them → Jamf Protect Insights continuously audits & reports compliance.",
      "Insights disables profiles → mSCP removes FileVault → Jamf Pro turns off SIP.",
      "Jamf Protect generates hardware chips → mSCP ships MacBooks → Jamf Pro reads YARA signatures.",
      "Jamf Pro creates MITRE tactics → mSCP blocks phishing SMS → Jamf Protect replaces IdP."
    ],
    "answerIndex": 0,
    "explanation": "<p>Each tool plays its distinct role: mSCP defines/generates baseline artifacts, Jamf Pro enforces them via MDM, and Jamf Protect Insights continuously monitors compliance drift.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Define (mSCP) → Enforce (Jamf Pro) → Audit (Jamf Protect Insights).</p>"
  },
  {
    "id": "j4_q12",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "A company sets up <strong>ZTNA</strong> for its internal HR portal. An employee enters the right password and MFA code, <em>yet access is still denied</em>. What is the most likely reason?",
    "options": [
      "Zero Trust ignores user identity completely.",
      "The device failed the Zero Trust posture check (e.g., outdated OS, jailbreak, active threat, or Jamf Trust not healthy/connected).",
      "The user didn't install Xcode.",
      "The HR portal only works on public café Wi-Fi."
    ],
    "answerIndex": 1,
    "explanation": "<p>ZTNA requires BOTH verified user identity (IdP/MFA) AND healthy device posture. A vulnerable or compromised endpoint is blocked even with valid credentials.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Valid IdP + MFA, yet ZTNA denied → check Device Risk / Posture!</p>"
  },
  {
    "id": "j4_q13",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "When Jamf Protect is integrated with Jamf Pro, what mechanism allows Jamf Pro to automatically trigger remediation policies when a threat is detected?",
    "options": [
      "Jamf Protect can send an alert payload to Jamf Pro, which updates a Smart Computer Group and immediately executes an automated remediation policy (such as isolating the device or running a cleanup script).",
      "Jamf Protect physically locks the Mac's display hinge.",
      "Jamf Protect calls emergency services automatically.",
      "Jamf Pro deletes the user's Apple Account immediately."
    ],
    "answerIndex": 0,
    "explanation": "<p>Jamf Protect and Jamf Pro integrate seamlessly. Jamf Protect can deploy Smart Group tags or write Extension Attributes upon detection. Jamf Pro detects this change, adds the Mac to a 'Threat Detected' Smart Group, and automatically triggers remediation policies (quarantine, remote lock, or running cleanup scripts).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Software cannot physically lock a laptop hinge.</li><li><strong>C:</strong> Enterprise security software does not place 911 calls.</li><li><strong>D:</strong> User directory accounts are managed via Identity Providers, not deleted arbitrarily on detection.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Protect + Jamf Pro integration = Detection triggers Smart Group membership change -> Jamf Pro executes automated remediation policy.</p>"
  },
  {
    "id": "j4_q14",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "An admin mistakenly adds <strong>Microsoft's or Apple's Team ID</strong> to a production Prevent List set to Block and Report. What is the consequence?",
    "options": [
      "Nothing happens because Team IDs are only used in Log-only mode.",
      "Every app and helper signed by that entire developer Team ID would be blocked—causing massive operational disruption.",
      "Only one outdated PDF file would be blocked.",
      "Jamf Protect automatically converts Team ID into SHA-256."
    ],
    "answerIndex": 1,
    "explanation": "<p>Team ID matches ALL binaries signed by that developer organization. Blocking a major multi-app vendor's Team ID can break dozens of legitimate apps instantly.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Use Team ID ONLY for untrusted/banned vendors where you intend to block ALL their apps.</p>"
  },
  {
    "id": "j4_q15",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "Which terminal command can an administrator run on a Mac to force the Jamf Protect agent to immediately download the latest Plan settings from the cloud?",
    "options": [
      "jamfprotect checkin",
      "jamf manage",
      "softwareupdate -l",
      "fdesetup sync"
    ],
    "answerIndex": 0,
    "explanation": "<p>`jamfprotect checkin` forces the local Jamf Protect agent to communicate immediately with its configured cloud tenant, verifying license status and downloading any modified Plan configurations or custom prevent lists.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> `jamf manage` enforces Jamf Pro MDM management frameworks, not Jamf Protect.</li><li><strong>C:</strong> `softwareupdate -l` lists available Apple operating system patches.</li><li><strong>D:</strong> `fdesetup sync` is not a valid FileVault command.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Force Jamf Protect sync: `jamfprotect checkin`. Force Jamf Pro policy sync: `jamf policy`.</p>"
  },
  {
    "id": "j4_q16",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "What is the primary role of the Jamf Protect agent's communication with Apple's Unified Logging subsystem?",
    "options": [
      "To extract and stream diagnostic and security messages without altering or degrading the performance of native macOS logging.",
      "To force all applications to output debug-level print statements.",
      "To delete all crash reports from `/Library/Logs/DiagnosticReports`.",
      "To replace the macOS kernel with an open-source alternative."
    ],
    "answerIndex": 0,
    "explanation": "<p>Jamf Protect taps into the macOS Unified Log stream via native APIs. By applying predicate filters, it extracts critical security events (authentication attempts, privilege escalations, terminal commands) and streams them to designated destinations without impacting system performance.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Jamf Protect does not alter application debug logging levels.</li><li><strong>C:</strong> Jamf Protect does not purge native diagnostic reports.</li><li><strong>D:</strong> The macOS kernel cannot be replaced; SSV ensures it remains strictly Apple-signed.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Unified Logging integration allows selective streaming of high-value system messages without degrading system performance.</p>"
  },
  {
    "id": "j4_q17",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "On an Apple Silicon Mac with two separate macOS volumes installed, how does <strong>LocalPolicy</strong> behave if one volume is set to Reduced Security?",
    "options": [
      "Neither volume can enable FileVault again.",
      "The Secure Enclave deletes the second volume immediately.",
      "Only that specific OS volume is in Reduced Security; the other volume can remain in Full Security because LocalPolicies are bound per OS installation.",
      "Both volumes automatically drop to Permissive Security forever."
    ],
    "answerIndex": 2,
    "explanation": "<p>Each macOS installation has its own Secure Enclave-signed LocalPolicy—giving granular isolation for dual-boot or developer test partitions.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> LocalPolicy is strictly per-OS installation on Apple Silicon.</p>"
  },
  {
    "id": "j4_q18",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "A user runs an un-sandboxed command-line utility downloaded via <code>curl</code> in Terminal. Why did Gatekeeper <strong>NOT</strong> show a warning dialog on first launch?",
    "options": [
      "Terminal permanently disables FileVault.",
      "Terminal/curl do not automatically set the com.apple.quarantine attribute by default—so Gatekeeper isn't triggered (a common malware delivery trick).",
      "curl automatically notarizes every binary it downloads.",
      "Apple exempts all unsigned binaries from XProtect."
    ],
    "answerIndex": 1,
    "explanation": "<p>Unlike Safari or Chrome, <code>curl</code> does not attach <code>com.apple.quarantine</code>. Attackers frequently trick users into pasting <code>curl ... | sh</code> commands to bypass Gatekeeper—where Jamf Protect Analytics shine!</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> <code>curl</code> downloads lack quarantine → bypasses Gatekeeper → detected by Jamf Protect behavioral Analytics!</p>"
  },
  {
    "id": "j4_q19",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "Why is the use of automated compliance auditing tools (like Jamf Protect compliance scorecards or mSCP Extension Attributes) preferred over manual spot checks?",
    "options": [
      "Automated tools allow employees to choose their own security rules.",
      "Automated tools prevent users from connecting to Wi-Fi networks.",
      "Automated tools completely eliminate the need for IT administrators to review security reports.",
      "Automated tools provide continuous, scalable, objective evaluation across the entire fleet, identifying configuration drift immediately rather than waiting for annual audits."
    ],
    "answerIndex": 3,
    "explanation": "<p>Manual audits are slow, error-prone, and only represent a single point in time. Automated tools continually assess every endpoint, detecting configuration drift (e.g. a user disabling their screen lock or firewall) and allowing instant remediation.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Compliance baselines are defined by organizational policy, not individual end users.</li><li><strong>B:</strong> Compliance auditing does not block normal Wi-Fi connectivity.</li><li><strong>C:</strong> Administrators must still review dashboard metrics and investigate persistent failures.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Automated auditing detects 'configuration drift' continually across thousands of endpoints at scale.</p>"
  },
  {
    "id": "j4_q20",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "An IT team wants to block <strong>TikTok</strong> network traffic across 1,000 managed iPhones while allowing corporate video apps. Which policy and identifier should they use?",
    "options": [
      "Turning off FileVault on all employee Macs.",
      "App Watchlist with daily summary emails.",
      "A macOS Prevent List using a SHA-256 hash.",
      "App Blocking in Jamf Security Cloud using TikTok's unique Bundle ID."
    ],
    "answerIndex": 3,
    "explanation": "<p>App Blocking targets an application's Bundle ID to cut off its network traffic without affecting other approved apps.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Stop a specific mobile app's traffic = App Blocking + Bundle ID!</p>"
  },
  {
    "id": "j4_q21",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "A traveling executive gets a <strong>rogue/evil-twin Wi-Fi</strong> alert in Jamf Trust at an airport. What should the executive do?",
    "options": [
      "Type their SSO password again to test if it works.",
      "Disconnect from the suspicious Wi-Fi network immediately and switch to cellular/personal hotspot or wait for a trusted network (with ZTNA).",
      "Disable Jamf Trust and ignore the alert.",
      "Turn off Device Passcode."
    ],
    "answerIndex": 1,
    "explanation": "<p>Rogue Wi-Fi networks intercept traffic via MitM attacks. Disconnecting immediately and using cellular data eliminates exposure to the attacker's access point.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Airport/café MitM alert → disconnect from Wi-Fi, use trusted cellular/encrypted ZTNA!</p>"
  },
  {
    "id": "j4_q22",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "Why might raw <strong>Endpoint Telemetry</strong> NOT appear inside a historical search of the Jamf Protect web portal 90 days later?",
    "options": [
      "Telemetry only works if FileVault is turned off.",
      "Unified Logs are saved only as printed PDFs.",
      "Jamf Protect deletes all computers every 7 days.",
      "Jamf Protect stores Alerts and Insights in the portal, while high-volume raw Telemetry and Unified Logs are designed to be forwarded via Actions to an external SIEM or data lake (e.g., S3, Sentinel, Splunk)."
    ],
    "answerIndex": 3,
    "explanation": "<p>For scale and architecture separation, raw Telemetry and Unified Logs stream via Action Configurations to your SIEM/cloud bucket for long-term retention and threat hunting.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Portal = Alerts & Insights. SIEM / S3 (via Actions) = long-term raw Telemetry & Unified Logs!</p>"
  },
  {
    "id": "j4_q23",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "What is the primary role of the Jamf Protect 'Insights' / Compliance feature?",
    "options": [
      "It predicts stock market trends for Apple Inc.",
      "It monitors employee heart rates via Apple Watch.",
      "It measures typing speed and keyboard strokes of employees.",
      "It maps local endpoint configurations against Center for Internet Security (CIS) benchmarks and provides actionable pass/fail visibility across the fleet."
    ],
    "answerIndex": 3,
    "explanation": "<p>Insights evaluates endpoints against CIS macOS Benchmarks. It checks settings like FileVault status, gatekeeper, firewall, screen lock timers, and remote login, providing an automated compliance scorecard with remediation steps.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Stock forecasting is unrelated to endpoint security.</li><li><strong>B:</strong> Health monitoring is personal Apple Watch functionality.</li><li><strong>C:</strong> Keystroke logging is a privacy invasion and malware behavior, not a compliance feature.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Insights in Jamf Protect = Automated CIS benchmark compliance scoring and posture tracking.</p>"
  },
  {
    "id": "j4_q24",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "A Mac was offline on a flight when an employee accidentally executed a <strong>known malicious binary</strong> matching Jamf Protect's cached Threat Prevention list. What happens?",
    "options": [
      "Nothing happens—Jamf Protect cannot block anything offline.",
      "Threat Prevention still evaluates and blocks it locally on-device (if set to Block and Report), then syncs the alert to the portal once back online.",
      "The Mac refuses to turn on ever again.",
      "Only XProtect runs; Prevent Lists disappear offline."
    ],
    "answerIndex": 1,
    "explanation": "<p>Jamf Protect caches its Plan, Analytics, Threat Prevention database, and Prevent Lists locally on the endpoint—providing continuous protection even offline!</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Detection & blocking run locally on the Mac—no live internet required!</p>"
  },
  {
    "id": "j4_q25",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "Which factor most strongly determines whether a <strong>Jamf Security Cloud threat notification</strong> reaches an admin by email as soon as an Active threat occurs?",
    "options": [
      "Enabling AirDrop on all iPads.",
      "Having security notifications/alert policies enabled for that threat category in the portal (separate from end-user Jamf Trust alerts).",
      "Turning on FileVault on the admin's laptop.",
      "Using a 4-digit passcode."
    ],
    "answerIndex": 1,
    "explanation": "<p>End-user alerts (Jamf Trust banner) and admin notifications (portal email/webhook alerts) are independently configurable settings per policy.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always check BOTH user notifications AND admin alerts independently!</p>"
  },
  {
    "id": "j4_q26",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "Which statement accurately compares <strong>Threat Prevention's local quarantine</strong> vs. an <strong>Analytic's automated action</strong>?",
    "options": [
      "Both require emailing Apple Support before acting.",
      "Neither works without an open terminal window.",
      "Analytics delete macOS automatically; Threat Prevention edits DNS records.",
      "Threat Prevention blocks & quarantines matched binaries directly; Analytics raise behavioral alerts and can trigger local extensions/notifications/tags for Jamf Pro remediation."
    ],
    "answerIndex": 3,
    "explanation": "<p>Threat Prevention directly stops execution and quarantines matched malware; Analytics detect behaviors and hand off deeper orchestration to Jamf Pro Smart Groups or SOC workflows.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Quarantine known bad = Threat Prevention. Behavioral detection + orchestration = Analytics.</p>"
  },
  {
    "id": "j4_q27",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "Which <strong>two</strong> items can a SOC team extract from <strong>Jamf Protect API / GraphQL</strong> integrations?",
    "options": [
      "Raw Touch ID fingerprints from the Secure Enclave.",
      "Plaintext Apple Account passwords for all employees.",
      "Fleet computer inventory/status, alerts, Insights compliance data, and Plan/Prevent List automation.",
      "Private keys used by Apple's Boot ROM."
    ],
    "answerIndex": 2,
    "explanation": "<p>Jamf Protect's API supports automating inventory queries, alert triage workflows, compliance reporting, and Prevent List updates—never raw hardware secrets or passwords.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> API = automate alerts, inventory, Insights, and Prevent Lists.</p>"
  },
  {
    "id": "j4_q28",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "An admin enables a <strong>very broad</strong> Telemetry collection rule across 10,000 Macs pointing to a metered SIEM. Within 24 hours, SIEM ingestion costs spike 10×. What is the cleanest architectural fix?",
    "options": [
      "Trim unnecessary high-noise Telemetry event types in the Plan and tighten Unified Logging predicates—OR route bulk raw logs to cheaper cold storage (e.g., Amazon S3) while sending Alerts to the SIEM.",
      "Uninstall Jamf Protect from Finance laptops.",
      "Disable all Alerts completely.",
      "Turn off FileVault on all 10,000 Macs."
    ],
    "answerIndex": 0,
    "explanation": "<p>Tiered logging (high-signal Alerts → SIEM; bulk Telemetry/archival logs → Amazon S3) combined with selective predicates slashes SIEM cost without losing forensic visibility.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Alerts → SIEM (hot triage); bulk raw telemetry → S3/data lake (cost-effective retention).</p>"
  },
  {
    "id": "j4_q29",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "A threat hunter receives a new <strong>SHA-256 hash</strong> for a macOS infostealer and adds it to a Prevent List—AND wants to check if any Mac <em>already executed it last week</em>. What is the right two-part workflow?",
    "options": [
      "Check Startup Security Utility on one laptop.",
      "Only add it to an iOS App Watchlist.",
      "Wait for the attacker to send an email confirming.",
      "Add the SHA-256 to a Prevent List attached to a Block & Report Plan (stops future runs), AND search historical forwarded Endpoint Telemetry in the SIEM/data lake (checks past runs)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Prevent Lists act proactively/going forward. Retrospective IOC hunting requires querying stored historical Endpoint Telemetry in your SIEM/data lake.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Future prevention = Prevent List. Past compromise check = historical Telemetry in SIEM!</p>"
  },
  {
    "id": "j4_q30",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "Why might two different macOS security frameworks (e.g., CIS vs. DISA STIG) list slightly different password-length rules?",
    "options": [
      "macOS ignores password rules unless Jamf Trust is uninstalled.",
      "Apple randomizes security recommendations every week.",
      "Each framework reflects its own risk tolerance and target environment (general enterprise vs. defense), so organizations choose the standard matching their regulatory requirements.",
      "One of them is secretly malware."
    ],
    "answerIndex": 2,
    "explanation": "<p>Regulatory/industry profiles vary in strictness; mSCP lets organizations select and customize the authoritative baseline appropriate for their compliance mandate.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Pick the benchmark matching your org's risk profile & legal mandates.</p>"
  },
  {
    "id": "j4_q31",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "A macOS infostealer copies itself to <code>/tmp/.update</code>, marks itself executable with <code>chmod +x</code>, strips quarantine, and executes. Which <strong>pair</strong> of MITRE tactics is clearly shown?",
    "options": [
      "Reconnaissance and Physical Security.",
      "Defense Evasion (hidden file + quarantine removal) and Execution.",
      "Hardware Root of Trust and Availability.",
      "Exfiltration and Resource Development only."
    ],
    "answerIndex": 1,
    "explanation": "<p>Hiding with a leading dot (<code>.update</code>) and stripping quarantine are Defense Evasion; running the dropped payload is Execution.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Hidden dotfiles + removing quarantine = classic macOS Defense Evasion.</p>"
  },
  {
    "id": "j4_q32",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "An organization-owned iPad is returned by a departing employee, but the device is Activation Locked with a personal Apple Account. How can the IT administrator reset the device?",
    "options": [
      "By running an mSCP python script",
      "By disabling the Wi-Fi router",
      "By replacing the physical display glass at an Apple Store",
      "By utilizing the Activation Lock Bypass Code (ALBC) escrowed in Jamf Pro during initial enrollment"
    ],
    "answerIndex": 3,
    "explanation": "<p></p>"
  },
  {
    "id": "j4_q33",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "When troubleshooting why a developer script fails to load a custom <code>.dylib</code>, you see TCC is allowing access, SIP is enabled, and the app is notarized. Which Hardened Runtime entitlement or feature is most likely rejecting the library?",
    "options": [
      "Managed Lost Mode.",
      "XProtect Remediator.",
      "Activation Lock.",
      "Library Validation (rejects libraries not signed by Apple or the same Team ID)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Hardened Runtime enforces Library Validation by default, rejecting unsigned libraries or libraries signed by a different Team ID unless explicitly entitled (and reviewed during notarization).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Mismatched Team ID on dynamic library = Library Validation block under Hardened Runtime.</p>"
  },
  {
    "id": "j4_q34",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "An organization wants to prevent managed corporate devices from accessing gambling, adult, and illegal websites during business hours. What feature should be configured in Jamf Security Cloud?",
    "options": [
      "Gatekeeper Notarization Ticket",
      "System Integrity Protection Override",
      "Content Filtering Policy by Category",
      "FileVault Recovery Key Escrow"
    ],
    "answerIndex": 2,
    "explanation": "<p>Jamf Security Cloud provides robust Content Filtering. Administrators can define category-based policies that block access to specific types of internet content (such as Gambling, Adult, Illegal, Streaming, or Social Media) on managed endpoints.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Notarization scans app binaries for malware, not URL web categories.</li><li><strong>B:</strong> System Integrity Protection protects core OS files, not network traffic.</li><li><strong>D:</strong> FileVault handles disk encryption, not internet web filtering.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Blocking websites by category (e.g., gambling, adult, gaming) = **Content Filtering** in Jamf Security Cloud.</p>"
  },
  {
    "id": "j4_q35",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "An organization wants to restrict access to social media and streaming websites on company-owned iPhones during the workday. What feature in Jamf Security Cloud should be used?",
    "options": [
      "App Store review bypass",
      "Gatekeeper Notarization payload",
      "FileVault Master Recovery Key",
      "A Content Filtering Policy configured by category and schedule"
    ],
    "answerIndex": 3,
    "explanation": "<p></p>"
  },
  {
    "id": "j4_q36",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "A user on macOS attempts to open an application downloaded from the internet, but Gatekeeper displays an alert stating the app cannot be opened because the developer cannot be verified. What has occurred?",
    "options": [
      "The Mac has been placed into Lockdown Mode.",
      "The application lacks a valid Apple Developer ID signature or has not been notarized by Apple.",
      "The Mac's APNs certificate has expired.",
      "The application binary has been encrypted by FileVault."
    ],
    "answerIndex": 1,
    "explanation": "<p>Gatekeeper inspects downloaded files (which carry the quarantine attribute). If the software is unsigned, signed with an expired/revoked certificate, or lacks an Apple notarization ticket, Gatekeeper blocks execution to protect the user from untrusted software.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Lockdown Mode restricts features like WebKit JIT and message previews, but this specific prompt is Gatekeeper's standard Developer ID warning.</li><li><strong>C:</strong> APNs certificates handle MDM push traffic, not local app gatekeeping.</li><li><strong>D:</strong> FileVault encrypts disk data, not individual app bundles.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Unverified developer prompt = Missing or invalid Developer ID signature / missing Apple notarization ticket.</p>"
  },
  {
    "id": "j4_q37",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "During a privacy review, an EU works council asks whether Jamf Security Cloud allows IT to <strong>disable end-user browsing visibility</strong> while keeping phishing/malware blocking active. What principle guides this setup?",
    "options": [
      "Banning mobile devices from connecting to the internet.",
      "Disabling all TLS encryption so everyone can read traffic.",
      "Data minimization and privacy-friendly configuration (e.g., blocking high-risk threats via ODCF/privacy settings without unnecessary full personal browsing logs).",
      "Recording every keystroke in plaintext."
    ],
    "answerIndex": 2,
    "explanation": "<p>Enterprises balance security with employee privacy/GDPR using data minimization, category-only or risk-only filtering, and On-Device Content Filtering.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Privacy compliance + security = data minimization & ODCF/risk-focused controls.</p>"
  },
  {
    "id": "j4_q38",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "Which location on macOS is a primary target for adversary persistence because property list (.plist) files placed here execute with root privileges at system startup without user login?",
    "options": [
      "~/Library/LaunchAgents",
      "/Applications/Utilities",
      "/Library/LaunchDaemons",
      "~/Downloads"
    ],
    "answerIndex": 2,
    "explanation": "<p>`/Library/LaunchDaemons` holds configuration property lists managed by `launchd`. Jobs defined in this directory run in the system domain as root (`uid 0`) at boot time before any user logs in, making it a critical target for high-privilege persistence.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> `~/Library/LaunchAgents` runs with the logged-in user's standard privileges, not root.</li><li><strong>B:</strong> `/Applications/Utilities` contains built-in administrative apps and does not provide automatic background execution.</li><li><strong>D:</strong> `~/Downloads` is a staging folder where files do not execute automatically at boot.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> LaunchDaemons (/Library/LaunchDaemons) = Run as root at boot. LaunchAgents (/Library/LaunchAgents or ~/Library/LaunchAgents) = Run as the logged-in user.</p>"
  },
  {
    "id": "j4_q39",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "Which threat does <strong>SSL/TLS warning + Jamf Trust Wi-Fi risk detection</strong> catch together on a hotel network?",
    "options": [
      "A full SSD hard drive.",
      "An attacker performing SSL stripping or presenting a forged certificate during a Man-in-the-Middle (MitM) attack.",
      "A forgotten FileVault password.",
      "An expired Apple Developer ID notarization ticket on an offline DMG."
    ],
    "answerIndex": 1,
    "explanation": "<p>Rogue hotel Wi-Fi often attempts captive-portal hijacking, SSL stripping, or rogue certificates—caught by Jamf Trust network risk analysis alongside TLS validation.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Hotel/café forged cert or SSL stripping = classic MitM!</p>"
  },
  {
    "id": "j4_q40",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "Which statement accurately explains how <strong>XProtect</strong> differs from a full <strong>Endpoint Detection & Response (EDR)</strong> agent like Jamf Protect?",
    "options": [
      "XProtect catches known malware via Apple signatures/remediation, while Jamf Protect adds behavioral Analytics (MITRE), custom Prevent Lists, CIS Insights, Unified Logging, and SIEM telemetry forwarding.",
      "XProtect provides custom NSPredicate forwarding to Splunk.",
      "XProtect replaces MDM enrollment and ZTNA completely.",
      "Jamf Protect only runs on iPhones while XProtect only runs on Windows."
    ],
    "answerIndex": 0,
    "explanation": "<p>XProtect is an essential baseline layer, but it lacks custom enterprise policy controls, behavioral MITRE-mapped analytics, Prevent Lists, compliance auditing, and centralized SIEM alerting.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Apple native security + Jamf Protect = Defense in Depth (they complement each other!).</p>"
  },
  {
    "id": "j4_q41",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "An organization rotates employees frequently on shared MacBooks. A newly created admin account cannot enable FileVault via Jamf Pro self-service and returns a <strong>Secure Token error</strong>. What is the root cause?",
    "options": [
      "XProtect blocked the account from reading YARA rules.",
      "CIS Level 1 disables all local admin accounts permanently.",
      "The account lacks a Secure Token (and no Bootstrap Token was escrowed to MDM to grant one automatically).",
      "The Mac's App Sandbox prevented Safari from saving bookmarks."
    ],
    "answerIndex": 2,
    "explanation": "<p>On APFS/Apple Silicon Macs, only accounts with a Secure Token (or unlocked via an MDM-escrowed Bootstrap Token) can authorize FileVault operations and OS updates.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Missing Secure Token + no escrowed Bootstrap Token = FileVault enablement failure on modern Macs.</p>"
  },
  {
    "id": "j4_q42",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "A Mac checks into Jamf Protect under the <em>wrong Plan</em> (Pilot instead of Production). Where should the admin fix the assignment permanently?",
    "options": [
      "Edit the local file manually with TextEdit (overwritten on next check-in).",
      "Clear Safari browser history.",
      "Toggle Activation Lock inside ABM.",
      "Update the MDM (Jamf Pro) scope so the Production Plan configuration profile targets that Mac instead of the Pilot profile."
    ],
    "answerIndex": 3,
    "explanation": "<p>Plans are bound via MDM configuration profiles. Fix the scope in Jamf Pro (remove Pilot profile, scope Production profile) so assignment stays declarative and persistent.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Plan assignment errors = fix the MDM configuration profile scope!</p>"
  },
  {
    "id": "j4_q43",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "A security team configures a <strong>split policy</strong>: Finance gets Active mode on all threat categories, while R&D stays on Log-only for 14 days during testing. A false positive hits a critical R&D staging URL. What happens?",
    "options": [
      "Both Finance and R&D lose internet completely.",
      "R&D is NOT disrupted (Log-only logs the hit without blocking), allowing IT to verify and allowlist the URL before moving R&D to Active mode.",
      "Jamf Trust deletes the R&D staging server.",
      "The URL is automatically pushed to Apple App Store review."
    ],
    "answerIndex": 1,
    "explanation": "<p>Scoped group policies let admins protect sensitive teams (Finance) strictly while safely validating new rules on specialized teams (R&D) in Log-only mode.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Group-scoped Log-only pilots prevent costly production outages.</p>"
  },
  {
    "id": "j4_q44",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "Which nuance explains why <strong>DNS-over-HTTPS (DoH)</strong> inside an unmanaged browser can matter to a DNS-based filtering architecture?",
    "options": [
      "Unmanaged encrypted DNS (DoH) can bypass traditional network DNS filters unless endpoint-level controls (like Jamf Trust / MDM-managed encrypted DNS / ODCF) keep lookups governed.",
      "DoH disables TLS certificates on websites.",
      "DoH makes FileVault run faster.",
      "DoH permanently erases iCloud backups."
    ],
    "answerIndex": 0,
    "explanation": "<p>If an app sends DNS queries over port 443 directly to an external DoH resolver, local network DNS filters miss them. Endpoint-aware Jamf Trust and MDM DNS settings prevent this bypass.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Unmanaged DoH can dodge network DNS — endpoint/MDM enforcement closes the gap!</p>"
  },
  {
    "id": "j4_q45",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "A junior analyst asks why a standard employee account shouldn't be allowed to run <code>sudo</code> for 'just one quick app install.' Which principle explains the risk?",
    "options": [
      "Obfuscation — sudo hides Finder icons.",
      "Confidentiality — sudo prevents FileVault from booting.",
      "Least Privilege — unrestricted sudo grants full root access, enabling attackers or rogue scripts to disable defenses, read secrets, or install LaunchDaemons.",
      "Availability — sudo destroys Wi-Fi routers."
    ],
    "answerIndex": 2,
    "explanation": "<p>Admin/sudo rights drastically widen blast radius if an account or installer is compromised. Better alternatives include MDM Self Service or time-bound privilege elevation.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Use MDM Self Service for app installs—avoid permanent local admin/sudo for daily work!</p>"
  },
  {
    "id": "j4_q46",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "Which MITRE ATT&CK tactic encompasses an attacker registering a <strong>lookalike domain</strong> (e.g., <code>compnay-sso.com</code>) <em>before</em> sending phishing emails to employees?",
    "options": [
      "Resource Development",
      "Collection",
      "Execution",
      "Impact"
    ],
    "answerIndex": 0,
    "explanation": "<p>Preparing infrastructure, domains, or tools ahead of an attack is Resource Development—prior to Initial Access.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Pre-attack infrastructure prep = Resource Development; scanning targets = Reconnaissance.</p>"
  },
  {
    "id": "j4_q47",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "When an organization adopts a new macOS major release (e.g., upgrading to the latest macOS), why should admins review and regenerate their <strong>mSCP baseline</strong> before broad OS deployment?",
    "options": [
      "Older baselines automatically disable FileVault on upgrade.",
      "MITRE ATT&CK deletes all macOS tactics every fall.",
      "Jamf Pro refuses to enroll Macs unless mSCP deletes old profiles.",
      "New macOS versions add, deprecate, or rename security settings and benchmark rules—so regenerating the mSCP branch for that OS version keeps compliance audits accurate."
    ],
    "answerIndex": 3,
    "explanation": "<p>Each macOS major release has its own dedicated mSCP branch/baseline matching Apple's updated preference keys, CIS recommendations, and NIST mappings.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always match your mSCP baseline branch directly to the target macOS major version!</p>"
  },
  {
    "id": "j4_q48",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "Why should a Jamf Protect admin store <strong>SIEM API/HEC tokens</strong> securely inside Action Configurations rather than hardcoding them in client scripts pushed to Macs?",
    "options": [
      "API tokens break FileVault encryption on Intel Macs.",
      "macOS blocks all scripts longer than 10 lines.",
      "Keeping forwarding credentials restricted protects SIEM ingestion from spoofing or unauthorized data access if a single Mac is compromised.",
      "Client scripts cannot contain letters or numbers."
    ],
    "answerIndex": 2,
    "explanation": "<p>Exposing credentials in readable local scripts violates least privilege and allows attackers to forge/pollute SIEM logs or pivot into cloud storage.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Never hardcode SIEM/cloud tokens in readable endpoint scripts!</p>"
  },
  {
    "id": "j4_q49",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "Which NSPredicate pattern checks for <strong>Unified Log entries from <code>sudo</code> where the message mentions <em>incorrect password</em></strong> (case-insensitive)?",
    "options": [
      "process == \"sudo\" AND eventMessage CONTAINS[c] \"incorrect password\"",
      "file == \"sudo\" OR user != \"root\"",
      "teamID == \"483DWKW443\" AND app == \"Safari\"",
      "disk == \"encrypted\" AND network == \"wifi\""
    ],
    "answerIndex": 0,
    "explanation": "<p>In macOS Unified Logging NSPredicate syntax, <code>[c]</code> makes <code>CONTAINS</code> case-insensitive, and <code>process</code>/<code>eventMessage</code> match the logging binary and message text.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> <code>CONTAINS[c]</code> = case-insensitive substring match in macOS NSPredicates!</p>"
  },
  {
    "id": "j4_q50",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "A Jamf Security Cloud admin enables <strong>App Blocking</strong> for an app on macOS, but the user already has an older cached desktop version running. What should they know about Jamf Security Cloud App Blocking vs. Jamf Protect Prevent Lists?",
    "options": [
      "Both only work on iPads.",
      "They are completely identical features.",
      "Jamf Security Cloud App Blocking restricts the app's network traffic (by Bundle ID), whereas Jamf Protect Prevent Lists block the binary itself from executing on macOS.",
      "App Blocking erases the user's home directory; Prevent Lists send emails."
    ],
    "answerIndex": 2,
    "explanation": "<p>Great subtle exam distinction! Network-layer App Blocking stops traffic; endpoint-layer Prevent Lists stop local execution on macOS.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Block network traffic (mobile & Mac) = App Blocking. Block execution locally (Mac) = Prevent List!</p>"
  },
  {
    "id": "j4_q51",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "A user enables a <strong>consumer third-party free VPN app</strong> on a managed iPhone. How can this impact security controls?",
    "options": [
      "It installs Apple's Secure Enclave remotely.",
      "It improves Jamf Trust's visibility automatically.",
      "It can route traffic around network filtering/visibility and expose corporate data to untrusted third-party VPN operators—so orgs monitor/restrict unauthorized VPN apps via MDM/App Blocking.",
      "It enables FileVault on iOS."
    ],
    "answerIndex": 2,
    "explanation": "<p>Consumer VPNs introduce privacy/data-interception risks and can interfere with corporate proxy/DNS/ZTNA tunneling. Orgs often watch/block unauthorized VPN Bundle IDs.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Shadow/consumer VPNs = visibility blind spot & data risk; monitor with Watchlist or block by Bundle ID.</p>"
  },
  {
    "id": "j4_q52",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "A security team evaluates a Mac alert referencing <code>~/Library/LaunchAgents</code> AND an outbound HTTPS call to a newly registered IP every 60 seconds. What exact two tactics are paired here?",
    "options": [
      "Initial Access + Physical Security",
      "Persistence + Command and Control (C2)",
      "Collection + Availability",
      "Discovery + Impact"
    ],
    "answerIndex": 1,
    "explanation": "<p>LaunchAgent plist = Persistence; repeating 60-second outbound beacon to external infrastructure = Command and Control (C2).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Beacon interval + LaunchAgent = active persistent C2 implant → urgent containment!</p>"
  },
  {
    "id": "j4_q53",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "During an audit, a Mac passes Jamf Protect Insights' <strong>FileVault Enabled</strong> check, yet the auditor marks a finding because the <strong>PRK is not escrowed in MDM</strong>. Why is this still a risk?",
    "options": [
      "Without an escrowed PRK, a forgotten password or account lockout causes loss of Availability (permanent data loss) and prevents verified institutional recovery.",
      "SIP automatically turns off after 30 days.",
      "FileVault stops encrypting the disk if PRK isn't escrowed.",
      "Gatekeeper stops checking Developer ID signatures."
    ],
    "answerIndex": 0,
    "explanation": "<p>Encryption protects Confidentiality, but without recoverable key escrow an organization risks losing access to critical business records—violating Availability and audit requirements.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> FileVault ON + PRK escrowed = Confidentiality AND Availability.</p>"
  },
  {
    "id": "j4_q54",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "Which statement about <strong>macOS Recovery on Apple Silicon</strong> is true regarding changing the security policy to Permissive?",
    "options": [
      "Any unauthenticated stranger can toggle it over Wi-Fi.",
      "It requires authenticating as a Volume Owner (local account with Secure Token / recovery authorization) so unprivileged attackers cannot downgrade Secure Boot.",
      "Jamf Protect automatically sets it to Permissive on installation.",
      "Permissive Security blocks all unsigned kernels."
    ],
    "answerIndex": 1,
    "explanation": "<p>Apple Silicon requires physical boot into recoveryOS plus Volume Owner authentication to modify LocalPolicy security levels.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Physical recovery + Volume Owner auth protects LocalPolicy from remote/unprivileged tampering.</p>"
  },
  {
    "id": "j4_q55",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "An administrator observes that Jamf Protect is detecting known malicious binaries on Mac endpoints, but the files are not being terminated or quarantined. What setting should be verified?",
    "options": [
      "Ensure that 'Threat Prevention' is enabled in the active Plan, and the execution blocking option is turned on.",
      "Ensure that System Integrity Protection has been disabled.",
      "Ensure that FileVault full-disk encryption is turned off.",
      "Ensure that the Mac has been disconnected from the local network."
    ],
    "answerIndex": 0,
    "explanation": "<p>Jamf Protect Plans can be configured in a 'Detection only' (audit) mode or an active 'Threat Prevention' (blocking) mode. If Threat Prevention is disabled or set to report-only, detections will generate alerts in the console without actively stopping or quarantining the file.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> SIP should always remain enabled and is a foundational security requirement.</li><li><strong>C:</strong> Disabling FileVault degrades security and has no positive effect on malware blocking.</li><li><strong>D:</strong> Disconnecting from the network does not enable blocking; prevention is an endpoint agent function.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> If Jamf Protect alerts but doesn't block: Check that Threat Prevention is enabled and configured to block in the Plan.</p>"
  },
  {
    "id": "j4_q56",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "An admin wants to compare <strong>Data Policy</strong> throttling vs. <strong>Block high bandwidth</strong> Content Filtering. Which distinction is most accurate?",
    "options": [
      "Data Policy tracks/caps cellular & roaming consumption quotas; Block high bandwidth restricts high-bandwidth web categories regardless of remaining data quota.",
      "Block high bandwidth works only on USB printers.",
      "Data Policy blocks phishing emails; Block high bandwidth encrypts disks.",
      "They are two different names for macOS System Integrity Protection."
    ],
    "answerIndex": 0,
    "explanation": "<p>Data Policy governs volume/budget limits (e.g., GB caps, roaming alerts), whereas Content Filtering's Block high bandwidth targets specific heavy categories like video streaming.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Quota/GB/roaming bill = Data Policy. Category (streaming/P2P) = Block high bandwidth.</p>"
  },
  {
    "id": "j4_q57",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "A company enforces corporate HTTPS inspection proxies. After rollout, Jamf Protect Macs show stale check-in dates and <code>sudo protectctl info</code> reports TLS connection errors. What is the best fix?",
    "options": [
      "Disable Jamf Protect permanently on all remote Macs.",
      "Configure a proxy bypass / allowlist for Jamf Protect cloud endpoints (TCP 443) so certificate pinning and agent comms succeed cleanly.",
      "Turn off FileVault on affected devices.",
      "Switch the Macs to Permissive Security."
    ],
    "answerIndex": 1,
    "explanation": "<p>Security agents often rely on strict TLS validation/certificate pinning. SSL-decrypting proxies break that handshake—bypassing inspection for documented Jamf cloud domains restores healthy check-ins.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Proxy SSL inspection breaking TLS = allowlist/bypass Jamf cloud endpoints on port 443.</p>"
  },
  {
    "id": "j4_q58",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "A user forgets their macOS FileVault login password. Which earlier configuration step allows the IT department to unlock the startup volume and reset credentials?",
    "options": [
      "Disabling Gatekeeper via Terminal",
      "Enabling Guest User access",
      "Placing the device into Lockdown Mode",
      "Escrowing a Personal Recovery Key (PRK) to Jamf Pro during FileVault enablement"
    ],
    "answerIndex": 3,
    "explanation": "<p></p>"
  },
  {
    "id": "j4_q59",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "An admin wants to understand why a <strong>jailbroken iPhone</strong> poses a severe corporate risk even if the user has a strong passcode. What is the key reason?",
    "options": [
      "Jailbreaking only changes the font size in Settings.",
      "Jailbreaking breaks iOS security boundaries (code signing, Sandbox, OS integrity), enabling unauthorized apps to bypass Data Protection/keychain protections and install spyware.",
      "Jailbreaking automatically disables cellular service forever.",
      "Jailbreaking upgrades the device to macOS automatically."
    ],
    "answerIndex": 1,
    "explanation": "<p>A jailbreak subverts Apple's chain of trust and sandboxing, allowing untrusted code to escape containers and steal corporate tokens/data—which is why MTD flags jailbreaks as high risk!</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jailbreak/root = broken OS trust boundary → high-severity MTD alert & ZTNA block!</p>"
  },
  {
    "id": "j4_q60",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "A Mac shows <em>Non-compliant</em> on 5 Insights checks right after MDM applied the fixing profiles 30 seconds ago. What is the most probable reason?",
    "options": [
      "The Jamf Protect agent simply hasn't run its next Insights check-in/evaluation cycle yet—allow sync time before troubleshooting.",
      "The Mac must be erased completely to update Insights.",
      "MDM profiles never work with Insights.",
      "Insights only refreshes once per calendar year."
    ],
    "answerIndex": 0,
    "explanation": "<p>Insights evaluates on a periodic schedule and reports back during check-in. Immediately after deploying remediation, allow a check-in cycle (or refresh) before assuming failure.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always confirm agent check-in timing before tearing apart working remediation profiles!</p>"
  },
  {
    "id": "j4_q61",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "Why is <strong>security through obscurity</strong> (e.g., hiding an unauthenticated admin portal on an unusual URL) rejected by frameworks like NIST and CIS?",
    "options": [
      "Once the URL or secret detail is discovered, there is no real access control, encryption, or authentication stopping attackers.",
      "Obscurity disables FileVault automatically.",
      "Unusual URLs violate macOS SIP rules.",
      "NIST requires every internal portal password to be public."
    ],
    "answerIndex": 0,
    "explanation": "<p>Hiding something does not secure it. Strong security relies on proven cryptography, authentication, least privilege, and layered defenses that hold up even if attackers know the architecture.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Obscurity is NEVER a substitute for real authentication & defense in depth.</p>"
  },
  {
    "id": "j4_q62",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "A SOC lead asks whether enabling <strong>Unified Logging</strong> for <code>com.apple.TCC</code> denials is helpful during a ransomware or spyware investigation. Why?",
    "options": [
      "No — because TCC logs only exist on Windows.",
      "No — TCC has nothing to do with user data privacy.",
      "Yes — repeated TCC denials often reveal an unauthorized process trying to probe Camera, Mic, Full Disk Access, or user folders.",
      "Yes — because it automatically unlocks FileVault."
    ],
    "answerIndex": 2,
    "explanation": "<p>Filtering TCC subsystem logs highlights apps repeatedly probing sensitive user data/hardware permissions—a useful forensic and threat-hunting indicator.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> TCC denial bursts = great Unified Logging signal for spyware/infostealer hunting.</p>"
  },
  {
    "id": "j4_q63",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "An associate engineer asks on the Jamf 170 exam: 'Which portal & control would stop an employee's <strong>iPad</strong> from downloading a malicious payload from a newly phished link over cellular?'",
    "options": [
      "macOS Terminal — csrutil enable.",
      "macOS Security portal — Prevent List using SHA-256.",
      "Jamf Security Cloud portal — Threat Prevention / Content Filtering enforced via Jamf Trust in Active mode.",
      "mSCP — CIS Level 1 FileVault profile."
    ],
    "answerIndex": 2,
    "explanation": "<p>iPad + cellular + phishing link = Jamf Security Cloud (Web Threat Prevention / Content Filtering) + Jamf Trust in Active mode.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always match the exact device platform + vector: iPad/iPhone + web/cellular = Jamf Security Cloud!</p>"
  },
  {
    "id": "j4_q64",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "An attacker gains temporary physical access to an unlocked MacBook whose screen is left open at a café. Which control could have prevented exposure?",
    "options": [
      "Signed System Volume Merkle tree.",
      "Boot ROM immutable signature checking.",
      "Short automatic screen-lock timeout requiring immediate password/Touch ID (plus standard user least privilege).",
      "FileVault full-disk encryption alone."
    ],
    "answerIndex": 2,
    "explanation": "<p>When a Mac is already unlocked and logged in, Boot ROM, SSV, and FileVault are already passed. Automatic screen lock / idle timeout is the exact control protecting an unattended unlocked session.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Match the control to the threat state: unlocked unattended laptop = screen lock / auto-logout!</p>"
  },
  {
    "id": "j4_q65",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "Which statement accurately captures <strong>Jamf's cross-product role</strong> for a company securing 500 MacBooks AND 500 iPhones?",
    "options": [
      "Jamf Protect alone replaces MDM, ZTNA, and Content Filtering for all iPhones.",
      "Jamf Security Cloud replaces macOS hardware Secure Enclave.",
      "Jamf Pro manages MDM/profiles/patching; Jamf Protect secures macOS endpoints (EDR/Insights); Jamf Security Cloud (Jamf Trust) secures mobile, web/content filtering, and ZTNA.",
      "mSCP replaces all three Jamf products completely."
    ],
    "answerIndex": 2,
    "explanation": "<p>Understanding how Jamf Pro (MDM), Jamf Protect (macOS EDR/compliance), and Jamf Security Cloud (mobile/network/web/ZTNA) complement each other is central to Jamf 170.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Memorize the trio: Pro = Manage, Protect = macOS EDR/Insights, Security Cloud = Mobile/Network/Web/ZTNA.</p>"
  },
  {
    "id": "j4_q66",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "Which technology in macOS 13 Ventura and later enables single sign-on (SSO) directly at the Mac login window, synchronizing local accounts with cloud identity providers (like Okta or Microsoft Entra ID)?",
    "options": [
      "Kerberos Ticket Granting Service",
      "Network File System (NFS)",
      "Apple Push Notification service",
      "Platform Single Sign-On (Platform SSO)"
    ],
    "answerIndex": 3,
    "explanation": "<p>Platform SSO is an extension of Apple's Single Sign-On framework built into macOS 13+. It allows users to log into their Mac using their organization's cloud identity provider credentials, synchronizing passwords or passkeys with the local macOS account seamlessly.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Kerberos is an older on-premises ticket protocol, while Platform SSO is modern cloud-IdP native.</li><li><strong>B:</strong> NFS is a file-sharing protocol.</li><li><strong>C:</strong> APNs delivers notifications and commands, not identity authentication tokens.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Platform SSO = Cloud IdP login window synchronization for macOS.</p>"
  },
  {
    "id": "j4_q67",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "A Mac fails to trigger a Gatekeeper dialog for a newly downloaded app in <code>~/Downloads</code>. Running <code>xattr -l /Applications/Suspect.app</code> returns <strong>blank output</strong>. What does this indicate?",
    "options": [
      "The Secure Enclave is full.",
      "The com.apple.quarantine flag is missing—either stripped (possible Gatekeeper bypass / Defense Evasion) or downloaded via a non-quarantining tool.",
      "FileVault is disabled on the Mac.",
      "The app has been cryptographically notarized."
    ],
    "answerIndex": 1,
    "explanation": "<p>Empty <code>xattr -l</code> output confirms no quarantine attribute exists. Investigate how the app arrived (e.g., curl, archive extraction, or malicious <code>xattr -d</code>).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Blank <code>xattr -l</code> on a suspect app = quarantine missing! Check download history / process telemetry.</p>"
  },
  {
    "id": "j4_q68",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "An organization must satisfy both <strong>SOC 2</strong> and <strong>ISO 27001</strong> audits. How does combining mSCP with SIEM-forwarded Jamf Protect logs help?",
    "options": [
      "mSCP provides documented preventive baseline controls and Jamf Protect provides immutable detective audit evidence over time.",
      "SOC 2 forbids encrypting laptop drives.",
      "ISO 27001 requires disabling all macOS analytics.",
      "Auditors accept only verbal assurances without logs."
    ],
    "answerIndex": 0,
    "explanation": "<p>Audits require both *design/implementation* of controls (mSCP + MDM) and *ongoing evidence* of monitoring/response (Insights history + SIEM logs).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Compliance audits want proof of controls AND continuous monitoring evidence.</p>"
  },
  {
    "id": "j4_q69",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "In macOS, an app uses a <strong>Network Extension</strong> (content filter) deployed via MDM. Why is this preferable to modifying <code>/etc/hosts</code> or using legacy kernel network filters (NKEs)?",
    "options": [
      "Network Extensions automatically disable SIP.",
      "/etc/hosts supports full category-based DNS + HTTPS inspection natively.",
      "Network Extensions are modern user-space APIs managed safely via MDM without lowering Secure Boot or risking kernel panics.",
      "Legacy NKEs are required on Apple Silicon under Full Security."
    ],
    "answerIndex": 2,
    "explanation": "<p>Apple deprecated Network Kernel Extensions (NKEs) in favor of Network Extension System Extensions, delivering stable, MDM-managed, user-space web filtering.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Modern web/network filtering on macOS = Network Extension System Extension.</p>"
  },
  {
    "id": "j4_q70",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "A newly hired SOC analyst asks why Jamf Protect runs an <strong>Endpoint Security System Extension</strong> alongside a user-space daemon rather than inside a single kernel module. What is the key benefit?",
    "options": [
      "It bypasses all HTTPS certificates.",
      "Fault isolation and Apple platform alignment: crashes cannot panic the kernel, no Reduced Security is needed, and macOS upgrades remain seamless.",
      "It allows malware to hide inside /System safely.",
      "It requires manual reboot into Recovery every morning."
    ],
    "answerIndex": 1,
    "explanation": "<p>User-space architecture via ESF delivers deep visibility with high OS stability and full compatibility with Apple Silicon Full Security.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> User-space ESF = safer, stabler, upgrade-friendly macOS security.</p>"
  },
  {
    "id": "j4_q71",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "Which component guarantees that a user's <strong>failed passcode attempts</strong> on an iPhone trigger escalating time delays (and optional erase after 10 failures) even if an attacker removes storage?",
    "options": [
      "Jamf Security Cloud Content Filtering.",
      "Safari private browsing mode.",
      "The iOS App Store review team.",
      "The Secure Enclave hardware counter and UID-entangled key derivation."
    ],
    "answerIndex": 3,
    "explanation": "<p>The Secure Enclave enforces hardware rate-limiting delays and optional wipe-on-10-failures inside its isolated coprocessor—making offline brute-forcing computationally infeasible.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Hardware-enforced passcode delays live inside the Secure Enclave!</p>"
  },
  {
    "id": "j4_q72",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "If an administrator needs to block a specific custom or internal malicious file across their fleet before Jamf adds it to the global threat database, what feature in the Plan should be used?",
    "options": [
      "Font Book collection",
      "Energy Saver sleep schedule",
      "Custom Prevent List (using the file's SHA-256 hash)",
      "AirDrop Restriction payload"
    ],
    "answerIndex": 2,
    "explanation": "<p>Custom Prevent Lists in Jamf Protect allow administrators to input specific SHA-256 cryptographic hashes of files they wish to block. When configured in a Plan with Threat Prevention active, any attempt to execute a binary matching that hash is instantly blocked.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Font Book manages typography fonts.</li><li><strong>B:</strong> Energy Saver controls hardware sleep timers.</li><li><strong>D:</strong> AirDrop restrictions control wireless file sharing, not binary execution blocking.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> To block a specific custom binary immediately: Add its SHA-256 hash to a Custom Prevent List.</p>"
  },
  {
    "id": "j4_q73",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "An engineer compiles a local unsigned Python script and runs it; tomorrow they add one blank comment line to the file. What happens to a <strong>SHA-256 Prevent List entry</strong> targeting yesterday's version?",
    "options": [
      "It will no longer match tomorrow's modified file, because changing even one byte produces a completely different SHA-256 hash.",
      "It automatically detects the comment line and updates the hash.",
      "It blocks every Python file on the Mac.",
      "It converts itself into a Team ID block."
    ],
    "answerIndex": 0,
    "explanation": "<p>Cryptographic hashes exhibit the avalanche effect—any 1-byte edit alters the hash entirely. That's great for exact pinning, weak against attackers who recompile/pad payloads.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Hashes are exact-byte fragile; Signing IDs / behavioral Analytics catch modified variants!</p>"
  },
  {
    "id": "j4_q74",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "Why should an admin check <strong>BOTH</strong> the <em>macOS Security portal</em> AND the <em>Jamf Security Cloud portal</em> when investigating a suspected phishing-to-malware incident on a MacBook?",
    "options": [
      "Both portals display identical Boot ROM checksums only.",
      "One portal only handles printers while the other handles monitors.",
      "macOS Security portal only tracks iPhones.",
      "Jamf Security Cloud shows the initial web/phishing/C2 network hit, while Jamf Protect shows whether any payload executed, persisted, or accessed credentials on macOS."
    ],
    "answerIndex": 3,
    "explanation": "<p>Network + Endpoint correlation gives the full story: Security Cloud tracks the web lure/C2 block, and Jamf Protect confirms whether anything executed locally on the Mac.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Web lure/C2 (Security Cloud) + Process/Persistence (Jamf Protect) = full kill-chain visibility!</p>"
  },
  {
    "id": "j4_q75",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "An organization notices that employees travelling internationally are incurring massive cellular roaming charges from video streaming apps. What policy should be configured in Jamf Security Cloud?",
    "options": [
      "Require employees to purchase new iPhones abroad.",
      "Disable Wi-Fi across all employee devices.",
      "Delete the Jamf Trust application.",
      "Configure a Roaming Policy that blocks high-data categories (like Video Streaming and File Downloads) whenever a device registers on an international roaming network."
    ],
    "answerIndex": 3,
    "explanation": "<p>Jamf Security Cloud can distinguish between domestic cellular networks and international roaming networks. Administrators can configure policies that automatically restrict high-bandwidth categories (like YouTube, Netflix, or large downloads) only when roaming, preventing exorbitant roaming bills.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Purchasing new phones abroad is expensive and unnecessary.</li><li><strong>B:</strong> Disabling Wi-Fi would force devices onto cellular networks, worsening the problem.</li><li><strong>C:</strong> Deleting the agent eliminates all management and filtering.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Roaming Data Policy = Automatically restricts heavy bandwidth consumption (video/streaming) when devices leave domestic carriers.</p>"
  },
  {
    "id": "j4_q76",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "What is the biggest operational advantage of using <strong>WebSockets / MQTT</strong> communication in a Jamf Protect Plan?",
    "options": [
      "It stops macOS from logging into iCloud.",
      "It turns off TLS encryption to reduce latency.",
      "Low-latency persistent connections push Plan updates, Prevent List changes, and alert notifications much faster than slow periodic polling.",
      "It replaces the Mac's Wi-Fi chip."
    ],
    "answerIndex": 2,
    "explanation": "<p>Persistent encrypted channels deliver near-real-time updates (new Prevent Lists, Plan changes) without aggressive HTTP polling overhead.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Persistent WebSocket/MQTT channel = fast policy & Prevent List delivery.</p>"
  },
  {
    "id": "j4_q77",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "A threat actor bundles a signed installer whose binary appears clean to XProtect, then spawns a child process running <code>security find-generic-password</code> to steal Wi-Fi/Keychain secrets. Which layer catches this?",
    "options": [
      "Jamf Protect behavioral Analytics mapped to MITRE Credential Access.",
      "App Watchlist daily digest.",
      "Signed System Volume hash verification.",
      "FileVault disk encryption."
    ],
    "answerIndex": 0,
    "explanation": "<p>Because the attacker abuses a legitimate macOS utility (<code>security</code>) inside a logged-in session, signature-based malware tools miss it—behavioral EDR Analytics catch the abnormal Keychain query.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Living-off-the-land (LOLBins like <code>security</code>, <code>osascript</code>, <code>curl</code>) = caught by behavioral Analytics!</p>"
  },
  {
    "id": "j4_q78",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "An organization wants to enforce strict content filtering during working hours (Monday through Friday, 9:00 AM to 5:00 PM) but allow personal browsing (e.g. social media and streaming) outside of work hours. What Jamf Security Cloud capability enables this?",
    "options": [
      "Device Lock commands",
      "Scheduled Content Filtering rules",
      "AirDrop Restriction payload",
      "Manual APNs certificate revocation"
    ],
    "answerIndex": 1,
    "explanation": "<p>Jamf Security Cloud supports Scheduled Policies. Administrators can configure time-based filtering rules that enforce strict enterprise filtering during defined work hours while automatically relaxing non-security categories (like entertainment or social media) during evenings and weekends.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Device Lock prevents user access to the computer completely.</li><li><strong>C:</strong> AirDrop restrictions are static MDM profiles, not time-of-day web content schedules.</li><li><strong>D:</strong> Revoking APNs breaks all MDM functionality.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Work vs Personal browsing: Use **Scheduled Content Filtering rules** in Jamf Security Cloud.</p>"
  },
  {
    "id": "j4_q79",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "An organization wants to run Jamf Protect in an air-gapped or high-security on-premises environment where endpoints cannot connect to the Jamf Protect public cloud. How can alerts be collected?",
    "options": [
      "By using Apple AirDrop between company laptops.",
      "Jamf Protect cannot run without continuous public internet access.",
      "By mailing physical hard drives to Jamf headquarters once a month.",
      "By configuring the Action Configuration to stream alerts and telemetry directly to an internal SIEM or Syslog server over the local private network."
    ],
    "answerIndex": 3,
    "explanation": "<p>Jamf Protect supports direct-to-SIEM routing. An Action Configuration can instruct the endpoint agent to forward all detections and telemetry directly to an internal corporate SIEM (via HTTP POST or Syslog) on the local enterprise network, without requiring data to transit the public Jamf Protect cloud.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> AirDrop is a local peer-to-peer file sharing protocol, not a security logging pipeline.</li><li><strong>B:</strong> Jamf Protect endpoints can route telemetry strictly to internal SIEM endpoints.</li><li><strong>C:</strong> Mailing hard drives is not an enterprise telemetry architecture.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Action Configurations support direct on-premises SIEM forwarding, making Jamf Protect viable for private/air-gapped networks.</p>"
  },
  {
    "id": "j4_q80",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "An attacker uses an exploit inside a <strong>sandboxed</strong> macOS PDF viewer to attempt reading <code>~/.ssh/id_rsa</code>. Which defense directly stops the read, and why might a Jamf Protect Analytic still matter?",
    "options": [
      "FileVault blocks the logged-in user from reading their own SSH keys.",
      "App Sandbox blocks unauthorized access outside the container; Jamf Protect detects the exploit's follow-on suspicious behavior (defense in depth).",
      "Notarization deletes ~/.ssh automatically.",
      "Boot ROM shuts down the CPU immediately."
    ],
    "answerIndex": 1,
    "explanation": "<p>FileVault is unlocked while logged in, so it does not block a running process. App Sandbox restricts the process's file entitlements, while Jamf Protect provides behavioral monitoring if the app attempts a sandbox escape.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Logged-in user session: FileVault is ALREADY unlocked—runtime defenses (Sandbox, TCC, SIP, EDR) protect you!</p>"
  },
  {
    "id": "j4_q81",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "An attacker uses <code>system_profiler</code> and <code>ioreg</code> inside a malicious app to check whether it is running inside a <strong>virtual machine / security sandbox</strong> before detonating. Which MITRE tactic is this?",
    "options": [
      "Impact",
      "Exfiltration",
      "Lateral Movement",
      "Defense Evasion (Virtualization/Sandbox Evasion) / Discovery"
    ],
    "answerIndex": 3,
    "explanation": "<p>Anti-VM/anti-analysis checks allow malware to stay dormant in analyst sandboxes and only detonate on real user Macs—mapped to Defense Evasion (and Discovery).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Checking for VM hardware to avoid analyst detection = Defense Evasion / Sandbox Evasion.</p>"
  },
  {
    "id": "j4_q82",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "Why does Apple Silicon require <strong>online personalization</strong> during a macOS install under Full Security?",
    "options": [
      "To verify the employee's credit card balance.",
      "Apple signs the boot objects specifically for that Mac's unique ECID/hardware chip, preventing replay/downgrade to older vulnerable macOS builds.",
      "To upload the user's FileVault Personal Recovery Key to public search engines.",
      "To allow unsigned third-party kernel extensions."
    ],
    "answerIndex": 1,
    "explanation": "<p>Under Full Security, installation verifies the latest Apple-signed OS and cryptographically binds the signature to that specific device's hardware identifier (ECID), stopping downgrade attacks.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Full Security prevents downgrade attacks via device-specific signing.</p>"
  },
  {
    "id": "j4_q83",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "An executive asks if Jamf Protect's <strong>Insights</strong> checks automatically cover <strong>iPhones and iPads</strong>. What is the accurate answer?",
    "options": [
      "No — Jamf Protect (macOS Security portal) covers macOS only; mobile device compliance/threat protection is handled via MDM and Jamf Security Cloud / Jamf Trust.",
      "No — iOS devices cannot be secured by any MDM.",
      "Yes — as long as AirDrop is turned on.",
      "Yes — Insights automatically scans Android, iOS, and smartwatches."
    ],
    "answerIndex": 0,
    "explanation": "<p>Keep platform boundaries clear: Jamf Protect = macOS endpoint security. Jamf Security Cloud = mobile + cross-platform network/web/ZTNA.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Classic exam trap: never put iOS/iPadOS features inside the macOS-only Jamf Protect portal!</p>"
  },
  {
    "id": "j4_q84",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "An admin wants to compare two Macs in Jamf Protect Insights: Mac A enforces CIS Level 1; Mac B runs CIS Level 2 tailored with 3 documented risk exceptions. What must be considered when presenting compliance scores to executives?",
    "options": [
      "Scores must be interpreted relative to the specific baseline and documented exceptions—a raw percentage without baseline context can be misleading.",
      "Exceptions always indicate a critical malware breach.",
      "Executives should only look at Boot ROM versions.",
      "Raw percentages are identical regardless of which rules are enabled."
    ],
    "answerIndex": 0,
    "explanation": "<p>Compliance percentage depends directly on the denominator (which checks are enabled in the Plan/baseline). Documenting tailored baselines keeps executive reporting honest and auditable.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always report compliance % alongside the exact baseline version & documented exceptions.</p>"
  },
  {
    "id": "j4_q85",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "An organization detects <strong>configuration drift</strong>: a local admin manually turns off the macOS Firewall on a laptop that passed Insights last week. What closes the gap continuously?",
    "options": [
      "Giving the user higher admin privileges.",
      "Enforcing the setting via an MDM configuration profile (making it locked/re-applied) plus continuous Insights auditing to alert on any drift.",
      "Running a manual Excel spreadsheet audit once every 5 years.",
      "Removing the laptop from Jamf Protect."
    ],
    "answerIndex": 1,
    "explanation": "<p>Enforced MDM profiles prevent/revert manual tampering on managed keys, while continuous Insights monitoring catches unauthorized drift on non-locked settings.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Prevent drift with MDM profiles + detect drift with continuous Insights.</p>"
  },
  {
    "id": "j4_q86",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "A company sets up <strong>Content Filtering</strong> to block Social Media during work hours, yet an employee tries accessing the site using its <strong>raw IP address</strong> or a URL shortener. Which control helps defend against both?",
    "options": [
      "Category + threat intelligence blocking (resolving redirected/IP traffic) combined with custom IP/domain block rules.",
      "Turning off XProtect signatures.",
      "Disabling Wi-Fi on every laptop.",
      "Only checking FileVault status."
    ],
    "answerIndex": 0,
    "explanation": "<p>Dynamic threat/category intelligence tracks redirected shorteners and known IPs, and custom IP/URL rules let admins plug gaps directly.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> URL shorteners & raw IPs = handled by dynamic resolution + custom URL/IP rules.</p>"
  },
  {
    "id": "j4_q87",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "A company sets up <strong>Zero Trust Network Access (ZTNA)</strong> and wants <strong>only managed company laptops</strong> (not unmanaged personal BYOD laptops) to open an internal ERP app. What enforces this?",
    "options": [
      "Sending the ERP URL inside a plaintext email.",
      "Adding the ERP domain to Google SafeSearch.",
      "Enabling Automatic Login on corporate Macs.",
      "Requiring Jamf Trust enrollment + device management/posture validation inside the ZTNA access policy alongside IdP authentication."
    ],
    "answerIndex": 3,
    "explanation": "<p>ZTNA combines IdP identity with endpoint posture/trust verification from Jamf Trust—blocking unmanaged personal laptops even if the user enters valid credentials.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Block unmanaged BYOD from internal apps = ZTNA device-trust posture requirement.</p>"
  },
  {
    "id": "j4_q88",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "An MDM admin deploys a PPPC payload granting Full Disk Access to a helper tool, but TCC STILL prompts the user. Examining <code>codesign -dv --verbose=4</code>, what is the <strong>most likely mistake</strong> in the PPPC profile?",
    "options": [
      "FileVault was turned on before installing the app.",
      "An incorrect Identifier (Bundle ID/path) or mismatched CodeRequirement (Team ID/anchor) that does not match the actual signed binary.",
      "The Mac is running Full Security instead of Permissive Security.",
      "The user clicked 'Remember Password' in Safari."
    ],
    "answerIndex": 1,
    "explanation": "<p>PPPC strictly validates BOTH the exact app Identifier and its cryptographic Code Requirement (including Team ID). Any typo or outdated requirement causes macOS to ignore the profile and fall back to prompting.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> PPPC silently failing = double-check Identifier + CodeRequirement with <code>codesign</code> / <code>PPPC Utility</code>.</p>"
  },
  {
    "id": "j4_q89",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "If a Jamf Security Cloud administrator wants to <strong>export weekly threat logs</strong> into an existing enterprise SIEM for unified correlation with Jamf Protect alerts, what is the best approach?",
    "options": [
      "Store raw CSV files inside public social media links.",
      "Disable all Logging in both portals to prevent duplicates.",
      "Manually take screenshots of the browser every Friday.",
      "Enable Jamf Security Cloud SIEM/syslog/API event streaming or scheduled exports alongside Jamf Protect Action forwarding."
    ],
    "answerIndex": 3,
    "explanation": "<p>Centralizing both endpoint (Jamf Protect Actions) and network/mobile (Jamf Security Cloud streaming/exports) telemetry in one SIEM lets SOC teams correlate across devices and users.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Unified SIEM correlation = Jamf Protect Actions + Jamf Security Cloud event forwarding.</p>"
  },
  {
    "id": "j4_q90",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "An administrator wants to ensure that corporate data stored inside enterprise apps on employee iOS devices cannot be copied or shared to unmanaged personal apps. What feature should be enabled in MDM?",
    "options": [
      "Full Security Boot Policy",
      "Managed Open In restrictions",
      "Automated Device Enrollment",
      "Lockdown Mode"
    ],
    "answerIndex": 1,
    "explanation": "<p>Managed Open In is a mobile device management restriction. It enforces a strict cryptographic boundary between managed (enterprise) apps/accounts and unmanaged (personal) apps/accounts, preventing sensitive business documents from being opened in personal apps or uploaded to personal cloud storage.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Full Security is a macOS boot policy, not an iOS app boundary control.</li><li><strong>C:</strong> ADE handles device onboarding and setup, not app data boundary policies.</li><li><strong>D:</strong> Lockdown Mode disables high-risk system features, but Managed Open In specifically protects corporate data containerization.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Managed Open In = Segregates enterprise app data from personal apps on iOS/iPadOS.</p>"
  },
  {
    "id": "j4_q91",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "When testing a Jamf Protect <strong>Threat Prevention alert</strong> with a benign test file, the file is deleted/quarantined immediately and the alert appears in the portal, <strong>but the user saw NO banner notification</strong>. What should you check?",
    "options": [
      "Whether end-user notifications are enabled in the Plan AND allowed via the MDM Notifications configuration profile payload.",
      "Whether Boot ROM is damaged.",
      "Whether XProtect Remediator was uninstalled.",
      "Whether CIS Level 2 disabled the Mac's speakers."
    ],
    "answerIndex": 0,
    "explanation": "<p>User-facing notifications require both the Jamf Protect Plan option AND macOS permission (ideally pre-approved silently via an MDM Notifications payload).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Blocked ✓, Alert in portal ✓, No user banner ✗ → check Plan notification toggle + MDM Notifications payload.</p>"
  },
  {
    "id": "j4_q92",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "An administrator notices that Jamf Protect is alerting on known malware, but the malicious binaries are not being blocked from running. What should be enabled?",
    "options": [
      "Enable Guest User login",
      "Turn off FileVault full-disk encryption",
      "Disable System Integrity Protection via Recovery Mode",
      "Enable active blocking in the Threat Prevention settings of the assigned Plan"
    ],
    "answerIndex": 3,
    "explanation": "<p></p>"
  },
  {
    "id": "j4_q93",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "A security analyst notices a <strong>duplicate alert burst</strong> after an approved Jamf Pro agent script modifies a file every 15 minutes. Comparing options, which fix preserves security best?",
    "options": [
      "Set every Plan to ignore High severity alerts.",
      "Disable the Analytic globally across all Plans.",
      "Remove PPPC Full Disk Access from Jamf Protect.",
      "Verify the script's exact path/signing identity and create a tightly scoped exception/tuning rule for that legitimate automation—keeping the Analytic active for everything else."
    ],
    "answerIndex": 3,
    "explanation": "<p>Precise scoping eliminates noise from authorized automation while preserving full visibility if an attacker abuses the same behavior.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always tune narrowly by exact path/signing identity—never disable globally.</p>"
  },
  {
    "id": "j4_q94",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "A managed iPhone has Jamf Trust installed, <strong>Active mode</strong> enabled for Phishing, yet a user clicks a known phishing site and it loads normally. What is the <strong>most likely deployment issue</strong>?",
    "options": [
      "The iPhone has FileVault turned on.",
      "The iPhone uses a 6-digit passcode instead of 4.",
      "The Jamf Trust app wasn't activated/registered properly, the required DNS/VPN/ODCF MDM profile isn't applied, or the user isn't scoped to that policy group.",
      "CIS Level 1 allows phishing websites on Mondays."
    ],
    "answerIndex": 2,
    "explanation": "<p>For Active enforcement to intercept traffic, Jamf Trust must be enrolled/active, the appropriate network/filter profile must be installed, AND the device must belong to the scoped policy group.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Active mode not blocking → verify Jamf Trust enrollment + MDM filter/DNS profile + policy group scope!</p>"
  },
  {
    "id": "j4_q95",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "A macOS security team enforces <strong>Automatic OS Updates</strong> using Declarative Device Management (DDM) / MDM. Why is keeping macOS updated still crucial even when Jamf Protect is deployed?",
    "options": [
      "OS updates patch underlying kernel, WebKit, and privilege-escalation vulnerabilities before attackers can exploit them—reducing reliance on reactive detection.",
      "OS updates automatically generate Prevent Lists for third-party software.",
      "OS updates disable MITRE ATT&CK techniques permanently.",
      "Jamf Protect stops working completely if macOS is older than 24 hours."
    ],
    "answerIndex": 0,
    "explanation": "<p>Patch management closes known CVEs at the platform layer (preventive defense in depth). EDR complements patching by catching zero-days and unauthorized behaviors.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Prevent (patch + harden) AND Detect (Jamf Protect) — never treat EDR as a substitute for patching!</p>"
  },
  {
    "id": "j4_q96",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "An iPad enrolled via Automated Device Enrollment is erased remotely by IT and reboots to Setup Assistant. Why can't a thief simply enroll it in their own personal MDM or use it freely?",
    "options": [
      "The device's serial number remains linked to the organization in Apple Business Manager, forcing re-enrollment during Setup Assistant.",
      "FileVault encrypts the Wi-Fi password inside the SIM card.",
      "iPads permanently lock their screens when erased.",
      "XProtect disables the touchscreen."
    ],
    "answerIndex": 0,
    "explanation": "<p>Because the hardware record lives in Apple Business Manager/Apple School Manager, erasing the device triggers automatic MDM re-enrollment on activation (unless IT explicitly releases the device in ABM/ASM).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ABM/ASM assignment persists across wipes—huge anti-theft protection for org-owned hardware.</p>"
  },
  {
    "id": "j4_q97",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Very Hard",
    "question": "Which MDM configuration profile payload is used by administrators to pre-approve TCC permissions (such as Full Disk Access) for enterprise applications like Jamf Protect?",
    "options": [
      "Network / Wi-Fi payload",
      "Font Book payload",
      "Privacy Preferences Policy Control (PPPC) payload",
      "Restrictions payload"
    ],
    "answerIndex": 2,
    "explanation": "<p></p>"
  },
  {
    "id": "j4_q98",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Very Hard",
    "question": "Which nuance distinguishes a <strong>Compliance Rule</strong> from a <strong>Behavioral Analytic</strong>?",
    "options": [
      "Behavioral analytics are written only by CIS; compliance rules only by MITRE.",
      "A compliance rule checks static device state/configuration (e.g., is Firewall on?); a behavioral analytic monitors live events/actions (e.g., did a process dump Keychain?).",
      "A compliance rule runs only on iOS; a behavioral analytic runs only offline.",
      "They both only scan PDF documents for viruses."
    ],
    "answerIndex": 1,
    "explanation": "<p>Compliance = posture/state (Insights). Behavioral analytics = real-time runtime events (Endpoint Security/MITRE).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> State ('is it configured safely?') = Compliance. Action ('is something malicious happening?') = Analytic.</p>"
  },
  {
    "id": "j4_q99",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Very Hard",
    "question": "An admin wants to verify <strong>all three</strong> Apple OS baseline protections locally via a single diagnostic script check: FileVault, SIP, and Gatekeeper. Which command trio is 100% accurate?",
    "options": [
      "sw_vers; systemextensionsctl list; curl -I",
      "codesign -dv; xattr -l; diskutil list",
      "protectctl info; profiles status; whoami",
      "fdesetup status; csrutil status; spctl --status"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>fdesetup status</code> checks FileVault, <code>csrutil status</code> checks SIP, and <code>spctl --status</code> checks Gatekeeper assessments.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Classic macOS security trio: fdesetup (FileVault), csrutil (SIP), spctl (Gatekeeper).</p>"
  },
  {
    "id": "j4_q100",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Very Hard",
    "question": "During a security rollout, a Jamf Security Cloud admin enables <strong>App Blocking</strong> on macOS/iOS for an app that uses a <strong>helper extension with a different Bundle ID</strong>. Why might some traffic still slip through initially?",
    "options": [
      "Because FileVault hides Bundle IDs from iOS.",
      "Because Bundle IDs randomly change every 5 seconds.",
      "App Blocking matches the exact Bundle ID; if an app delegates network calls to a companion helper or browser process with another Bundle ID, that separate Bundle ID isn't blocked unless added too.",
      "Because Active mode only checks Bundle IDs on weekends."
    ],
    "answerIndex": 2,
    "explanation": "<p>Complex suites and web-backed apps can route traffic through helper daemons, extensions, or browsers carrying distinct Bundle IDs—verify observed traffic logs when blocking.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Watch Log-only/event telemetry to catch companion helper Bundle IDs!</p>"
  }
];

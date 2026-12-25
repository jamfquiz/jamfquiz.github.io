window.JAMF_STAGES[1] = [
  {
    "id": "j1_q1",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "In Jamf Security Cloud, which Threat Prevention policy mode <strong>blocks threats AND notifies the end user</strong> via the Jamf Trust app?",
    "options": [
      "Log-only mode",
      "Silent archive mode",
      "Report-only export mode",
      "Active mode"
    ],
    "answerIndex": 3,
    "explanation": "<p>Active mode enforces real-time protection/blocking, displays end-user alerts inside Jamf Trust, logs the event, and sends admin alerts if enabled.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Active = block + notify user + log. Log-only = log only (no block, no user notification).</p>"
  },
  {
    "id": "j1_q2",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "Which risk is <strong>MOST relevant</strong> when an employee connects a corporate laptop or iPhone to free public café Wi-Fi?",
    "options": [
      "Boot ROM tampering over Bluetooth.",
      "Gatekeeper disabling itself.",
      "SIP turning off automatically.",
      "Man-in-the-Middle (MitM) interception or rogue Wi-Fi networks."
    ],
    "answerIndex": 3,
    "explanation": "<p>Unsecured public Wi-Fi exposes users to evil-twin hotspots, ARP spoofing, and Man-in-the-Middle (MitM) traffic interception.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Public Wi-Fi = MitM / rogue network risk; Jamf Trust detects risky Wi-Fi and protects traffic.</p>"
  },
  {
    "id": "j1_q3",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "On iOS and iPadOS, what user action immediately activates hardware-backed <strong>Data Protection</strong> encryption?",
    "options": [
      "Turning on Airplane Mode.",
      "Installing the Jamf Trust app from the App Store.",
      "Setting a device passcode.",
      "Signing out of iCloud."
    ],
    "answerIndex": 2,
    "explanation": "<p>iOS and iPadOS encrypt storage using hardware UID keys; setting a passcode entangles user credentials with the hardware key so Data Protection classes protect user files when locked.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> macOS uses FileVault; iOS/iPadOS uses automatic Data Protection enabled by a passcode.</p>"
  },
  {
    "id": "j1_q4",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "What is the safest way for an admin to <strong>test</strong> that Jamf Protect alerts appear properly in the portal?",
    "options": [
      "Uninstall the Jamf Protect agent.",
      "Trigger a benign official test alert (such as an EICAR test file or safe Jamf test analytic command), then dismiss/resolve it.",
      "Download real active ransomware from the dark web onto an executive's laptop.",
      "Disable FileVault and SIP permanently on a production Mac."
    ],
    "answerIndex": 1,
    "explanation": "<p>Never use real malware for validation. Benign test files (like EICAR) or harmless test analytics verify the full alert pipeline safely without risking endpoints.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always validate alerts using safe benign tests—never real malware!</p>"
  },
  {
    "id": "j1_q5",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "What is 'Cryptojacking' in the context of network security threats?",
    "options": [
      "Encrypting the startup volume with FileVault 2.",
      "The unauthorized use of a device's CPU and processing power to mine cryptocurrency without the user's consent, typically triggered by malicious scripts on compromised websites.",
      "Purchasing software licenses using Bitcoin.",
      "Backing up an iPhone to iCloud over Wi-Fi."
    ],
    "answerIndex": 1,
    "explanation": "<p>Cryptojacking occurs when an attacker executes unauthorized cryptocurrency mining scripts on a victim's device (often via infected web pages). It degrades system performance, spikes battery consumption, and shortens hardware lifespans. Jamf Security Cloud detects and blocks connections to mining pools.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> FileVault is legitimate operating system encryption.</li><li><strong>C:</strong> Commercial software purchasing is not a network exploit.</li><li><strong>D:</strong> iCloud backups are standard Apple cloud services.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Cryptojacking = Hijacking endpoint compute resources to secretly mine cryptocurrency.</p>"
  },
  {
    "id": "j1_q6",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "In the Jamf Protect portal, which page lists every enrolled Mac along with its <strong>check-in time, OS version, agent version, and assigned Plan</strong>?",
    "options": [
      "Unified Logging",
      "Prevent Lists",
      "Actions",
      "Computers"
    ],
    "answerIndex": 3,
    "explanation": "<p>The Computers page provides fleet inventory, check-in timestamps, OS/agent versions, assigned Plan, and links to each Mac's alerts and Insights compliance score.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Need to verify a specific Mac's health or Plan? Start on Computers.</p>"
  },
  {
    "id": "j1_q7",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "Which command run locally on a Mac displays the Jamf Protect agent's <strong>Plan, tenant URL, version, and check-in status</strong>?",
    "options": [
      "csrutil status",
      "sudo protectctl info",
      "fdesetup enable",
      "spctl --status"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>sudo protectctl info</code> is the official Jamf Protect CLI diagnostic command returning live agent health, tenant, assigned Plan, version, and connectivity details.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Memorize: <code>protectctl info</code> = Jamf Protect local health check.</p>"
  },
  {
    "id": "j1_q8",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "What is the macOS Security Compliance Project (mSCP)?",
    "options": [
      "A proprietary malware analysis sandbox used exclusively by the Apple Developer review team.",
      "An Apple Silicon hardware diagnostic tool built into Boot ROM.",
      "A commercial SaaS service offered by Apple to replace MDM servers.",
      "A collaborative open-source project by Apple, NASA, NIST, and other agencies that provides programmatic tools to generate customized security baselines, configuration profiles, and audit scripts mapped to major security frameworks."
    ],
    "answerIndex": 3,
    "explanation": "<p>The macOS Security Compliance Project (mSCP) is hosted on GitHub by Apple, NIST, NASA, and defense agencies. It maintains a library of granular rules and Python scripts that generate customized baseline documentation, `.mobileconfig` profiles, and Jamf Pro Extension Attributes mapped directly to standards like NIST 800-53, CIS, and DISA STIG.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> mSCP is for security configuration baseline compliance, not runtime malware sandboxing.</li><li><strong>B:</strong> mSCP is a software repository of Python scripts and YAML rules, not hardware firmware.</li><li><strong>C:</strong> mSCP is an open-source toolset, not a commercial SaaS MDM replacement.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> mSCP = Open-source project (Apple/NIST/NASA) that generates compliance baselines, guidance, and MDM configuration profiles.</p>"
  },
  {
    "id": "j1_q9",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "Which statement accurately describes a <strong>Managed Apple Account</strong> (formerly Managed Apple ID)?",
    "options": [
      "It belongs permanently to the individual employee and cannot be reset by IT.",
      "It replaces FileVault and disables all device passcodes automatically.",
      "It is created, owned, and governed by the organization via Apple Business Manager or Apple School Manager for work or school use.",
      "It automatically grants local administrator rights on every Mac in the company."
    ],
    "answerIndex": 2,
    "explanation": "<p>Managed Apple Accounts are provisioned and controlled by the organization (often federated with an IdP like Entra ID or Google Workspace), allowing password resets, role management, and corporate data separation.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Managed Apple Account = org-owned identity; personal Apple Account = employee-owned.</p>"
  },
  {
    "id": "j1_q10",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "In Apple's secure boot chain, what does <strong>each stage do</strong> before handing execution control to the next stage?",
    "options": [
      "It compresses the previous stage into an unencrypted ZIP file.",
      "It cryptographically verifies the signature of the next stage to ensure it is trusted and untampered.",
      "It sends a prompt to the user asking whether to continue booting.",
      "It disables System Integrity Protection temporarily during startup."
    ],
    "answerIndex": 1,
    "explanation": "<p>Apple's chain of trust begins at immutable Boot ROM. Every boot stage checks the cryptographic signature of the subsequent stage before executing it, blocking unauthorized OS tampering.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Chain of trust = Boot ROM → LLB → iBoot → macOS Kernel/SSV.</p>"
  },
  {
    "id": "j1_q11",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "What is the function of an 'Analytic' within Jamf Protect?",
    "options": [
      "It deploys operating system updates from Apple content caching servers.",
      "It calculates the monthly subscription cost of Jamf licenses.",
      "It evaluates real-time endpoint events against a defined rule or logic to detect suspicious or malicious activities.",
      "It measures CPU temperature to adjust fan speed on MacBook laptops."
    ],
    "answerIndex": 2,
    "explanation": "<p>An Analytic is a detection rule in Jamf Protect. It inspects the stream of endpoint events provided by the Endpoint Security framework and triggers a 'Detection' when an event matches the rule's criteria (e.g., a process modifying `/Library/LaunchDaemons`).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Software updates are distributed via MDM, not Jamf Protect Analytics.</li><li><strong>B:</strong> Billing and licensing are handled in Jamf Account, not via Analytics.</li><li><strong>D:</strong> Hardware thermal controls are handled automatically by macOS kernel power governors.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Analytic = The detection rule evaluated against endpoint events. Match = Detection.</p>"
  },
  {
    "id": "j1_q12",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "In Jamf Security Cloud, what happens when a threat category is set to <strong>Log-only mode</strong>?",
    "options": [
      "Devices are immediately wiped and unenrolled from MDM.",
      "Users receive repeating pop-up alerts every 5 minutes.",
      "Threats are passively recorded in event logs with NO blocking and NO user-facing interruption.",
      "Traffic is automatically redirected to Google SafeSearch."
    ],
    "answerIndex": 2,
    "explanation": "<p>Log-only mode is ideal for auditing, baselining, and pilot rollouts—capturing security events in the portal without disrupting users.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Use Log-only first to measure impact before turning on Active mode!</p>"
  },
  {
    "id": "j1_q13",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "How does <strong>DNS-based filtering</strong> block access to known phishing or malware websites?",
    "options": [
      "It modifies the HTML fonts inside Safari.",
      "It physically unplugs the building's fiber cable.",
      "It intercepts DNS lookup requests and prevents the device from resolving malicious domains to their IP addresses.",
      "It removes the FileVault recovery key from RAM."
    ],
    "answerIndex": 2,
    "explanation": "<p>DNS filtering resolves safe domains normally while blocking or sinkholing lookups for known malicious, phishing, or restricted-category domains before a connection even establishes.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> DNS filtering stops malicious connections early—at domain resolution—before payloads download.</p>"
  },
  {
    "id": "j1_q14",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "What is the primary purpose of the <strong>macOS Security Compliance Project (mSCP)</strong>?",
    "options": [
      "Scan iOS devices for jailbreaks over Bluetooth.",
      "Replace Jamf Pro completely as an MDM enrollment server.",
      "Generate customizable macOS baselines, audit/remediation scripts, and MDM profiles mapped to standards like NIST 800-53, CIS, and DISA STIG.",
      "Act as a cloud-based web proxy that blocks phishing domains."
    ],
    "answerIndex": 2,
    "explanation": "<p>mSCP is an open-source framework (NIST, NASA, DISA, Jamf contributors) that automates creating tailored compliance baselines, scripts, guides, and .mobileconfig profiles.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> mSCP builds the baseline content; MDM (Jamf Pro) deploys it.</p>"
  },
  {
    "id": "j1_q15",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "Which predefined Content Filtering preset in Jamf Security Cloud targets <strong>phishing, malware, and malicious sites</strong>?",
    "options": [
      "Allow all streaming",
      "Guest open bypass",
      "Block high risk",
      "Developer sandbox"
    ],
    "answerIndex": 2,
    "explanation": "<p>Predefined Content Filtering presets include <em>Block high risk</em>, <em>Optimised data usage</em>, and <em>Block high bandwidth</em>.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Remember the 3 classic presets: Block high risk, Optimised data usage, Block high bandwidth.</p>"
  },
  {
    "id": "j1_q16",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "Which Jamf Security Cloud capability provides remote employees encrypted, posture-checked access to specific internal apps <strong>without a traditional full-network VPN</strong>?",
    "options": [
      "SafeSearch",
      "XProtect",
      "App Watchlist",
      "Zero Trust Network Access (ZTNA)"
    ],
    "answerIndex": 3,
    "explanation": "<p>ZTNA integrates with your IdP and Jamf Trust to verify user identity and device risk before granting per-application encrypted access to internal corporate resources.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Per-app encrypted remote access + device posture = ZTNA.</p>"
  },
  {
    "id": "j1_q17",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What does <strong>Apple's automated software notarization</strong> check before issuing a notarization ticket?",
    "options": [
      "Whether an app matches the visual design rules of the Mac App Store.",
      "Whether the developer pays for Jamf Pro enterprise licensing.",
      "Whether the user's Mac currently has FileVault turned on.",
      "Known malicious content, code-signing validity, and Hardened Runtime enablement on Developer ID apps."
    ],
    "answerIndex": 3,
    "explanation": "<p>Notarization is an automated Apple security scan for Developer ID apps distributed outside the Mac App Store. It verifies the app is malware-free and properly signed with Hardened Runtime.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Notarization is NOT human Mac App Store UI review.</p>"
  },
  {
    "id": "j1_q18",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What extended attribute does macOS attach to a file downloaded from the internet via a browser or email client?",
    "options": [
      "com.apple.bootstrap",
      "com.apple.filevault",
      "com.apple.syspolicy",
      "com.apple.quarantine"
    ],
    "answerIndex": 3,
    "explanation": "<p>The <code>com.apple.quarantine</code> extended attribute flags downloaded files so Gatekeeper performs code-signature and notarization checks on first launch.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Removing <code>com.apple.quarantine</code> with <code>xattr</code> is a classic Gatekeeper-bypass technique.</p>"
  },
  {
    "id": "j1_q19",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "In MITRE ATT&CK®, which tactic focuses on <strong>stealing passwords, tokens, or Keychain items</strong>?",
    "options": [
      "Lateral Movement",
      "Execution",
      "Collection",
      "Credential Access"
    ],
    "answerIndex": 3,
    "explanation": "<p>Credential Access includes techniques such as dumping macOS Keychains (<code>security dump-keychain</code>), stealing browser passwords, or capturing credentials with fake dialogs.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Keychain dumping = Credential Access.</p>"
  },
  {
    "id": "j1_q20",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "What is a <strong>Plan</strong> in Jamf Protect?",
    "options": [
      "A bundled configuration profile assigning Analytics, Threat Prevention, Insights, Actions, and Telemetry settings to Macs.",
      "A billing invoice for AppleCare+ warranties.",
      "A list of Wi-Fi passwords pushed to iPhones.",
      "A DNS content filter exclusively for Android phones."
    ],
    "answerIndex": 0,
    "explanation": "<p>A Plan is the central policy bundle deployed to Macs via MDM that tells the Jamf Protect agent which rules, Threat Prevention mode, Insights checks, and data Actions to apply.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Everything the Jamf Protect agent enforces comes from its assigned Plan.</p>"
  },
  {
    "id": "j1_q21",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What is Lockdown Mode in Apple platforms, and what is its intended operational role?",
    "options": [
      "An optional, extreme protection mode designed for individuals who might be personally targeted by sophisticated cyberattacks like mercenary spyware.",
      "A remote MDM command used to wipe and lock a lost or stolen iPhone or Mac.",
      "A factory diagnostic state used by Apple Authorized Service Providers to test hardware components.",
      "A parental controls setting that restricts web browsing to an approved list of educational sites."
    ],
    "answerIndex": 0,
    "explanation": "<p>Lockdown Mode is an extreme, optional protection mode designed for the very small fraction of users who may be targeted by state-sponsored or mercenary spyware. It severely hardens the device attack surface by disabling WebKit JIT compilation, blocking most message attachment types, blocking incoming FaceTime calls from unknown callers, and preventing configuration profiles from being installed.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Remotely locking a device is known as 'Device Lock' or 'Lost Mode' in MDM.</li><li><strong>C:</strong> Apple Diagnostics is a boot-time hardware testing tool, completely distinct from Lockdown Mode.</li><li><strong>D:</strong> Content and web restrictions are part of Screen Time and content filtering, not Lockdown Mode.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Lockdown Mode = Extreme hardening against targeted mercenary spyware by stripping high-risk feature surface area.</p>"
  },
  {
    "id": "j1_q22",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "What is the primary operational role of Network Threat Prevention in Jamf Security Cloud?",
    "options": [
      "To configure FileVault full-disk encryption.",
      "To block connections to known malicious domains, phishing websites, cryptojacking hosts, and command-and-control (C2) servers in real time.",
      "To delete all emails older than thirty days.",
      "To reformat external flash drives automatically."
    ],
    "answerIndex": 1,
    "explanation": "<p>Network Threat Prevention protects devices against network-borne threats. It inspects outbound DNS queries and network traffic, instantly blocking access to phishing sites, malware download domains, cryptocurrency mining scripts, and attacker C2 infrastructure.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> FileVault is an OS-level disk encryption feature.</li><li><strong>C:</strong> Email retention is managed in email server systems (like Microsoft 365 or Google Workspace).</li><li><strong>D:</strong> External drive formatting is not a network security function.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Network Threat Prevention = Stops phishing, malicious downloads, and command-and-control (C2) communication at the network layer.</p>"
  },
  {
    "id": "j1_q23",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "Which unique identifier does Jamf Security Cloud use for <strong>App Blocking</strong> policies?",
    "options": [
      "The app's icon color hex code",
      "The device's screen resolution",
      "The app's Bundle ID (e.g., com.vendor.appname)",
      "The user's home mailing address"
    ],
    "answerIndex": 2,
    "explanation": "<p>App Blocking targets an application's unique Bundle ID to block its network traffic across managed endpoints.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> App Blocking in Jamf Security Cloud = Bundle ID!</p>"
  },
  {
    "id": "j1_q24",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "On Mac computers with Apple Silicon, what is the default Secure Boot security policy setting?",
    "options": [
      "Reduced Security",
      "Permissive Security",
      "Full Security",
      "Zero Security"
    ],
    "answerIndex": 2,
    "explanation": "<p>Full Security is the default boot policy on Apple Silicon Macs. It ensures that the Mac runs only the latest Apple-signed operating system release that was currently authorized by Apple at the time of installation, and strictly blocks kernel extensions (KEXTs).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Reduced Security is an optional administrative setting configured via Startup Security Utility to allow legacy kernel extensions or older signed versions of macOS.</li><li><strong>B:</strong> Permissive Security allows booting custom kernel collections (such as Linux kernels) and requires lowering security via bputil.</li><li><strong>D:</strong> There is no 'Zero Security' setting in macOS.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Apple Silicon default = Full Security. Reduced Security is required ONLY if legacy third-party Kernel Extensions (KEXTs) must be loaded.</p>"
  },
  {
    "id": "j1_q25",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "Which macOS firewall setting blocks unwanted <strong>incoming</strong> network connections on a per-application basis?",
    "options": [
      "Application Layer Firewall (ALF / macOS Firewall)",
      "XProtect",
      "FileVault",
      "Setup Assistant"
    ],
    "answerIndex": 0,
    "explanation": "<p>The built-in macOS Firewall (Application Layer Firewall) controls incoming connections by signed application, reducing attack surface on untrusted networks.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Remember: macOS Firewall filters <em>incoming</em> connections by app, not outbound web phishing.</p>"
  },
  {
    "id": "j1_q26",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What does <strong>Find My / Lost Mode</strong> primarily help protect when a supervised corporate device goes missing?",
    "options": [
      "It converts a standard user into a local administrator.",
      "It compiles apps into Universal 2 binaries.",
      "It disables TLS certificate validation.",
      "It can lock the device, display a recovery message, and report its last known location (or trigger remote wipe)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Managed Lost Mode locks a missing supervised device, restricts access, displays a custom contact message, and allows IT to locate or wipe it to protect corporate data.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Lost Mode is available via MDM only on supervised devices.</p>"
  },
  {
    "id": "j1_q27",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "In MITRE ATT&CK®, which tactic covers an attacker's goal of <strong>surviving a reboot</strong> or staying on a Mac long-term?",
    "options": [
      "Reconnaissance",
      "Discovery",
      "Impact",
      "Persistence"
    ],
    "answerIndex": 3,
    "explanation": "<p>Persistence covers techniques that maintain a foothold across restarts or credential changes, such as Launch Agents, Launch Daemons, and Login Items on macOS.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> LaunchAgent / LaunchDaemon / Cron / Login Item = Persistence!</p>"
  },
  {
    "id": "j1_q28",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "Which component runs first at startup on Apple devices and acts as the hardware root of trust?",
    "options": [
      "XProtect",
      "Setup Assistant",
      "Boot ROM (SecureROM)",
      "Gatekeeper"
    ],
    "answerIndex": 2,
    "explanation": "<p>The Boot ROM (also known as SecureROM) is write-only memory laid down during chip fabrication. It contains Apple's public root certificate and executes the very first instruction when the device powers on, verifying the next stage in the boot chain before handing off execution.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> XProtect is macOS's built-in signature-based malware detection tool, operating at the OS runtime level.</li><li><strong>B:</strong> Setup Assistant is a user-space macOS application that runs when configuring user accounts after setup.</li><li><strong>D:</strong> Gatekeeper is an application-launch security check running in user space, not at boot.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Remember: Boot ROM is hardware-burned, immutable, and the starting link in Apple's chain of trust.</p>"
  },
  {
    "id": "j1_q29",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "What does <strong>CIS Benchmark Level 1</strong> aim to achieve compared to Level 2?",
    "options": [
      "Practical baseline security controls with minimal impact on user productivity or system usability.",
      "Removing encryption to improve battery life.",
      "Disabling all networking, USB ports, and browsers permanently.",
      "Maximum lockdown intended only for classified air-gapped military labs."
    ],
    "answerIndex": 0,
    "explanation": "<p>CIS Level 1 targets clear security gains with little operational friction, making it the recommended starting point for most enterprises. Level 2 adds stricter controls that may reduce usability.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Level 1 = balanced baseline; Level 2 = high-security/defense-in-depth with possible usability trade-offs.</p>"
  },
  {
    "id": "j1_q30",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "A supervised, organization-owned iPad is returned by a former employee with <strong>Activation Lock</strong> still turned on. How can IT clear it?",
    "options": [
      "Use an MDM-escrowed Activation Lock bypass code (or Apple Business Manager clearance).",
      "Ask Apple Support to disable FileVault on the iPad remotely.",
      "Press the volume buttons ten times to erase the Secure Enclave.",
      "Install an App Sandbox profile over Wi-Fi."
    ],
    "answerIndex": 0,
    "explanation": "<p>MDM generates and escrows an Activation Lock bypass code for supervised, organization-owned iOS/iPadOS/macOS devices, allowing IT to clear Activation Lock without the former employee's Apple Account password.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Supervision + MDM Activation Lock bypass code prevents orphaned company devices.</p>"
  },
  {
    "id": "j1_q31",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "What is the macOS adversary technique known as 'Synthetic Clicks' (MITRE ATT&CK T1548)?",
    "options": [
      "Generating fake pay-per-click advertising traffic via a botnet.",
      "Rapidly clicking an optical mouse to overload the USB controller.",
      "Using programmatic Core Graphics or Accessibility events to simulate mouse clicks and automatically approve user consent security dialogues.",
      "Injecting malicious JavaScript into Safari browser tabs."
    ],
    "answerIndex": 2,
    "explanation": "<p>Synthetic Clicks refer to an attacker programmatically simulating user input (mouse clicks or keyboard presses) to bypass prompts such as TCC permissions, Gatekeeper overrides, or System Extension approvals. Apple has implemented defenses that require physical human interaction for sensitive approvals.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Ad-click fraud is a commercial fraud scheme, not an endpoint privilege escalation technique.</li><li><strong>B:</strong> Physical rapid clicking does not overload USB controllers and is not a security exploit technique.</li><li><strong>D:</strong> Cross-site scripting (XSS) in browsers is distinct from simulating OS-level synthetic clicks.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Synthetic clicks = Automated programmatic clicks designed to dismiss or approve user security prompts without real human consent.</p>"
  },
  {
    "id": "j1_q32",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "What is the core philosophical tenet of a Zero Trust Architecture (ZTA)?",
    "options": [
      "'Never trust, always verify'—evaluate the identity, context, and security posture of every user and device on every single request.",
      "Implicitly trust all internal devices connected to the corporate local area network (LAN).",
      "Permanently trust devices once they have completed Automated Device Enrollment.",
      "Block all outbound internet traffic on corporate-managed devices."
    ],
    "answerIndex": 0,
    "explanation": "<p>Zero Trust eliminates the concept of an implicit trusted network perimeter. The guiding motto is 'Never trust, always verify'. Every access request must be explicitly authenticated, authorized, and validated against the device's current health and security posture before granting access.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Trusting devices based on their physical or local network connection is the legacy perimeter model that Zero Trust explicitly rejects.</li><li><strong>C:</strong> Enrollment alone does not guarantee a device is currently secure; posture can change if malware infects the machine.</li><li><strong>D:</strong> Zero Trust enables secure business productivity, not blocking all outbound communication.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Zero Trust Mantra: 'Never trust, always verify' on every session and request, regardless of whether on office Wi-Fi or public internet.</p>"
  },
  {
    "id": "j1_q33",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "What does the <strong>principle of least privilege</strong> require for everyday employee accounts on macOS?",
    "options": [
      "Grant every employee root access so IT receives fewer tickets.",
      "Give users only the minimum access and permissions needed to do their job (typically Standard accounts, not Administrators).",
      "Disable FileVault so helpdesk can inspect files quickly.",
      "Share one administrator password across every department."
    ],
    "answerIndex": 1,
    "explanation": "<p>Least privilege limits both accidental mistakes and the damage an attacker can cause if a user's account or app is compromised.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Standard user accounts instead of daily local admin rights = textbook least privilege.</p>"
  },
  {
    "id": "j1_q34",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "A user forgets their macOS FileVault login password. What allows IT to unlock the Mac <strong>without erasing it</strong>?",
    "options": [
      "An escrowed Personal Recovery Key (PRK) stored securely in MDM (e.g., Jamf Pro).",
      "Resetting the user's web browser cookies in Safari.",
      "Booting into Safe Mode and disabling SIP with csrutil.",
      "Removing the com.apple.quarantine extended attribute via Terminal."
    ],
    "answerIndex": 0,
    "explanation": "<p>An MDM-escrowed Personal Recovery Key (PRK) lets authorized IT staff unlock a FileVault-encrypted startup disk and reset the user password without data loss.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always escrow PRKs to MDM when enabling FileVault—otherwise a forgotten password means data loss.</p>"
  },
  {
    "id": "j1_q35",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "Blocking connections to known <strong>command-and-control (C2)</strong> domains primarily limits which risk?",
    "options": [
      "A compromised device communicating with attacker infrastructure for instructions or data theft.",
      "Brute-force physical passcode guessing.",
      "Shoulder surfing on an airplane.",
      "Boot ROM hardware replacement."
    ],
    "answerIndex": 0,
    "explanation": "<p>Cutting off C2 domains severs the attacker's remote control channel—preventing further commands, secondary payload downloads, and exfiltration.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Blocking C2 breaks the attacker's communication loop.</p>"
  },
  {
    "id": "j1_q36",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What is the primary purpose and operational mechanism of XProtect in macOS?",
    "options": [
      "It provides built-in, signature-based malware detection that Apple automatically updates in the background independent of OS updates.",
      "It blocks unauthorized applications from accessing the FaceTime camera and microphone.",
      "It provides full-disk encryption for the startup volume using XTS-AES-256.",
      "It enforces web content filtering rules based on category lists managed in Jamf Security Cloud."
    ],
    "answerIndex": 0,
    "explanation": "<p>XProtect is Apple's built-in signature-based antivirus technology. It uses YARA-based signatures to detect known malware families when applications are launched or modified, and receives silent background signature updates from Apple without requiring a system restart.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Camera and microphone access permissions are managed by TCC (Transparency, Consent, and Control).</li><li><strong>C:</strong> Full-disk encryption is provided by FileVault, not XProtect.</li><li><strong>D:</strong> Content filtering is managed via network security tools such as Jamf Security Cloud.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> XProtect detects known malware via signatures; XProtect Remediator remediates and removes detected infections.</p>"
  },
  {
    "id": "j1_q37",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "Which two Jamf Protect Threat Prevention modes are available inside a Plan?",
    "options": [
      "Delete OS, and Format Disk",
      "Block and Report, and Report Only",
      "Admin Mode, and Guest Mode",
      "Local Only, and AirDrop Only"
    ],
    "answerIndex": 1,
    "explanation": "<p>Admins can run Threat Prevention in <em>Report Only</em> (audit/alert without blocking) or <em>Block and Report</em> (actively stop & quarantine known threats/Prevent List items).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Roll out in Report Only first to catch surprises, then switch to Block and Report.</p>"
  },
  {
    "id": "j1_q38",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "In Jamf Protect, what is the purpose of <strong>Action Configurations (Actions)</strong>?",
    "options": [
      "Issue new TLS certificates to public websites.",
      "Automatically reset employee passwords every 24 hours.",
      "Block Bluetooth headphones on MacBooks.",
      "Define how and where alerts, telemetry, and unified logs are batched and forwarded (e.g., portal, SIEM, S3, Sentinel, Splunk)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Actions control the destination, formatting, authentication, and enrichment of alert, telemetry, and unified log streams exported from endpoints.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Think of Actions as the 'output pipeline' for Jamf Protect data.</p>"
  },
  {
    "id": "j1_q39",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "When running mSCP scripts, what is the purpose of the `-t` command-line flag?",
    "options": [
      "It sets the timeout duration for network requests.",
      "It specifies a tailoring file (YAML) that customizes or overrides default baseline rules for an organization.",
      "It sends an APNs push notification directly to all enrolled Macs.",
      "It runs the script in 'Test' mode without making any changes to files."
    ],
    "answerIndex": 1,
    "explanation": "<p>In mSCP, the `-t` (tailoring) flag specifies a YAML file containing an organization's specific customizations. In this tailoring file, administrators can enable, disable, or adjust parameters of specific rules (e.g. changing the screen saver lock timer) while maintaining alignment with the broader standard.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Network timeouts are not configured via `-t` in mSCP scripts.</li><li><strong>C:</strong> mSCP does not communicate with APNs; it produces local configuration files for MDM deployment.</li><li><strong>D:</strong> Test mode is not represented by `-t` in mSCP.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> In mSCP: `-s` specifies the standard (e.g., cis_level1, nist_800-53), while `-t` specifies the custom tailoring YAML file.</p>"
  },
  {
    "id": "j1_q40",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "In the MITRE ATT&CK® framework, what does the acronym <strong>TTP</strong> stand for?",
    "options": [
      "Tools, Triggers, and Profiles",
      "Threats, Telemetry, and Policies",
      "Tokens, Trusts, and Protocols",
      "Tactics, Techniques, and Procedures"
    ],
    "answerIndex": 3,
    "explanation": "<p>TTPs describe adversary behavior at three levels: Tactics (WHY / goals), Techniques (HOW / methods), and Procedures (specific implementations/commands).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> TTP = Tactics, Techniques, and Procedures.</p>"
  },
  {
    "id": "j1_q41",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "What is the function of a 'Temporary Bypass Code' in Jamf Security Cloud content filtering?",
    "options": [
      "It wipes the device's operating system.",
      "It permanently disables FileVault full-disk encryption.",
      "It allows an authorized end user to temporarily access a blocked website category for legitimate business needs without permanently altering company-wide policy.",
      "It unlocks the firmware password on Intel Macs."
    ],
    "answerIndex": 2,
    "explanation": "<p>If an employee needs to access a website that falls under a restricted category for a specific business research task, an administrator can generate a Temporary Bypass Code. Entering this code on the block page grants temporary access for a defined window (e.g., 1 hour).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Bypass codes grant web access, not device wipes.</li><li><strong>B:</strong> Content filtering bypass codes have no interaction with FileVault.</li><li><strong>D:</strong> Firmware passwords are managed via MDM firmware payloads.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Temporary Bypass Codes allow temporary access to blocked web categories for legitimate business exceptions.</p>"
  },
  {
    "id": "j1_q42",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "What does the <strong>CIA triad</strong> stand for in cybersecurity?",
    "options": [
      "Confidentiality, Integrity, and Availability",
      "Cryptography, Isolation, and Access",
      "Compliance, Identity, and Authentication",
      "Control, Inspection, and Auditing"
    ],
    "answerIndex": 0,
    "explanation": "<p>The CIA triad is the foundational model of information security: Confidentiality (prevent unauthorized disclosure), Integrity (prevent unauthorized modification), and Availability (ensure reliable access).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Encryption = Confidentiality. SSV/Hashing = Integrity. Backups/Redundancy = Availability.</p>"
  },
  {
    "id": "j1_q43",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What data does FileVault 2 protect on a Mac?",
    "options": [
      "Credential exchange packets transmitted between the Jamf Pro server and the client Mac.",
      "Data at rest on the entire Mac startup disk through XTS-AES-128 or XTS-AES-256 full-disk encryption.",
      "Data in transit across Wi-Fi networks by establishing an automated IPsec tunnel.",
      "Only user documents saved inside the /Users directory, leaving system applications unencrypted."
    ],
    "answerIndex": 1,
    "explanation": "<p>FileVault provides full-disk encryption (FDE) for data at rest on macOS. On modern Macs, it uses hardware-accelerated XTS-AES encryption tied to the Secure Enclave and user credentials to ensure that the volume cannot be read if the drive is removed or stolen.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Jamf Pro communications are encrypted using HTTPS/TLS.</li><li><strong>C:</strong> Data in transit is protected by TLS, IPsec, or VPN protocols, not FileVault.</li><li><strong>D:</strong> FileVault encrypts the entire APFS container/volume, not just user home directories.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> FileVault protects 'data at rest' on the Mac disk. If a device is powered off, unauthenticated users cannot read the data.</p>"
  },
  {
    "id": "j1_q44",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "What is the difference between Jamf-provided Analytics and Custom Analytics in Jamf Protect?",
    "options": [
      "Jamf-provided Analytics are maintained, updated, and curated by Jamf threat researchers mapped to MITRE ATT&CK, whereas Custom Analytics are created by organization admins for specific internal compliance or detection needs.",
      "Jamf-provided Analytics only work on Intel Macs, while Custom Analytics only work on Apple Silicon.",
      "Jamf-provided Analytics can only scan web URLs, while Custom Analytics scan files.",
      "Custom Analytics are free, whereas Jamf-provided Analytics require an extra payment per alert."
    ],
    "answerIndex": 0,
    "explanation": "<p>Jamf Protect ships with an extensive library of Jamf-provided Analytics designed and continuously updated by Jamf threat intelligence teams. Organizations can also build Custom Analytics using predicate logic to flag company-specific events (e.g. unauthorized software or custom launch agents).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Both types of Analytics function identically across Intel and Apple Silicon Macs.</li><li><strong>C:</strong> Both types evaluate endpoint security events (processes, files, mounts).</li><li><strong>D:</strong> Jamf-provided Analytics are fully included in the standard Jamf Protect subscription.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf-provided Analytics = Maintained by Jamf threat labs. Custom Analytics = Tailored rules written by the customer.</p>"
  },
  {
    "id": "j1_q45",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "In Jamf Protect, what are <strong>Analytics</strong>?",
    "options": [
      "Battery-life graphs for iPhone users.",
      "Monthly financial spreadsheets showing Mac purchase prices.",
      "Behavioral detection rules (often mapped to MITRE ATT&CK) that alert on suspicious activity on macOS.",
      "Website traffic ads blocked in Safari."
    ],
    "answerIndex": 2,
    "explanation": "<p>Analytics evaluate live Endpoint Security events using NSPredicate rules to detect suspicious behaviors—even fileless or living-off-the-land attacks—mapped to MITRE ATT&CK.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Threat Prevention = known bad files/hashes. Analytics = suspicious behaviors.</p>"
  },
  {
    "id": "j1_q46",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What is the primary objective of the macOS App Sandbox?",
    "options": [
      "To scan incoming network traffic for known ransomware signatures.",
      "To limit an application's access to system resources, user files, and hardware, reducing the potential damage if the app is compromised.",
      "To provide a testing environment for administrators to deploy beta operating systems.",
      "To accelerate execution speeds for intensive machine learning workloads."
    ],
    "answerIndex": 1,
    "explanation": "<p>The App Sandbox is a kernel-enforced access control technology. It restricts an application to its own container and limits its ability to access the network, file system, microphone, or camera unless specifically declared via entitlements.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Network signature scanning is done by tools like Jamf Security Cloud or network firewalls.</li><li><strong>C:</strong> Testing beta operating systems is done via virtualization or test partitions, not the App Sandbox.</li><li><strong>D:</strong> App Sandbox does not accelerate execution; it enforces security boundaries.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> The Sandbox contains damage by restricting what an application can touch even if an attacker achieves code execution inside it.</p>"
  },
  {
    "id": "j1_q47",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "What is the function of Unified Log Filtering in Jamf Protect?",
    "options": [
      "It deletes all system logs older than 24 hours automatically.",
      "It translates English logs into foreign languages.",
      "It encrypts the Mac's display buffer.",
      "It allows administrators to define predicates to capture and stream specific macOS Unified Log entries to their external SIEM without overwhelming bandwidth with unnecessary system logs."
    ],
    "answerIndex": 3,
    "explanation": "<p>macOS generates gigabytes of Unified Log data daily. Jamf Protect's Unified Log filter allows admins to specify targeted predicate filters (e.g. `subsystem == \"com.apple.loginwindow\"` or `process == \"sudo\"`), capturing only security-relevant messages and forwarding them to a SIEM efficiently.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Jamf Protect does not delete native system log archives; macOS manages log rotation automatically.</li><li><strong>B:</strong> Log filtering does not perform language translation.</li><li><strong>C:</strong> Display encryption is handled by hardware/OS window servers.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Unified Log filtering uses predicates to extract only high-value security events, saving SIEM ingestion costs and bandwidth.</p>"
  },
  {
    "id": "j1_q48",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "A company requires employees to verify both their identity AND the health of their device before accessing internal apps—even inside the office. Which model is this?",
    "options": [
      "Perimeter-only security",
      "Shared local account model",
      "Security through obscurity",
      "Zero Trust"
    ],
    "answerIndex": 3,
    "explanation": "<p>Zero Trust operates on 'never trust, always verify'—evaluating user identity, device posture, and app context continuously regardless of network location.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Zero Trust removes blind trust based solely on being on the office network.</p>"
  },
  {
    "id": "j1_q49",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "What does <strong>defense in depth</strong> mean in endpoint security?",
    "options": [
      "Relying on a single extremely strong perimeter firewall.",
      "Encrypting only email attachments while leaving disks unencrypted.",
      "Turning off Wi-Fi on all company laptops.",
      "Layering multiple independent security controls so that if one fails, others still protect the device."
    ],
    "answerIndex": 3,
    "explanation": "<p>Defense in depth combines hardware, OS, endpoint, network, and identity controls (e.g., Secure Enclave + FileVault + Gatekeeper + Jamf Protect + Jamf Trust) so no single bypass defeats everything.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Think 'onion layers' — multiple independent controls.</p>"
  },
  {
    "id": "j1_q50",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "Which Jamf Protect feature displays <strong>CIS Benchmark compliance pass/fail results</strong> across enrolled Macs?",
    "options": [
      "Unified Logging",
      "Insights",
      "App Watchlist",
      "Prevent Lists"
    ],
    "answerIndex": 1,
    "explanation": "<p>Jamf Protect Insights continuously audits Macs against security baseline checks (such as CIS Benchmarks) and reports Compliant/Non-compliant status.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Insights = compliance auditing/reporting (read-only).</p>"
  },
  {
    "id": "j1_q51",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "What is 'Telemetry' in Jamf Protect, and how does it differ from a 'Detection'?",
    "options": [
      "Telemetry is a command that locks a stolen Mac remotely.",
      "Telemetry is the metric measuring how fast the Jamf Protect agent downloads PKG files.",
      "Telemetry refers only to battery charging cycle history.",
      "Telemetry is the continuous streaming of raw system activity events to an external destination (like a SIEM) for hunting and analysis, regardless of whether a threat rule triggered."
    ],
    "answerIndex": 3,
    "explanation": "<p>A Detection occurs when an event matches an Analytic rule. Telemetry, by contrast, is a broader stream of raw event data (process launches, file modifications, network events) forwarded directly to data lakes or SIEMs (Splunk, AWS S3, Microsoft Sentinel) for threat hunting and long-term auditing.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Locking a stolen device is an MDM command (Device Lock / Lost Mode).</li><li><strong>B:</strong> Download speeds are network metrics, not security telemetry.</li><li><strong>C:</strong> Battery health is hardware telemetry, not Jamf Protect security event streaming.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Detections = Alerts on matched Analytic rules. Telemetry = Continuous firehose of raw event logs for threat hunting.</p>"
  },
  {
    "id": "j1_q52",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "Which organization publishes consensus-based <strong>macOS security configuration benchmarks</strong> widely used as compliance baselines?",
    "options": [
      "Center for Internet Security (CIS)",
      "Internet Corporation for Assigned Names (ICANN)",
      "World Wide Web Consortium (W3C)",
      "OpenID Foundation"
    ],
    "answerIndex": 0,
    "explanation": "<p>CIS (Center for Internet Security) publishes consensus-based CIS Benchmarks (Level 1 and Level 2) for hardening macOS, servers, cloud platforms, and networks.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> CIS Benchmarks = consensus-based hardening checklists.</p>"
  },
  {
    "id": "j1_q53",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "Which Jamf portal is dedicated specifically to <strong>macOS endpoint security</strong>—including Analytics, Prevent Lists, Insights, and Telemetry?",
    "options": [
      "App Store Connect",
      "macOS Security Portal (Jamf Protect)",
      "Apple School Manager",
      "Jamf Trust Mobile App"
    ],
    "answerIndex": 1,
    "explanation": "<p>The macOS Security Portal (Jamf Protect) manages macOS endpoint detection, Threat Prevention, Prevent Lists, CIS Insights, Unified Logging, and Telemetry.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> macOS endpoint EDR = macOS Security Portal (Jamf Protect). Mobile/web/ZTNA = Jamf Security Cloud.</p>"
  },
  {
    "id": "j1_q54",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "Which client app connects managed iOS, iPadOS, Android, and macOS devices to <strong>Jamf Security Cloud</strong>?",
    "options": [
      "Keychain Access",
      "Disk Utility",
      "Jamf Trust",
      "Setup Assistant"
    ],
    "answerIndex": 2,
    "explanation": "<p>The Jamf Trust app is the lightweight endpoint client providing web threat defense, content filtering, MTD checks, threat notifications, and ZTNA tunnels via Jamf Security Cloud.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Trust = Jamf Security Cloud client app.</p>"
  },
  {
    "id": "j1_q55",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "What does an <strong>App Watchlist</strong> do in Jamf Security Cloud?",
    "options": [
      "Automatically deletes listed apps from the public Apple App Store.",
      "Monitors installations of selected third-party apps and sends daily or weekly summary reports without blocking them.",
      "Replaces the macOS Application Firewall.",
      "Encrypts app source code before notarization."
    ],
    "answerIndex": 1,
    "explanation": "<p>App Watchlists give security teams visibility into risky or unauthorized apps being installed (with digest notifications when enabled) without abruptly blocking users.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Watchlist = monitor & report installs. App Blocking = block network traffic by Bundle ID.</p>"
  },
  {
    "id": "j1_q56",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What is the primary function of System Integrity Protection (SIP) on macOS?",
    "options": [
      "It forces all network connections to traverse an approved enterprise proxy.",
      "It restricts even the root user account from modifying protected system files, directories, and processes.",
      "It generates automated audit logs compliant with DISA STIG guidelines.",
      "It automatically encrypts user data stored in the Documents and Desktop directories."
    ],
    "answerIndex": 1,
    "explanation": "<p>System Integrity Protection (SIP, also known as 'rootless') strips the Unix root account of unlimited system access. It protects core system locations (including /System, /bin, /sbin, /usr) and prevents code injection into Apple-signed system processes.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Network proxy enforcement is configured via MDM network payloads or Jamf Security Cloud.</li><li><strong>C:</strong> Compliance auditing is provided by standards tools like the macOS Security Compliance Project (mSCP).</li><li><strong>D:</strong> File encryption is handled by FileVault and Data Protection, not SIP.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> SIP ensures that even root ('sudo') cannot overwrite or inject code into macOS protected system files.</p>"
  },
  {
    "id": "j1_q57",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "What do 'Action Configurations' (Actions) define within Jamf Protect?",
    "options": [
      "Where alert data is delivered when an Analytic triggers, and what telemetry destinations are used.",
      "The interval at which FileVault recovery keys are rotated.",
      "Which end users are granted local administrator rights.",
      "Which Wi-Fi networks a Mac is permitted to connect to."
    ],
    "answerIndex": 0,
    "explanation": "<p>An Action Configuration defines what occurs when an Analytic generates a detection. It determines the destinations for alerts (such as the Jamf Protect Cloud Console, an S3 bucket, or a SIEM via HTTP webhook/Syslog) and configures logging verbosity.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Recovery key rotation is managed by Jamf Pro FileVault payloads.</li><li><strong>C:</strong> Local admin privileges are managed by MDM Account payloads or Jamf Pro policies.</li><li><strong>D:</strong> Wi-Fi connections are managed by MDM Network payloads.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Analytic = Detects the threat. Action Configuration = Defines where the alert is sent (Cloud, SIEM, S3).</p>"
  },
  {
    "id": "j1_q58",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "Which macOS security feature places the operating system on a <strong>read-only, cryptographically sealed APFS snapshot</strong>?",
    "options": [
      "Time Machine",
      "Setup Assistant",
      "Signed System Volume (SSV)",
      "AirDrop"
    ],
    "answerIndex": 2,
    "explanation": "<p>Signed System Volume (SSV) separates macOS system files onto a sealed, read-only APFS volume verified by a cryptographic Merkle tree of hashes at boot and runtime.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> SSV = cryptographically sealed read-only OS volume (introduced in macOS Big Sur).</p>"
  },
  {
    "id": "j1_q59",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "What is the primary purpose of the <strong>Overview</strong> page in the macOS Security portal?",
    "options": [
      "Edit macOS kernel source code directly.",
      "Generate Apple Developer ID certificates.",
      "Provide a high-level dashboard summarizing active alerts, recent threats, device count, and compliance posture.",
      "Create user accounts in Active Directory."
    ],
    "answerIndex": 2,
    "explanation": "<p>The Overview page gives admins an at-a-glance snapshot of fleet security health, alert trends, severity breakdowns, and compliance scores.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Overview = executive snapshot / quick triage starting point.</p>"
  },
  {
    "id": "j1_q60",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "Why are <strong>passkeys</strong> considered phishing-resistant compared to traditional passwords?",
    "options": [
      "They bypass TLS encryption so attackers cannot inspect certificate warnings.",
      "They are emailed to users as one-time 6-digit codes every time a login occurs.",
      "They are automatically stored in plaintext inside browser cookies for fast autofill.",
      "They use cryptographic key pairs bound to the legitimate website's exact domain, so they cannot be entered on lookalike phishing sites."
    ],
    "answerIndex": 3,
    "explanation": "<p>Passkeys use WebAuthn/FIDO2 public-key cryptography. The private key stays securely on the device (backed by Secure Enclave/iCloud Keychain) and only signs a challenge for the exact matching origin domain.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Passkeys eliminate shared secrets and defeat fake lookalike login domains automatically.</p>"
  },
  {
    "id": "j1_q61",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "Which built-in Apple service handles <strong>automated enrollment</strong> of corporate devices directly into MDM during Setup Assistant?",
    "options": [
      "Keychain Access",
      "XProtect Remediator",
      "Hardened Runtime",
      "Automated Device Enrollment (via Apple Business Manager / Apple School Manager)"
    ],
    "answerIndex": 3,
    "explanation": "<p>Automated Device Enrollment (ADE) links organization-owned hardware in ABM/ASM to an MDM server (such as Jamf Pro), enforcing supervision and security policies right from Setup Assistant.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ADE + ABM/ASM = zero-touch supervised enrollment at first power-on.</p>"
  },
  {
    "id": "j1_q62",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "Which MITRE ATT&CK tactic describes a compromised Mac <strong>periodically calling out to an external attacker-controlled domain</strong> to receive instructions?",
    "options": [
      "Initial Access",
      "Discovery",
      "Command and Control (C2)",
      "Privilege Escalation"
    ],
    "answerIndex": 2,
    "explanation": "<p>Beaconing over HTTP/HTTPS/DNS to attacker infrastructure to fetch commands belongs to the Command and Control (C2) tactic.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> C2 = attacker's remote communication channel with compromised endpoints.</p>"
  },
  {
    "id": "j1_q63",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What is the primary benefit of enrolling Apple devices using Automated Device Enrollment (ADE) through Apple Business Manager?",
    "options": [
      "It automatically notarizes all custom internal scripts created by the IT team.",
      "It provides zero-touch out-of-the-box enrollment, enforces mandatory non-removable MDM management, and establishes immediate device Supervision.",
      "It eliminates the need for an Apple Push Notification service (APNs) certificate.",
      "It unlocks hardware overclocking on Apple Silicon M-series processors."
    ],
    "answerIndex": 1,
    "explanation": "<p>Automated Device Enrollment (ADE) connects hardware purchased directly from Apple or authorized resellers to Jamf Pro. When turned on, the device automatically configures with the organization's settings, locks MDM profile removal, and supervises the device immediately.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Notarization is done through the Apple Developer portal, not Apple Business Manager.</li><li><strong>C:</strong> An APNs certificate is always strictly mandatory for MDM communication.</li><li><strong>D:</strong> Apple Silicon does not permit hardware overclocking.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ADE = Zero-touch setup + Non-removable MDM management + Automatic Device Supervision.</p>"
  },
  {
    "id": "j1_q64",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What role does the Bootstrap Token play on Mac computers with Apple Silicon in an enterprise MDM environment?",
    "options": [
      "It automatically bypasses Gatekeeper checks for unsigned custom enterprise software.",
      "It replaces APNs for delivering configuration profiles to Macs over local Wi-Fi.",
      "It allows the MDM server to automatically generate a Secure Token for local user accounts and authorize software updates without manual admin password entry.",
      "It grants third-party kernel extensions permission to run in Full Security mode."
    ],
    "answerIndex": 2,
    "explanation": "<p>On Apple Silicon Macs, administrative operations such as software updates and managing Secure Tokens require cryptographic authorization tied to volume ownership. The Bootstrap Token is escrowed with MDM and allows the server to grant Secure Tokens to users and approve macOS updates silently.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Bootstrap Token has no involvement with Gatekeeper or code signing verification.</li><li><strong>B:</strong> APNs is always required to notify Apple devices to check in with MDM.</li><li><strong>D:</strong> KEXTs can never run in Full Security mode on Apple Silicon, regardless of tokens.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Bootstrap Token = MDM volume ownership tool on Apple Silicon that grants Secure Tokens and authorizes software updates.</p>"
  },
  {
    "id": "j1_q65",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "An attacker uses a compromised employee laptop to pivot into an internal file server on the same corporate subnet. Which MITRE tactic describes moving from host to host?",
    "options": [
      "Lateral Movement",
      "Impact",
      "Initial Access",
      "Resource Development"
    ],
    "answerIndex": 0,
    "explanation": "<p>Lateral Movement covers techniques adversaries use to move through an internal environment to reach additional targets/servers.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Pivoting between internal systems = Lateral Movement.</p>"
  },
  {
    "id": "j1_q66",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "A security team wants to be notified weekly whenever employees install a newly emerging <strong>unauthorized AI app</strong>—without blocking it yet. Which feature fits best?",
    "options": [
      "Wipe Device MDM command.",
      "CIS Level 2 remote login block.",
      "App Watchlist with weekly summary notifications enabled.",
      "App Blocking in Active mode."
    ],
    "answerIndex": 2,
    "explanation": "<p>App Watchlist tracks installation of selected apps and sends daily/weekly digest reports when notifications are enabled, giving visibility before enforcing a ban.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Track installs silently first = App Watchlist. Ban traffic later = App Blocking.</p>"
  },
  {
    "id": "j1_q67",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "Which statement best exemplifies the Principle of Least Privilege in enterprise Mac administration?",
    "options": [
      "Standard employees are provisioned with non-administrative user accounts and granted only the specific system access needed for their job roles",
      "All security logging is disabled to conserve system storage.",
      "All employees are assigned shared administrator credentials to streamline software installation.",
      "Password requirements are disabled to minimize IT help desk inquiries."
    ],
    "answerIndex": 0,
    "explanation": "<p></p>"
  },
  {
    "id": "j1_q68",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "How can the macOS Security Compliance Project (mSCP) integrate directly with Jamf Pro to audit endpoints?",
    "options": [
      "By bypassing APNs communication completely.",
      "By generating Jamf Pro Extension Attributes (scripts) that inspect endpoints during routine inventory updates and report compliance status per rule.",
      "By replacing the Jamf Pro MySQL database engine with an SQLite file.",
      "By removing the jamf binary from all managed Mac computers."
    ],
    "answerIndex": 1,
    "explanation": "<p>mSCP includes scripts that generate Jamf Pro Extension Attributes (EAs). When added to Jamf Pro, these EAs execute audit commands during standard device recon, populating computer inventory records with specific pass/fail results for each security control.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Jamf Pro requires APNs for push notification delivery.</li><li><strong>C:</strong> mSCP is an endpoint auditing/configuration generator and has no interaction with the server database engine.</li><li><strong>D:</strong> mSCP does not remove the Jamf management framework.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> mSCP generates Extension Attributes (EAs) that report per-rule compliance data back into Jamf Pro computer records.</p>"
  },
  {
    "id": "j1_q69",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "Which SIEM/cloud platforms are commonly configured as <strong>data forwarding destinations</strong> in Jamf Protect Actions?",
    "options": [
      "iCloud Photo Library and Apple Music.",
      "Only local USB thumb drives.",
      "Bluetooth printers only.",
      "Splunk (HEC), Microsoft Sentinel, Amazon S3, and custom HTTP/HTTPS endpoints."
    ],
    "answerIndex": 3,
    "explanation": "<p>Jamf Protect Actions forward structured JSON alerts, telemetry, and unified logs over HTTPS to enterprise SIEMs and cloud storage like Splunk, Microsoft Sentinel, and Amazon S3.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Raw Telemetry and Unified Logs are forwarded via Actions to a SIEM/data lake for retention and threat hunting.</p>"
  },
  {
    "id": "j1_q70",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "Which protocol is utilized by Jamf Trust to establish secure, low-latency micro-tunnels for Zero Trust Network Access?",
    "options": [
      "File Transfer Protocol (FTP)",
      "Telnet",
      "WireGuard / Modern encrypted IP tunnels",
      "Hypertext Transfer Protocol over HTTP/0.9"
    ],
    "answerIndex": 2,
    "explanation": "<p>Jamf Trust uses modern, state-of-the-art tunneling protocols (including WireGuard-based encrypted tunnels) to connect devices directly to cloud edge gateways and private enterprise applications with minimal latency and high cryptographic resilience.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> FTP is an unencrypted legacy file protocol.</li><li><strong>B:</strong> Telnet is an obsolete cleartext terminal protocol.</li><li><strong>D:</strong> HTTP/0.9 is the earliest unencrypted web protocol from 1991.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf ZTNA relies on modern high-speed encrypted protocols (like WireGuard) for responsive application micro-tunnels.</p>"
  },
  {
    "id": "j1_q71",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "What is the primary objective of the macOS Security Compliance Project when generating a mobileconfig profile?",
    "options": [
      "To disable all push notifications originating from APNs.",
      "To provide an MDM-deployable configuration profile that automatically remediates and enforces compliance settings without requiring custom manual terminal scripts.",
      "To configure local Bluetooth printer discovery.",
      "To delete all non-Apple applications installed on user endpoints."
    ],
    "answerIndex": 1,
    "explanation": "<p>mSCP parses rule definitions and compiles them into standard Apple configuration profiles (`.mobileconfig`). Administrators upload these profiles to Jamf Pro, which distributes them across the fleet to enforce settings (like FileVault, screen lock, firewall) natively and automatically.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Disabling APNs would break MDM functionality completely.</li><li><strong>C:</strong> mSCP is an enterprise security compliance framework, not a local printer setup tool.</li><li><strong>D:</strong> mSCP hardens system settings; it does not delete non-Apple productivity software.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> mSCP outputs `.mobileconfig` profiles for automated MDM remediation of compliance gaps.</p>"
  },
  {
    "id": "j1_q72",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "Which command retrieves a binary's <strong>Team ID, Signing ID, and CDHash</strong> on macOS so you can add it to a Prevent List?",
    "options": [
      "codesign -dv --verbose=4 /path/to/app",
      "networksetup -listallhardwareports",
      "csrutil status",
      "fdesetup status"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>codesign -dv --verbose=4</code> prints full code-signature metadata including TeamIdentifier, Identifier (Signing ID), and CDHash.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Use <code>codesign -dv --verbose=4</code> for Signing ID / Team ID / CDHash; use <code>shasum -a 256</code> for SHA-256.</p>"
  },
  {
    "id": "j1_q73",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "Which client application is installed on endpoints to enforce network security and content filtering policies configured in Jamf Security Cloud?",
    "options": [
      "Jamf Composer",
      "Apple Configurator",
      "Jamf Trust",
      "Jamf Admin"
    ],
    "answerIndex": 2,
    "explanation": "<p></p>"
  },
  {
    "id": "j1_q74",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "Which component scans for and remediates known malware in the background on modern macOS versions, with updates pushed silently by Apple?",
    "options": [
      "Gatekeeper",
      "XProtect Remediator",
      "Setup Assistant",
      "FileVault"
    ],
    "answerIndex": 1,
    "explanation": "<p></p>"
  },
  {
    "id": "j1_q75",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What security verification does Gatekeeper perform when an application is opened for the first time?",
    "options": [
      "It checks that the application has a valid code signature from an identified Apple developer and has been notarized by Apple.",
      "It performs real-time heuristic scanning of memory to block zero-day kernel exploits.",
      "It compares the application binary against an MDM-distributed allowlist of approved enterprise software.",
      "It re-encrypts the application bundle using the local user's FileVault password."
    ],
    "answerIndex": 0,
    "explanation": "<p>Gatekeeper ensures that only trusted software runs on a user's Mac. When a downloaded app with the quarantine attribute is launched, Gatekeeper verifies that the code signature is valid, matches an Apple Developer ID, and includes a notarization ticket.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Memory and exploit mitigations are handled by the Hardened Runtime, App Sandbox, and kernel protections, not Gatekeeper.</li><li><strong>C:</strong> MDM allowlisting is handled by management configurations or third-party endpoint security tools, not built-in Gatekeeper.</li><li><strong>D:</strong> Gatekeeper does not perform file or disk encryption.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Gatekeeper = Code Signature + Developer ID + Notarization Ticket verification on downloaded applications.</p>"
  },
  {
    "id": "j1_q76",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "Why do compliance frameworks like CIS recommend disabling <strong>Automatic Login</strong> on corporate Macs?",
    "options": [
      "So a lost, stolen, or unattended Mac requires user authentication before accessing the desktop and corporate data.",
      "Because Automatic Login disables FileVault encryption permanently on iPads.",
      "Because Automatic Login stops Safari from loading HTTPS websites.",
      "Because Automatic Login blocks Jamf Protect from sending telemetry."
    ],
    "answerIndex": 0,
    "explanation": "<p>Automatic login bypasses the login prompt on boot, letting anyone with physical access straight into the user session and corporate apps.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Disabling auto-login and requiring password after sleep/screen saver are classic CIS Level 1 checks.</p>"
  },
  {
    "id": "j1_q77",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "Which CIS Level is typically appropriate for a <strong>highly regulated government or financial environment</strong> even if it removes convenient features like AirDrop?",
    "options": [
      "CIS Level 2",
      "Standard consumer defaults",
      "Open guest profile",
      "CIS Level 0"
    ],
    "answerIndex": 0,
    "explanation": "<p>CIS Level 2 applies strict defense-in-depth settings for high-risk or regulated environments where added security outweighs usability conveniences.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Usability trade-off for maximum hardening = CIS Level 2.</p>"
  },
  {
    "id": "j1_q78",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "What do 'Action Configurations' define in Jamf Protect?",
    "options": [
      "The screen resolution of connected displays.",
      "Which Wi-Fi networks require proxy authentication.",
      "Where detection alerts and telemetry logs are routed (such as the Jamf Protect console, AWS S3, or a SIEM via HTTP webhook)",
      "The charging threshold of MacBook batteries."
    ],
    "answerIndex": 2,
    "explanation": "<p></p>"
  },
  {
    "id": "j1_q79",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "In a CIS Benchmark document for macOS, what does the 'Audit' section of a recommendation provide?",
    "options": [
      "The specific command-line script, query, or GUI check that administrators or automated tools use to evaluate whether a Mac is currently compliant.",
      "The list of employees authorized to change the setting.",
      "A description of the financial penalty if the organization fails an audit.",
      "A link to purchase commercial software to resolve the issue."
    ],
    "answerIndex": 0,
    "explanation": "<p>Each CIS recommendation contains an Audit section. It specifies the exact technical test (such as a `defaults read` command, `pmset` query, or `fdesetup` status check) that verifies whether the target setting on the machine meets the compliance benchmark.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Employee authorizations are an internal administrative matter not listed in CIS technical checks.</li><li><strong>C:</strong> CIS Benchmarks do not outline financial penalties.</li><li><strong>D:</strong> CIS provides vendor-neutral guidance, not commercial software purchase links.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Audit = The command/procedure to test compliance. Remediation = The command/profile to fix non-compliance.</p>"
  },
  {
    "id": "j1_q80",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "Which of the following represents an example of a Zero Trust Network Access (ZTNA) policy rule configured in Jamf Security Cloud?",
    "options": [
      "Disable FileVault full-disk encryption whenever an employee works remotely.",
      "Allow any device on the guest Wi-Fi network to access production database servers without credentials.",
      "Allow access to payroll servers based solely on knowing a shared team password.",
      "Grant access to the internal ERP billing application ONLY if the user is authenticated via Okta, their Mac is Supervised in Jamf Pro, and Jamf Protect reports a 'Clean' threat status."
    ],
    "answerIndex": 3,
    "explanation": "<p>ZTNA policies combine Identity + Device Context + Security Posture. If any condition fails (e.g. the device becomes infected, or an unmanaged personal laptop attempts access), access to the corporate application is automatically denied.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> FileVault should always remain active, especially for remote workers.</li><li><strong>B:</strong> Allowing unauthenticated guest devices access completely violates all security principles.</li><li><strong>C:</strong> Shared passwords violate identity-based zero trust access control.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ZTNA policy formula = Validated Identity + Supervised Device + Clean Threat Posture = Access to specific application.</p>"
  },
  {
    "id": "j1_q81",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What is the primary difference between a Personal Recovery Key (PRK) and an Institutional Recovery Key (IRK) in FileVault?",
    "options": [
      "A PRK is generated by Apple Business Manager, whereas an IRK is generated by Jamf Security Cloud.",
      "A PRK is unique to each individual computer and can be escrowed to MDM, whereas an IRK uses a single shared certificate/key across an entire fleet of computers.",
      "A PRK allows remote wipe over the cellular network, whereas an IRK only works when the computer is connected via Ethernet.",
      "An IRK is stored inside the Secure Enclave, whereas a PRK is stored in plaintext in NVRAM."
    ],
    "answerIndex": 1,
    "explanation": "<p>A Personal Recovery Key (PRK) is an alphanumeric string generated uniquely for a specific computer and escrowed securely into the MDM server (Jamf Pro). An Institutional Recovery Key (IRK) uses a master certificate/private key created by the organization to unlock any Mac in the fleet using the same key.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> PRKs and IRKs are macOS FileVault mechanisms, not generated by Apple Business Manager or Jamf Security Cloud.</li><li><strong>C:</strong> Recovery keys have no relation to network adapters or cellular wipe commands.</li><li><strong>D:</strong> Neither recovery key is stored in plaintext in NVRAM; recovery keys decrypt volume encryption keys.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> PRK = Unique alphanumeric string per Mac, escrowed to Jamf Pro. IRK = Shared master certificate across multiple Macs.</p>"
  },
  {
    "id": "j1_q82",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "What is the role of <strong>NIST SP 800-53</strong> in enterprise macOS security?",
    "options": [
      "It is a mobile VPN protocol inside Jamf Trust.",
      "It provides a comprehensive catalog of security and privacy controls that organizations map baselines (like mSCP) against.",
      "It is a built-in macOS command that checks FileVault encryption.",
      "It is Apple's replacement for App Sandbox."
    ],
    "answerIndex": 1,
    "explanation": "<p>NIST SP 800-53 defines high-level security controls used by federal agencies and regulated enterprises. mSCP maps specific macOS configuration rules directly to those controls.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> NIST 800-53 = control catalog; mSCP = macOS technical mappings & artifacts.</p>"
  },
  {
    "id": "j1_q83",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What is the role of <strong>TLS certificate validation</strong> when a Mac or iPhone connects to a banking or corporate website?",
    "options": [
      "It replaces the need for device passcodes.",
      "It scans local apps for YARA malware signatures.",
      "It verifies the server's identity and protects against Man-in-the-Middle (MitM) impersonation and eavesdropping.",
      "It encrypts local files stored inside the Downloads folder."
    ],
    "answerIndex": 2,
    "explanation": "<p>TLS certificates signed by trusted Certificate Authorities verify you are talking to the genuine server, defending against MitM interception and spoofing.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> TLS certificate warnings on café Wi-Fi are a major red flag for MitM interception!</p>"
  },
  {
    "id": "j1_q84",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "An organization wants to enforce macOS hardening while allowing <strong>one engineering team</strong> an exception for a legacy tool. What is best practice?",
    "options": [
      "Give all employees local administrator rights and turn off Jamf Protect.",
      "Tailor a separate scoped baseline for the engineering group with documented approval and compensating controls, keeping strict settings on all other Macs.",
      "Delete the CIS Benchmark report so auditors do not see the exception.",
      "Disable all compliance baselines across the entire company permanently."
    ],
    "answerIndex": 1,
    "explanation": "<p>Risk-based tailoring maintains security across the broader fleet while formally documenting approved exceptions and compensating monitoring for specialized teams.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always tailor and scope exceptions narrowly—never weaken global security!</p>"
  },
  {
    "id": "j1_q85",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "How does Jamf Protect typically integrate with <strong>Jamf Pro Smart Groups</strong> for automated remediation?",
    "options": [
      "Jamf Protect logs directly into the Mac's BIOS and rewrites boot firmware.",
      "Jamf Pro stops collecting inventory whenever Jamf Protect is installed.",
      "Jamf Protect emails the user's FileVault key to all company staff.",
      "An Analytic writes a local trigger/extension attribute flag file on the Mac; Jamf Pro picks it up in a Smart Group and executes remediation policies."
    ],
    "answerIndex": 3,
    "explanation": "<p>When Jamf Protect triggers an Analytic, it can optionally run/update an Extension Attribute receipt file on disk. Jamf Pro inventory puts that Mac into a Smart Group to run isolation or remediation policies.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Detect (Jamf Protect) → Tag/Smart Group → Remediate (Jamf Pro).</p>"
  },
  {
    "id": "j1_q86",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "Which command verifies whether <strong>FileVault</strong> is currently enabled on a macOS endpoint?",
    "options": [
      "fdesetup status",
      "xattr -l",
      "csrutil status",
      "spctl --status"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>fdesetup status</code> reports whether FileVault is On or Off (and decryption/encryption progress). <code>csrutil status</code> checks SIP; <code>spctl --status</code> checks Gatekeeper.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> fdesetup = FileVault (Full Disk Encryption).</p>"
  },
  {
    "id": "j1_q87",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What does <strong>FileVault Deferred Enablement</strong> via MDM accomplish?",
    "options": [
      "It waits until the user's next login or logout so their password can securely initialize FileVault and generate a PRK.",
      "It permanently disables encryption for laptops traveling internationally.",
      "It converts an iPad passcode into a macOS administrator password.",
      "It turns off the macOS Firewall until reboot."
    ],
    "answerIndex": 0,
    "explanation": "<p>Because MDM doesn't know the user's plaintext password, deferred enablement triggers FileVault activation at the next login/logout when the user supplies credentials and escrows the PRK.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Deferred enablement = MDM enables FileVault automatically at next user login/logout.</p>"
  },
  {
    "id": "j1_q88",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "What is the primary benefit of Data Management policies in Jamf Security Cloud for cellular-enabled corporate devices (iPhones and iPads)?",
    "options": [
      "Overriding local telecommunication laws.",
      "Providing free unlimited international calls to all employees.",
      "Increasing cellular download speeds beyond 5G capabilities.",
      "Monitoring cellular data consumption, enforcing domestic and roaming data caps, and preventing massive carrier bill shock."
    ],
    "answerIndex": 3,
    "explanation": "<p>Data Management in Jamf Security Cloud allows organizations to set data usage thresholds and roaming limits on corporate cellular plans. Administrators receive alerts when users approach monthly quotas, and policies can throttle or restrict high-bandwidth categories (like video streaming) while roaming.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Enterprise tools cannot override national telecommunications regulations.</li><li><strong>B:</strong> Carrier voice call pricing is governed by cellular contracts, not software data caps.</li><li><strong>C:</strong> Software cannot exceed the physical bandwidth limitations of mobile network towers.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Data Management in Jamf Security Cloud prevents 'carrier bill shock' by tracking data usage and enforcing roaming caps.</p>"
  },
  {
    "id": "j1_q89",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "Which framework publishes consensus-based security benchmarks that serve as the foundation for the Jamf Protect compliance dashboard?",
    "options": [
      "Bluetooth Special Interest Group (SIG)",
      "PCI Security Standards Council",
      "World Wide Web Consortium (W3C)",
      "Center for Internet Security (CIS)"
    ],
    "answerIndex": 3,
    "explanation": "<p></p>"
  },
  {
    "id": "j1_q90",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "Why should admins create targeted <strong>Unified Logging predicates</strong> instead of forwarding all macOS logs?",
    "options": [
      "Because predicates automatically patch macOS vulnerabilities.",
      "Because macOS cannot generate more than 5 log lines per day.",
      "Because Jamf Protect deletes all alerts if predicates are used.",
      "To reduce noise, network bandwidth usage, and SIEM ingestion/storage costs while keeping relevant security events."
    ],
    "answerIndex": 3,
    "explanation": "<p>Sending unfiltered Unified Logs floods networks and inflates SIEM costs massively. Targeted predicates capture only actionable events (e.g., failed SSH logins, sudo, TCC denials).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always filter at the endpoint to optimize signal-to-noise and SIEM cost.</p>"
  },
  {
    "id": "j1_q91",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "Why is network-layer threat prevention especially critical for protecting mobile iOS and iPadOS devices against phishing attacks?",
    "options": [
      "Because traditional email spam filters cannot inspect links sent through third-party messaging apps (WhatsApp, SMS, Slack, social media) where mobile phishing frequently occurs.",
      "Because iOS does not support passcode encryption.",
      "Because Apple forbids all antivirus software on iOS.",
      "Because iPhones do not have web browsers."
    ],
    "answerIndex": 0,
    "explanation": "<p>Mobile phishing (often called 'Smishing') occurs across SMS, WhatsApp, Slack, Signal, and social media apps—bypassing traditional corporate email gateways. Network Threat Prevention protects at the connection level: whenever a link is tapped, Jamf Trust blocks the malicious destination regardless of what app initiated it.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> iOS has strong hardware-backed Data Protection encryption.</li><li><strong>C:</strong> While Apple restricts traditional kernel-level AV, Jamf Trust operates natively using approved Network Extension APIs.</li><li><strong>D:</strong> Safari and other web browsers run on all iOS devices.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Network-layer protection defends against phishing across ALL apps (SMS, messaging, email, social media), not just corporate email.</p>"
  },
  {
    "id": "j1_q92",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "What is the primary role of the 'UEM Connect' feature within Jamf Security Cloud?",
    "options": [
      "It powers down remote Macs at the end of the day.",
      "It translates audio files into text transcripts.",
      "It establishes an automated API connection between Jamf Security Cloud and a Unified Endpoint Management (UEM) solution like Jamf Pro to synchronize device inventory and group scoping.",
      "It replaces APNs push certificates with custom SSL keys."
    ],
    "answerIndex": 2,
    "explanation": "<p>UEM Connect synchronizes device metadata between Jamf Pro (or other MDMs) and Jamf Security Cloud via API. This enables automated user assignment, device group synchronization, and streamlined deployment of Jamf Trust profiles.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Power management is handled by MDM commands, not UEM Connect.</li><li><strong>B:</strong> UEM Connect is for device metadata synchronization, not speech-to-text processing.</li><li><strong>D:</strong> APNs push certificates cannot be replaced by UEM Connect.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> UEM Connect = API bridge synchronizing device inventory and groups between Jamf Pro and Jamf Security Cloud.</p>"
  },
  {
    "id": "j1_q93",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "What risk does <strong>cryptojacking protection</strong> in Jamf Security Cloud block?",
    "options": [
      "Users backing up photos to iCloud.",
      "Malicious scripts or domains that silently hijack device CPU/battery to mine cryptocurrency.",
      "IT pushing FileVault policies via MDM.",
      "Standard users changing desktop wallpaper."
    ],
    "answerIndex": 1,
    "explanation": "<p>Cryptojacking scripts drain battery, degrade performance, and expose unmanaged web risk; Jamf Trust blocks connections to known mining pools/domains.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Web Threat Prevention covers phishing, malware downloads, C2, and cryptojacking.</p>"
  },
  {
    "id": "j1_q94",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "In Jamf Protect, what is the central configuration object that bundles Analytics, Actions, Threat Prevention, and Telemetry settings deployed to Macs?",
    "options": [
      "PreStage Enrollment",
      "Extension Attribute",
      "Smart Computer Group",
      "Plan"
    ],
    "answerIndex": 3,
    "explanation": "<p></p>"
  },
  {
    "id": "j1_q95",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Easy",
    "question": "Which command-line binary is installed on a Mac to interact with and inspect the local Jamf Protect agent?",
    "options": [
      "/usr/local/bin/jamfprotect",
      "/usr/sbin/systemsetup",
      "/usr/bin/csrutil",
      "/usr/local/bin/jamf"
    ],
    "answerIndex": 0,
    "explanation": "<p>`/usr/local/bin/jamfprotect` is the native CLI utility for Jamf Protect. Administrators can execute commands such as `jamfprotect info` to inspect the active Plan and connection status, or `jamfprotect checkin` to force a check-in with the cloud console.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> systemsetup configures date/time and remote login settings on macOS.</li><li><strong>C:</strong> csrutil configures System Integrity Protection in Recovery Mode.</li><li><strong>D:</strong> jamf is the Jamf Pro management framework binary, distinct from Jamf Protect.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Pro management binary = `jamf`. Jamf Protect security binary = `jamfprotect`.</p>"
  },
  {
    "id": "j1_q96",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Easy",
    "question": "Which pillar of the CIA triad is MOST directly protected when an organization uses <strong>automated backups and escrowed FileVault PRKs</strong>?",
    "options": [
      "Confidentiality",
      "Availability",
      "Obfuscation",
      "Non-repudiation"
    ],
    "answerIndex": 1,
    "explanation": "<p>Backups and escrowed recovery keys ensure authorized users can still recover and access their data even after hardware failure, ransomware, or a forgotten password—protecting Availability.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Can we still access our data when needed? → Availability.</p>"
  },
  {
    "id": "j1_q97",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Easy",
    "question": "What is the key architectural difference between <strong>Jamf ZTNA</strong> and a <strong>traditional corporate VPN</strong>?",
    "options": [
      "Traditional VPNs require Passkeys; ZTNA uses shared group passwords.",
      "ZTNA grants least-privilege access per specific app after checking identity and device posture, rather than opening the entire internal subnet.",
      "Traditional VPNs block all phishing domains; ZTNA only encrypts USB drives.",
      "ZTNA removes encryption to speed up downloads."
    ],
    "answerIndex": 1,
    "explanation": "<p>Once a traditional VPN connects, users often have broad network reach (expanding lateral-movement risk). ZTNA enforces per-application zero-trust access continuously.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> VPN = castle moat (broad network access). ZTNA = badge reader on every room (per-app + posture).</p>"
  },
  {
    "id": "j1_q98",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What is the consequence if a Mac computer with Apple Silicon encounters a corrupted or modified Signed System Volume (SSV)?",
    "options": [
      "The operating system ignores the modification and silently logs an event to /var/log/system.log.",
      "The Mac automatically boots into single-user mode with full root access.",
      "The cryptographic seal verification fails, and macOS halts execution and refuses to boot into the compromised system.",
      "The Mac automatically reformats all external USB storage devices connected to it."
    ],
    "answerIndex": 2,
    "explanation": "<p>The Signed System Volume relies on a cryptographic seal verified by hardware and firmware during boot. If any byte on the system volume has been tampered with or corrupted, the Merkle tree hash fails to match the expected signature, and macOS will refuse to boot, requiring an OS reinstall from Recovery or Apple Configurator.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> SSV is a hard cryptographic barrier; it never silently allows a compromised OS to run.</li><li><strong>B:</strong> Apple Silicon Macs do not support traditional unauthenticated single-user mode.</li><li><strong>D:</strong> External storage devices are not reformatted upon boot failure.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Broken SSV seal = Complete boot refusal to prevent running an untrusted or compromised operating system.</p>"
  },
  {
    "id": "j1_q99",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "Which command-line utility on Apple Silicon Macs is used in Recovery Mode to inspect and configure the machine's Secure Boot policies?",
    "options": [
      "jamfprotect",
      "bputil",
      "systemsetup",
      "pmset"
    ],
    "answerIndex": 1,
    "explanation": "<p>`bputil` (Boot Policy Utility) is the low-level command-line tool available in recovery environments on Apple Silicon Macs. It allows administrators to inspect and manage Local Policy, Full Security, Reduced Security, and Permissive Security states.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> jamfprotect is the CLI utility for the Jamf Protect agent, not a boot policy tool.</li><li><strong>C:</strong> systemsetup configures date/time and remote login settings in macOS.</li><li><strong>D:</strong> pmset configures power management and sleep timers.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Apple Silicon low-level boot policy tool = `bputil`.</p>"
  },
  {
    "id": "j1_q100",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Easy",
    "question": "What protection is provided by System Integrity Protection (SIP) on macOS?",
    "options": [
      "It prevents even the root user from modifying protected system files, directories, and running system processes.",
      "It blocks all outbound internet connections to untrusted Wi-Fi networks.",
      "It automatically renews Apple Business Manager tokens.",
      "It enforces full-disk encryption using XTS-AES-256."
    ],
    "answerIndex": 0,
    "explanation": "<p></p>"
  }
];

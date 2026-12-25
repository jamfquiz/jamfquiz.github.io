window.JAMF_STAGES[3] = [
  {
    "id": "j3_q1",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "An organization replaces its legacy full-tunnel VPN with <strong>Jamf ZTNA</strong>. Which classic security risk decreases <em>dramatically</em>?",
    "options": [
      "The physical weight of employees' backpacks.",
      "Boot ROM chip fabrication errors.",
      "Users needing stronger monitors.",
      "Lateral movement across the entire internal network from a single compromised remote device."
    ],
    "answerIndex": 3,
    "explanation": "<p>Full-tunnel VPNs expose internal subnets broadly; ZTNA restricts remote access to specifically authorized applications only, curbing lateral movement.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ZTNA kills broad flat-network remote access and shrinks lateral-movement risk.</p>"
  },
  {
    "id": "j3_q2",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "Which Jamf Protect setting lets an organization receive <strong>real-time updates to Jamf-managed Threat Prevention signatures and Analytics</strong> without reinstalling the agent package?",
    "options": [
      "Mailing USB drives to remote workers weekly.",
      "Disabling TCP 443 after initial install.",
      "Keeping automatic Jamf-managed updates enabled within the Plan / tenant cloud sync.",
      "Re-enrolling every Mac monthly in ABM."
    ],
    "answerIndex": 2,
    "explanation": "<p>Connected Jamf Protect agents automatically sync updated Plans, Prevent Lists, Jamf-managed Analytics, and threat signatures from the cloud.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Cloud-connected agents pull Plan, Analytic, and Threat Prevention updates automatically.</p>"
  },
  {
    "id": "j3_q3",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "Which mechanism does Jamf Trust use on iOS/iPadOS devices to route and evaluate network traffic locally on the device without sending all company data to an external proxy server?",
    "options": [
      "Local DNS Proxy / Packet Tunnel Provider using Apple's Network Extension framework",
      "Apple Configurator USB cables",
      "A physical SIM card reader",
      "Bluetooth Low Energy beacons"
    ],
    "answerIndex": 0,
    "explanation": "<p>Jamf Trust leverages Apple's Network Extension framework to establish a local, on-device DNS proxy / packet tunnel. This allows the app to inspect DNS queries and route application traffic locally without introducing latency or privacy concerns associated with backhauling all payload traffic.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Configurator cables are for tethered provisioning.</li><li><strong>C:</strong> SIM cards identify subscribers on cellular towers, not local network proxy routing.</li><li><strong>D:</strong> Bluetooth beacons broadcast location proximity signals, not IP traffic routing.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Trust on iOS uses Apple's native Network Extension framework for local on-device DNS evaluation and micro-tunneling.</p>"
  },
  {
    "id": "j3_q4",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "In the macOS Security Compliance Project (mSCP) toolset, which Python script is executed to generate tailored compliance configuration profiles and guidance?",
    "options": [
      "bputil_config.py",
      "generate_baseline.py",
      "jamfprotect_install.py",
      "csrutil.py"
    ],
    "answerIndex": 1,
    "explanation": "<p>In the mSCP repository, `scripts/generate_baseline.py` is the primary script used to parse rule libraries, evaluate tailoring files, and output configuration profiles (`.mobileconfig`), compliance scripts, and documentation.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> bputil is Apple's native boot policy tool on Apple Silicon.</li><li><strong>C:</strong> jamfprotect is Jamf's native agent CLI binary.</li><li><strong>D:</strong> csrutil is a native compiled C binary in macOS Recovery, not an mSCP script.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> mSCP script names: `generate_baseline.py` produces the baseline artifacts; `generate_guidance.py` produces readable documentation.</p>"
  },
  {
    "id": "j3_q5",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "A security team creates a new <strong>Prevent List</strong> containing a malicious app's SHA-256 hash, waits 24 hours, and discovers the app still runs on production Macs. What are the <strong>two most likely causes</strong>?",
    "options": [
      "The users clicked Cancel in Setup Assistant, OR AirDrop is disabled.",
      "The Macs have FileVault enabled, OR SIP is turned on.",
      "The Prevent List isn't attached to the Macs' assigned Plan, OR Threat Prevention in that Plan is set to Report Only instead of Block and Report.",
      "SHA-256 only works on iOS, OR the team forgot to turn off XProtect."
    ],
    "answerIndex": 2,
    "explanation": "<p>Creating a Prevent List alone does nothing until it is attached to an active Plan scoped to the target Macs AND Threat Prevention is configured to Block and Report.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Prevent List checklist: (1) Right identifier, (2) Attached to Plan, (3) Plan in Block & Report, (4) Scoped to Mac.</p>"
  },
  {
    "id": "j3_q6",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "What is a 'Predicate' in the context of Jamf Protect Analytics and Unified Log filters?",
    "options": [
      "A hardware cable used to connect monitors.",
      "A license key provided by Apple Business Manager.",
      "A boolean logical expression (using syntax like `==`, `BEGINSWITH`, `AND`, `OR`) that evaluates event attributes against specific criteria.",
      "A password hashing algorithm used by FileVault."
    ],
    "answerIndex": 2,
    "explanation": "<p>Predicates in Apple platforms (NSPredicate) and Jamf Protect are logical query statements. They evaluate attributes (e.g., `event.type == \"exec\" AND process.path BEGINSWITH \"/tmp/\"`) to return True or False, determining if an alert triggers.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Display cables (HDMI, DisplayPort) are hardware interfaces.</li><li><strong>B:</strong> Licensing tokens are cryptographic certificates.</li><li><strong>D:</strong> FileVault uses XTS-AES encryption, not predicates.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Predicate = Boolean query string (NSPredicate syntax) that tests event properties to trigger detections.</p>"
  },
  {
    "id": "j3_q7",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "What is 'Configuration Drift' in the context of enterprise device management and compliance?",
    "options": [
      "When an Apple device transitions between cellular and Wi-Fi networks.",
      "When a computer physically shifts position on an office desk.",
      "When battery health drops below eighty percent.",
      "When an endpoint gradually deviates from its approved security baseline due to user modifications, software updates, or manual troubleshooting."
    ],
    "answerIndex": 3,
    "explanation": "<p>Configuration drift occurs when a machine that was once compliant falls out of compliance over time. For example, an administrator might temporarily enable SSH for troubleshooting and forget to turn it off, or an update might revert a custom setting. Continuous monitoring detects drift.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Network switching is normal connection mobility, not configuration drift.</li><li><strong>B:</strong> Physical movement is not configuration drift.</li><li><strong>C:</strong> Battery degradation is hardware wear, not a software configuration discrepancy.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Configuration Drift = An endpoint deviating from its hardened baseline over time; continuous auditing detects and reverses drift.</p>"
  },
  {
    "id": "j3_q8",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "Which sequence accurately represents the <strong>execution order</strong> from power-on to user app launch on an Apple Silicon Mac?",
    "options": [
      "Boot ROM → LLB → iBoot → Kernel & SSV → Setup Assistant/Login Window → Gatekeeper check on downloaded app",
      "XProtect → FileVault → iBoot → Boot ROM",
      "Gatekeeper → Boot ROM → XProtect → LLB → iBoot",
      "Setup Assistant → Kernel → Boot ROM → Secure Enclave"
    ],
    "answerIndex": 0,
    "explanation": "<p>Hardware root of trust executes first (Boot ROM → LLB → iBoot), loads the signed OS (Kernel & SSV), brings up user-space onboarding/login, and checks downloaded apps via Gatekeeper on launch.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Hardware → Bootloader → OS/SSV → User space → App launch checks.</p>"
  },
  {
    "id": "j3_q9",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "What is the consequence if the Jamf Protect daemon experiences an unexpected crash or termination?",
    "options": [
      "The Mac operating system kernel panics and halts.",
      "FileVault full-disk encryption is automatically disabled.",
      "All user files on the desktop are permanently deleted.",
      "macOS `launchd` automatically relaunches the daemon immediately, ensuring continuous security monitoring."
    ],
    "answerIndex": 3,
    "explanation": "<p>Because Jamf Protect operates as a modern System Extension and launch daemon under macOS `launchd`, if the process crashes, `launchd` restarts it immediately in user space. Unlike legacy KEXTs, a crash in Jamf Protect does NOT cause a kernel panic.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> System Extensions execute in user space; their termination cannot cause a kernel panic.</li><li><strong>B:</strong> FileVault is managed by the kernel and Secure Enclave, completely separate from agent uptime.</li><li><strong>C:</strong> User files are never deleted upon daemon restarts.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> System Extensions are resilient: If they crash, `launchd` restarts them without bringing down the operating system.</p>"
  },
  {
    "id": "j3_q10",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "A company uses an <strong>Institutional Recovery Key (IRK)</strong> on 2,000 Macs. One laptop containing a misconfigured copy of the IRK private key is stolen. What is the security impact?",
    "options": [
      "All 2,000 Macs using that IRK are exposed to recovery-key unlocking, requiring key rotation—unlike unique per-Mac PRKs.",
      "Only that single laptop is affected; the other 1,999 stay fully isolated.",
      "iPhones in the company automatically lose Activation Lock.",
      "No impact because IRKs cannot unlock FileVault."
    ],
    "answerIndex": 0,
    "explanation": "<p>A shared IRK creates a fleet-wide blast radius if compromised. Individually escrowed Personal Recovery Keys (PRKs) contain any compromise to a single device.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> IRK compromise = fleet-wide exposure; PRK compromise = single-device exposure.</p>"
  },
  {
    "id": "j3_q11",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "What is Declarative Device Management (DDM) in modern Apple operating systems?",
    "options": [
      "A legacy management protocol that relies exclusively on SMS text messages for command delivery.",
      "A system where devices autonomously evaluate their own state, apply configurations, and proactively report status changes to the server without waiting for polling.",
      "A replacement for Apple Silicon Secure Boot that allows booting unsigned kernels.",
      "A database tool used exclusively by Jamf Protect to store process execution telemetry."
    ],
    "answerIndex": 1,
    "explanation": "<p>Declarative Device Management (DDM) is Apple's modern update to MDM protocol. Instead of the MDM server constantly polling devices, the server provides declarations (configurations, assets, activations). The client device autonomously evaluates conditions and proactively updates the server when state changes occur.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> DDM is Apple's newest, modern protocol over HTTPS, not legacy SMS.</li><li><strong>C:</strong> DDM is an MDM management protocol, completely unrelated to kernel boot validation.</li><li><strong>D:</strong> DDM is an Apple OS capability, not a Jamf Protect proprietary database.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Declarative Device Management (DDM) = Autonomous, reactive, proactive device state management replacing slow server polling.</p>"
  },
  {
    "id": "j3_q12",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "How can an administrator deploy the Jamf Trust application to corporate mobile devices using Jamf Pro?",
    "options": [
      "By emailing an uncompiled source code file to each employee.",
      "By physically mailing USB flash drives to each user.",
      "By deploying Jamf Trust as a Volume Purchasing (VPP) managed App Store app with a Managed App Configuration payload that automatically provisions user activation.",
      "By having employees purchase the app on their personal credit cards."
    ],
    "answerIndex": 2,
    "explanation": "<p>Jamf Trust is distributed seamlessly via Jamf Pro using Volume Purchasing licenses from Apple Business Manager. A Managed App Configuration dictionary (AppConfig) is passed along with the app, providing the tenant ID and user metadata for zero-touch silent activation.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Employees should not compile source code on devices.</li><li><strong>B:</strong> USB distribution is slow, manual, and unmanageable.</li><li><strong>D:</strong> Enterprise deployments use corporate volume licenses, not employee credit cards.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Trust deployment: Distribute via VPP + Managed App Configuration (AppConfig) for zero-touch activation.</p>"
  },
  {
    "id": "j3_q13",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "In Jamf Protect's Threat Prevention, what type of hash algorithm is used to represent files in Custom Prevent Lists?",
    "options": [
      "Base64",
      "ROT13",
      "SHA-256",
      "MD5"
    ],
    "answerIndex": 2,
    "explanation": "<p>Jamf Protect utilizes cryptographic SHA-256 (Secure Hash Algorithm 256-bit) hashes for its Custom Prevent Lists. SHA-256 is collision-resistant and the industry standard for identifying specific file binaries.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Base64 is an encoding format, not a cryptographic hash function.</li><li><strong>B:</strong> ROT13 is a simple caesar cipher, not a hash algorithm.</li><li><strong>D:</strong> MD5 is cryptographically broken and vulnerable to collision attacks.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Protect Custom Prevent Lists strictly require **SHA-256** file hashes.</p>"
  },
  {
    "id": "j3_q14",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "What is the primary role of an 'Analytic' in Jamf Protect?",
    "options": [
      "To reformat internal solid-state drives.",
      "To manage Apple Push Notification certificates.",
      "To evaluate real-time endpoint events against a defined rule to generate detections for suspicious or malicious activity",
      "To distribute operating system updates over the local network."
    ],
    "answerIndex": 2,
    "explanation": "<p></p>"
  },
  {
    "id": "j3_q15",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "An organization achieves a <strong>95% CIS score in Jamf Protect Insights</strong> but never configures Threat Prevention or Analytics. Why is this incomplete?",
    "options": [
      "A 95% CIS score prevents all zero-day phishing automatically.",
      "Compliance hardening reduces attack surface, but it does NOT replace active malware blocking, behavioral threat detection, or incident response.",
      "MITRE ATT&CK forbids combining CIS with Jamf Protect.",
      "Insights already blocks all ransomware inside Safari."
    ],
    "answerIndex": 1,
    "explanation": "<p>Defense in depth requires both preventive hardening (CIS/mSCP) AND detective/mitigative runtime security (Threat Prevention, Analytics, Jamf Trust).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Hardening (CIS) ≠ Threat Detection (Analytics/EDR). You need both!</p>"
  },
  {
    "id": "j3_q16",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "An attacker runs <code>history -c</code> or modifies <code>~/.zsh_history</code> after executing suspicious commands on a Mac. Which MITRE ATT&CK tactic is this?",
    "options": [
      "Initial Access",
      "Exfiltration",
      "Resource Development",
      "Defense Evasion (Indicator Removal)"
    ],
    "answerIndex": 3,
    "explanation": "<p>Deleting command history or tampering with logs hides forensic evidence—classified under Defense Evasion (Indicator Removal).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Clearing history/logs = Defense Evasion (hiding tracks!).</p>"
  },
  {
    "id": "j3_q17",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "Why is <strong>On-Device Content Filter (ODCF)</strong> especially appealing for privacy-conscious organizations with remote workers?",
    "options": [
      "It disables HTTPS encryption globally.",
      "It stops iOS updates permanently.",
      "It shares full browsing history publicly.",
      "URL/content checks are evaluated directly on the Apple device instead of sending all personal browsing traffic through a centralized cloud proxy."
    ],
    "answerIndex": 3,
    "explanation": "<p>ODCF runs natively inside Apple's Network Extension framework on the device—cutting latency and avoiding central inspection of every unrelated packet.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ODCF = fast, low-latency, privacy-preserving on-device filtering.</p>"
  },
  {
    "id": "j3_q18",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "When an employee connects their work laptop to an open, unencrypted Wi-Fi hotspot in a hotel lobby, which security threat is most prominent?",
    "options": [
      "Gatekeeper notarization ticket expiration",
      "Hardware Boot ROM corruption",
      "Man-in-the-Middle (MitM) eavesdropping and traffic interception",
      "Immediate hardware thermal shutdown"
    ],
    "answerIndex": 2,
    "explanation": "<p></p>"
  },
  {
    "id": "j3_q19",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "What is a major administrative benefit of ensuring an Apple device is 'Supervised'?",
    "options": [
      "It automatically gives the user free unlimited cellular data.",
      "It unlocks advanced enterprise restrictions (such as disabling AirDrop or forcing OS updates) and allows non-removable MDM management",
      "It disables all security update notifications.",
      "It allows the Mac to run without a battery."
    ],
    "answerIndex": 1,
    "explanation": "<p></p>"
  },
  {
    "id": "j3_q20",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "How does integrating <strong>Jamf Protect with Jamf Security Cloud (ZTNA)</strong> elevate Zero Trust enforcement on macOS?",
    "options": [
      "If Jamf Protect flags a Mac as compromised with high-severity malware, device posture updates automatically and ZTNA can revoke access to sensitive internal apps immediately.",
      "It turns off all Alerts in Jamf Protect permanently.",
      "It converts a MacBook into an iPad.",
      "It removes the need for user authentication."
    ],
    "answerIndex": 0,
    "explanation": "<p>Real-time endpoint risk signals from Jamf Protect feed directly into Jamf Security Cloud posture evaluation, automatically blocking compromised devices from reaching internal ZTNA apps.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Protect (EDR risk signal) → Security Cloud ZTNA (block compromised device from internal apps)!</p>"
  },
  {
    "id": "j3_q21",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "Which terminal command is recommended by CIS Benchmarks to verify that the macOS Application Layer Firewall (ALF) is actively enabled?",
    "options": [
      "csrutil status",
      "spctl --status",
      "fdesetup status",
      "/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate"
    ],
    "answerIndex": 3,
    "explanation": "<p>`socketfilterfw` is the underlying command-line binary for the macOS Application Layer Firewall. Executing `/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate` returns whether the firewall is enabled or disabled.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> `csrutil` audits System Integrity Protection.</li><li><strong>B:</strong> `spctl` audits Gatekeeper assessment state.</li><li><strong>C:</strong> `fdesetup` audits FileVault disk encryption.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> macOS Application Layer Firewall CLI tool = `socketfilterfw`.</p>"
  },
  {
    "id": "j3_q22",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "Where would an admin look inside the <strong>Alerts</strong> detail view to determine whether a flagged script was launched legitimately by Jamf Pro or interactively by a user in Terminal?",
    "options": [
      "The cellular roaming cap slider.",
      "The Content Filtering SafeSearch preset.",
      "The process tree / parent process hierarchy, user context, file path, and signing metadata.",
      "The MacBook's serial number sticker."
    ],
    "answerIndex": 2,
    "explanation": "<p>Inspecting the parent-child process tree (e.g., <code>jamf</code> daemon vs. <code>Terminal/zsh</code> vs. <code>Safari</code>), running user, and code signature quickly distinguishes expected automation from attacks.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Always inspect the PARENT process in alert triage!</p>"
  },
  {
    "id": "j3_q23",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "Which MITRE ATT&CK macOS technique involves creating a <strong>hidden <code>.plist</code> file</strong> inside <code>/Library/LaunchDaemons</code> so malware executes as root at startup?",
    "options": [
      "Screen Capture",
      "Data Encrypted for Impact",
      "Phishing: Spearphishing Link",
      "Create or Modify System Process: Launch Daemon (T1543.004)"
    ],
    "answerIndex": 3,
    "explanation": "<p>Launch Daemons run system-wide (typically as root) at boot—mapped to Persistence / Privilege Escalation under T1543.004 (while Launch Agents are T1543.001).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Launch Agent = T1543.001 (user login). Launch Daemon = T1543.004 (system boot / often root).</p>"
  },
  {
    "id": "j3_q24",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "Which administrative cloud portal is used to manage Network Threat Prevention and Internet Content Filtering across corporate devices?",
    "options": [
      "Apple Developer Portal",
      "Apple School Manager",
      "Jamf Account",
      "Jamf Security Cloud (formerly RADAR)"
    ],
    "answerIndex": 3,
    "explanation": "<p></p>"
  },
  {
    "id": "j3_q25",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "Which native Apple framework provides the low-level event telemetry utilized by Jamf Protect on macOS?",
    "options": [
      "Endpoint Security (ES) framework",
      "HealthKit",
      "Core Audio",
      "Metal Graphics"
    ],
    "answerIndex": 0,
    "explanation": "<p></p>"
  },
  {
    "id": "j3_q26",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "In Apple's unified Endpoint Security (ES) framework, how do endpoint security clients receive system activity notifications?",
    "options": [
      "By injecting synthetic clicks into user privacy prompts.",
      "By polling the /var/log/system.log file every 60 seconds.",
      "By running an unconfined root shell script in a persistent cron job.",
      "By registering with the ES subsystem in the kernel to receive real-time C-level event messages for process, file, and network operations."
    ],
    "answerIndex": 3,
    "explanation": "<p>The Endpoint Security framework (`EndpointSecurity.framework`) is a native C API in macOS. The kernel communicates directly with registered system extension clients (like the Jamf Protect daemon), streaming real-time event messages (process executions, forks, file events, mount events) efficiently without requiring unstable kernel extensions.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Synthetic clicks are an exploit technique, not a legitimate API.</li><li><strong>B:</strong> Polling log files is inefficient and cannot block actions in real time.</li><li><strong>C:</strong> ES clients are native Swift/C binaries running as system extensions, not cron scripts.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Endpoint Security (ES) framework = Native Apple C API delivering real-time kernel event streams to user-space security extensions.</p>"
  },
  {
    "id": "j3_q27",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "An admin pushes a PPPC profile attempting to silently <strong>ALLOW</strong> a video-conferencing app access to the Mac's <strong>Camera and Microphone</strong>. What will happen?",
    "options": [
      "The app gains silent camera and mic access immediately without prompting.",
      "The Mac automatically reboots into Recovery mode.",
      "SIP permanently disables the FaceTime camera.",
      "macOS ignores the silent Allow for Camera/Microphone; MDM can only silently DENY those permissions, so users must consent manually."
    ],
    "answerIndex": 3,
    "explanation": "<p>By Apple privacy design, MDM PPPC profiles cannot silently grant Camera or Microphone access—they can only restrict (Deny) them. Users must click Allow themselves.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> PPPC Allow = FDA, Accessibility, Desktop/Docs. PPPC Deny-only = Camera & Microphone.</p>"
  },
  {
    "id": "j3_q28",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "Why do organizations map their <strong>Jamf Protect enabled Analytics</strong> directly onto a MITRE ATT&CK matrix heatmap?",
    "options": [
      "To determine which MacBooks need larger SSDs.",
      "To calculate monthly cellular roaming bills.",
      "To identify coverage gaps across tactics (e.g., missing Credential Access or Exfiltration detections) and prioritize new Analytics.",
      "To bypass Apple notarization requirements."
    ],
    "answerIndex": 2,
    "explanation": "<p>Visualizing enabled Analytics on the ATT&CK matrix highlights blind spots across the attack lifecycle so teams can strengthen defensive coverage systematically.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> ATT&CK heatmap = spot detection blind spots across tactics.</p>"
  },
  {
    "id": "j3_q29",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "A script invokes <code>osascript -e 'display dialog \"Enter your Mac password:\"'</code> to trick a user into typing their login password. Which MITRE tactic does this primarily map to?",
    "options": [
      "Impact",
      "Physical Tampering",
      "Network Denial of Service",
      "Credential Access (Input Capture / GUI Prompt)"
    ],
    "answerIndex": 3,
    "explanation": "<p>Fake AppleScript password dialogs are a classic macOS infostealer technique to capture plaintext user credentials—mapped to Credential Access (often alongside Execution via osascript).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Fake osascript password prompt = classic macOS Credential Access!</p>"
  },
  {
    "id": "j3_q30",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "An admin creates a <strong>custom Analytic</strong> in Jamf Protect using NSPredicate syntax. What is a smart first rollout step?",
    "options": [
      "Assign it to a Pilot/Test Plan first, verify alert accuracy with benign tests, and tune out false positives before adding it to Production.",
      "Disable System Integrity Protection on test Macs.",
      "Deploy it directly to all executives with automated device wipe enabled.",
      "Turn off all built-in Jamf-managed Analytics immediately."
    ],
    "answerIndex": 0,
    "explanation": "<p>Custom predicates can easily be overly broad and trigger alert storms. Validating in a Pilot Plan ensures clean signal before fleet-wide rollout.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Custom Analytic → Pilot Plan → Benign Test → Tune → Production!</p>"
  },
  {
    "id": "j3_q31",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "What occurs if an administrator deploys Jamf Protect to a Mac fleet but fails to deploy a Privacy Preferences Policy Control (PPPC) profile granting Full Disk Access?",
    "options": [
      "FileVault will automatically decrypt the startup volume.",
      "The Mac will disconnect from all Wi-Fi networks.",
      "The Mac immediately reboots into single-user mode.",
      "Jamf Protect will be blocked by TCC from accessing protected user directories (like Documents and Desktop), resulting in blind spots where threats cannot be detected."
    ],
    "answerIndex": 3,
    "explanation": "<p>Under Apple's TCC architecture, even root-level daemons cannot read protected user directories (Desktop, Documents, Downloads, Mail, Safari history) without Full Disk Access (`SystemPolicyAllFiles`). Without a PPPC profile pre-approving this, Jamf Protect cannot scan or monitor activity in those locations.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> TCC has no authority to decrypt FileVault volumes.</li><li><strong>B:</strong> TCC controls file and hardware access, not network interface power.</li><li><strong>C:</strong> Lack of TCC permissions does not trigger a system reboot.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Without Full Disk Access (PPPC), an endpoint security agent is blind to activity inside protected user folders.</p>"
  },
  {
    "id": "j3_q32",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "An admin boots a Mac into normal macOS and tries running <code>csrutil disable</code> to test a legacy tool, but gets an error. Why?",
    "options": [
      "The command requires Jamf Trust to be in Log-only mode.",
      "csrutil only exists on iPadOS.",
      "SIP status can only be modified from macOS Recovery (recoveryOS), never while booted into the live OS.",
      "FileVault must be permanently removed before csrutil prints status."
    ],
    "answerIndex": 2,
    "explanation": "<p>To prevent malware or rogue admins from silently disabling SIP at runtime, Apple restricts <code>csrutil disable</code> strictly to macOS Recovery (with Volume Owner auth on Apple Silicon).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Checking SIP (`csrutil status`) works anywhere; changing SIP requires macOS Recovery.</p>"
  },
  {
    "id": "j3_q33",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "Which cloud management console is used by administrators to configure network threat prevention, content filtering, and Zero Trust Network Access (ZTNA) policies?",
    "options": [
      "Apple Configurator 2",
      "Jamf Security Cloud (formerly RADAR)",
      "Apple Business Manager",
      "Mac App Store Connect"
    ],
    "answerIndex": 1,
    "explanation": "<p>Jamf Security Cloud (historically known as the RADAR portal from Wandera) is the dedicated management console for configuring network security, content filtering policies, threat prevention, data usage caps, and Zero Trust Network Access (ZTNA).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Apple Configurator 2 is a local macOS utility for provisioning and supervising iOS devices via USB cable.</li><li><strong>C:</strong> Apple Business Manager handles automated enrollment tokens and app volume licensing, not network threat filtering.</li><li><strong>D:</strong> App Store Connect is for developers submitting apps to the App Store.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Endpoint file/process security = Jamf Protect. Network security & content filtering = Jamf Security Cloud.</p>"
  },
  {
    "id": "j3_q34",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "Which of the following events would most likely trigger a high-severity detection in a standard Jamf Protect deployment?",
    "options": [
      "A user adjusting their screen brightness.",
      "A user opening the Calculator application.",
      "A Mac connecting to a known corporate Wi-Fi network.",
      "A background script executing from `/tmp/` that attempts to modify `/Library/LaunchDaemons/` to establish persistence."
    ],
    "answerIndex": 3,
    "explanation": "<p>Adversaries frequently drop payloads into world-writable directories like `/tmp/` and then attempt to write a plist into `/Library/LaunchDaemons/` to achieve root-level persistence across reboots. Jamf Protect includes dedicated Analytics to flag this exact behavior.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Brightness adjustments are normal user preferences.</li><li><strong>B:</strong> Calculator is a benign, standard Apple utility.</li><li><strong>C:</strong> Connecting to corporate Wi-Fi is standard networking behavior.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Unsigned processes writing to `/Library/LaunchDaemons/` from `/tmp/` is a classic high-severity indicator of persistence.</p>"
  },
  {
    "id": "j3_q35",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "What happens if an administrator adds a <strong>video-streaming app's Bundle ID</strong> to <em>App Watchlist</em> instead of <em>App Blocking</em>?",
    "options": [
      "The app's network traffic is blocked immediately.",
      "The device is locked in Lost Mode.",
      "The iPhone reboots into Recovery mode.",
      "The app continues working normally, while admins receive daily/weekly summary reports showing which managed devices installed it."
    ],
    "answerIndex": 3,
    "explanation": "<p>App Watchlist is purely informational (visibility + digest reports); App Blocking enforces network traffic restriction.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Don't swap Watchlist (report only) with App Blocking (block traffic)!</p>"
  },
  {
    "id": "j3_q36",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "Why do security frameworks like NIST 800-53 and CIS mandate disabling 'Remote Login' (SSH) unless explicitly required for administrative duties?",
    "options": [
      "Because an open SSH port (port 22) creates a potential attack vector for brute-force credential stuffing and lateral network movement.",
      "Because SSH disables device Supervision in Apple Business Manager.",
      "Because SSH prevents FileVault from encrypting the drive.",
      "Because SSH conflicts with Gatekeeper notarization checks."
    ],
    "answerIndex": 0,
    "explanation": "<p>Remote Login opens the OpenSSH daemon on port 22. If enabled globally across a fleet, an adversary who compromises one machine can attempt brute-force attacks or use stolen credentials to move laterally across other machines on the subnet.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Supervision is managed by MDM and APNs, completely independent of SSH.</li><li><strong>C:</strong> SSH has no technical conflict with FileVault full-disk encryption.</li><li><strong>D:</strong> Gatekeeper inspects application execution, not remote terminal connections.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Disable unused remote services (SSH, Remote Management) to minimize open network attack surfaces and prevent lateral movement.</p>"
  },
  {
    "id": "j3_q37",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "What happens if a managed Mac running Jamf Trust becomes infected with high-severity malware detected by Jamf Protect?",
    "options": [
      "The user is automatically promoted to Domain Administrator.",
      "Through integration between Jamf Protect and Jamf Security Cloud, the device posture changes to 'Compromised', causing ZTNA to immediately revoke access to sensitive internal enterprise applications.",
      "The device's Wi-Fi antenna is permanently disabled.",
      "The Mac reboots in an endless loop."
    ],
    "answerIndex": 1,
    "explanation": "<p>The synergy between Jamf Protect and Jamf Security Cloud is a cornerstone of Jamf's security ecosystem. When Jamf Protect detects an active threat, the posture signal updates in Jamf Security Cloud, and ZTNA immediately cuts off access to corporate apps to prevent lateral movement.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Users are never promoted upon malware detection.</li><li><strong>C:</strong> Hardware antennas are not destroyed by security events.</li><li><strong>D:</strong> Reboot loops are not a defensive containment strategy.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Ecosystem Synergy: Jamf Protect detects malware -> Device posture drops to 'Risk' -> Jamf Trust cuts off ZTNA corporate app access.</p>"
  },
  {
    "id": "j3_q38",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "An administrator wishes to view the active Plan hash on a managed Mac to confirm it has received the latest updates. Which terminal command should they run?",
    "options": [
      "scutil --get ComputerName",
      "fdesetup list",
      "jamfprotect info",
      "defaults read /Library/Preferences/com.apple.loginwindow"
    ],
    "answerIndex": 2,
    "explanation": "<p>Executing `jamfprotect info` displays the local agent's status, including the name of the assigned Plan, the unique cryptographic Plan Hash, the registration status, and the current daemon connection state.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> `scutil --get ComputerName` prints the machine's hostname.</li><li><strong>B:</strong> `fdesetup list` lists FileVault enabled users.</li><li><strong>D:</strong> Reading loginwindow preferences shows OS login settings, not Jamf Protect plans.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Running `jamfprotect info` outputs the current Plan Name and cryptographic Plan Hash to verify synchronization.</p>"
  },
  {
    "id": "j3_q39",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "When deploying an endpoint security tool like Jamf Protect, why must administrators deploy a System Extension configuration profile via MDM?",
    "options": [
      "To allow the extension to access the Mac App Store without user credentials.",
      "To lower the Mac's Secure Boot setting from Full Security to Reduced Security silently.",
      "To configure the Mac's Wi-Fi network password.",
      "To automatically approve the Endpoint Security System Extension without requiring standard non-admin users to enter credentials or visit System Settings."
    ],
    "answerIndex": 3,
    "explanation": "<p>In modern macOS, Kernel Extensions (KEXTs) have been replaced by System Extensions running in user space via the Endpoint Security framework. By default, macOS prompts users to manually approve new System Extensions. Deploying a System Extension policy profile via MDM approves it silently.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> System extensions have no interaction with Mac App Store licensing.</li><li><strong>B:</strong> System Extensions run in Full Security; only legacy KEXTs require Reduced Security.</li><li><strong>C:</strong> Wi-Fi is configured through the Network / Wi-Fi profile payload.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> System Extensions run in user space under Full Security, but require an MDM profile to approve them silently.</p>"
  },
  {
    "id": "j3_q40",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "How does Passkey technology improve user authentication security compared to traditional passwords?",
    "options": [
      "Passkeys can only be unlocked by an IT administrator via Jamf Pro.",
      "Passkeys use public-key cryptography tied to the specific domain origin, making them intrinsically resistant to phishing and credential stuffing attacks.",
      "Passkeys transmit cleartext passwords through a dedicated satellite connection.",
      "Passkeys require users to change their characters every 30 days."
    ],
    "answerIndex": 1,
    "explanation": "<p>Passkeys are based on FIDO Alliance / W3C WebAuthn standards. They replace passwords with asymmetric cryptographic key pairs. The private key is stored securely in the device's Secure Enclave/Keychain, and the browser/system verifies the exact cryptographic origin of the website, rendering fake phishing websites incapable of capturing credentials.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Passkeys are user-centric credentials unlocked with biometric authentication (Touch ID / Face ID).</li><li><strong>C:</strong> Passkeys never transmit plaintext secrets over any network.</li><li><strong>D:</strong> Passkeys eliminate arbitrary password rotation schedules.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Passkeys = Phishing-resistant, public-key cryptographic credentials bound to the genuine website origin.</p>"
  },
  {
    "id": "j3_q41",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "Which macOS framework allows applications to securely store cryptographic keys, certificates, passwords, and sensitive user secrets?",
    "options": [
      "Metal Graphics",
      "Keychain Services",
      "Core Audio",
      "Core Animation"
    ],
    "answerIndex": 1,
    "explanation": "<p>Keychain Services provides secure, encrypted credential storage in macOS and iOS. It manages passkeys, passwords, private keys, and certificates, ensuring that applications can only access their own authorized secrets using hardware key protection.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Metal is Apple's low-level GPU programming API.</li><li><strong>C:</strong> Core Audio handles sound processing.</li><li><strong>D:</strong> Core Animation is a UI rendering framework.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Keychain Services = Apple's native encrypted repository for passwords, tokens, and certificates.</p>"
  },
  {
    "id": "j3_q42",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "An organization wants to prevent employees from visiting a newly disclosed <strong>C2 IP address</strong> directly (even without a domain name). Can Jamf Security Cloud Content Filtering handle this?",
    "options": [
      "Yes — custom Content Filtering rules support blocking by domain, URL, OR IP address.",
      "Only for printers on local USB cables.",
      "Only if SIP is disabled on every iPhone.",
      "No — it can only filter colors inside images."
    ],
    "answerIndex": 0,
    "explanation": "<p>Custom Content Filtering policies can block or allow traffic by exact domain, URL path, or IP address.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Custom rules cover domains, URLs, and IP addresses.</p>"
  },
  {
    "id": "j3_q43",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "A company enforces CIS Level 2 on developer MacBooks without piloting first, and suddenly Xcode builds and SSH workflows break for 120 engineers. What core compliance principle was missed?",
    "options": [
      "Enabling Permissive Security on every laptop.",
      "Disabling FileVault before compiling code.",
      "Pilot-testing and tailoring CIS Level 2 baselines for usability impact before broad production deployment.",
      "Deleting all MITRE ATT&CK mappings."
    ],
    "answerIndex": 2,
    "explanation": "<p>CIS Level 2 specifically warns that controls can reduce usability or break workflows. Always test in a pilot group and tailor exceptions cleanly before broad rollout.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> CIS Level 2 = always pilot first with affected teams!</p>"
  },
  {
    "id": "j3_q44",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "A developer attempts to edit <code>/System/Library/LaunchDaemons</code> using <code>sudo</code> from an admin account on a healthy Mac and receives <em>Operation not permitted</em>. What is blocking the change?",
    "options": [
      "A missing Personal Recovery Key.",
      "System Integrity Protection (SIP) and the read-only Signed System Volume (SSV).",
      "The App Watchlist in Jamf Security Cloud.",
      "Gatekeeper notarization checks."
    ],
    "answerIndex": 1,
    "explanation": "<p>Even root (<code>sudo</code>) cannot modify SIP-protected locations, and on modern macOS the OS resides on a cryptographically sealed read-only SSV snapshot.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> 'Operation not permitted' as root on /System = SIP + SSV doing their job.</p>"
  },
  {
    "id": "j3_q45",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "What is the security risk of configuring an Apple Silicon Mac to run in 'Reduced Security' mode?",
    "options": [
      "It permits the loading of third-party Kernel Extensions (KEXTs), which run with full kernel-level privileges and increase the system's vulnerability surface.",
      "It prevents the Mac from connecting to the Apple Push Notification service.",
      "It automatically disables FileVault full-disk encryption.",
      "It deletes the Secure Enclave processor from the system architecture."
    ],
    "answerIndex": 0,
    "explanation": "<p>Reduced Security permits legacy third-party kernel extensions (KEXTs). Because KEXTs execute in ring 0 (kernel space), any flaw or vulnerability in a third-party driver can crash the entire system (kernel panic) or grant an attacker complete, unrestricted control of the machine.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> APNs continues to operate normally in Reduced Security.</li><li><strong>C:</strong> Reduced Security does not disable FileVault; encryption remains active.</li><li><strong>D:</strong> The Secure Enclave is physical silicon that cannot be deleted.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Reduced Security = Allows third-party KEXTs in the kernel, introducing stability and security exposure.</p>"
  },
  {
    "id": "j3_q46",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "A CIS Benchmark check flags that <strong>Remote Login (SSH)</strong> is enabled on a finance employee's MacBook. Why is disabling unnecessary SSH recommended?",
    "options": [
      "SSH blocks Jamf Security Cloud Content Filtering.",
      "It shrinks the attack surface by eliminating an unused remote shell entry point for brute-force, credential misuse, or lateral movement.",
      "SSH permanently disables FileVault.",
      "SSH stops XProtect from updating."
    ],
    "answerIndex": 1,
    "explanation": "<p>Disabling unused listening services (SSH, Remote Management, Screen Sharing) enforces least functionality and reduces lateral-movement exposure.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Disable unused services (SSH, Remote Management, File Sharing) to shrink attack surface.</p>"
  },
  {
    "id": "j3_q47",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "A vulnerable release (v2.1.0) of a popular open-source utility must be blocked immediately, but IT <strong>must allow the patched v2.1.1 release</strong> signed by the same developer. Which Prevent List identifier is BEST?",
    "options": [
      "The app's Signing ID (blocks all versions).",
      "The developer's website domain name.",
      "CDHash (or SHA-256) of the vulnerable v2.1.0 binary.",
      "The developer's Team ID."
    ],
    "answerIndex": 2,
    "explanation": "<p>Team ID would block every app by that developer; Signing ID would block BOTH v2.1.0 and patched v2.1.1. CDHash or SHA-256 uniquely pins and blocks only v2.1.0.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Block v2.1.0 only, allow v2.1.1 = CDHash or SHA-256!</p>"
  },
  {
    "id": "j3_q48",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "During iOS enterprise app review, a security architect notes a sensitive PDF viewer opens corporate contracts using <strong>Protected Unless Open</strong> instead of <strong>Complete Protection</strong>. What is the exact difference when the iPad locks?",
    "options": [
      "Complete Protection disables the device passcode completely.",
      "Under Protected Unless Open, files are stored unencrypted in plaintext.",
      "Under Protected Unless Open, a file that was already open remains accessible until closed even after lock—whereas Complete Protection locks it immediately.",
      "There is zero difference between the two Data Protection classes."
    ],
    "answerIndex": 2,
    "explanation": "<p>Protected Unless Open uses asymmetric encryption so background writers can create/keep open handles while locked, whereas Complete Protection wipes its key from memory immediately on lock.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Know the subtle iOS Data Protection ladder: Complete > Protected Unless Open > Until First User Auth > None.</p>"
  },
  {
    "id": "j3_q49",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "What occurs when an administrator sends a 'Device Lock' command to a managed Mac from Jamf Pro?",
    "options": [
      "The Mac restarts and displays an EFI/system PIN prompt, preventing startup until the six-digit passcode is entered.",
      "The Mac uninstalls the Jamf Protect agent.",
      "The Mac disables Wi-Fi permanently until serviced at an Apple Store.",
      "The Mac immediately wipes all internal flash storage and zeroes NVRAM."
    ],
    "answerIndex": 0,
    "explanation": "<p>A Device Lock command locks the Mac with a server-specified six-digit PIN. The Mac reboots and prompts for the PIN before allowing any access to the operating system or startup disks.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Jamf Protect is not uninstalled during device lock.</li><li><strong>C:</strong> Wi-Fi is not permanently disabled; the device remains accessible for network commands if configured.</li><li><strong>D:</strong> Wiping the device is an 'Erase Device' command, not a 'Device Lock' command.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Device Lock = Forces a reboot and sets a 6-digit firmware/system PIN prompt to halt unauthorized access.</p>"
  },
  {
    "id": "j3_q50",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "During a corporate tabletop exercise, an attacker uses a <strong>QR code phishing (quishing)</strong> poster in the lobby to lure staff on personal-feeling iPhones (managed via MDM + Jamf Trust). How does Jamf Security Cloud help?",
    "options": [
      "QR codes bypass all network DNS layers forever.",
      "FileVault automatically blocks the iPhone camera.",
      "Jamf Protect scans printed paper posters remotely.",
      "When the camera opens the encoded phishing URL, Jamf Trust Web Threat Prevention intercepts and blocks the malicious domain."
    ],
    "answerIndex": 3,
    "explanation": "<p>Quishing still resolves to a web URL. Jamf Trust's web/DNS threat prevention catches the malicious domain even when the attack bypasses corporate email filters.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> QR code phishing (quishing) bypasses email gateways — caught by endpoint Web Threat Prevention!</p>"
  },
  {
    "id": "j3_q51",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "A newly installed Jamf Protect agent never shows up in the <strong>Computers</strong> list after deploying the <code>.pkg</code>. Which two causes should be checked first?",
    "options": [
      "Missing/incorrect Plan configuration profile (tenant enrollment) and blocked outbound TCP 443 connectivity.",
      "Screen Saver timeout and Desktop wallpaper.",
      "Missing App Watchlist digest and disabled SafeSearch.",
      "Missing AirPlay password and Bluetooth permissions."
    ],
    "answerIndex": 0,
    "explanation": "<p>Without the Plan configuration profile (which points the agent to your tenant) or open HTTPS/443 outbound access, the Mac cannot register or check in.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Missing from Computers list = check Plan .mobileconfig + TCP 443 + <code>sudo protectctl info</code>.</p>"
  },
  {
    "id": "j3_q52",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "Which of the following describes the function of Apple's Hardened Runtime capability when building and signing macOS software?",
    "options": [
      "It reinforces process integrity by preventing memory modification, preventing execution of unsigned memory, and preventing unauthorized dylib hijacking.",
      "It limits battery discharge rates during peak processor load.",
      "It enforces full-disk encryption on external Thunderbolt drives.",
      "It automatically translates x86_64 binaries into ARM64 instructions at runtime."
    ],
    "answerIndex": 0,
    "explanation": "<p>Hardened Runtime is an application security environment on macOS. Enabling it prevents common exploit techniques like JIT injection, modifying process memory, attaching unapproved debuggers, and loading unsigned dynamic libraries.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Power management is handled by macOS kernel power governors.</li><li><strong>C:</strong> Disk encryption is handled by FileVault.</li><li><strong>D:</strong> Binary translation from Intel to Apple Silicon is handled by Rosetta 2.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Hardened Runtime shields running processes from runtime tampering, code injection, and dylib hijacking.</p>"
  },
  {
    "id": "j3_q53",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "What is the primary difference between a Jamf Protect Detection and a Jamf Protect Prevent event?",
    "options": [
      "Detections require a system reboot, while Prevents do not.",
      "A Detection records that suspicious activity occurred and generates an alert, while a Prevent event actively blocks the malicious execution and quarantines the binary.",
      "Detections only apply to iPhones, while Prevents apply to Macs.",
      "Prevents are always false positives, while Detections are always true threats."
    ],
    "answerIndex": 1,
    "explanation": "<p>A Detection is an alert generated by an Analytic identifying suspicious activity. A Prevent event occurs when Threat Prevention (or a Custom Prevent List) halts execution in real time, terminates the process, and moves the malicious binary into quarantine.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Neither action requires a system reboot.</li><li><strong>C:</strong> Jamf Protect is exclusively an endpoint tool for macOS, not iPhones.</li><li><strong>D:</strong> Prevents stop verified malicious files; they are not inherently false positives.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Detection = Alerting on matched behavior. Prevent = Real-time active blocking and quarantining of the malicious binary.</p>"
  },
  {
    "id": "j3_q54",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "How can an administrator temporarily suppress noisy or non-malicious alerts caused by legitimate enterprise software triggering a Jamf Protect Analytic?",
    "options": [
      "By turning off FileVault full-disk encryption.",
      "By disabling the Mac's hardware firewall.",
      "By modifying the Analytic's predicate logic to exclude the legitimate application's signing identifier or binary path.",
      "By uninstalling Jamf Protect across all computers."
    ],
    "answerIndex": 2,
    "explanation": "<p>To tune out false positives, administrators can duplicate or customize the Analytic and update its predicate expression (for example, adding `AND NOT (process.signing_info.cdhash == \"...\")` or filtering by specific developer team ID).</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> FileVault has no role in analytic alert filtering.</li><li><strong>B:</strong> The firewall filters network sockets, not endpoint analytic false positives.</li><li><strong>D:</strong> Uninstalling the agent leaves the entire fleet vulnerable.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> To eliminate false positives: Refine the Analytic's predicate expression to exclude legitimate signing IDs or paths.</p>"
  },
  {
    "id": "j3_q55",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "What is the primary operational configuration object in Jamf Protect that bundles Analytics, Actions, Threat Prevention, and Telemetry settings deployed to Macs?",
    "options": [
      "Plan",
      "Inventory Token",
      "Smart Computer Group",
      "PreStage Enrollment"
    ],
    "answerIndex": 0,
    "explanation": "<p>A 'Plan' is the central configuration blueprint in Jamf Protect. It specifies which Analytics to evaluate, which Action Configuration to use for alert routing, whether Threat Prevention is enabled, any Custom Prevent Lists, and what Telemetry or Unified Log data to stream.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Inventory Token is not a Jamf Protect configuration object.</li><li><strong>C:</strong> Smart Computer Groups are Jamf Pro scoping groupings, not Jamf Protect configuration objects.</li><li><strong>D:</strong> PreStage Enrollment is a Jamf Pro Automated Device Enrollment feature.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> In Jamf Protect, the 'Plan' is the master bundle containing Analytics, Actions, Prevention, and Telemetry.</p>"
  },
  {
    "id": "j3_q56",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "What information does the Compliance Dashboard in the Jamf Protect console present to security administrators?",
    "options": [
      "A list of employee web browser bookmarks.",
      "The GPS locations of employee smartphones.",
      "An aggregate compliance score and categorized status showing how endpoints align with Center for Internet Security (CIS) benchmarks",
      "The financial cost of company hardware."
    ],
    "answerIndex": 2,
    "explanation": "<p></p>"
  },
  {
    "id": "j3_q57",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "Which MITRE ATT&CK tactic encompasses adversary actions aimed at maintaining access to a compromised Mac across system reboots?",
    "options": [
      "Impact",
      "Persistence (TA0003)",
      "Reconnaissance",
      "Resource Development"
    ],
    "answerIndex": 1,
    "explanation": "<p>The Persistence tactic (TA0003) consists of techniques that adversaries use to keep their foothold on systems across restarts, credential changes, and other interruptions. On macOS, persistence is commonly established via LaunchDaemons, LaunchAgents, and Login Items.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Impact involves manipulating, interrupting, or destroying systems and data.</li><li><strong>C:</strong> Reconnaissance involves gathering information prior to attacking a target.</li><li><strong>D:</strong> Resource Development involves purchasing servers, domains, and credentials before an operation.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Surviving a system reboot = Persistence tactic.</p>"
  },
  {
    "id": "j3_q58",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "How can an administrator confirm that the Jamf Trust application is currently active and protecting an iPhone?",
    "options": [
      "By opening the Jamf Trust app and verifying that the status shows 'Protected' with an active connection indicator (and the iOS status bar displays the VPN/proxy icon).",
      "By tapping the camera lens five times.",
      "By setting the iPhone's volume to maximum.",
      "By removing the SIM card."
    ],
    "answerIndex": 0,
    "explanation": "<p>Opening the Jamf Trust app displays immediate visual feedback: a green shield with 'Protected' indicates that policies are active. Additionally, iOS displays the standard VPN icon in the Control Center / status bar, confirming that network extension tunneling is running.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Tapping camera lenses has no diagnostic function.</li><li><strong>C:</strong> Audio volume is unrelated to network security.</li><li><strong>D:</strong> Removing the SIM card disconnects cellular connectivity.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> To verify Jamf Trust protection: Check for the green 'Protected' shield in the app and the VPN/proxy indicator in the status bar.</p>"
  },
  {
    "id": "j3_q59",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "Which MITRE ATT&CK technique involves an adversary replacing or inserting a malicious dynamic library into a search path loaded by a legitimate macOS application?",
    "options": [
      "Dylib Hijacking / Dynamic Library Injection (T1574.002)",
      "ARP Poisoning",
      "Phishing via SMS (Smishing)",
      "Brute-force SSH attack"
    ],
    "answerIndex": 0,
    "explanation": "<p>Dylib Hijacking occurs when an application searches for a dynamic library (`.dylib`) in unvalidated directories or weak RPATH locations. An adversary places a malicious library in the search path so that when the legitimate app launches, it loads the attacker's code into its trusted process space.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> ARP poisoning is a local network data-link layer attack.</li><li><strong>C:</strong> Smishing is a social engineering attack over mobile SMS text messaging.</li><li><strong>D:</strong> SSH brute forcing attacks network authentication services.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Dylib Hijacking = Exploiting dynamic library load order to execute unauthorized code inside a legitimate application.</p>"
  },
  {
    "id": "j3_q60",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "Which two Jamf Security Cloud features help when an employee complains their company iPhone uses <strong>too much cellular data</strong> on international travel?",
    "options": [
      "Enabling Permissive Security and disabling Passkeys.",
      "App Blocking for Phone calls and turning off FileVault.",
      "Deleting Jamf Trust and enabling AirDrop.",
      "Data Policy (usage caps/alerts while roaming) and the 'Optimised data usage' Content Filtering preset."
    ],
    "answerIndex": 3,
    "explanation": "<p>Data Policy enforces roaming/cellular budgets with automated user alerts and caps, while 'Optimised data usage' reduces heavy background/media usage.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Roaming costs = Data Policy + Optimised data usage.</p>"
  },
  {
    "id": "j3_q61",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "Which command lets an analyst verify whether a downloaded app's <strong>Gatekeeper and notarization ticket</strong> would be accepted without actually launching it?",
    "options": [
      "protectctl info",
      "spctl --assess --verbose /Applications/App.app",
      "csrutil enable",
      "fdesetup list"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>spctl --assess --verbose</code> tests Gatekeeper policy evaluation on a binary or app bundle and prints whether it is accepted and what source matched (e.g., Notarized Developer ID).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> spctl --assess = dry-run Gatekeeper check without launching an untrusted app.</p>"
  },
  {
    "id": "j3_q62",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "How does Jamf Security Cloud evaluate 'Device Posture' when determining whether to grant access to a corporate application via Zero Trust Network Access (ZTNA)?",
    "options": [
      "It measures the physical angle at which the user holds their iPhone.",
      "It verifies that the device meets defined health criteria (e.g. minimum OS version, device is supervised, no active malware detections reported by Jamf Protect).",
      "It verifies that the user has a personal social media account.",
      "It checks how many photos are stored in the user's Camera Roll."
    ],
    "answerIndex": 1,
    "explanation": "<p>In ZTNA, 'Device Posture' refers to the security and compliance state of the endpoint. Access to sensitive corporate web apps is conditioned upon the device being enrolled, running an approved OS version, having passcodes and encryption enabled, and having zero active high-severity threats.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Device posture refers to cybersecurity compliance, not physical gyro angle.</li><li><strong>C:</strong> Social media accounts are irrelevant to enterprise security posture.</li><li><strong>D:</strong> Photo counts are personal data and not a security health check.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Device Posture = Real-time security health check (OS version, encryption, jailbreak/root status, Jamf Protect threat state).</p>"
  },
  {
    "id": "j3_q63",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "An organization is preparing for a CIS compliance audit on macOS. Which of the following recommendations is classified under CIS Level 1 as an automated check?",
    "options": [
      "Ensure all users write their passwords on sticky notes",
      "Ensure root account is enabled with password 'admin'",
      "Ensure FileVault is Enabled",
      "Ensure automatic login is enabled for all guest accounts"
    ],
    "answerIndex": 2,
    "explanation": "<p>Enabling FileVault full-disk encryption is a foundational CIS Level 1 recommendation. It is classified as 'Automated' because its state can be queried programmatically via `fdesetup status` and enforced via MDM configuration profiles.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Writing passwords on notes directly violates all security standards.</li><li><strong>B:</strong> CIS mandates that root login should be disabled or strictly controlled.</li><li><strong>D:</strong> CIS explicitly mandates that automatic login must be disabled.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Enabling FileVault and disabling automatic login are universally enforced CIS Level 1 benchmarks.</p>"
  },
  {
    "id": "j3_q64",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "In MITRE ATT&CK, what differentiates a <strong>Procedure</strong> from a <strong>Technique</strong>?",
    "options": [
      "A Technique only applies to Linux servers.",
      "A Technique is the general method (e.g., Launch Agent); a Procedure is the specific real-world implementation/command used by an adversary.",
      "There is no difference; they are strict synonyms.",
      "A Procedure is always a compliance benchmark; a Technique is a firewall rule."
    ],
    "answerIndex": 1,
    "explanation": "<p>Tactic = WHY (Persistence). Technique = HOW (Launch Agent, T1543.001). Procedure = EXACT implementation (e.g., a malware family writing a specific plist executing curl).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> WHY (Tactic) → HOW (Technique) → EXACT STEPS (Procedure).</p>"
  },
  {
    "id": "j3_q65",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "A security team checks why a newly deployed app has <strong>NO <code>com.apple.quarantine</code></strong> attribute when delivered via Jamf Pro MDM. Is that normal?",
    "options": [
      "No — it guarantees the Mac's Secure Enclave has been physically destroyed.",
      "Yes — MDM-deployed installers do not come from a user browser download, so they normally lack the quarantine flag.",
      "Yes, because Jamf Pro disables Gatekeeper globally.",
      "No — every single file in macOS always carries com.apple.quarantine."
    ],
    "answerIndex": 1,
    "explanation": "<p>Only quarantine-aware apps (browsers, mail clients, AirDrop, etc.) set <code>com.apple.quarantine</code>. MDM deployments run trusted administrative installs without that flag—which is why protecting MDM credentials is critical!</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Quarantine is applied by user-facing download tools—not normal MDM package pushes.</p>"
  },
  {
    "id": "j3_q66",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "An organization runs both Jamf Protect and a SIEM (Splunk). Alerts appear in Jamf Protect's portal, <strong>but NOTHING arrives in Splunk</strong>. Which configuration should the admin inspect first?",
    "options": [
      "The Action Configuration attached to the Plan (HEC URL, auth token, HTTPS connectivity, and enabled event streams).",
      "The Mac's FileVault encryption cipher.",
      "The iPad's App Watchlist.",
      "The local user's desktop wallpaper."
    ],
    "answerIndex": 0,
    "explanation": "<p>When alerts appear in the portal but fail to forward externally, check the Action Config: endpoint URL, authentication token/key, firewall/proxy egress, and whether the Action is linked to the active Plan.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> In portal ✓, missing in SIEM ✗ → inspect Action Configuration!</p>"
  },
  {
    "id": "j3_q67",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "Which native Apple framework does Jamf Protect utilize to monitor low-level system activity such as process executions, file writes, and disk mounts?",
    "options": [
      "CloudKit framework",
      "Endpoint Security (ES) framework",
      "WebKit framework",
      "Core Location framework"
    ],
    "answerIndex": 1,
    "explanation": "<p>Jamf Protect relies on Apple's Endpoint Security (ES) framework (`EndpointSecurity.framework`). This native C API allows user-space System Extensions to receive real-time, low-overhead event notifications directly from the macOS kernel without compromising system stability with legacy kernel extensions.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> CloudKit is Apple's database synchronization framework for iCloud.</li><li><strong>C:</strong> WebKit is a browser rendering engine.</li><li><strong>D:</strong> Core Location provides GPS and geographic positioning data.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Protect = Built on Apple's Endpoint Security (ES) framework, operating entirely in user space.</p>"
  },
  {
    "id": "j3_q68",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "An organization deploys Jamf Protect to Apple Silicon MacBooks and a junior admin asks to change Startup Security Utility to <strong>Reduced Security</strong>. What is the correct architectural advice?",
    "options": [
      "Lower all Macs to Permissive Security so Jamf Protect can edit Boot ROM.",
      "Keep Full Security enabled; modern Jamf Protect uses user-space System Extensions and Endpoint Security Framework, not legacy kexts.",
      "Lower to Reduced Security only on Macs without FileVault enabled.",
      "Disable SIP instead, since that keeps Full Security intact."
    ],
    "answerIndex": 1,
    "explanation": "<p>Unlike legacy antivirus tools built on kernel extensions, modern Jamf Protect runs safely in user space via System Extensions + ESF—so Apple Silicon Macs remain in Full Security.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Never lower Secure Boot to Reduced/Permissive for modern Jamf Protect!</p>"
  },
  {
    "id": "j3_q69",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "An organization runs an <strong>mSCP-generated CIS Level 1 baseline</strong> on macOS. An auditor asks where the baseline proves mapping to <strong>NIST SP 800-53</strong> controls. How does mSCP help?",
    "options": [
      "Auditors must manually rewrite macOS kernel code.",
      "Each mSCP rule YAML includes built-in references mapping the macOS control directly to frameworks like NIST 800-53, CIS, and DISA STIG—and generates compliance docs.",
      "mSCP only tracks macOS battery cycles.",
      "mSCP blocks phishing URLs automatically."
    ],
    "answerIndex": 1,
    "explanation": "<p>mSCP stores structured YAML rules with cross-framework references, letting teams generate tailored guidance documents, scripts, and .mobileconfig profiles automatically mapped to NIST/CIS/STIG.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> mSCP cross-mapping saves massive audit preparation effort!</p>"
  },
  {
    "id": "j3_q70",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "An admin writes a Unified Logging predicate: <code>process == \"sshd\" AND eventMessage CONTAINS \"Failed password\"</code>. What security event will this forward to the SIEM?",
    "options": [
      "Every single Safari URL visited by the user.",
      "All successful Bluetooth headphone pairings.",
      "Every file write inside ~/Downloads.",
      "Only failed SSH login attempts—dropping unrelated macOS log noise before it leaves the endpoint."
    ],
    "answerIndex": 3,
    "explanation": "<p>Targeted NSPredicate filtering at the endpoint captures only matching <code>sshd</code> failed authentication events, minimizing bandwidth and SIEM ingestion cost.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Read NSPredicates literally—<code>AND</code> requires both conditions to match.</p>"
  },
  {
    "id": "j3_q71",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "Which MITRE ATT&CK tactic describes an adversary's attempts to evade detection by disabling antivirus software or deleting security log entries?",
    "options": [
      "Command and Control (TA0011)",
      "Defense Evasion (TA0005)",
      "Collection (TA0009)",
      "Initial Access (TA0001)"
    ],
    "answerIndex": 1,
    "explanation": "<p>Defense Evasion (TA0005) includes techniques used by adversaries to avoid being detected throughout their compromise. Common techniques include uninstalling security agents, tampering with the Unified Log, hiding files using hidden directory flags, and modifying code signatures.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Command and Control involves communicating with the compromised machine over network channels.</li><li><strong>C:</strong> Collection involves gathering target files and data for exfiltration.</li><li><strong>D:</strong> Initial Access involves getting onto the system initially (e.g. via phishing).</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Disabling security tools, tampering with logs, or hiding files = Defense Evasion tactic.</p>"
  },
  {
    "id": "j3_q72",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "A security admin notices <strong>mobile devices show outdated iOS versions</strong> flagged as vulnerable in Jamf Security Cloud. What is the best remediation pairing?",
    "options": [
      "Disable device passcodes to speed up updates.",
      "Switch Jamf Trust to Log-only and ignore OS risks.",
      "Add iOS itself to a Prevent List.",
      "Use MDM (e.g., Jamf Pro) to enforce/prompt OS updates—and optionally gate sensitive apps via Zero Trust posture rules until updated."
    ],
    "answerIndex": 3,
    "explanation": "<p>Jamf Security Cloud surfaces the risk; MDM deploys the OS update; ZTNA limits blast radius by restricting access from vulnerable OS versions until patched.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Detect risk (Security Cloud) + Patch (MDM) + Gate access (ZTNA)!</p>"
  },
  {
    "id": "j3_q73",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "Which MITRE ATT&CK tactic involves an adversary attempting to discover sensitive credentials (such as passwords, API tokens, and private keys) stored on an endpoint?",
    "options": [
      "Execution (TA0002)",
      "Defense Evasion (TA0005)",
      "Credential Access (TA0006)",
      "Lateral Movement (TA0008)"
    ],
    "answerIndex": 2,
    "explanation": "<p>Credential Access (TA0006) comprises techniques for stealing credentials such as usernames and passwords. On macOS, this includes dumping credentials from the Keychain, searching configuration files for plaintext passwords, or scraping tokens from memory.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Execution involves running malicious code on the target system.</li><li><strong>B:</strong> Defense Evasion involves avoiding detection (e.g., disabling security agents).</li><li><strong>D:</strong> Lateral Movement involves extending access from one system to other systems on the network.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Stealing passwords, keys, or tokens = Credential Access tactic.</p>"
  },
  {
    "id": "j3_q74",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "What happens when an employee on a managed device clicks a phishing link in an email, and Jamf Security Cloud Network Threat Prevention is active?",
    "options": [
      "The user's cellular SIM card is permanently disabled.",
      "The connection is intercepted and blocked at the DNS/network layer, displaying a block notification to the user and preventing credential entry.",
      "The device's hard drive is immediately erased.",
      "The email message is automatically forwarded to the entire company."
    ],
    "answerIndex": 1,
    "explanation": "<p>Jamf Security Cloud's threat intelligence identifies the domain as a known or zero-day phishing target. When the device attempts resolution, Jamf Trust blocks the DNS query or redirects the request to a block page, stopping the user before credentials can be entered.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> SIM cards are not destroyed by network threat blocking.</li><li><strong>C:</strong> Clicking a phishing link does not trigger an immediate remote wipe.</li><li><strong>D:</strong> Phishing emails are not blasted to other company users.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Phishing defense: Jamf Security Cloud blocks the connection before the fake phishing page can load.</p>"
  },
  {
    "id": "j3_q75",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "What does the Apple quarantine attribute (com.apple.quarantine) signify on a file in macOS?",
    "options": [
      "The file contains verified malware quarantined by XProtect Remediator.",
      "The file was downloaded from the internet or received via email/AirDrop, triggering Gatekeeper validation when the user attempts to open it.",
      "The file is locked by FileVault full-disk encryption.",
      "The file has been permanently corrupted and scheduled for deletion."
    ],
    "answerIndex": 1,
    "explanation": "<p>When a file is downloaded by an application (like Safari, Chrome, Mail, or AirDrop), the application attaches the `com.apple.quarantine` extended attribute to the file. When the user tries to open it, macOS recognizes this attribute and invokes Gatekeeper to verify signatures and notarization.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> While malware can be quarantined by antivirus tools, the standard macOS `com.apple.quarantine` attribute is attached to ALL downloaded files as a trigger for Gatekeeper.</li><li><strong>C:</strong> FileVault encrypts volume blocks, not individual extended attributes.</li><li><strong>D:</strong> Quarantined files are not corrupted; they are simply pending security validation.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> The `com.apple.quarantine` extended attribute is attached to all web/email downloads to trigger Gatekeeper checks.</p>"
  },
  {
    "id": "j3_q76",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "Where can an administrator view the live detection events generated across their Mac fleet in the Jamf Protect web console?",
    "options": [
      "In the Mac App Store updates pane.",
      "Under the 'App Store Purchases' tab.",
      "Under the 'Detections' tab in the Jamf Protect portal navigation sidebar.",
      "Under the 'Battery Health' report."
    ],
    "answerIndex": 2,
    "explanation": "<p>In the Jamf Protect cloud portal, the 'Detections' page lists all matched Analytic alerts reported by endpoints. Administrators can inspect the timestamp, computer name, user account, matched Analytic, process tree, and MITRE ATT&CK technique details.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> The Mac App Store is an Apple consumer marketplace.</li><li><strong>B:</strong> App Store purchases are tracked in Apple Business Manager / Jamf Pro.</li><li><strong>D:</strong> Battery health is an inventory attribute in Jamf Pro.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Active alerts and threat events are viewed under the **Detections** tab in Jamf Protect.</p>"
  },
  {
    "id": "j3_q77",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "Who is Apple's Lockdown Mode primarily engineered to protect?",
    "options": [
      "High-profile individuals (journalists, diplomats, executives) who may be targeted by sophisticated mercenary spyware",
      "IT administrators during server maintenance",
      "Only students taking standardized school examinations",
      "All consumer users, enabled by default on all devices"
    ],
    "answerIndex": 0,
    "explanation": "<p></p>"
  },
  {
    "id": "j3_q78",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "A school district enables <strong>Block high risk</strong> and <strong>Google SafeSearch</strong>, yet teachers report one legitimate educational video domain is mistakenly blocked. What is the BEST fix?",
    "options": [
      "Switch the entire district to Log-only mode permanently.",
      "Uninstall Jamf Trust from all iPads.",
      "Add a narrow custom Allow rule for that verified educational domain in Content Filtering.",
      "Turn off Content Filtering for every student and teacher."
    ],
    "answerIndex": 2,
    "explanation": "<p>Custom Allow rules restore access to a verified legitimate site without weakening category-wide protections for thousands of users.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Exceptions should always be as narrow as possible!</p>"
  },
  {
    "id": "j3_q79",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "An adversary searches a victim's Mac for <code>~/Library/Application Support/Google/Chrome/Default/Cookies</code> and crypto wallet files. Which MITRE tactic describes gathering target data locally prior to upload?",
    "options": [
      "Initial Access",
      "Impact",
      "Resource Development",
      "Collection"
    ],
    "answerIndex": 3,
    "explanation": "<p>Locating and staging target data (cookies, documents, wallets) is Collection (or Credential Access for session cookies/keychains); transmitting it out of the network is Exfiltration.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Staging/gathering locally = Collection; stealing over the network = Exfiltration.</p>"
  },
  {
    "id": "j3_q80",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "When inspecting a Detection in the Jamf Protect console, what information is provided by the Process Tree?",
    "options": [
      "The ancestry of the process, showing which parent process spawned the suspicious binary and what child processes it executed.",
      "A diagram of the physical motherboard traces inside the Mac.",
      "The family tree of the employee using the computer.",
      "A list of all peripheral USB devices plugged into the computer."
    ],
    "answerIndex": 0,
    "explanation": "<p>The Process Tree visualizes the execution hierarchy (parent -> child -> grandchild). For example, it might show that `Terminal` (parent) spawned `bash` (child), which in turn executed an unauthorized `curl` download (grandchild), giving analysts vital forensic context.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Hardware schematics are not part of threat process trees.</li><li><strong>C:</strong> Employee genealogies are entirely irrelevant.</li><li><strong>D:</strong> USB device history is tracked via hardware inventory or system profiler.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Process Tree = The execution lineage (parent/child relationships) showing how a suspicious binary was launched.</p>"
  },
  {
    "id": "j3_q81",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "An admin wants <strong>only IT Security Leads</strong> to edit Plans and Prevent Lists, while Helpdesk staff can <strong>only view Computers and Alerts</strong>. How is this configured?",
    "options": [
      "Role-Based Access Control (RBAC) under Administrative settings in the macOS Security portal.",
      "Deploying a PPPC profile to every user.",
      "Sharing one global administrator login in Slack.",
      "Changing Startup Security Utility to Reduced."
    ],
    "answerIndex": 0,
    "explanation": "<p>RBAC enforces least privilege inside the Jamf Protect portal so Helpdesk/Tier-1 analysts can view/triage without risking accidental policy changes.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Portal least privilege = RBAC roles under Administrative.</p>"
  },
  {
    "id": "j3_q82",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "What is the role of the <strong><code>483DWKW443</code></strong> identifier commonly seen in Jamf Protect MDM deployment documentation?",
    "options": [
      "It is the SHA-256 hash of macOS.",
      "It is the TCP port number for SIEM forwarding.",
      "It is the default admin password for the portal.",
      "It is Jamf's Apple Developer Team ID used to approve the Jamf Protect System Extension and PPPC payloads."
    ],
    "answerIndex": 3,
    "explanation": "<p>Jamf's official Team ID (<code>483DWKW443</code>) ensures MDM only approves genuine Jamf-signed System Extensions and PPPC permissions.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Recognizing Jamf's Team ID (<code>483DWKW443</code>) makes System Extension & PPPC profiles easy to verify!</p>"
  },
  {
    "id": "j3_q83",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "A laptop is stolen while powered off in a backpack. FileVault is enabled with an escrowed PRK, but the thief attempts to pull the SSD or boot from an external USB drive. Which protection stops data exposure?",
    "options": [
      "Gatekeeper quarantine flags.",
      "XProtect YARA signatures.",
      "XTS-AES-256 volume encryption gated by FileVault and Secure Enclave key derivation (plus Secure Boot).",
      "App Sandbox entitlements."
    ],
    "answerIndex": 2,
    "explanation": "<p>With FileVault active, the Data volume cannot be decrypted offline without the user's password or PRK; hardware keys are bound to the Secure Enclave inside that exact Mac.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Powered-off stolen Mac = data-at-rest protection via FileVault + Secure Enclave.</p>"
  },
  {
    "id": "j3_q84",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "On a MacBook running Apple Silicon, an attacker somehow alters a single byte inside a file on the <strong>Signed System Volume (SSV)</strong> offline. What occurs at next boot?",
    "options": [
      "XProtect moves the entire OS to the Trash.",
      "Gatekeeper adds a quarantine flag to the file and finishes booting normally.",
      "Cryptographic hash verification fails and macOS refuses to boot the tampered OS volume.",
      "FileVault automatically re-signs the modified file."
    ],
    "answerIndex": 2,
    "explanation": "<p>SSV protects the OS volume with a Merkle tree of SHA-256 hashes rooted in the seal signed by Apple. Any offline tampering breaks the hash seal and halts boot.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> SSV Merkle tree = cryptographic integrity verification of the entire OS volume.</p>"
  },
  {
    "id": "j3_q85",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "What does the cybersecurity architectural principle of 'Defense in Depth' entail?",
    "options": [
      "Only securing servers while leaving user endpoints completely unmanaged.",
      "Disabling all security controls to simplify system architecture.",
      "Relying exclusively on a single strong perimeter firewall to secure the entire organization.",
      "Implementing layered, redundant defensive controls across hardware, operating system, endpoint agent, and network layers so that the failure of any single control does not compromise the environment"
    ],
    "answerIndex": 3,
    "explanation": "<p></p>"
  },
  {
    "id": "j3_q86",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "An analyst finds an installer PKG signed by a valid Developer ID, yet a malicious post-install script tries to load an unsigned dylib into a running notarized app. Which macOS defense blocks the injection?",
    "options": [
      "Hardened Runtime (library validation)",
      "Managed Apple Account",
      "Setup Assistant",
      "Content Caching"
    ],
    "answerIndex": 0,
    "explanation": "<p>Hardened Runtime enforces library validation by default, refusing to load unsigned or mismatched-Team-ID dynamic libraries into the protected process.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Unsigned dylib injection into a running app = blocked by Hardened Runtime.</p>"
  },
  {
    "id": "j3_q87",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "An organization wants to prevent users from sharing sensitive files over AirDrop on corporate-managed iPhones and Macs. What is an essential prerequisite?",
    "options": [
      "The devices must have FileVault disabled.",
      "The devices must be enrolled in Apple Developer Academy.",
      "The devices must be running in Reduced Security mode.",
      "The devices must be Supervised."
    ],
    "answerIndex": 3,
    "explanation": "<p>Disabling AirDrop via MDM restrictions payload strictly requires that the device be Supervised. On unsupervised (consumer-enrolled) devices, Apple restricts MDM from forcibly locking down consumer sharing features like AirDrop.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> FileVault should be enabled on all corporate devices and has no conflict with AirDrop restrictions.</li><li><strong>B:</strong> Apple Developer Academy is an educational training initiative, not an MDM requirement.</li><li><strong>C:</strong> Reduced Security is for loading third-party KEXTs on macOS and is never required for restrictions.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Enforcing restrictive management (blocking AirDrop, App Store, Camera) requires device Supervision.</p>"
  },
  {
    "id": "j3_q88",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "What feature in Jamf Protect allows administrators to block the execution of known malicious binaries and quarantine them on the endpoint?",
    "options": [
      "Threat Prevention",
      "Setup Assistant",
      "Content Caching",
      "Screen Sharing"
    ],
    "answerIndex": 0,
    "explanation": "<p>Threat Prevention is the active defense capability in Jamf Protect. When enabled in a Plan, it inspects executing processes against Jamf's Threat Database and Custom Prevent Lists, terminating malicious processes and quarantining the offending binary.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Setup Assistant is the initial macOS user account configuration wizard.</li><li><strong>C:</strong> Content Caching speeds up downloads of Apple software updates on local networks.</li><li><strong>D:</strong> Screen Sharing allows remote desktop viewing.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Threat Prevention = Active blocking and quarantining of malicious binaries.</p>"
  },
  {
    "id": "j3_q89",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "Which type of macOS log data can Jamf Protect collect and stream using predicate-based filters?",
    "options": [
      "Printer queue logs only",
      "Safari web cookie caches",
      "Unified Log entries (filtered by subsystem, category, or process)",
      "Apple Watch workout logs"
    ],
    "answerIndex": 2,
    "explanation": "<p></p>"
  },
  {
    "id": "j3_q90",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "A CISO asks for a <strong>monthly executive report</strong> showing how many phishing links were blocked, top risky OS versions, and cellular data savings. Which portal feature fulfills this?",
    "options": [
      "Startup Security Utility.",
      "Jamf Protect Prevent Lists.",
      "macOS Terminal `csrutil status`.",
      "Jamf Security Cloud Reports (with scheduled CSV/PDF export)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Jamf Security Cloud Reports deliver executive dashboards covering threats blocked, OS vulnerability posture, content filtering stats, and data policy metrics.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Cross-platform threat/phishing/data-savings reporting = Jamf Security Cloud Reports.</p>"
  },
  {
    "id": "j3_q91",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "Which local database on macOS stores application permission grants and user prompts for Transparency, Consent, and Control (TCC)?",
    "options": [
      "gatekeeper.sqlite",
      "protect.daemon",
      "TCC.db",
      "filevault.plist"
    ],
    "answerIndex": 2,
    "explanation": "<p>TCC permissions are recorded in SQLite databases named `TCC.db`. A system-level database exists at `/Library/Application Support/com.apple.TCC/TCC.db` and a per-user database exists inside each user's home directory. These databases are protected by System Integrity Protection.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Gatekeeper uses quarantine extended attributes and assessment databases, not gatekeeper.sqlite.</li><li><strong>B:</strong> protect.daemon is the Jamf Protect background process.</li><li><strong>D:</strong> There is no filevault.plist used for TCC.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> TCC permissions are stored in `TCC.db` and guarded by SIP from direct manual tampering.</p>"
  },
  {
    "id": "j3_q92",
    "topic": "Apple Platform Security",
    "grade": "Domain 1 • Hard",
    "question": "How can an administrator in macOS confirm the current status of System Integrity Protection (SIP) via the Terminal?",
    "options": [
      "csrutil status",
      "spctl --status",
      "fdesetup status",
      "jamfprotect info"
    ],
    "answerIndex": 0,
    "explanation": "<p>`csrutil status` (Configurable Security Restrictions utility) displays whether System Integrity Protection is enabled or disabled. Modifying SIP state requires booting into macOS Recovery.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> `spctl --status` checks Gatekeeper (SecAssessment) status.</li><li><strong>C:</strong> `fdesetup status` checks FileVault disk encryption status.</li><li><strong>D:</strong> `jamfprotect info` displays Jamf Protect agent status.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> SIP status tool = `csrutil status`. FileVault status tool = `fdesetup status`. Gatekeeper status = `spctl`.</p>"
  },
  {
    "id": "j3_q93",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "Why does CIS recommend disabling 'Bluetooth Sharing' in macOS System Settings?",
    "options": [
      "To allow FileVault keys to rotate every seven days.",
      "To prevent unauthorized nearby devices from pairing and transferring malicious files to the Mac without user awareness.",
      "To disable Wi-Fi network cards.",
      "To prevent external wireless keyboards from draining battery life."
    ],
    "answerIndex": 1,
    "explanation": "<p>Bluetooth Sharing allows paired devices to browse files or send documents wirelessly to a Mac. Disabling this feature removes a local proximity attack surface where rogue devices in close physical range could attempt unauthorized file transfers.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Bluetooth has no connection to FileVault recovery key rotation.</li><li><strong>C:</strong> Wi-Fi and Bluetooth are distinct wireless interfaces.</li><li><strong>D:</strong> Disabling file sharing does not block standard peripheral devices like mice and keyboards.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Disabling Bluetooth Sharing prevents unauthorized proximity file transfers while leaving normal Bluetooth peripherals functional.</p>"
  },
  {
    "id": "j3_q94",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "A company wants to quarantine a compromised Mac automatically the moment a <strong>High-severity Jamf Protect Analytic</strong> triggers. How is this commonly architected?",
    "options": [
      "The Analytic triggers an Extension Attribute/receipt file on disk → Jamf Pro inventory adds the Mac to a Smart Group → Jamf Pro executes a containment/remediation policy.",
      "Jamf Protect physically disconnects the Ethernet cable.",
      "Jamf Protect emails Apple Support to erase the Mac.",
      "An Insight check automatically formats the startup volume."
    ],
    "answerIndex": 0,
    "explanation": "<p>Jamf Protect's native integration writes a local tag file on trigger, allowing Jamf Pro Smart Groups to automate policy-driven remediation (network isolation, user alert, script cleanup, recon).</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Exam staple: Jamf Protect detects + tags → Jamf Pro Smart Group remediates!</p>"
  },
  {
    "id": "j3_q95",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "An organization wants to send all Jamf Protect telemetry directly to an Amazon S3 bucket for threat hunting. Which configuration section in Jamf Protect must be configured?",
    "options": [
      "FileVault Recovery Key escrow",
      "Action Configuration",
      "Self Service Branding",
      "Apple Business Manager token"
    ],
    "answerIndex": 1,
    "explanation": "<p>In Jamf Protect, data egress is managed within Action Configurations. When creating or editing an Action, administrators can enable AWS S3 forwarding and input the S3 bucket name, region, and IAM authentication credentials.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> FileVault escrow stores disk recovery keys in Jamf Pro.</li><li><strong>C:</strong> Self Service Branding customizes logos and banners.</li><li><strong>D:</strong> Apple Business Manager tokens handle MDM enrollment, not S3 data routing.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Configuring S3 or SIEM output: Always done inside the **Action Configuration**.</p>"
  },
  {
    "id": "j3_q96",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "Why is Jamf Security Cloud considered an integral part of a complete Apple Enterprise Security architecture alongside Jamf Pro and Jamf Protect?",
    "options": [
      "Because Jamf Pro handles device management and configuration, Jamf Protect handles on-device macOS endpoint telemetry and file threats, and Jamf Security Cloud handles network threats, content filtering, and Zero Trust access across all mobile and desktop devices.",
      "Because Jamf Security Cloud allows employees to share personal Apple Accounts.",
      "Because Jamf Security Cloud is only used for Windows computers.",
      "Because Jamf Security Cloud replaces Jamf Pro and makes MDM obsolete."
    ],
    "answerIndex": 0,
    "explanation": "<p>Jamf provides a complete, unified security ecosystem: Jamf Pro manages device configurations and compliance profiles; Jamf Protect inspects low-level macOS processes and system events for endpoint threats; and Jamf Security Cloud protects the network layer (phishing, content filtering, ZTNA) across macOS, iOS, iPadOS, and other platforms.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Personal Apple Accounts should not be shared across employees.</li><li><strong>C:</strong> Jamf Security Cloud is deeply integrated with Apple platforms (iOS, iPadOS, macOS) as well as Windows and Android.</li><li><strong>D:</strong> Jamf Security Cloud works in partnership with Jamf Pro; it does not replace MDM.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> The Jamf Enterprise Trinity: Jamf Pro (Manage) + Jamf Protect (Endpoint Security) + Jamf Security Cloud (Network & Access).</p>"
  },
  {
    "id": "j3_q97",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "What does the Compliance Dashboard in the Jamf Protect cloud console display to administrators?",
    "options": [
      "An overall compliance score and categorized breakdown showing how fleet configurations align with Center for Internet Security (CIS) benchmarks.",
      "A list of employee passwords entered over the past 30 days.",
      "The financial expenditure of Apple hardware across all company departments.",
      "The current GPS coordinates of all employee iPhones."
    ],
    "answerIndex": 0,
    "explanation": "<p>The Compliance Dashboard in Jamf Protect provides real-time visibility into fleet compliance against CIS macOS Benchmarks. It displays an aggregate compliance percentage, breaks down scores across categories (System Settings, Auditing, Access Controls), and lists remediation guidance.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>B:</strong> Passwords are never captured or displayed by Jamf Protect.</li><li><strong>C:</strong> Hardware finances are tracked in ERP/asset management systems, not Jamf Protect.</li><li><strong>D:</strong> Jamf Protect is a macOS endpoint security tool; it does not track iPhone GPS locations.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Protect Compliance Dashboard = Visual scoreboard displaying fleet alignment against CIS macOS Benchmarks.</p>"
  },
  {
    "id": "j3_q98",
    "topic": "Jamf Protect (macOS Security)",
    "grade": "Domain 3 • Hard",
    "question": "How does Jamf Protect handle software updates to its own agent binary across a fleet?",
    "options": [
      "The Mac must be sent to an Apple Authorized Service Provider for hardware chip replacement.",
      "Users must download the update from the consumer iOS App Store.",
      "Updates can be deployed as an updated PKG package distributed through Jamf Pro policies or patch management workflows.",
      "Jamf Protect cannot be updated once installed."
    ],
    "answerIndex": 2,
    "explanation": "<p>Jamf Protect agent updates are distributed as standard macOS installer packages (`.pkg`). Administrators upload the latest version to Jamf Pro and deploy it via standard computer policies or Jamf Pro Patch Management, updating the daemon and extension silently.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Software agent updates do not require hardware component replacements.</li><li><strong>B:</strong> Jamf Protect is a macOS enterprise security tool, not distributed through the iOS App Store.</li><li><strong>D:</strong> Jamf Protect is frequently updated to support new macOS versions and threat definitions.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Jamf Protect agent upgrades: Deploy the new PKG installer via Jamf Pro policy; the existing extension updates seamlessly.</p>"
  },
  {
    "id": "j3_q99",
    "topic": "Security Standards & MITRE",
    "grade": "Domain 2 • Hard",
    "question": "A SOC analyst sees <strong>three sequential Jamf Protect alerts</strong> on the same Mac within 4 minutes: (1) <em>osascript Execution</em>, (2) <em>Launch Agent Created</em>, (3) <em>Keychain Dump Attempt</em>. How should this be prioritized?",
    "options": [
      "Low priority — dismiss all three because they are in different MITRE tactics.",
      "High priority — alerts spanning Execution → Persistence → Credential Access strongly suggest an active multi-stage intrusion.",
      "Turn off Launch Agent analytics globally to clean up the queue.",
      "Wait 30 days to see if a fourth alert occurs."
    ],
    "answerIndex": 1,
    "explanation": "<p>Correlating alerts across sequential MITRE ATT&CK tactics on one endpoint within minutes indicates a real attack chain (living-off-the-land intruder), requiring immediate triage and containment.</p><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> Multiple sequential MITRE tactics on ONE Mac = high-urgency attack chain!</p>"
  },
  {
    "id": "j3_q100",
    "topic": "Jamf Security Cloud",
    "grade": "Domain 4 • Hard",
    "question": "Which endpoint application is deployed to macOS, iOS, iPadOS, Android, and Windows devices to enforce security policies configured in Jamf Security Cloud?",
    "options": [
      "Jamf Self Service",
      "Apple Configurator",
      "Jamf Composer",
      "Jamf Trust (formerly Wandera agent)"
    ],
    "answerIndex": 3,
    "explanation": "<p>Jamf Trust is the unified endpoint client for Jamf Security Cloud. It runs lightweight on managed devices to establish Zero Trust Network Access (ZTNA) micro-tunnels, enforce local DNS-layer content filtering, and block network-level threats.</p><div class=\"exp-why\"><strong>Why other options are incorrect:</strong><ul><li><strong>A:</strong> Jamf Self Service is an internal app portal allowing users to install IT-approved software and run maintenance tasks.</li><li><strong>B:</strong> Apple Configurator is an administrative provisioning utility.</li><li><strong>C:</strong> Jamf Composer is an administrative packaging tool used to build `.pkg` and `.dmg` installers.</li></ul></div><p class=\"exp-tip\"><strong>Exam Pro-Tip:</strong> The endpoint client for Jamf Security Cloud = **Jamf Trust**.</p>"
  }
];

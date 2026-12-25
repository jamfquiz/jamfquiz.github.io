// Jamf 170 (Jamf Certified Associate - Jamf Protect) Comprehensive Study Guide
// 8 Chapters · 24 Cards (Beginner → Intermediate → Advanced)
window.JAMF_STUDY_GUIDE = [

  // ═══════════════════════════════════════════════════════
  // CHAPTER 1: APPLE PLATFORM SECURITY — BOOT, HARDWARE & ENCRYPTION
  // ═══════════════════════════════════════════════════════
  {
    chapter: 1,
    level: "beginner",
    title: "Hardware Root of Trust, Boot ROM & the Secure Enclave",
    body: `
      <p>Apple devices are secured starting from silicon—before macOS, iOS, or iPadOS even loads. Every stage of startup verifies the cryptographic signature of the next stage, forming an unbroken <strong>chain of trust</strong>.</p>

      <h4>The Hardware Boot Chain (Apple Silicon)</h4>
      <ol>
        <li><strong>Boot ROM (SecureROM):</strong> Immutable, read-only code burned into the SoC during manufacturing. Contains Apple's root CA public key. Acts as the <em>hardware root of trust</em>.</li>
        <li><strong>Low-Level Bootloader (LLB):</strong> Verified by Boot ROM, initializes basic hardware, then verifies iBoot.</li>
        <li><strong>iBoot:</strong> Initializes display/storage, checks the Local Policy (and Secure Boot setting), then verifies the macOS kernel.</li>
        <li><strong>macOS Kernel &amp; Signed System Volume (SSV):</strong> Boots into a cryptographically sealed read-only OS volume.</li>
        <li><strong>Setup Assistant / Login Window:</strong> Runs in user space after the OS finishes starting up.</li>
      </ol>

      <h4>The Secure Enclave (SEP)</h4>
      <p>A dedicated, physically isolated coprocessor built into Apple Silicon (and Intel Macs with the Apple T2 Security Chip, plus iPhone/iPad SoCs). It has its own boot ROM, encrypted memory, Secure Storage Component, and true random number generator (TRNG).</p>
      <ul>
        <li>Processes biometric data (<strong>Touch ID / Face ID</strong>) — raw biometric data never leaves the Secure Enclave or gets uploaded to iCloud.</li>
        <li>Generates and stores <strong>hardware-bound cryptographic keys</strong> that are never exposed in plaintext to the main CPU or kernel.</li>
        <li>Manages passcode attempt rate-limiting and brute-force escalation delays.</li>
        <li>Provides the hardware foundation for <strong>FileVault</strong> key wrapping and <strong>Local Policy</strong> signing on Apple Silicon.</li>
      </ul>

      <div class="worked-example">
        <strong>Exam Scenario:</strong> "An attacker steals a MacBook and tries to read the user's Touch ID fingerprint directly from RAM or replace the startup firmware."<br>
        <strong>Answer:</strong> Blocked by the <strong>Secure Enclave</strong> (keeps biometrics isolated in dedicated hardware) and <strong>Boot ROM</strong> (immutable hardware root of trust that rejects unsigned boot code).
      </div>
    `,
    tip: "Key exam keywords: <strong>Boot ROM</strong> = 'runs first / immutable / hardware root of trust'. <strong>Secure Enclave</strong> = 'isolated coprocessor / biometrics / cryptographic keys'. Never confuse Setup Assistant with startup security.",
    selfCheck: [
      { q: "Which component executes first when an Apple device powers on?", a: "Boot ROM (SecureROM) — immutable read-only code etched into the chip at fabrication." },
      { q: "Where is Touch ID / Face ID biometric data processed and stored?", a: "Inside the Secure Enclave — never on the main CPU, disk in plaintext, or Apple servers." },
      { q: "Which Intel Macs include a Secure Enclave?", a: "Intel Macs equipped with the Apple T2 Security Chip (all Apple Silicon Macs include it in the SoC)." }
    ]
  },

  {
    chapter: 1,
    level: "intermediate",
    title: "Secure Boot Levels & Startup Security Utility",
    body: `
      <p>Apple lets organizations balance security and kernel-extension compatibility via <strong>Secure Boot</strong> policies (configured per OS installation on Apple Silicon in <em>LocalPolicy</em> via Startup Security Utility in macOS Recovery).</p>

      <h4>Apple Silicon Security Policy Modes</h4>
      <table class="guide-table">
        <tr><th>Security Level</th><th>OS Signature Check</th><th>Kernel Extensions (kexts)</th><th>Use Case</th></tr>
        <tr><td><strong>Full Security</strong> (Default)</td><td>Requires the current/latest Apple-signed macOS verified online at install</td><td>Not allowed</td><td>Standard enterprise Macs (recommended)</td></tr>
        <tr><td><strong>Reduced Security</strong></td><td>Allows older Apple-signed macOS versions</td><td>Allowed if user-approved (or MDM-managed)</td><td>Legacy software needing third-party kexts</td></tr>
        <tr><td><strong>Permissive Security</strong></td><td>Allows custom/unsigned kernels</td><td>Allowed freely</td><td>OS kernel developers only (never production)</td></tr>
      </table>

      <h4>Intel + T2 Macs vs. Apple Silicon</h4>
      <ul>
        <li><strong>T2 Macs:</strong> Have Full Security, Medium Security, and No Security, plus a separate toggle for allowing booting from external/removable media.</li>
        <li><strong>Apple Silicon Macs:</strong> Security policy is stored per-OS volume in a cryptographically signed <strong>LocalPolicy</strong> sealed by the Secure Enclave, so dual-booting two macOS installations can have two different security levels.</li>
        <li><strong>Recovery OS Authentication:</strong> Changing security policy on Apple Silicon requires authenticating as a Volume Owner (local admin with a Secure Token / Bootstrap Token).</li>
      </ul>

      <div class="worked-example">
        <strong>Exam Scenario:</strong> "A Mac running modern Jamf Protect does NOT need Reduced Security."<br>
        <strong>Why?</strong> Modern Jamf Protect uses Apple's <strong>System Extensions</strong> and <strong>Endpoint Security Framework</strong> in user space—NOT legacy kernel extensions (kexts)! Keeping Macs in <strong>Full Security</strong> is best practice.
      </div>
    `,
    tip: "Modern macOS security agents (including Jamf Protect) do <strong>NOT</strong> require Reduced Security because they use System Extensions instead of legacy kexts. Always favor Full Security unless a legacy kext forces Reduced.",
    selfCheck: [
      { q: "What is the default Secure Boot level on Apple Silicon Macs?", a: "Full Security — ensures only the current, Apple-signed macOS verified for that specific device can boot." },
      { q: "Which Apple Silicon security level is required to run legacy third-party kernel extensions (kexts)?", a: "Reduced Security (with user/MDM approval)." },
      { q: "Why does Apple Silicon store Secure Boot settings in a LocalPolicy?", a: "To bind the security policy cryptographically to a specific macOS installation volume and protect it with the Secure Enclave." }
    ]
  },

  {
    chapter: 1,
    level: "advanced",
    title: "FileVault, Data Protection & Recovery Keys",
    body: `
      <p>Encryption protects <strong>data at rest</strong> so that if a laptop, phone, or tablet is lost or stolen, no one can read its storage without valid authentication.</p>

      <h4>macOS: FileVault (Full-Disk / Volume Encryption)</h4>
      <ul>
        <li>Uses <strong>XTS-AES-256</strong> encryption on the APFS Data volume (the OS volume is sealed/read-only).</li>
        <li>On Apple Silicon and T2 Macs, storage encryption is <strong>always on at the hardware level</strong>; enabling FileVault adds <em>user authentication gating</em> (password/recovery key required to unwrap the Volume Encryption Key before macOS boots).</li>
        <li><strong>Recovery Keys:</strong>
          <ul>
            <li><strong>PRK (Personal Recovery Key):</strong> Unique alphanumeric key per Mac—should be <em>escrowed</em> to MDM (e.g., Jamf Pro) rather than stored in plaintext or handed out permanently.</li>
            <li><strong>IRK (Institutional Recovery Key):</strong> Single master key/certificate for a fleet (legacy/less recommended than individually escrowed PRKs; if leaked, all Macs using it are exposed).</li>
          </ul>
        </li>
        <li><strong>Deferred Enablement:</strong> MDM can defer FileVault activation until a user logs in or logs out so the user's password creates a Secure Token and unlocks the volume.</li>
      </ul>

      <h4>iOS / iPadOS: Hardware-Backed Data Protection</h4>
      <p>Unlike macOS FileVault, iOS/iPadOS encryption is automatically enabled as soon as a <strong>passcode</strong> is set. Every file gets its own unique per-file encryption key wrapped by a <strong>Data Protection class</strong> key:</p>
      <table class="guide-table">
        <tr><th>Protection Class</th><th>When File Is Accessible</th><th>Typical Use</th></tr>
        <tr><td><strong>Complete Protection</strong></td><td>Only while device is unlocked</td><td>Highly sensitive docs, health/enterprise data</td></tr>
        <tr><td><strong>Protected Unless Open</strong></td><td>Accessible once opened until closed (even if locked)</td><td>Large downloads / mail attachments</td></tr>
        <tr><td><strong>Protected Until First User Auth</strong></td><td>After first unlock following reboot (default)</td><td>Most app data &amp; notifications</td></tr>
        <tr><td><strong>No Protection</strong></td><td>Always accessible (key protected by device UID only)</td><td>Essential boot/system files</td></tr>
      </table>

      <div class="worked-example">
        <strong>Setup Assistant Connection:</strong> Jamf 170 starts at power-on / Setup Assistant. On iPhone/iPad, requiring a strong passcode during setup immediately activates Data Protection. On macOS, MDM-enforced FileVault with PRK escrow protects data at rest from day one.
      </div>
    `,
    tip: "FileVault protects <strong>data at rest</strong> (stolen/powered-off disk). It does <strong>NOT</strong> protect data in transit over Wi-Fi (that's TLS/VPN/ZTNA) or stop malware while a logged-in user is running.",
    selfCheck: [
      { q: "What encryption cipher does FileVault use for macOS volumes?", a: "XTS-AES-256." },
      { q: "Why is an escrowed Personal Recovery Key (PRK) preferred over an Institutional Recovery Key (IRK)?", a: "Each Mac has a unique key — if one PRK is exposed, only that single device is affected, unlike an IRK which exposes the whole fleet." },
      { q: "On iOS/iPadOS, what user action enables hardware-backed Data Protection?", a: "Setting a device passcode (the user passcode is entangled with the device UID to protect class keys)." }
    ]
  },

  {
    chapter: 1,
    level: "intermediate",
    title: "Enrollment, Supervision, Managed Apple Accounts & Passkeys",
    body: `
      <p>Jamf 170 starts at the very moment a device powers on—knowing how Apple binds ownership, identity, and updates to MDM is essential.</p>

      <h4>ABM / ASM, ADE &amp; Supervision</h4>
      <ul>
        <li><strong>Apple Business Manager (ABM) / Apple School Manager (ASM):</strong> Organization portals storing hardware ownership records, app licenses (Apps and Books / legacy <strong>VPP</strong>), and Managed Apple Accounts.</li>
        <li><strong>Automated Device Enrollment (ADE):</strong> Zero-touch enrollment linking ABM/ASM devices directly to MDM / <strong>UEM</strong> (Jamf Pro) during Setup Assistant. <em>Even after a remote wipe, the device re-enrolls automatically!</em></li>
        <li><strong>Supervision:</strong> Indicates organization ownership. Unlocks deeper controls: silent app installs, <strong>Managed Lost Mode</strong> (lock, message, locate, wipe), and <strong>Activation Lock bypass codes (ALBC)</strong>.</li>
        <li><strong>Activation Lock Bypass Code (ALBC):</strong> Escrowed by MDM on supervised devices so IT can clear a former employee's Activation Lock without their personal Apple Account password.</li>
      </ul>

      <h4>Identity: Managed Apple Accounts &amp; Passkeys</h4>
      <ul>
        <li><strong>Managed Apple Account</strong> (formerly Managed Apple ID): Created, owned, and governed by the organization via ABM/ASM (often federated with <strong>Microsoft Entra ID</strong> or <strong>Okta</strong>). Separates corporate and personal data and lets IT reset passwords.</li>
        <li><strong>Passkeys:</strong> Phishing-resistant cryptographic login (WebAuthn/FIDO2). The private key stays hardware-protected on-device and signs challenges <em>only</em> for the exact legitimate website domain—defeating lookalike phishing sites and credential reuse!</li>
      </ul>

      <h4>Modern Token &amp; Update Automation</h4>
      <ul>
        <li><strong>Secure Token &amp; Bootstrap Token:</strong> On Apple Silicon/T2 Macs, accounts need a <strong>Secure Token</strong> to enable FileVault or authorize macOS updates. Escrowing a <strong>Bootstrap Token</strong> in MDM lets IT automatically grant Secure Tokens to new/mobile accounts.</li>
        <li><strong>Declarative Device Management (DDM):</strong> Modern MDM model where devices autonomously monitor and enforce desired state (e.g., OS updates) rather than waiting for step-by-step server commands.</li>
        <li><strong>Rapid Security Responses (RSR):</strong> Lightweight, urgent security patches (e.g., WebKit/Safari fixes) shipped rapidly between regular macOS/iOS point releases.</li>
      </ul>
    `,
    tip: "High-yield pairing: <strong>Supervision</strong> unlocks <strong>Managed Lost Mode</strong> + <strong>Activation Lock Bypass Code</strong>. <strong>Bootstrap Token</strong> automates <strong>Secure Tokens</strong> for FileVault and OS updates. <strong>Passkeys</strong> defeat phishing because they are domain-bound!",
    selfCheck: [
      { q: "Why can't a thief enroll a wiped corporate iPad into their own MDM?", a: "Its serial number stays linked to the organization in ABM/ASM, forcing Automated Device Enrollment back into company MDM during Setup Assistant." },
      { q: "What lets IT clear Activation Lock on a supervised returned Mac or iPad?", a: "An MDM-escrowed Activation Lock bypass code (or clearing via ABM/ASM)." },
      { q: "Why are passkeys phishing-resistant?", a: "They use public-key cryptography bound strictly to the genuine website's domain—they won't authenticate on a lookalike phishing site." }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 2: APPLE RUNTIME DEFENSES & MDM CONTROLS
  // ═══════════════════════════════════════════════════════
  {
    chapter: 2,
    level: "beginner",
    title: "Gatekeeper, Notarization, Quarantine & XProtect",
    body: `
      <p>Apple uses multiple sequential checks when software is downloaded, opened, and run on macOS. Jamf 170 tests whether you know the exact job of each layer.</p>

      <h4>1. Quarantine Attribute (<code>com.apple.quarantine</code>)</h4>
      <p>When a browser, email client, or AirDrop downloads a file from the internet, macOS attaches an extended attribute called <code>com.apple.quarantine</code>. That flag triggers Gatekeeper on first launch.</p>

      <h4>2. Gatekeeper</h4>
      <p>Runs when a quarantined app is opened for the first time. Verifies:</p>
      <ul>
        <li>Source matches allowed policy (App Store, or App Store and identified developers).</li>
        <li>Valid <strong>code signature</strong> from an Apple Developer ID.</li>
        <li>Valid <strong>notarization ticket</strong> from Apple (proving the binary hasn't been tampered with).</li>
      </ul>

      <h4>3. Notarization</h4>
      <p>An <strong>automated</strong> Apple cloud security scan (NOT human Mac App Store UI review!) for Developer ID apps distributed outside the Mac App Store. It checks for known malware, code-signing issues, and requires the <strong>Hardened Runtime</strong>. Once clean, Apple issues a ticket that developers <em>staple</em> to the app.</p>

      <h4>4. XProtect &amp; XProtect Remediator</h4>
      <ul>
        <li><strong>XProtect:</strong> Built-in, <strong>signature-based</strong> (YARA rules) malware detection. Silently updated by Apple in the background independent of full macOS updates.</li>
        <li><strong>XProtect Remediator:</strong> Background scanning engine that actively <em>detects and removes/remediates</em> known malware families already on disk. (Replaced older Malware Removal Tool / MRT workflows.)</li>
      </ul>

      <div class="worked-example">
        <strong>Sequence Trick:</strong> Download DMG → OS adds <strong>Quarantine</strong> flag → User launches app → <strong>Gatekeeper</strong> checks Developer ID signature + <strong>Notarization</strong> ticket → <strong>XProtect</strong> checks YARA signatures → App runs (inside Sandbox if enabled).
      </div>
    `,
    tip: "Exam trap! <strong>Notarization ≠ Mac App Store review.</strong> Notarization is an automated security scan for non-App Store Developer ID software. <strong>XProtect</strong> = background signature malware detection; <strong>Gatekeeper</strong> = checks signature &amp; notarization at launch.",
    selfCheck: [
      { q: "What triggers Gatekeeper when a downloaded app is opened for the first time?", a: "The com.apple.quarantine extended attribute attached to the downloaded file." },
      { q: "How does XProtect stay up to date against new known malware?", a: "Apple silently pushes YARA signature updates in the background, independent of major macOS updates or restarts." },
      { q: "Does notarization verify an app's visual design and App Store guidelines?", a: "No — that's Mac App Store review. Notarization is an automated malware/security scan for Developer ID apps." }
    ]
  },

  {
    chapter: 2,
    level: "intermediate",
    title: "SIP, SSV, Hardened Runtime & App Sandbox",
    body: `
      <p>Even if malicious code or a compromised admin account runs on a Mac, macOS isolates the operating system and apps from each other using kernel-enforced boundaries.</p>

      <h4>System Integrity Protection (SIP)</h4>
      <p>Restricts even the <strong><code>root</code> user</strong> from modifying protected system files, directories, and processes. Protected paths include:</p>
      <ul>
        <li><code>/System</code>, <code>/usr</code> (except <code>/usr/local</code>), <code>/bin</code>, <code>/sbin</code>, <code>/var</code> (select paths), and pre-installed Apple apps in <code>/Applications</code>.</li>
        <li>SIP can only be modified by booting into <strong>macOS Recovery</strong> and running <code>csrutil disable</code> (never recommended on production endpoints!).</li>
      </ul>

      <h4>Signed System Volume (SSV)</h4>
      <p>Introduced in macOS Big Sur: the OS lives on a separate, <strong>read-only, cryptographically sealed APFS snapshot</strong>. Every file is verified using a Merkle tree of hashes at boot and runtime. If tampering occurs, the Mac refuses to boot that volume.</p>

      <h4>App Sandbox</h4>
      <p>Limits an app's access to system resources, network sockets, hardware, and other apps' files. If a sandboxed app is exploited, the <strong>blast radius is contained</strong> because it only has the entitlements it requested (mandatory for Mac App Store apps).</p>

      <h4>Hardened Runtime</h4>
      <p>Protects the integrity of a running app by blocking code injection, dynamic library (dylib) hijacking, memory tampering, and unauthorized debugging. <strong>Required for Apple notarization.</strong></p>

      <div class="worked-example">
        <strong>Blast Radius Comparison:</strong><br>
        • Stop <code>root</code> from modifying <code>/System</code> → <strong>SIP</strong><br>
        • Prevent any modification to OS volume with cryptographic sealing → <strong>SSV</strong><br>
        • Contain a compromised PDF viewer so it can't read SSH keys → <strong>App Sandbox</strong><br>
        • Prevent an attacker from injecting a rogue dylib into a running app → <strong>Hardened Runtime</strong>
      </div>
    `,
    tip: "Remember <code>/usr/local</code> is <strong>NOT</strong> protected by SIP — tools like Homebrew and Jamf binaries install there or in <code>/Library</code>. Also remember: SIP protects the OS even from <strong>root</strong>!",
    selfCheck: [
      { q: "Which user account can normally modify /System/Library while SIP is enabled?", a: "None — not even the root user can modify SIP-protected locations (only Apple-signed installers/updates)." },
      { q: "What is the main security benefit of the App Sandbox?", a: "Least privilege / containment — if an app is compromised, it can only access resources explicitly granted by its entitlements." },
      { q: "Which security feature prevents dylib injection and is required for notarization?", a: "Hardened Runtime." }
    ]
  },

  {
    chapter: 2,
    level: "advanced",
    title: "TCC, PPPC Profiles, System Extensions & Endpoint Security",
    body: `
      <p>Enterprise security tools like Jamf Protect interact deeply with macOS privacy permissions and modern Apple security frameworks. Expect scenario questions on these!</p>

      <h4>Transparency, Consent, and Control (TCC)</h4>
      <p>TCC asks users for explicit consent before an app accesses sensitive resources: <strong>Camera, Microphone, Full Disk Access (FDA), Accessibility, Screen Recording, Contacts, Files &amp; Folders</strong>.</p>

      <h4>PPPC (Privacy Preferences Policy Control)</h4>
      <p>An <strong>MDM configuration profile payload</strong> that lets IT admins pre-approve or deny TCC permissions silently without annoying user prompts. Key rule:</p>
      <ul>
        <li>Requires the target app's <strong>Bundle Identifier</strong> (or path) AND its <strong>Code Requirement</strong> (includes Team ID).</li>
        <li><strong>What MDM CAN silently Allow:</strong> Full Disk Access (FDA), System Policy Desktop/Documents/Downloads, Accessibility, PostEvent, etc.</li>
        <li><strong>What MDM can ONLY Deny (NOT silently Allow):</strong> Camera, Microphone, and Screen Recording (though macOS allows standard users to approve or admins to use <em>AllowStandardUserToSetSystemService</em> for Screen Recording).</li>
      </ul>

      <h4>System Extensions &amp; Endpoint Security Framework (ESF)</h4>
      <ul>
        <li><strong>Legacy kernel extensions (kexts):</strong> Ran in kernel space—a bug could crash the entire OS (kernel panic) and required Reduced Security on Apple Silicon. Deprecated by Apple!</li>
        <li><strong>System Extensions:</strong> Run safely in <strong>user space</strong> (Endpoint Security, Network Extension, DriverKit). Managed via MDM without lowering Secure Boot.</li>
        <li><strong>Endpoint Security Framework (ESF):</strong> Apple's official API letting security products like Jamf Protect monitor and block process execution, file events, mounts, and authentication in real time.</li>
      </ul>

      <div class="worked-example">
        <strong>Why Jamf Protect Needs a PPPC Payload:</strong> Without an MDM-deployed <strong>Privacy Preferences Policy Control (PPPC)</strong> profile granting <em>Full Disk Access</em> (FDA) and approving its System Extension, Jamf Protect cannot inspect protected files or monitor endpoint telemetry silently.
      </div>
    `,
    tip: "Classic exam question: 'Which MDM payload manages TCC permissions like Full Disk Access?' → <strong>PPPC (Privacy Preferences Policy Control)</strong>. And remember: MDM can <em>Deny</em> camera/mic, NOT silently <em>Allow</em> them!",
    selfCheck: [
      { q: "Which MDM payload pre-approves Full Disk Access for Jamf Protect?", a: "Privacy Preferences Policy Control (PPPC)." },
      { q: "Can an MDM PPPC profile silently ALLOW an app to access the Mac's camera or microphone?", a: "No — for user privacy, MDM can only DENY Camera/Microphone access; users must explicitly grant consent." },
      { q: "Why did Apple replace kernel extensions (kexts) with System Extensions?", a: "Stability and security — System Extensions run in isolated user space so crashes don't panic the kernel, and they don't require Reduced Security." }
    ]
  },

  {
    chapter: 2,
    level: "intermediate",
    title: "macOS Hardening Basics, Library Validation & Gatekeeper Gaps",
    body: `
      <p>Built-in OS hardening shrinks the attack surface before malware or thieves even get a chance.</p>

      <h4>Core Built-In macOS Hardening Settings</h4>
      <table class="guide-table">
        <tr><th>Setting</th><th>What It Protects Against</th></tr>
        <tr><td><strong>Application Layer Firewall (ALF)</strong></td><td>Blocks unwanted <em>incoming</em> network connections per signed app on untrusted networks.</td></tr>
        <tr><td><strong>Automatic Login: OFF</strong></td><td>Prevents a stolen/rebooted Mac from logging straight into the desktop without authentication.</td></tr>
        <tr><td><strong>Short Screen Lock Timeout</strong></td><td>Protects an <em>already unlocked/logged-in</em> unattended Mac (where FileVault &amp; Boot ROM have already passed!).</td></tr>
        <tr><td><strong>Remote Login (SSH): OFF</strong></td><td>Closes an unused remote shell entry point for brute-force or lateral movement.</td></tr>
        <tr><td><strong>File Sharing / Screen Sharing: OFF</strong></td><td>Reduces unnecessary network exposure (least functionality).</td></tr>
      </table>

      <h4>Library Validation (Hardened Runtime)</h4>
      <p>Under <strong>Hardened Runtime</strong>, <strong>Library Validation</strong> ensures a running app loads only dynamic libraries (<code>.dylib</code>) signed by Apple or the <em>same developer Team ID</em>—stopping rogue dylib hijacking/injection.</p>

      <h4>Real-World Gatekeeper Gap: <code>curl</code> &amp; MDM</h4>
      <ul>
        <li><strong>Browser / Mail / AirDrop downloads:</strong> Automatically attach <code>com.apple.quarantine</code> → triggers Gatekeeper on first launch.</li>
        <li><strong><code>curl</code> / Terminal downloads:</strong> Do <em>NOT</em> attach <code>com.apple.quarantine</code> by default! That's why attackers trick users into pasting <code>curl ... | sh</code> commands—and why <strong>Jamf Protect behavioral Analytics</strong> are essential.</li>
        <li><strong>MDM package pushes (Jamf Pro):</strong> Normally lack quarantine too (trusted admin installs)—which is why securing MDM admin accounts matters.</li>
      </ul>
    `,
    tip: "Match the control to the moment: <strong>Laptop powered off/stolen</strong> = FileVault. <strong>Laptop unlocked/unattended at café</strong> = Screen Lock. <strong>Downloaded via <code>curl</code></strong> = skips Gatekeeper → caught by Jamf Protect Analytics!",
    selfCheck: [
      { q: "What does the macOS Application Layer Firewall (ALF) filter?", a: "Unwanted incoming network connections on a per-application basis (not outbound web phishing)." },
      { q: "Why doesn't a file downloaded with curl show a Gatekeeper warning?", a: "Terminal/curl do not attach the com.apple.quarantine extended attribute by default, so Gatekeeper isn't triggered." },
      { q: "What does Library Validation under Hardened Runtime prevent?", a: "Loading unsigned dynamic libraries or libraries signed by a mismatched developer Team ID (blocking dylib hijacking)." }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 3: SECURITY STANDARDS, COMPLIANCE & FRAMEWORKS
  // ═══════════════════════════════════════════════════════
  {
    chapter: 3,
    level: "beginner",
    title: "Foundational Security Principles",
    body: `
      <p>Jamf 170 tests core cybersecurity principles in Apple-device scenarios. Know these definitions cold:</p>

      <table class="guide-table">
        <tr><th>Principle</th><th>Meaning</th><th>Apple / Jamf Example</th></tr>
        <tr><td><strong>Confidentiality</strong></td><td>Only authorized people can read data</td><td>FileVault, TLS, Data Protection</td></tr>
        <tr><td><strong>Integrity</strong></td><td>Data/OS has not been tampered with</td><td>SSV, Code Signing, Notarization, SIP</td></tr>
        <tr><td><strong>Availability</strong></td><td>Systems/data are usable when needed</td><td>Backups, escrow PRKs, stable System Extensions</td></tr>
        <tr><td><strong>Least Privilege</strong></td><td>Users &amp; processes get only the minimum access needed</td><td>Standard user accounts (not admin), App Sandbox</td></tr>
        <tr><td><strong>Defense in Depth</strong></td><td>Multiple layered controls so one failure doesn't expose the system</td><td>Gatekeeper + XProtect + SIP + Jamf Protect + Jamf Trust</td></tr>
        <tr><td><strong>Zero Trust</strong></td><td>Never trust implicitly; continuously verify identity &amp; device posture</td><td>Jamf ZTNA checking user IdP + device risk before app access</td></tr>
        <tr><td><strong>Shared Responsibility</strong></td><td>Vendor secures platform/cloud; org configures policies &amp; users</td><td>Apple builds SIP/FileVault; IT deploys MDM &amp; Jamf Protect</td></tr>
      </table>

      <div class="worked-example">
        <strong>Scenario:</strong> "An admin removes local administrator rights from everyday staff and runs Jamf Protect plus FileVault plus Jamf Trust content filtering."<br>
        Removing admin rights = <strong>Least Privilege</strong>. Layering all three security tools = <strong>Defense in Depth</strong>.
      </div>
    `,
    tip: "Defense in depth = <strong>layers</strong>. Least privilege = <strong>minimum access needed</strong>. CIA triad = Confidentiality (secrecy), Integrity (no tampering), Availability (uptime/access).",
    selfCheck: [
      { q: "Which pillar of the CIA triad does Signed System Volume (SSV) primarily enforce?", a: "Integrity — cryptographic hashes prove OS files have not been modified." },
      { q: "Giving a marketing employee a Standard account instead of an Administrator account illustrates which principle?", a: "Principle of Least Privilege." },
      { q: "Combining FileVault, Gatekeeper, Jamf Protect, and Jamf Security Cloud is an example of what?", a: "Defense in Depth — layered security controls." }
    ]
  },

  {
    chapter: 3,
    level: "intermediate",
    title: "CIS Benchmarks, NIST & the mSCP Engine",
    body: `
      <p>Organizations rarely invent macOS security checklists from scratch—they adopt recognized industry <strong>benchmarks and compliance frameworks</strong>.</p>

      <h4>CIS Benchmarks (Center for Internet Security)</h4>
      <p>Consensus-based configuration guidelines with two profile levels:</p>
      <ul>
        <li><strong>Level 1:</strong> Practical, foundational security controls that provide clear security benefit <em>without</em> noticeably hurting user productivity (e.g., enable FileVault, enable Firewall, enforce auto-lock).</li>
        <li><strong>Level 2:</strong> Stricter "defense-in-depth" controls intended for high-security/regulated environments—<em>may reduce functionality or usability</em> (e.g., disable AirDrop, disable Bluetooth/camera, strict audit logging).</li>
      </ul>

      <h4>Common Compliance Standards</h4>
      <ul>
        <li><strong>NIST SP 800-53 / 800-171:</strong> U.S. federal security control catalogs.</li>
        <li><strong>CIS Controls / Benchmarks:</strong> Actionable hardening checklists for macOS versions.</li>
        <li><strong>DISA STIG:</strong> U.S. Department of Defense strict technical implementation guides.</li>
        <li><strong>ISO 27001 / SOC 2 / HIPAA / PCI DSS:</strong> Industry/regulatory audits that require proof of endpoint compliance.</li>
      </ul>

      <h4>macOS Security Compliance Project (mSCP)</h4>
      <p>An open-source collaboration (NIST, NASA, DISA, Jamf contributors) that gives admins a programmable framework to:</p>
      <ul>
        <li>Select a baseline (e.g., <code>cis_lvl1</code>, <code>nist_800-53</code>, <code>stig</code>) tailored to a specific macOS version.</li>
        <li><strong>Customize / tailor</strong> individual rules to fit the organization's needs (e.g., exempting a rule that breaks a business app).</li>
        <li><strong>Generate outputs automatically:</strong> configuration profiles (<code>.mobileconfig</code>), audit/remediation scripts, and compliance guidance/reports mapped to standards.</li>
      </ul>

      <div class="worked-example">
        <strong>Exam Trap:</strong> What does mSCP NOT do? It does <strong>NOT</strong> replace an MDM server (you still deploy generated profiles/scripts using Jamf Pro!) and it does <strong>NOT</strong> scan websites for phishing.
      </div>
    `,
    tip: "<strong>CIS Level 1</strong> = minimal usability impact (good baseline for most companies). <strong>CIS Level 2</strong> = high security, possible productivity trade-offs. <strong>mSCP</strong> = generates baselines, scripts, and MDM profiles mapped to NIST/CIS/STIG.",
    selfCheck: [
      { q: "Which CIS Benchmark level is recommended for most standard enterprises with minimal impact on productivity?", a: "CIS Level 1." },
      { q: "What are the main outputs generated by the macOS Security Compliance Project (mSCP)?", a: "Tailored baselines, audit/remediation scripts, compliance guidance, and MDM configuration profiles mapped to standards like CIS, NIST 800-53, and STIG." },
      { q: "Does mSCP replace Jamf Pro (MDM)?", a: "No — mSCP generates the profiles and scripts; an MDM like Jamf Pro deploys and enforces them." }
    ]
  },

  {
    chapter: 3,
    level: "advanced",
    title: "Device Compliance, Insights, Auditing & Remediation",
    body: `
      <p>Compliance isn't a one-time setup—it's a continuous cycle: <strong>Baseline → Audit → Report → Remediate → Re-audit</strong>.</p>

      <h4>Jamf Protect Insights (Compliance Monitoring)</h4>
      <p>Inside the Jamf Protect portal, <strong>Insights</strong> evaluates macOS devices against CIS Benchmark checks (and other compliance checks like FileVault status, Firewall enabled, Gatekeeper enabled, SIP enabled, XProtect version, Remote Login off, Auto-login off).</p>
      <ul>
        <li>Shows each device as <strong>Compliant</strong> or <strong>Non-compliant</strong> per check.</li>
        <li>Can be toggled on/off inside a Jamf Protect <strong>Plan</strong>.</li>
        <li><strong>Read-only auditing by default!</strong> Insights <em>reports</em> non-compliance—it does not automatically change the Mac's setting unless paired with MDM configuration profiles or remediation scripts.</li>
      </ul>

      <h4>Audit vs. Enforcement (Remediation)</h4>
      <table class="guide-table">
        <tr><th>Approach</th><th>What It Does</th><th>Example Tool</th></tr>
        <tr><td><strong>Audit / Monitor</strong></td><td>Checks device state and reports pass/fail without altering settings</td><td>Jamf Protect Insights, mSCP audit script</td></tr>
        <tr><td><strong>Enforce / Remediate</strong></td><td>Actively applies or fixes settings to match baseline</td><td>Jamf Pro Configuration Profiles, mSCP remediation script</td></tr>
      </table>

      <h4>Balancing Security &amp; Usability (Exceptions)</h4>
      <p>If an engineering team needs a tool that breaks a CIS Level 2 check, best practice is to document a <strong>risk exception</strong>, tailor the baseline/scope in a separate group, and apply compensating controls (like tighter Jamf Protect analytics)—never turn off security across the entire company!</p>

      <div class="worked-example">
        <strong>Scenario:</strong> "Jamf Protect Insights flags 40 Macs as non-compliant because macOS Application Firewall is disabled. What should the admin do next?"<br>
        Deploy a <strong>Jamf Pro Configuration Profile</strong> (or remediation script) scoped to those Macs to enable the firewall, then wait for the next Insights check-in to confirm compliance.
      </div>
    `,
    tip: "Key Jamf 170 distinction: <strong>Jamf Protect Insights</strong> = visibility/reporting (pass/fail). <strong>Jamf Pro / MDM</strong> = enforcement/remediation (fixing the setting). Also check whether an action is reversible before applying CIS Level 2 checks!",
    selfCheck: [
      { q: "Does Jamf Protect Insights automatically fix a non-compliant setting like a disabled Firewall?", a: "No — Insights only audits and reports compliance status. Remediation requires MDM profiles or scripts (e.g., via Jamf Pro)." },
      { q: "Why should admins scope tailored compliance baselines instead of disabling security globally?", a: "To maintain strong security across unaffected devices while documenting approved exceptions for specific teams." },
      { q: "What is the continuous compliance lifecycle?", a: "Define baseline → Audit devices → Report findings → Remediate failures → Re-audit continuously." }
    ]
  },

  {
    chapter: 3,
    level: "intermediate",
    title: "Real-World Compliance Pitfalls: Drift, Obscurity & Alert Fatigue",
    body: `
      <p>Hard and Very Hard exam scenarios love testing operational security wisdom—spot these exact concepts:</p>

      <ul>
        <li><strong>Configuration Drift:</strong> When a previously compliant Mac slips out of compliance (e.g., an admin manually turns off the Firewall). <em>Fix:</em> Lock settings via MDM configuration profiles AND detect drift continuously with Jamf Protect Insights.</li>
        <li><strong>Security Through Obscurity:</strong> Relying on secrecy (e.g., hiding an unauthenticated portal on a weird URL) instead of real security controls. Rejected by NIST &amp; CIS because once discovered, nothing stops an attacker!</li>
        <li><strong>Alert Fatigue:</strong> Analysts getting flooded by noisy, unactionable alerts and missing real attacks. <em>Fix:</em> Verify authorized scripts, tune rules narrowly by path/signing identity, and triage by severity/MITRE context—<strong>never disable an Analytic globally</strong>.</li>
        <li><strong>Baseline Context Matters:</strong> A raw "95% compliant" score is meaningless without stating <em>which baseline</em> (CIS L1 vs. L2), macOS version, and documented risk exceptions. Always match your <strong>mSCP branch</strong> to the exact macOS major release!</li>
        <li><strong>Compliance ≠ Detection:</strong> Passing 100% of CIS hardening checks does <em>not</em> replace active EDR (Threat Prevention + Analytics). You need both.</li>
      </ul>

      <h4>Framework Quick Map</h4>
      <table class="guide-table">
        <tr><th>Standard</th><th>Focus</th></tr>
        <tr><td><strong>CIS Level 1 / Level 2</strong></td><td>Actionable macOS hardening checklists (L1 practical; L2 strict)</td></tr>
        <tr><td><strong>NIST SP 800-53</strong></td><td>Comprehensive federal security &amp; privacy control catalog (mapped via mSCP <strong>YAML</strong> rules)</td></tr>
        <tr><td><strong>DISA STIG</strong></td><td>Strict U.S. defense technical implementation guides</td></tr>
        <tr><td><strong>SOC 2 / ISO 27001</strong></td><td>Enterprise security audits needing controls + continuous log evidence</td></tr>
      </table>
    `,
    tip: "Three classic wrong answers to reject: (1) Hiding things as security (<strong>obscurity</strong>), (2) Turning off a noisy Analytic globally instead of narrow tuning (<strong>alert fatigue</strong>), and (3) Treating CIS compliance alone as a substitute for patching or EDR.",
    selfCheck: [
      { q: "How do you prevent AND detect configuration drift on corporate Macs?", a: "Prevent drift with enforced MDM configuration profiles; detect drift continuously with Jamf Protect Insights." },
      { q: "Why should mSCP baselines be regenerated when upgrading to a new macOS major version?", a: "New macOS releases add, rename, or deprecate security settings and benchmark rules—each OS version uses its own mSCP branch." },
      { q: "Why is 'security through obscurity' discouraged by NIST and CIS?", a: "Hiding a resource provides zero real protection once discovered—real controls require authentication, encryption, and least privilege." }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 4: MITRE ATT&CK® MATRIX FOR macOS
  // ═══════════════════════════════════════════════════════
  {
    chapter: 4,
    level: "beginner",
    title: "Understanding MITRE ATT&CK® — Tactics, Techniques & Procedures",
    body: `
      <p>The <strong>MITRE ATT&CK® framework</strong> is a globally accessible knowledge base of real-world adversary behavior. Jamf Protect maps its detections (Analytics) directly to MITRE ATT&CK for <strong>macOS</strong>.</p>

      <h4>The Core Hierarchy (TTPs)</h4>
      <table class="guide-table">
        <tr><th>Term</th><th>Question It Answers</th><th>Example (macOS)</th></tr>
        <tr><td><strong>Tactic</strong> (Column)</td><td><em>WHY</em> is the attacker doing this? (The goal)</td><td>Persistence, Defense Evasion, Credential Access</td></tr>
        <tr><td><strong>Technique</strong> (Cell)</td><td><em>HOW</em> is the attacker achieving the goal?</td><td>Launch Agent (T1543.001), Keychain Dumping</td></tr>
        <tr><td><strong>Sub-technique</strong></td><td>More specific variation of a technique</td><td><code>T1543.001</code> = Launch Agent (under <code>T1543</code> Create or Modify System Process)</td></tr>
        <tr><td><strong>Procedure</strong></td><td>Exact command, script, or malware implementation used by a threat actor</td><td>Specific malware dropping <code>~/Library/LaunchAgents/com.evil.plist</code></td></tr>
      </table>

      <h4>Key Enterprise Matrix Tactics (Attack Lifecycle Flow)</h4>
      <p>Reconnaissance → Resource Development → <strong>Initial Access</strong> → <strong>Execution</strong> → <strong>Persistence</strong> → <strong>Privilege Escalation</strong> → <strong>Defense Evasion</strong> → <strong>Credential Access</strong> → <strong>Discovery</strong> → <strong>Lateral Movement</strong> → <strong>Collection</strong> → <strong>Command and Control (C2)</strong> → <strong>Exfiltration</strong> → <strong>Impact</strong></p>

      <div class="worked-example">
        <strong>Exam Tip:</strong> Remember <strong>Tactic = WHY (goal)</strong>, <strong>Technique = HOW (method)</strong>, <strong>Procedure = exact steps/tool</strong>. Don't swap them!
      </div>
    `,
    tip: "MITRE ATT&CK is <strong>NOT</strong> a compliance checklist like CIS Benchmarks! CIS tells you <em>how to harden</em> a device; MITRE ATT&CK catalogs <em>how attackers behave</em> so you can detect and hunt threats.",
    selfCheck: [
      { q: "In MITRE ATT&CK, what is the difference between a Tactic and a Technique?", a: "A Tactic is the attacker's goal (WHY); a Technique is the method used to achieve that goal (HOW)." },
      { q: "How does MITRE ATT&CK differ from CIS Benchmarks?", a: "CIS Benchmarks define secure configuration baselines (hardening/compliance); MITRE ATT&CK catalogs adversary behaviors (TTPs) for detection and defense." },
      { q: "What does a Technique ID like T1543.001 represent?", a: "A Technique (T1543) with a more specific Sub-technique (.001) — specifically macOS Launch Agent persistence." }
    ]
  },

  {
    chapter: 4,
    level: "intermediate",
    title: "Common macOS Tactics & Real-World Techniques",
    body: `
      <p>On macOS, attackers favor specific living-off-the-land techniques. Recognizing these helps you answer scenario questions on the Jamf 170 exam:</p>

      <table class="guide-table">
        <tr><th>MITRE Tactic</th><th>Common macOS Technique</th><th>What It Looks Like</th></tr>
        <tr><td><strong>Initial Access</strong></td><td>Phishing / Drive-by Download</td><td>Fake browser updater DMG, malicious Office macro</td></tr>
        <tr><td><strong>Execution</strong></td><td>Command &amp; Scripting Interpreter</td><td><code>osascript</code> (AppleScript), <code>bash</code>/<code>zsh</code>, Python scripts</td></tr>
        <tr><td><strong>Persistence</strong></td><td>Launch Agent / Launch Daemon / Login Item</td><td>Plist dropped in <code>~/Library/LaunchAgents</code> or <code>/Library/LaunchDaemons</code></td></tr>
        <tr><td><strong>Privilege Escalation</strong></td><td>Sudo / Abuse Elevation Control</td><td>Prompting fake password dialog, exploiting misconfigured sudo</td></tr>
        <tr><td><strong>Defense Evasion</strong></td><td>Gatekeeper Bypass / Clear History / Impair Defenses</td><td><code>xattr -d com.apple.quarantine</code>, disabling XProtect/logging</td></tr>
        <tr><td><strong>Credential Access</strong></td><td>Keychain / OS Credential Dumping</td><td>Running <code>security dump-keychain</code> or reading browser credential DBs</td></tr>
        <tr><td><strong>Discovery</strong></td><td>System/File/Account Discovery</td><td><code>whoami</code>, <code>sw_vers</code>, scanning files for crypto wallets</td></tr>
        <tr><td><strong>Command &amp; Control (C2)</strong></td><td>Application Layer Protocol</td><td>Malware beaconing out over HTTPS/DNS to attacker server</td></tr>
        <tr><td><strong>Exfiltration</strong></td><td>Archive &amp; Exfil Over Web Service</td><td>Zipping sensitive docs and uploading via <code>curl</code></td></tr>
        <tr><td><strong>Impact</strong></td><td>Data Encrypted for Impact</td><td>Ransomware encrypting user documents</td></tr>
      </table>

      <div class="worked-example">
        <strong>Example Scenario:</strong> An alert shows a newly downloaded script running <code>xattr -dr com.apple.quarantine /Applications/Updater.app</code>.<br>
        <strong>MITRE Tactic:</strong> <strong>Defense Evasion</strong> (bypassing Gatekeeper checks!).
      </div>
    `,
    tip: "Three high-yield macOS clues: <code>LaunchAgents/LaunchDaemons</code> = <strong>Persistence</strong>. <code>xattr -d com.apple.quarantine</code> = <strong>Defense Evasion</strong> (Gatekeeper bypass). <code>security dump-keychain</code> = <strong>Credential Access</strong>.",
    selfCheck: [
      { q: "Dropping a .plist file into ~/Library/LaunchAgents maps to which MITRE tactic?", a: "Persistence (ensuring malware re-runs on login)." },
      { q: "Removing the com.apple.quarantine attribute with xattr maps to which tactic?", a: "Defense Evasion (subverting Gatekeeper checks)." },
      { q: "A compromised Mac sending periodic check-ins to an attacker-controlled domain maps to which tactic?", a: "Command and Control (C2)." }
    ]
  },

  {
    chapter: 4,
    level: "advanced",
    title: "Mapping Jamf Protect Analytics to MITRE ATT&CK",
    body: `
      <p>Every built-in Jamf-managed <strong>Analytic</strong> in Jamf Protect includes metadata linking it to one or more MITRE ATT&CK <strong>tactics, techniques, and severity levels</strong>. This lets SOC teams prioritize alerts quickly.</p>

      <h4>How Analysts Use the Mapping</h4>
      <ol>
        <li><strong>Detection Coverage Gap Analysis:</strong> Compare enabled Analytics in your Plan against the MITRE macOS Matrix to see which tactics (e.g., Credential Access, Persistence) are covered.</li>
        <li><strong>Alert Context &amp; Triage:</strong> When an alert fires (e.g., <em>"Keychain Access by Unexpected Process"</em>), the portal displays the mapped MITRE tactic/technique, parent process chain, user, timestamp, and file path.</li>
        <li><strong>Correlating Multi-Stage Attacks:</strong> Seeing <em>Execution</em> → <em>Persistence</em> → <em>Defense Evasion</em> → <em>C2</em> on the same Mac within 5 minutes indicates an active intrusion rather than a lone false positive!</li>
      </ol>

      <h4>False Positives vs. True Positives</h4>
      <ul>
        <li><strong>True Positive:</strong> Genuinely malicious/unauthorized activity matching the alert.</li>
        <li><strong>False Positive:</strong> Legitimate software triggering a rule (e.g., an IT admin script editing a LaunchDaemon). <em>Don't blindly disable the whole Analytic—tune or investigate context first!</em></li>
        <li><strong>Severity Levels:</strong> Jamf Protect labels alerts as <strong>Low, Medium, High</strong> (plus Informational) to help triage.</li>
      </ul>

      <div class="worked-example">
        <strong>Best Practice Scenario:</strong> An Analytic titled "Launch Daemon Created" fires when IT deploys a new approved enterprise tool via Jamf Pro. This is a <strong>benign true/false positive</strong> (expected authorized change). Document/verify the signing identity rather than turning off Launch Daemon detection globally!
      </div>
    `,
    tip: "On Jamf 170, when asked how to reduce noise from a legitimate developer tool triggering an Analytic: <strong>verify it's authorized and use narrow exceptions/tuning</strong>—never disable the entire Analytic for all Macs.",
    selfCheck: [
      { q: "Why does seeing alerts across multiple MITRE tactics on the same Mac raise urgency?", a: "It suggests a multi-stage active attack chain (e.g., Execution → Persistence → Exfiltration) rather than an isolated benign event." },
      { q: "What is the best first step when a Jamf Protect Analytic fires on an unknown binary?", a: "Triage the alert details (process tree, code signature/Team ID, file path, user, timestamp) before deciding to remediate or ignore." },
      { q: "Should you disable a high-value Analytic globally if one approved admin tool triggers it?", a: "No — keep detection active and apply a targeted exception/tuning after verifying the tool is legitimate." }
    ]
  },

  {
    chapter: 4,
    level: "advanced",
    title: "Full macOS Attack Chain IDs, LOLBins & Evasion Clues",
    body: `
      <p>Learn these exact macOS clues so you can map any scenario question to the right MITRE ATT&amp;CK® tactic in seconds:</p>

      <table class="guide-table">
        <tr><th>Tactic</th><th>Exact Clue / macOS Example</th></tr>
        <tr><td><strong>Reconnaissance</strong></td><td>Gathering info about the target organization/users <em>before</em> attack</td></tr>
        <tr><td><strong>Resource Development</strong></td><td>Registering a lookalike domain (e.g., <code>compnay-sso.com</code>) or buying infra <em>before</em> phishing</td></tr>
        <tr><td><strong>Initial Access</strong></td><td>Spearphishing email, fake browser updater DMG, drive-by link</td></tr>
        <tr><td><strong>Execution</strong></td><td>Running scripts via <code>osascript</code>, <code>bash</code>/<code>zsh</code>, or Python</td></tr>
        <tr><td><strong>Persistence (<code>TA0003</code>)</strong></td><td><code>T1543.001</code> <strong>Launch Agent</strong> (<code>~/Library/LaunchAgents</code>, user login) · <code>T1543.004</code> <strong>Launch Daemon</strong> (<code>/Library/LaunchDaemons</code>, boot/root) · <code>T1053</code> Scheduled Task/cron</td></tr>
        <tr><td><strong>Privilege Escalation</strong></td><td><code>T1548</code> Abuse Elevation Control Mechanism (sudo / fake admin prompt)</td></tr>
        <tr><td><strong>Defense Evasion (<code>TA0005</code>)</strong></td><td><code>xattr -d com.apple.quarantine</code> · hidden dotfiles (<code>/tmp/.update</code>) · <strong>Indicator Removal</strong> (<code>history -c</code>) · <strong>Sandbox/VM Evasion</strong> (<code>ioreg</code>/<code>system_profiler</code>) · <code>T1574</code> Hijack Execution Flow (<code>DYLD_INSERT_LIBRARIES</code>)</td></tr>
        <tr><td><strong>Credential Access (<code>TA0006</code>)</strong></td><td><code>security dump-keychain</code> · <code>security find-generic-password</code> · fake <code>osascript</code> password dialog</td></tr>
        <tr><td><strong>Discovery</strong></td><td><code>whoami</code>, <code>sw_vers</code>, enumerating local files/accounts</td></tr>
        <tr><td><strong>Lateral Movement</strong></td><td>Pivoting from one compromised Mac to an internal server/host</td></tr>
        <tr><td><strong>Collection</strong></td><td>Staging files, Chrome cookies, or crypto wallets <em>locally</em></td></tr>
        <tr><td><strong>Command &amp; Control (C2)</strong></td><td>Periodic outbound beacon (e.g., every 60s) to attacker IP/domain</td></tr>
        <tr><td><strong>Exfiltration</strong></td><td>Uploading staged archives out of the network (e.g., via <code>curl</code>)</td></tr>
        <tr><td><strong>Impact</strong></td><td>Ransomware encrypting user files or wiping data</td></tr>
      </table>

      <div class="worked-example">
        <strong>LOLBins (Living-off-the-Land Binaries):</strong> Attackers abuse built-in Apple utilities like <code>osascript</code>, <code>curl</code>, <code>security</code>, and <code>xattr</code> because they are Apple-signed and invisible to basic signature scans. <strong>Behavioral Jamf Protect Analytics catch them!</strong>
      </div>
    `,
    tip: "Fast distinction: <strong>Launch Agent = <code>T1543.001</code></strong> (user login). <strong>Launch Daemon = <code>T1543.004</code></strong> (system boot, often root). <strong>Staging locally = Collection</strong>; <strong>sending out = Exfiltration</strong>.",
    selfCheck: [
      { q: "Registering a lookalike phishing domain BEFORE emailing employees maps to which tactic?", a: "Resource Development." },
      { q: "Clearing shell history (history -c) after running commands maps to which tactic?", a: "Defense Evasion (Indicator Removal)." },
      { q: "What is the difference between T1543.001 and T1543.004 on macOS?", a: "T1543.001 = Launch Agent (runs per user login); T1543.004 = Launch Daemon (runs system-wide at boot, often as root)." }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 5: macOS SECURITY PORTAL (JAMF PROTECT) — ARCHITECTURE & DEPLOYMENT
  // ═══════════════════════════════════════════════════════
  {
    chapter: 5,
    level: "beginner",
    title: "Navigating the macOS Security Portal (Jamf Protect)",
    body: `
      <p>The <strong>macOS Security Portal</strong> (Jamf Protect console) is the cloud web interface used to configure, monitor, and investigate macOS endpoint security.</p>

      <h4>Core Navigation Pages</h4>
      <table class="guide-table">
        <tr><th>Portal Section</th><th>Primary Purpose</th></tr>
        <tr><td><strong>Overview / Dashboard</strong></td><td>High-level security posture: total computers, active alerts, recent threats, compliance summary</td></tr>
        <tr><td><strong>Computers</strong></td><td>Inventory of enrolled Macs with check-in status, OS version, assigned Plan, agent version, Insights score, and quick links to each Mac's alerts</td></tr>
        <tr><td><strong>Alerts</strong></td><td>Detections triggered by Analytics or Threat Prevention; filter by severity, status, computer, or MITRE tactic; mark resolved/update status</td></tr>
        <tr><td><strong>Insights</strong></td><td>Compliance check results (e.g., CIS Benchmarks) showing pass/fail percentages across the fleet</td></tr>
        <tr><td><strong>Plans</strong></td><td>Security policies deployed to Macs bundling Analytics, Threat Prevention, Insights, Actions, Telemetry, and Unified Logging</td></tr>
        <tr><td><strong>Analytics</strong></td><td>Built-in (Jamf-managed) and custom detection rules using NSPredicate syntax, mapped to MITRE ATT&amp;CK</td></tr>
        <tr><td><strong>Prevent Lists</strong></td><td>Custom blocklists (Team ID, CDHash, Signing ID, SHA1/SHA256) to block specific apps/binaries</td></tr>
        <tr><td><strong>Actions</strong></td><td>Data-handling configs defining where alerts, telemetry, and unified logs are sent (Jamf Protect Cloud, SIEM, S3, Sentinel, etc.)</td></tr>
        <tr><td><strong>Telemetry &amp; Unified Logs</strong></td><td>Rules controlling which system events and macOS unified log streams are collected</td></tr>
        <tr><td><strong>Administrative / Users</strong></td><td>RBAC, API clients, identity provider/SSO setup, and global settings</td></tr>
      </table>

      <div class="worked-example">
        <strong>Quick Mental Map:</strong> Want to check <em>if a Mac is checking in</em>? → <strong>Computers</strong>. Want to see <em>what triggered</em>? → <strong>Alerts</strong>. Want to see <em>CIS pass/fail</em>? → <strong>Insights</strong>. Want to change <em>what rules apply</em>? → <strong>Plans</strong>.
      </div>
    `,
    tip: "Jamf Protect focuses specifically on <strong>macOS endpoint security</strong> (alerts, analytics, prevent lists, telemetry, Insights). For <strong>iOS/iPadOS/Android/network filtering/Jamf Trust</strong>, switch to the <strong>Jamf Security Cloud</strong> portal!",
    selfCheck: [
      { q: "Where in the macOS Security portal do you check which Plan is assigned to a specific Mac and when it last checked in?", a: "The Computers page." },
      { q: "Which section shows pass/fail results for CIS compliance checks?", a: "Insights." },
      { q: "Where do you manage where alerts and telemetry data are forwarded?", a: "Actions (Action Configurations)." }
    ]
  },

  {
    chapter: 5,
    level: "intermediate",
    title: "Plans, Deployment & MDM Prerequisites",
    body: `
      <p>Deploying Jamf Protect to macOS endpoints requires <strong>two things</strong> working together: the <strong>Jamf Protect agent installer package</strong> and the required <strong>MDM Configuration Profiles</strong> (typically distributed via Jamf Pro).</p>

      <h4>The Deployment Checklist (via Jamf Pro / MDM)</h4>
      <ol>
        <li><strong>Create a Plan</strong> in Jamf Protect (select Action config, Analytics sets, Threat Prevention mode, Insights, Telemetry, Unified Logging).</li>
        <li><strong>Download the Jamf Protect configuration profile</strong> (contains the Plan hash/enrollment token connecting the agent to your tenant).</li>
        <li><strong>Deploy required macOS privacy/security payloads via MDM:</strong>
          <ul>
            <li><strong>PPPC (Privacy Preferences Policy Control):</strong> Grants <em>Full Disk Access (FDA)</em> to the Jamf Protect agent and Endpoint Security system extension.</li>
            <li><strong>System Extensions:</strong> Silently approves Jamf Protect's Endpoint Security / Network system extension (Team ID <code>483DWKW443</code>).</li>
            <li><strong>Notifications (optional):</strong> Allows user notifications for blocked threats.</li>
            <li><strong>Web Content Filter (if using Jamf Protect Network Threat Prevention):</strong> Pre-approves the filter extension.</li>
          </ul>
        </li>
        <li><strong>Deploy the Jamf Protect installer package</strong> (<code>.pkg</code>) — on Apple Silicon/macOS 11+, no Reduced Security is needed!</li>
      </ol>

      <h4>What Is a Jamf Protect Plan?</h4>
      <p>Think of a <strong>Plan</strong> as the master bundle assigned to a group of Macs. Different groups (e.g., <em>Executives</em> vs. <em>Developers</em> vs. <em>Testing</em>) can each receive a different Plan.</p>
      <ul>
        <li><strong>Analytic Sets</strong> (which detection rules run)</li>
        <li><strong>Threat Prevention</strong> (Block &amp; Report vs. Report Only)</li>
        <li><strong>Action Configuration</strong> (where data goes)</li>
        <li><strong>Insights</strong> (enabled compliance checks)</li>
        <li><strong>Telemetry &amp; Unified Logging</strong> (data collection level)</li>
        <li><strong>Communications Protocol</strong> (e.g., WebSocket / MQTT for fast updates)</li>
      </ul>
    `,
    tip: "Remember: <strong>Install profiles BEFORE or WITH the package</strong> so the Jamf Protect agent doesn't prompt users for Full Disk Access or System Extension approval!",
    selfCheck: [
      { q: "Which two macOS MDM payloads prevent end-user approval prompts when deploying Jamf Protect?", a: "PPPC (granting Full Disk Access) and System Extensions (approving Jamf's Team ID)." },
      { q: "What links an installed Jamf Protect agent on a Mac to a specific policy bundle in your tenant?", a: "The Plan configuration profile (deployed via MDM)." },
      { q: "Can different groups of Macs (e.g., IT testing vs. Finance) receive different Jamf Protect Plans?", a: "Yes — you can create multiple Plans and scope them to different computer groups via MDM." }
    ]
  },

  {
    chapter: 5,
    level: "advanced",
    title: "Agent Architecture, Jamf Pro Integration & Troubleshooting",
    body: `
      <p>Troubleshooting Jamf Protect deployment and health is a classic Hard/Very Hard exam theme.</p>

      <h4>Jamf Pro + Jamf Protect Smart Group Integration</h4>
      <p>Jamf Protect can trigger <strong>Jamf Pro Extension Attributes</strong> / local receipt files (e.g., Smart Groups) whenever an Analytic or Threat Prevention event occurs—enabling <strong>automated remediation</strong>!</p>
      <div class="worked-example">
        <strong>Automated Quarantine Workflow:</strong><br>
        1. Jamf Protect detects high-severity threat on Mac.<br>
        2. Analytic triggers local <em>Jamf Pro Custom Trigger / Smart Group flag</em> (writing a tag file on disk).<br>
        3. Jamf Pro inventory update puts the Mac into a "High Threat" Smart Group.<br>
        4. Jamf Pro runs a policy scoped to that Smart Group (e.g., isolate network, rotate credentials, notify user/IT, run remediation script).
      </div>

      <h4>Common Deployment &amp; Health Issues</h4>
      <table class="guide-table">
        <tr><th>Symptom</th><th>Most Likely Cause</th><th>Fix</th></tr>
        <tr><td>Mac never appears in Computers</td><td>Plan profile missing, wrong tenant URL, or outbound port 443 blocked</td><td>Verify Plan <code>.mobileconfig</code> installed and HTTPS/443 allowed</td></tr>
        <tr><td>Mac shows in portal, zero alerts/telemetry</td><td>Missing PPPC (FDA) or unapproved System Extension</td><td>Push PPPC + System Extension MDM profiles; check <code>systemextensionsctl list</code></td></tr>
        <tr><td>Agent installed, Threat Prevention not blocking</td><td>Plan set to <em>Report Only</em> instead of <em>Block and Report</em></td><td>Switch Threat Prevention mode in the assigned Plan</td></tr>
        <tr><td>Old check-in timestamp</td><td>Mac offline, asleep, or agent stopped/outdated</td><td>Verify connectivity, check agent status with <code>protectctl info</code></td></tr>
      </table>

      <h4>Key Jamf Protect Local Diagnostic Tool</h4>
      <p><code>sudo protectctl info</code> — displays tenant URL, Plan hash/name, agent version, last check-in, connection status, and enabled features directly on the Mac.</p>
    `,
    tip: "<strong><code>protectctl info</code></strong> is your #1 local CLI check for Jamf Protect health! <strong>Jamf Protect</strong> detects + writes trigger tag → <strong>Jamf Pro</strong> enforces Smart Group remediation policies.",
    selfCheck: [
      { q: "Which command shows the Jamf Protect agent's Plan, version, and check-in status on a Mac?", a: "sudo protectctl info" },
      { q: "How do Jamf Protect and Jamf Pro work together for automated endpoint remediation?", a: "Jamf Protect detects the threat and writes a local trigger/flag; Jamf Pro picks it up into a Smart Group and executes remediation policies or isolates the device." },
      { q: "A Mac checks in to Jamf Protect, but no Endpoint Security events arrive. What is the first MDM profile to check?", a: "System Extensions approval and PPPC (Full Disk Access) profiles." }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 6: JAMF PROTECT — DETECTION, MITIGATION, PREVENT LISTS & DATA
  // ═══════════════════════════════════════════════════════
  {
    chapter: 6,
    level: "beginner",
    title: "Threat Prevention, Analytics & Generating Test Alerts",
    body: `
      <p>Jamf Protect gives you two complementary macOS detection engines: <strong>Threat Prevention</strong> (known bad binaries) and <strong>Analytics</strong> (suspicious behaviors).</p>

      <h4>Threat Prevention vs. Analytics</h4>
      <table class="guide-table">
        <tr><th>Feature</th><th>Threat Prevention</th><th>Analytics</th></tr>
        <tr><td><strong>Focus</strong></td><td>Known malware &amp; Prevent List items</td><td>Suspicious behaviors &amp; TTPs (even without malware file)</td></tr>
        <tr><td><strong>Engine</strong></td><td>Jamf threat intelligence database + signatures + Prevent Lists</td><td>Real-time macOS Endpoint Security rules (NSPredicate)</td></tr>
        <tr><td><strong>Action</strong></td><td><strong>Block &amp; Report</strong> (quarantines binary) OR <strong>Report Only</strong></td><td>Generates Alert (+ optional local notification, log, or Smart Group trigger)</td></tr>
        <tr><td><strong>Mapping</strong></td><td>Known malware families / IOCs</td><td>Mapped to MITRE ATT&amp;CK® Tactics &amp; Techniques</td></tr>
      </table>

      <h4>Generating Safe Test Alerts (Lab / Verification)</h4>
      <p>Never download real malware to test Jamf Protect! Instead, Jamf provides safe testing methods:</p>
      <ul>
        <li><strong>Jamf Protect EICAR / Test Files or Demo Triggers:</strong> Trigger a benign Threat Prevention or Analytic event (e.g., creating a test file/process matching a harmless test analytic, or running Jamf's official test alert command).</li>
        <li><strong>Why test?</strong> Confirms the full pipeline: Endpoint detection → User notification (if enabled) → Cloud portal alert visibility → Action/SIEM forwarding!</li>
        <li><strong>Always clean up:</strong> Resolve/dismiss test alerts afterward so SOC dashboards stay clean.</li>
      </ul>

      <div class="worked-example">
        <strong>Exam Scenario:</strong> "An admin creates a new Plan and wants to roll out Threat Prevention safely without disrupting users on day one."<br>
        Start in <strong>Report Only</strong> (audit/monitor) mode to spot unexpected hits, validate no business apps are flagged, then switch to <strong>Block and Report</strong>.
      </div>
    `,
    tip: "<strong>Report Only</strong> = logs/alerts without killing the process. <strong>Block and Report</strong> = actively stops execution, moves malware to quarantine, notifies user (if configured), and reports to portal.",
    selfCheck: [
      { q: "What is the key difference between Threat Prevention and Analytics?", a: "Threat Prevention blocks known malware/Prevent List hashes; Analytics detect suspicious behaviors and map them to MITRE ATT&CK." },
      { q: "Why should you roll out a new Threat Prevention config in 'Report Only' mode first?", a: "To audit for false positives or unexpected business-app impacts before enabling active blocking." },
      { q: "Should admins download real malware to test Jamf Protect alerts?", a: "No — always use safe benign test files/commands (like EICAR or Jamf's built-in test analytics)." }
    ]
  },

  {
    chapter: 6,
    level: "intermediate",
    title: "Prevent Lists & Alert Triage Workflows",
    body: `
      <p><strong>Prevent Lists</strong> let administrators explicitly block specific macOS applications, scripts, or binaries from executing—even if they aren't known malware.</p>

      <h4>The 4 Prevent List Identifier Types</h4>
      <table class="guide-table">
        <tr><th>Identifier Type</th><th>Scope</th><th>Best When...</th></tr>
        <tr><td><strong>Team ID</strong></td><td>Broadest — blocks <em>everything</em> signed by that developer</td><td>Blocking all apps from an untrusted/banned vendor (e.g., a 10-char Apple Developer ID)</td></tr>
        <tr><td><strong>Signing ID</strong></td><td>Medium — blocks all versions of a specific signed app/binary</td><td>Blocking a specific app across future updates (e.g., <code>com.vendor.badapp</code>)</td></tr>
        <tr><td><strong>CDHash</strong> (Code Directory Hash)</td><td>Narrow — exact signed build of a binary</td><td>Blocking one vulnerable signed release without blocking patched versions</td></tr>
        <tr><td><strong>SHA-1 / SHA-256</strong></td><td>Narrowest — exact file bytes</td><td>Blocking a specific unsigned script or exact malware sample</td></tr>
      </table>

      <h4>Important Prevent List Nuance</h4>
      <ul>
        <li>Prevent Lists are evaluated by Threat Prevention—you must attach the Prevent List to a <strong>Plan</strong> where Threat Prevention is active!</li>
        <li>A <strong>Team ID</strong> block is powerful but risky: blocking a huge vendor's Team ID could break legitimate apps from that same developer.</li>
        <li>When a Prevent List blocks a binary in <em>Block and Report</em> mode, the user sees an optional notification and an alert appears in the <strong>Alerts</strong> page.</li>
      </ul>

      <h4>Standard Alert Triage Workflow</h4>
      <ol>
        <li><strong>Acknowledge / Review severity</strong> (High → Medium → Low).</li>
        <li><strong>Inspect context:</strong> Computer name, user, process hierarchy (parent → child), file path, signing status/Team ID, and MITRE tactic.</li>
        <li><strong>Determine verdict:</strong> True Positive (malicious/unauthorized) vs. Benign/False Positive.</li>
        <li><strong>Act:</strong> Contain/remediate (if true positive) or document &amp; tune (if authorized).</li>
        <li><strong>Update status &amp; add notes</strong> (e.g., New → In Progress → Resolved) for audit trail!</li>
      </ol>
    `,
    tip: "Order of specificity (broadest → narrowest): <strong>Team ID → Signing ID → CDHash → SHA-256/SHA-1</strong>. If you want to block ONLY version 1.2 of an app (not 1.3), use <strong>CDHash</strong> or <strong>SHA-256</strong>—NOT Team ID!",
    selfCheck: [
      { q: "Which Prevent List identifier is best to block all future versions of one specific signed app from a developer who also makes allowed apps?", a: "Signing ID — blocks that specific app identity across versions without blocking the developer's other apps (unlike Team ID)." },
      { q: "Which identifier blocks only one exact build/file version?", a: "SHA-256 / SHA-1 (exact file hash) or CDHash (exact code-signed build)." },
      { q: "A Prevent List was created in the portal, but nothing is blocked on Macs. What's the most likely missing step?", a: "The Prevent List wasn't added to the Plan scoped to those Macs (or Threat Prevention is in Report Only mode)." }
    ]
  },

  {
    chapter: 6,
    level: "advanced",
    title: "Actions, Telemetry & Unified Logging Predicates",
    body: `
      <p>Lesson 10 of Jamf 170 covers <strong>Data Management</strong>: how Jamf Protect collects data, filters out noise, and exports it cleanly to long-term storage or a SIEM.</p>

      <h4>Actions (Action Configurations)</h4>
      <p>Actions define <strong>where and how</strong> Jamf Protect sends Alerts, Telemetry, and Unified Logs:</p>
      <ul>
        <li><strong>Jamf Protect Cloud:</strong> Stores Alerts &amp; Insights in the portal (note: raw Telemetry &amp; Unified Logs are typically NOT retained indefinitely inside the Jamf Protect portal!).</li>
        <li><strong>Third-Party Destinations (Data Forwarding):</strong> Forward structured JSON data to <strong>Amazon S3</strong>, <strong>Microsoft Sentinel</strong>, <strong>Splunk</strong> (HTTP Event Collector / HEC), or any custom HTTP/HTTPS SIEM endpoint.</li>
        <li><strong>Batching &amp; Encryption:</strong> Configure HTTPS endpoints, authentication keys/tokens, and enrichment fields (tags, serial number, UUID).</li>
      </ul>

      <h4>Telemetry vs. Unified Logging</h4>
      <table class="guide-table">
        <tr><th>Stream</th><th>What It Captures</th><th>Example Events</th></tr>
        <tr><td><strong>Endpoint Telemetry</strong></td><td>High-volume macOS Endpoint Security events (processes, files, mounts, auth, gatekeeper, clicks)</td><td>Every <code>exec</code>, file write, USB mount, login</td></tr>
        <tr><td><strong>Unified Logging</strong></td><td>Targeted log entries from Apple's native <code>os_log</code> / Unified Log database</td><td>Specific FileVault, TCC, SSH, sudo, or app log lines</td></tr>
      </table>

      <h4>Unified Logging Predicates</h4>
      <p>Because macOS generates thousands of log lines per second, Jamf Protect lets you filter logs at the endpoint using <strong>NSPredicate</strong> expressions before forwarding:</p>
      <div class="worked-example">
        <strong>Example Predicate:</strong><br>
        <code>process == "sshd" AND eventMessage CONTAINS "Failed password"</code><br>
        Only matching log lines leave the Mac—saving bandwidth, SIEM ingestion cost, and storage!
      </div>
    `,
    tip: "Why filter with <strong>Unified Logging predicates</strong> at the endpoint? To capture <em>only relevant security events</em> and avoid overwhelming bandwidth and SIEM storage costs! And remember: <strong>Action Configurations</strong> handle forwarding to SIEMs/S3.",
    selfCheck: [
      { q: "Which Jamf Protect feature uses NSPredicate filters to extract specific entries from the native macOS log system?", a: "Unified Logging." },
      { q: "Where do you configure Jamf Protect to forward alerts and telemetry to Splunk, Sentinel, or Amazon S3?", a: "Actions (Action Configurations)." },
      { q: "Why shouldn't admins forward every unfiltered Unified Log message to a SIEM?", a: "It creates massive noise, network overhead, and high SIEM ingestion/storage costs — always filter with targeted predicates." }
    ]
  },

  {
    chapter: 6,
    level: "advanced",
    title: "Operational Mastery: Proxies, Offline Mode, Tiered SIEM & API",
    body: `
      <p>These subtle real-world details show up frequently in Hard &amp; Very Hard Jamf 170 scenarios:</p>

      <ul>
        <li><strong>SSL-Inspecting Proxies &amp; Certificate Pinning:</strong> If a corporate proxy decrypts HTTPS traffic, it can break Jamf Protect TLS handshakes—causing stale check-ins and TLS errors in <code>sudo protectctl info</code>. <em>Fix:</em> Bypass SSL inspection / allowlist Jamf cloud endpoints on <strong>TCP 443</strong>.</li>
        <li><strong>Offline Protection:</strong> Jamf Protect caches Plans, Analytics, Prevent Lists, and Threat Prevention databases <em>locally on the Mac</em>. Even on a flight offline, threats are blocked (in Block &amp; Report) and alerts sync once back online!</li>
        <li><strong>Case-Insensitive Predicate Syntax:</strong> Use <code>CONTAINS[c]</code> or <code>BEGINSWITH</code> in Unified Logging NSPredicates (e.g., <code>process == "sudo" AND eventMessage CONTAINS[c] "incorrect password"</code>).</li>
        <li><strong>Tiered Logging (SIEM Cost Control):</strong> Route high-signal <strong>Alerts</strong> to your hot SIEM (Splunk/Sentinel) for fast SOC triage, and send bulk raw <strong>Telemetry/Unified Logs</strong> to cheaper archival storage like <strong>Amazon S3</strong>.</li>
        <li><strong>Notifications Nuance:</strong> Blocked malware with <em>no user banner</em>? Check BOTH the Plan's notification toggle AND the macOS <strong>MDM Notifications payload</strong>.</li>
        <li><strong>Jamf Protect API / GraphQL:</strong> Automate inventory queries, alerts, Insights, and Prevent List updates via API clients under Administrative. <strong>Never hardcode SIEM/HEC or API tokens inside readable client scripts!</strong></li>
        <li><strong>Prevent List vs. App Blocking:</strong> Jamf Protect <strong>Prevent Lists</strong> stop local binary <em>execution</em> on macOS; Jamf Security Cloud <strong>App Blocking</strong> stops an app's <em>network traffic</em> by Bundle ID.</li>
      </ul>
    `,
    tip: "Stale check-in + TLS error in <code>protectctl info</code>? Think <strong>SSL inspection proxy breaking certificate pinning</strong> → allowlist Jamf cloud TCP 443! Need to check if a newly found SHA-256 ran <em>last week</em>? Query historical <strong>Telemetry in SIEM/S3</strong> (Prevent Lists only block going forward).",
    selfCheck: [
      { q: "Does Jamf Protect still block a known threat on a Mac that is offline on an airplane?", a: "Yes — Plans, Prevent Lists, and Threat Prevention databases are cached locally; alerts sync once back online." },
      { q: "What does the [c] flag mean in an NSPredicate like eventMessage CONTAINS[c] 'failed'?", a: "Case-insensitive matching." },
      { q: "How do you cut spiking SIEM ingestion costs without losing forensic macOS telemetry?", a: "Tighten Unified Logging predicates and use tiered routing: high-signal Alerts to the SIEM, bulk raw Telemetry to cheaper storage like Amazon S3." }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 7: JAMF SECURITY CLOUD & JAMF TRUST — NETWORK & MOBILE
  // ═══════════════════════════════════════════════════════
  {
    chapter: 7,
    level: "beginner",
    title: "Jamf Security Cloud Portal & the Jamf Trust App",
    body: `
      <p>While the macOS Security portal focuses on <strong>macOS endpoint security</strong>, the <strong>Jamf Security Cloud portal</strong> expands protection across <strong>iOS, iPadOS, Android, macOS, and Windows</strong>—covering mobile threats, network security, content filtering, and Zero Trust access.</p>

      <h4>The Jamf Trust App</h4>
      <p>The lightweight client app installed on managed mobile devices and Macs that connects endpoints to Jamf Security Cloud:</p>
      <ul>
        <li>Enforces <strong>Web Threat Prevention</strong> (phishing, cryptojacking, malicious domains, C2 blocking).</li>
        <li>Delivers <strong>Content Filtering</strong> (category blocking, SafeSearch, custom URL/IP rules).</li>
        <li>Runs <strong>Mobile Threat Defense (MTD)</strong> checks (OS vulnerabilities, risky apps, jailbreak/root detection, rogue Wi-Fi/MitM).</li>
        <li>Provides encrypted <strong>ZTNA (Zero Trust Network Access)</strong> tunnels to internal corporate apps—replacing legacy VPNs!</li>
        <li>Displays user-facing threat notifications when policies are set to <strong>Active Mode</strong>.</li>
      </ul>

      <h4>macOS Security Portal vs. Jamf Security Cloud Portal</h4>
      <table class="guide-table">
        <tr><th>Feature</th><th>macOS Security (Jamf Protect)</th><th>Jamf Security Cloud</th></tr>
        <tr><td><strong>Platforms</strong></td><td>macOS only</td><td>iOS, iPadOS, Android, macOS, Windows</td></tr>
        <tr><td><strong>Primary Focus</strong></td><td>Endpoint EDR, Analytics, Prevent Lists, Insights, Telemetry</td><td>Network Threat Defense, Content Filtering, Mobile MTD, ZTNA, Data Policy</td></tr>
        <tr><td><strong>Client Agent</strong></td><td>Jamf Protect agent</td><td>Jamf Trust app (plus DNS/PAC/ODCF profiles)</td></tr>
      </table>

      <div class="worked-example">
        <strong>Common Scenario:</strong> "An employee opens a phishing SMS link on a company iPhone at a coffee shop."<br>
        <strong>Protection:</strong> <strong>Jamf Security Cloud + Jamf Trust</strong> blocks the malicious domain and warns the user! (macOS Security portal does not manage iPhones.)
      </div>
    `,
    tip: "Easy rule: <strong>iOS / iPadOS / Web / Network / Phishing / Wi-Fi MitM / Content Filtering / ZTNA</strong> → <strong>Jamf Security Cloud + Jamf Trust</strong>. <strong>macOS processes / CIS Insights / Prevent Lists / Unified Logging</strong> → <strong>macOS Security (Jamf Protect)</strong>.",
    selfCheck: [
      { q: "Which client app connects iOS, iPadOS, and macOS devices to Jamf Security Cloud?", a: "The Jamf Trust app." },
      { q: "What is the biggest Wi-Fi risk when working from a public café?", a: "Man-in-the-Middle (MitM) interception of network traffic (plus rogue/evil-twin Wi-Fi networks)." },
      { q: "Does Jamf Protect (macOS Security portal) manage iOS/iPadOS devices?", a: "No — mobile devices (iOS/iPadOS/Android) are protected via Jamf Security Cloud and Jamf Trust." }
    ]
  },

  {
    chapter: 7,
    level: "intermediate",
    title: "Threat Prevention Modes, App Watchlists & App Blocking",
    body: `
      <p>In the Jamf Security Cloud portal, admins configure granular Threat Prevention policies covering <strong>mobile OS risks, Wi-Fi/network threats, phishing, C2 domains, and risky apps</strong>.</p>

      <h4>Active Mode vs. Log-Only Mode</h4>
      <table class="guide-table">
        <tr><th>Mode</th><th>Blocks Threat?</th><th>Notifies End User (Jamf Trust)?</th><th>Logs Event in Portal?</th><th>Admin Alert (if enabled)?</th></tr>
        <tr><td><strong>Active Mode</strong></td><td><strong>Yes</strong> (real-time block/mitigation)</td><td><strong>Yes</strong></td><td><strong>Yes</strong></td><td><strong>Yes</strong></td></tr>
        <tr><td><strong>Log-Only Mode</strong></td><td><strong>No</strong> (allows traffic/risk)</td><td><strong>No</strong> (no user interruption)</td><td><strong>Yes</strong> (passive audit)</td><td>Optional (audit/report only)</td></tr>
      </table>

      <h4>App Watchlist vs. App Blocking</h4>
      <ul>
        <li><strong>App Watchlist:</strong> Monitors specific third-party apps for installation. <em>Does NOT block the app</em>—instead, admins get <strong>daily or weekly summary reports</strong> (when security notifications are enabled) showing which devices installed those apps.</li>
        <li><strong>App Blocking:</strong> Explicitly blocks <strong>network traffic</strong> from specified applications across managed endpoints using each app's unique <strong>Bundle ID</strong> (e.g., <code>com.example.socialapp</code>).</li>
      </ul>

      <h4>Why Blocking Command-and-Control (C2) Matters</h4>
      <p>Blocking known C2 domains at the network layer limits a compromised device from <strong>communicating with attacker infrastructure</strong>—preventing remote commands, additional payload downloads, and data exfiltration.</p>

      <div class="worked-example">
        <strong>Exam Scenario:</strong> "Security wants visibility into whether staff are installing an unauthorized AI chat app before deciding to ban it."<br>
        Add the app to the <strong>App Watchlist</strong> (monitors installs + sends daily/weekly reports without disrupting users). To stop it from communicating later, switch to <strong>App Blocking</strong> using its <strong>Bundle ID</strong>!
      </div>
    `,
    tip: "Classic Jamf 170 contrast: <strong>Active</strong> = blocks + user alert + logs. <strong>Log-only</strong> = passive logging only (no user alert, no block). <strong>App Blocking</strong> uses the app's <strong>Bundle ID</strong>!",
    selfCheck: [
      { q: "In Log-only mode, does an end user receive a block notification in the Jamf Trust app?", a: "No — Log-only mode passively records the event in logs with zero user interruption." },
      { q: "Which unique identifier does Jamf Security Cloud use to block a specific app's traffic?", a: "The app's Bundle ID." },
      { q: "What is the purpose of an App Watchlist?", a: "To monitor installations of selected apps and send daily/weekly summary reports to admins without blocking them." }
    ]
  },

  {
    chapter: 7,
    level: "advanced",
    title: "Internet Content Filtering, ZTNA, Data Policy & Reports",
    body: `
      <p>Lessons 13 and 14 of Jamf 170 cover Content Filtering, Data/Network Controls, Zero Trust Network Access (ZTNA), and Jamf Security Cloud Reporting.</p>

      <h4>Internet Content Filtering</h4>
      <p>Blocks malicious, inappropriate, or high-bandwidth web traffic using categories, predefined presets, and custom allow/block lists (domains, URLs, IP addresses):</p>
      <ul>
        <li><strong>Predefined Policy Presets:</strong>
          <ul>
            <li><em>Block high risk</em> (phishing, malware, malicious sites)</li>
            <li><em>Optimised data usage</em> (reduces mobile/roaming data consumption)</li>
            <li><em>Block high bandwidth</em> (limits streaming/video/large downloads)</li>
          </ul>
        </li>
        <li><strong>Safe Search Controls:</strong> Enforce <strong>Google SafeSearch</strong>, <strong>Bing SafeSearch</strong>, or <strong>YouTube Restricted Mode</strong>.</li>
        <li><strong>On-Device Content Filter (ODCF):</strong> Filters traffic directly on Apple devices (using Network Extension) for fast privacy-preserving enforcement without routing all traffic through a cloud proxy!</li>
        <li><strong>Exceptions / Allowlists:</strong> Custom rules always let you explicitly allow a legitimate business domain wrongly categorized—or block a specific URL/IP.</li>
      </ul>

      <h4>Zero Trust Network Access (ZTNA)</h4>
      <p>Replaces traditional broad-access VPNs with <strong>per-application, identity- and posture-aware</strong> encrypted tunnels:</p>
      <ul>
        <li>Checks <strong>Identity Provider (IdP)</strong> sign-in (who is the user?).</li>
        <li>Checks <strong>Device Risk/Health</strong> from Jamf Trust (is the device safe &amp; compliant?).</li>
        <li>Grants access <em>only</em> to specific authorized internal apps (least privilege)—NOT the entire corporate subnet!</li>
      </ul>

      <h4>Jamf Security Cloud Reports &amp; Data Policy (Lesson 14)</h4>
      <ul>
        <li><strong>Executive &amp; Security Reports:</strong> Track blocked threats, phishing attempts prevented, risky OS versions, content filter hits, and top affected users/devices.</li>
        <li><strong>Data Policy / Usage Capping:</strong> Monitor cellular/roaming data usage, alert users near limits, and apply throttling or category caps to avoid bill shock.</li>
        <li><strong>Scheduled Exports &amp; SIEM Integration:</strong> Export CSV/PDF reports or stream security events to external SIEM tools for compliance audits.</li>
      </ul>
    `,
    tip: "<strong>ZTNA vs. Traditional VPN:</strong> Traditional VPN gives broad access to the whole internal network once connected. <strong>ZTNA</strong> verifies identity + device posture continuously and grants encrypted access <em>only</em> to specific approved apps.",
    selfCheck: [
      { q: "What is the key advantage of ZTNA over a traditional corporate VPN?", a: "ZTNA verifies both user identity and device health posture, granting encrypted access only to specific authorized apps instead of the entire network." },
      { q: "Name two predefined Content Filtering presets in Jamf Security Cloud.", a: "Block high risk, Optimised data usage, and Block high bandwidth." },
      { q: "How does Data Policy help enterprises manage mobile devices?", a: "It tracks cellular/roaming data consumption, warns users approaching thresholds, and can cap/limit high-data categories." }
    ]
  },

  {
    chapter: 7,
    level: "advanced",
    title: "Modern Phishing, Network Risks, Privacy & the Jamf Product Trio",
    body: `
      <h4>Modern Phishing &amp; Network Attack Vectors</h4>
      <ul>
        <li><strong>Smishing:</strong> Phishing links delivered via SMS text messages (bypasses corporate email filters).</li>
        <li><strong>Quishing:</strong> Malicious URLs hidden inside QR codes—when scanned, Jamf Trust Web Threat Prevention catches the domain.</li>
        <li><strong>Cryptojacking:</strong> Malicious scripts/sites hijacking CPU/battery to mine cryptocurrency.</li>
        <li><strong>Public Wi-Fi Attacks:</strong> <em>Evil-twin</em> fake hotspots, <em>ARP spoofing</em>, and <em>SSL stripping</em> / forged TLS certs leading to MitM interception.</li>
        <li><strong>DNS-over-HTTPS (DoH):</strong> Unmanaged browsers sending encrypted DNS directly over port 443 can bypass traditional network DNS filters—endpoint controls (Jamf Trust / MDM DNS / ODCF) close that gap.</li>
        <li><strong>Jailbroken/Rooted iOS Devices:</strong> Break Apple's code signing &amp; App Sandbox boundaries—MTD flags them high-risk so ZTNA can revoke internal app access.</li>
        <li><strong>Shadow / Consumer Free VPNs:</strong> Bypass corporate filtering and expose traffic to untrusted operators; monitor with App Watchlist or block by Bundle ID.</li>
      </ul>

      <h4>Subtle Jamf Security Cloud Nuances</h4>
      <ul>
        <li><strong>Identity + MFA + Posture:</strong> ZTNA pairs an IdP (e.g., <strong>Microsoft Entra ID</strong> or <strong>Okta</strong>) + MFA with Jamf Trust device health—blocking unmanaged BYOD or vulnerable devices even with valid passwords.</li>
        <li><strong>Helper Bundle IDs:</strong> Apps that delegate network calls to companion helper extensions/processes may need those helper Bundle IDs added to App Blocking too.</li>
        <li><strong>User vs. Admin Alerts:</strong> End-user banners (Jamf Trust) and admin email/webhook alerts are configured <em>independently</em>!</li>
        <li><strong>Privacy &amp; GDPR (Data Minimization):</strong> Orgs can enforce high-risk threat blocking via ODCF/privacy settings without logging unnecessary personal browsing history.</li>
      </ul>

      <h4>The Jamf Product Trio (Know This Cold!)</h4>
      <table class="guide-table">
        <tr><th>Product</th><th>Core Role</th></tr>
        <tr><td><strong>Jamf Pro</strong></td><td>MDM enrollment, profiles, PPPC, patching, Smart Groups &amp; remediation</td></tr>
        <tr><td><strong>Jamf Protect</strong></td><td>macOS endpoint security (EDR, Analytics, Prevent Lists, Insights, Telemetry)</td></tr>
        <tr><td><strong>Jamf Security Cloud</strong></td><td>Cross-platform mobile/web defense, Content Filtering, ZTNA, Data Policy (via Jamf Trust)</td></tr>
      </table>
    `,
    tip: "Remember the Jamf trio in 5 words: <strong>Pro = Manage · Protect = macOS EDR · Security Cloud = Mobile/Web/ZTNA.</strong>",
    selfCheck: [
      { q: "Why can unmanaged DNS-over-HTTPS (DoH) bypass traditional office DNS filters?", a: "It encrypts DNS lookups over TCP 443 to external resolvers—endpoint/MDM enforcement like Jamf Trust/ODCF keeps DNS governed." },
      { q: "If a user has a valid SSO password and MFA code, can ZTNA still block them?", a: "Yes — if device posture fails (jailbroken, outdated OS, active malware, or unmanaged BYOD)." },
      { q: "Why might some traffic slip past an App Blocking rule for a single Bundle ID?", a: "The app may delegate network requests to a companion helper or extension with a different Bundle ID." }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 8: EXAM CRAM SHEET — COMPARISONS, CLI & EXAM TRAPS
  // ═══════════════════════════════════════════════════════
  {
    chapter: 8,
    level: "beginner",
    title: "High-Yield 'Don't Confuse These!' Comparison Tables",
    body: `
      <p>Over half of Jamf 170 wrong answers happen because two terms sound similar. Review this table right before taking the exam!</p>

      <h4>Apple Built-In Security Layer Pairs</h4>
      <table class="guide-table">
        <tr><th>Term A</th><th>Term B</th><th>Key Difference</th></tr>
        <tr><td><strong>Boot ROM</strong></td><td><strong>Setup Assistant</strong></td><td>Boot ROM = first immutable hardware code at power-on. Setup Assistant = user-space onboarding app.</td></tr>
        <tr><td><strong>Gatekeeper</strong></td><td><strong>Notarization</strong></td><td>Gatekeeper = on-device check at app launch. Notarization = Apple's automated cloud scan before distribution.</td></tr>
        <tr><td><strong>XProtect</strong></td><td><strong>XProtect Remediator</strong></td><td>XProtect = signature-based detection on launch/change. Remediator = active scanning &amp; removal of infections.</td></tr>
        <tr><td><strong>SIP</strong></td><td><strong>TCC / PPPC</strong></td><td>SIP = blocks even <code>root</code> from OS paths. TCC/PPPC = controls app access to user data (FDA, Camera, Mic).</td></tr>
        <tr><td><strong>FileVault</strong></td><td><strong>TLS / VPN / ZTNA</strong></td><td>FileVault = protects <em>data at rest</em> (disk). TLS/VPN/ZTNA = protects <em>data in transit</em> (network).</td></tr>
        <tr><td><strong>App Sandbox</strong></td><td><strong>Hardened Runtime</strong></td><td>Sandbox = limits app's access to files/resources. Hardened Runtime = stops code/dylib injection into app.</td></tr>
      </table>

      <h4>Jamf &amp; Standards Pairs</h4>
      <table class="guide-table">
        <tr><th>Term A</th><th>Term B</th><th>Key Difference</th></tr>
        <tr><td><strong>CIS Benchmarks</strong></td><td><strong>MITRE ATT&amp;CK</strong></td><td>CIS = how to configure/harden securely. MITRE = how attackers operate (detection/TTPs).</td></tr>
        <tr><td><strong>mSCP</strong></td><td><strong>Jamf Pro (MDM)</strong></td><td>mSCP = generates baselines/profiles/scripts. Jamf Pro = deploys &amp; enforces them on devices.</td></tr>
        <tr><td><strong>Threat Prevention</strong></td><td><strong>Analytics</strong></td><td>Threat Prevention = blocks known bad/Prevent Lists. Analytics = detects suspicious behavior (MITRE).</td></tr>
        <tr><td><strong>Active Mode</strong></td><td><strong>Log-Only Mode</strong></td><td>Active = blocks + notifies user + logs. Log-only = logs silently (no block, no user prompt).</td></tr>
        <tr><td><strong>App Watchlist</strong></td><td><strong>App Blocking</strong></td><td>Watchlist = monitors installs &amp; sends digest reports. Blocking = blocks app traffic by Bundle ID.</td></tr>
        <tr><td><strong>Team ID</strong></td><td><strong>SHA-256 / CDHash</strong></td><td>Team ID = blocks all apps from developer. SHA-256/CDHash = blocks one exact file/signed build.</td></tr>
      </table>
    `,
    tip: "When stuck between two answers, ask: <strong>Is this hardware vs. OS vs. cloud? Rest vs. transit? Audit vs. enforce? Known-bad vs. behavior?</strong> That eliminates 2–3 distractors immediately!",
    selfCheck: [
      { q: "Quick check: Data at rest vs. data in transit — which protects which?", a: "FileVault / Data Protection = data at rest. TLS / VPN / ZTNA = data in transit." },
      { q: "Quick check: Audit/report vs. enforce/fix in Jamf?", a: "Jamf Protect Insights = audit/report. Jamf Pro Configuration Profiles & scripts = enforce/fix." },
      { q: "Quick check: Detection of known malware vs. removal vs. launch signature check?", a: "Gatekeeper = launch signature/notarization check; XProtect = known malware signature detection; XProtect Remediator = active malware removal." }
    ]
  },

  {
    chapter: 8,
    level: "intermediate",
    title: "Essential macOS Security CLI Cheat Sheet",
    body: `
      <p>Even though Jamf 170 is an associate-level exam, knowing these core macOS security commands makes scenario questions effortless:</p>

      <table class="guide-table">
        <tr><th>Command</th><th>What It Checks / Does</th></tr>
        <tr><td><code>fdesetup status</code></td><td>Check if FileVault is On or Off on the Mac</td></tr>
        <tr><td><code>csrutil status</code></td><td>Check if System Integrity Protection (SIP) is enabled (changed only in Recovery!)</td></tr>
        <tr><td><code>spctl --status</code></td><td>Check if Gatekeeper assessments are enabled</td></tr>
        <tr><td><code>xattr -l /path/to/app</code></td><td>List extended attributes (look for <code>com.apple.quarantine</code>)</td></tr>
        <tr><td><code>codesign -dv --verbose=4 /path/to/app</code></td><td>Inspect an app's code signature, Signing ID, Team ID, and CDHash</td></tr>
        <tr><td><code>spctl --assess --verbose /path/to/app</code></td><td>Test whether Gatekeeper accepts an app (and whether notarized)</td></tr>
        <tr><td><code>systemextensionsctl list</code></td><td>Verify Jamf Protect / Jamf Trust System Extensions are active &amp; enabled</td></tr>
        <tr><td><code>profiles status -type enrollment</code></td><td>Check MDM enrollment status</td></tr>
        <tr><td><code>sudo protectctl info</code></td><td>Check Jamf Protect agent version, tenant, Plan, and last check-in</td></tr>
        <tr><td><code>log show --predicate '...'</code></td><td>Query macOS Unified Logging using NSPredicate syntax (same style as Jamf Protect!)</td></tr>
        <tr><td><code>security dump-keychain</code></td><td>Common macOS credential-access command attackers abuse (MITRE: Credential Access)</td></tr>
      </table>

      <div class="worked-example">
        <strong>CLI Tip for Prevent Lists:</strong> Need a binary's <strong>Team ID</strong> or <strong>CDHash</strong>? Run <code>codesign -dv --verbose=4 /Applications/App.app</code>. Need its <strong>SHA-256</strong>? Run <code>shasum -a 256 /path/to/binary</code>.
      </div>
    `,
    tip: "Remember: <code>csrutil disable</code> only works inside <strong>macOS Recovery</strong>, never while booted normally! And attackers love <code>xattr -d com.apple.quarantine</code> to bypass Gatekeeper.",
    selfCheck: [
      { q: "Which command shows whether SIP is enabled?", a: "csrutil status" },
      { q: "Which command reveals an app's Team ID, Signing ID, and CDHash for a Prevent List?", a: "codesign -dv --verbose=4 /path/to/app" },
      { q: "Which command checks if FileVault is turned on?", a: "fdesetup status" }
    ]
  },

  {
    chapter: 8,
    level: "advanced",
    title: "Jamf 170 Exam Strategy & Final Checklist",
    body: `
      <h4>Official Exam Format &amp; Pacing</h4>
      <ul>
        <li><strong>Questions:</strong> 30 multiple-choice questions</li>
        <li><strong>Time Limit:</strong> 45 minutes (<strong>90 seconds per question</strong> on average)</li>
        <li><strong>Passing Score:</strong> <strong>80%</strong> (at least <strong>24 out of 30</strong> correct — you can miss at most 6!)</li>
        <li><strong>Certification:</strong> Jamf Certified Associate – Jamf Protect</li>
      </ul>

      <h4>Winning Exam Habits</h4>
      <ol>
        <li><strong>Read for the exact portal:</strong> Notice whether a question says <em>macOS Security portal</em> (Jamf Protect) or <em>Jamf Security Cloud portal</em> (Jamf Trust / Mobile / Web).</li>
        <li><strong>Look for absolute-word traps:</strong> Options containing "always", "never", "replaces MDM", "automatically fixes everything", or "all devices get admin rights" are almost always distractors.</li>
        <li><strong>Match the exact scope:</strong> Question asks about <em>one exact file version</em> → SHA-256 / CDHash. Asks about <em>all apps by one vendor</em> → Team ID. Asks about <em>monitoring installs without blocking</em> → App Watchlist.</li>
        <li><strong>Two-pass timing strategy:</strong> Answer confident questions immediately (flag tricky ones). On pass two, spend remaining time dissecting flagged scenario items carefully.</li>
        <li><strong>Practice target:</strong> Aim for <strong>90%+ consistently</strong> on our Timed Mock Exam (27+/30) so you walk into the real test with a wide comfort margin above 80%!</li>
      </ol>

      <div class="worked-example">
        <strong>Ready to test yourself?</strong> Start with <strong>Stage 1: Easy</strong> for rapid definitions, work up to <strong>Stage 4: Very Hard</strong> for edge-case troubleshooting, then hit the <strong>Timed Mock Exam (30 Q / 45 min)</strong> button in the header!
      </div>
    `,
    tip: "With only <strong>6 misses allowed</strong> out of 30 questions (80% pass), eliminating careless misreads—like confusing <em>Report Only</em> vs <em>Active</em> or <em>CIS</em> vs <em>MITRE</em>—is worth an easy +10% on exam day!",
    selfCheck: [
      { q: "What is the minimum score needed to pass the Jamf 170 certification exam?", a: "80% (24 out of 30 questions correct — at most 6 wrong)." },
      { q: "How much time do you have on average per question during the 45-minute exam?", a: "90 seconds (1.5 minutes) per question." },
      { q: "What should your target score be on our timed Mock Exam before sitting the real test?", a: "Consistently 90%+ (27+/30) to build a strong buffer above the 80% pass threshold." }
    ]
  },

  {
    chapter: 8,
    level: "beginner",
    title: "A–Z Acronym Decoder (Quick Mobile Glossary)",
    body: `
      <p>Use the search bar above to jump straight to any acronym you spot in a practice question:</p>
      <table class="guide-table">
        <tr><th>Acronym</th><th>Full Name &amp; 1-Line Meaning</th></tr>
        <tr><td><strong>ABM / ASM</strong></td><td>Apple Business / School Manager — org ownership, ADE &amp; Managed Apple Accounts</td></tr>
        <tr><td><strong>ADE</strong></td><td>Automated Device Enrollment — zero-touch supervised MDM enrollment at setup</td></tr>
        <tr><td><strong>ALF</strong></td><td>Application Layer Firewall — built-in macOS per-app incoming firewall</td></tr>
        <tr><td><strong>C2</strong></td><td>Command &amp; Control — attacker infrastructure issuing remote commands</td></tr>
        <tr><td><strong>CDHash</strong></td><td>Code Directory Hash — fingerprints one exact signed build of a binary</td></tr>
        <tr><td><strong>CIS</strong></td><td>Center for Internet Security — consensus macOS hardening benchmarks (L1/L2)</td></tr>
        <tr><td><strong>DDM</strong></td><td>Declarative Device Management — autonomous state-based Apple MDM model</td></tr>
        <tr><td><strong>DoH</strong></td><td>DNS-over-HTTPS — encrypted DNS over port 443</td></tr>
        <tr><td><strong>EDR</strong></td><td>Endpoint Detection &amp; Response — behavioral threat monitoring &amp; response</td></tr>
        <tr><td><strong>ESF</strong></td><td>Endpoint Security Framework — Apple's modern user-space API for security agents</td></tr>
        <tr><td><strong>FDA</strong></td><td>Full Disk Access — TCC permission needed by Jamf Protect (granted via PPPC)</td></tr>
        <tr><td><strong>IdP / MFA</strong></td><td>Identity Provider (Entra/Okta) &amp; Multi-Factor Authentication</td></tr>
        <tr><td><strong>IRK / PRK</strong></td><td>Institutional (shared fleet) vs. Personal (unique per-Mac) FileVault Recovery Key</td></tr>
        <tr><td><strong>kext</strong></td><td>Kernel Extension — legacy deprecated kernel driver (replaced by System Extensions)</td></tr>
        <tr><td><strong>LLB</strong></td><td>Low-Level Bootloader — stage verified by Boot ROM before iBoot</td></tr>
        <tr><td><strong>LOLBin</strong></td><td>Living-off-the-Land Binary — built-in OS tool abused by attackers (<code>osascript</code>, <code>curl</code>)</td></tr>
        <tr><td><strong>MitM</strong></td><td>Man-in-the-Middle — intercepting/altering traffic (e.g., rogue public Wi-Fi)</td></tr>
        <tr><td><strong>mSCP</strong></td><td>macOS Security Compliance Project — generates baselines, scripts &amp; MDM profiles</td></tr>
        <tr><td><strong>MTD</strong></td><td>Mobile Threat Defense — detects OS, network, app &amp; jailbreak risks on mobile</td></tr>
        <tr><td><strong>ODCF</strong></td><td>On-Device Content Filter — fast, private native filtering on Apple devices</td></tr>
        <tr><td><strong>PPPC</strong></td><td>Privacy Preferences Policy Control — MDM payload managing TCC permissions</td></tr>
        <tr><td><strong>RBAC</strong></td><td>Role-Based Access Control — least-privilege admin roles inside portals</td></tr>
        <tr><td><strong>RSR</strong></td><td>Rapid Security Response — urgent security fixes between normal OS releases</td></tr>
        <tr><td><strong>SEP</strong></td><td>Secure Enclave Processor — isolated chip protecting biometrics &amp; crypto keys</td></tr>
        <tr><td><strong>SIEM</strong></td><td>Security Information &amp; Event Management — central log analysis (Splunk/Sentinel)</td></tr>
        <tr><td><strong>SIP</strong></td><td>System Integrity Protection — blocks even <code>root</code> from protected OS paths</td></tr>
        <tr><td><strong>SSV</strong></td><td>Signed System Volume — read-only, cryptographically sealed macOS volume</td></tr>
        <tr><td><strong>STIG</strong></td><td>Security Technical Implementation Guide — strict DISA defense baseline</td></tr>
        <tr><td><strong>TCC</strong></td><td>Transparency, Consent &amp; Control — macOS user privacy permission framework</td></tr>
        <tr><td><strong>TTP</strong></td><td>Tactics, Techniques &amp; Procedures — core MITRE ATT&amp;CK® behavior model</td></tr>
        <tr><td><strong>ZTNA / ZTA</strong></td><td>Zero Trust Network Access / Architecture — per-app encrypted access checking identity + posture</td></tr>
      </table>
    `,
    tip: "On exam day, translating the acronym first often instantly reveals the right answer—especially for <strong>PPPC, SSV, ESF, ODCF, PRK/IRK,</strong> and <strong>ZTNA</strong>!",
    selfCheck: [
      { q: "What do DDM and RSR stand for?", a: "Declarative Device Management (DDM) and Rapid Security Response (RSR)." },
      { q: "What do ODCF and MTD stand for?", a: "On-Device Content Filter (ODCF) and Mobile Threat Defense (MTD)." },
      { q: "What is the difference between PRK and IRK?", a: "PRK = Personal Recovery Key (unique per Mac, best practice). IRK = Institutional Recovery Key (shared fleet key)." }
    ]
  }

];

/* =========================================================
   CYBERLEX — OFFENCES DATA
   IT Act 2000 & Amendments — Complete Dataset
   ========================================================= */

const OFFENCES_DATA = [
  {
    id: 1,
    icon: "🔓",
    title: "Unauthorized Access",
    section: "Section 43(a)",
    ipc: "IPC 379 / BNS 303",
    category: "system",
    severity: "high",
    bailable: true,
    cognizable: false,
    nature: "Civil & Criminal",
    imprisonment: "3 Years",
    fine: "₹5 Lakhs (Compensation)",
    shortDesc: "Accessing a computer system without permission of the owner or authorized person.",
    legalExplanation: "Section 43(a) of the IT Act penalizes any person who without permission accesses or secures access to a computer, computer system, or computer network. This includes physical access or remote access via networks.",
    studentExplanation: "Simply put, logging into someone's computer, email, or server without their permission is unauthorized access — even if you just 'looked' and didn't change anything.",
    realWorldExample: "An employee logs into their manager's email account using a guessed password to read private emails. This is unauthorized access under Sec 43(a).",
    prevention: [
      "Use strong, unique passwords for all accounts",
      "Enable two-factor authentication (2FA)",
      "Never share login credentials",
      "Regularly audit access logs",
      "Use role-based access control (RBAC)"
    ],
    caseLaw: [
      { case: "Shreya Singhal v. Union of India (2015)", summary: "SC emphasized that digital rights and privacy of access must be protected under law." },
      { case: "State of Tamil Nadu v. Suhas Katti (2004)", summary: "First conviction under IT Act — set precedent for unauthorized digital access cases." }
    ],
    examTags: ["Most Asked", "Section 43", "Civil Liability"],
    mnemonic: "43(a) = 'A'ccess without permission → 'A'ct violation"
  },
  {
    id: 2,
    icon: "💻",
    title: "Hacking / Computer Damage",
    section: "Section 66",
    ipc: "IPC 425, 426 / BNS 324",
    category: "system",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹5 Lakhs",
    shortDesc: "Dishonestly or fraudulently committing any act under Section 43 is treated as hacking/criminal offence.",
    legalExplanation: "Section 66 of the IT Act criminalizes acts done dishonestly or fraudulently under Section 43. If the unauthorized access or damage was done with dishonest intent, it becomes a criminal offence. Punishment: imprisonment up to 3 years or fine up to ₹5 lakh, or both.",
    studentExplanation: "Section 43 is civil (pay compensation). Section 66 is criminal (go to jail). Hacking = unauthorized access + dishonest intent = Section 66.",
    realWorldExample: "A hacker breaks into a bank's server and transfers money to fake accounts. Dishonest intent makes this Section 66.",
    prevention: [
      "Keep all software and OS updated with patches",
      "Use Intrusion Detection Systems (IDS)",
      "Conduct regular penetration testing",
      "Implement firewall and network segmentation",
      "Train employees on social engineering attacks"
    ],
    caseLaw: [
      { case: "Avnish Bajaj v. State (2005)", summary: "Baazee.com CEO arrested — highlighted accountability of online platforms for hosted content." },
      { case: "Pune Citibank Mphasis BPO Fraud (2005)", summary: "Employees used unauthorized access to commit banking fraud — landmark IT Act Section 66 case." }
    ],
    examTags: ["Most Asked", "Section 66", "Criminal Hacking", "Non-Bailable"],
    mnemonic: "66 = Section 43 + Dishonest Intent = CRIME (66 looks like two padlocks broken)"
  },
  {
    id: 3,
    icon: "🗃️",
    title: "Data Theft",
    section: "Section 43(b) / Section 66",
    ipc: "IPC 378 / BNS 303",
    category: "data",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹5 Lakhs",
    shortDesc: "Downloading, copying, or extracting data from a computer system without authorization.",
    legalExplanation: "Section 43(b) covers downloading/extracting/copying data without permission. When done dishonestly, Section 66 applies. Data theft is one of the most common corporate cybercrimes in India.",
    studentExplanation: "If you copy someone's confidential files to a USB drive or download their database without permission — that's data theft, even if the data wasn't 'stolen' physically.",
    realWorldExample: "A former employee downloads the entire customer database before resigning and sells it to a competitor. Classic Sec 43(b) + Sec 66.",
    prevention: [
      "Implement Data Loss Prevention (DLP) tools",
      "Restrict USB/external device usage",
      "Monitor and log all data transfers",
      "Use encryption for sensitive data",
      "Revoke access immediately upon employee exit"
    ],
    caseLaw: [
      { case: "BPO Data Theft Case, Pune (2005)", summary: "Call center employees stole Citibank customer data — first major data theft conviction under IT Act." }
    ],
    examTags: ["Most Asked", "Section 43(b)", "Corporate Crime"],
    mnemonic: "43B = B for 'Borrowing' data without permission = Theft"
  },
  {
    id: 4,
    icon: "🎭",
    title: "Identity Theft",
    section: "Section 66C",
    ipc: "IPC 419 / BNS 319",
    category: "identity",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹1 Lakh",
    shortDesc: "Fraudulently or dishonestly using another person's electronic signature, password, or unique identification feature.",
    legalExplanation: "Section 66C was introduced by the IT Amendment Act 2008. It specifically deals with identity theft in the digital world — using someone's password, OTP, digital signature, or any unique electronic identifier without consent.",
    studentExplanation: "Using someone's OTP, Aadhaar number, password, or digital signature without their knowledge to pretend to be them = Identity Theft under 66C.",
    realWorldExample: "Someone steals your Aadhaar OTP and uses it to open a bank account in your name. This is identity theft under Section 66C.",
    prevention: [
      "Never share OTPs with anyone — including bank officials",
      "Monitor your credit/financial reports regularly",
      "Use strong email security and avoid phishing links",
      "Enable alerts for all financial transactions",
      "Secure your Aadhaar with biometric lock via UIDAI"
    ],
    caseLaw: [
      { case: "Sandeep Gadgil v. State (2010)", summary: "First prosecution under Section 66C in Maharashtra for misusing digital identity credentials." }
    ],
    examTags: ["Most Asked", "Section 66C", "2008 Amendment", "OTP Fraud"],
    mnemonic: "66C = C for 'Clone' — cloning someone's digital identity"
  },
  {
    id: 5,
    icon: "🎪",
    title: "Cheating by Impersonation",
    section: "Section 66D",
    ipc: "IPC 419 / BNS 319",
    category: "identity",
    severity: "high",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹1 Lakh",
    shortDesc: "Cheating someone by impersonating another person using a computer resource or communication device.",
    legalExplanation: "Section 66D (added in 2008) punishes cheating by personation using computer resources. Unlike 66C (using stolen credentials), 66D covers active impersonation — pretending to be someone else online to deceive and defraud.",
    studentExplanation: "Creating a fake profile as your college principal and sending emails to students threatening expulsion = Cheating by impersonation under 66D.",
    realWorldExample: "A fraudster creates a fake WhatsApp account pretending to be a bank manager and tricks customers into sharing their account details.",
    prevention: [
      "Verify identity through official channels before sharing information",
      "Check email domains carefully for spoofing",
      "Report fake profiles on platforms immediately",
      "Use verified badges and digital signatures in official communication"
    ],
    caseLaw: [
      { case: "Vinod Kaushik v. Madhvika Joshi (2011)", summary: "Accessing spouse's email account constituted cheating by impersonation under 66D." }
    ],
    examTags: ["Section 66D", "Impersonation", "2008 Amendment"],
    mnemonic: "66D = D for 'Disguise' — disguising as someone else digitally"
  },
  {
    id: 6,
    icon: "💣",
    title: "Cyber Terrorism",
    section: "Section 66F",
    ipc: "UAPA / IPC 120B / BNS",
    category: "terrorism",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "Life Imprisonment",
    fine: "As determined by court",
    shortDesc: "Threatening the unity, integrity, sovereignty, or security of India using computer resources.",
    legalExplanation: "Section 66F is the most severe provision in the IT Act. It covers: denying authorized personnel access to computer resources, penetrating critical infrastructure, introducing contaminant/virus to cause damage to national security, or threatening the unity/integrity/sovereignty of India using cyber means.",
    studentExplanation: "Hacking India's power grid, defence systems, or financial networks to cause widespread damage or intimidate the government = Cyber Terrorism. Maximum punishment is LIFE imprisonment.",
    realWorldExample: "The 2012 India CERT reported attacks on critical infrastructure networks. Groups attempting to bring down NTPC or ISRO systems would fall under Sec 66F.",
    prevention: [
      "Protect critical infrastructure with air-gapped systems",
      "Implement CERT-In guidelines for government networks",
      "24/7 monitoring of national cyber assets",
      "International cooperation on cyber threat intelligence",
      "Strict vetting of personnel with access to critical systems"
    ],
    caseLaw: [
      { case: "State v. Syed Mohammed Ahmed (2014)", summary: "One of India's first cyber terrorism cases involving coordination via encrypted apps." }
    ],
    examTags: ["Most Asked", "Section 66F", "Life Imprisonment", "Highest Penalty"],
    mnemonic: "66F = F for 'Fatal' — the most fatal cyber crime provision"
  },
  {
    id: 7,
    icon: "🔞",
    title: "Publishing Obscene Material",
    section: "Section 67",
    ipc: "IPC 292 / BNS 294",
    category: "content",
    severity: "high",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "First: 3 Yrs | Repeat: 5 Yrs",
    fine: "First: ₹5L | Repeat: ₹10L",
    shortDesc: "Publishing or transmitting obscene material in electronic form.",
    legalExplanation: "Section 67 prohibits publishing, transmitting, or causing to be published any material which is lascivious, appeals to prurient interest, or has the effect of depraving and corrupting persons. First conviction: up to 3 years + ₹5 lakh. Subsequent: up to 5 years + ₹10 lakh.",
    studentExplanation: "Posting pornographic content, uploading obscene videos/images online, or forwarding adult content without consent falls under Section 67.",
    realWorldExample: "The famous DPS MMS scandal (2004) — the first case prosecuted under Section 67 in India, involving recording and circulating an obscene video of minors.",
    prevention: [
      "Strong content moderation policies on platforms",
      "Report obscene content to cybercrime portals (cybercrime.gov.in)",
      "Parental controls and content filters",
      "Digital literacy education for youth",
      "Platforms must comply with IT Rules 2021 takedown requirements"
    ],
    caseLaw: [
      { case: "DPS MMS Obscenity Case (2004)", summary: "First major conviction under Sec 67 — seller of MMS clip on Baazee.com was prosecuted." },
      { case: "Avnish Bajaj v. State (Delhi HC, 2008)", summary: "Court discussed intermediary liability under IT Act for obscene content." }
    ],
    examTags: ["Most Asked", "Section 67", "First IT Act Case", "Obscenity"],
    mnemonic: "67 = 6+7 = 13 = Teen content issues → Protect minors online"
  },
  {
    id: 8,
    icon: "👶",
    title: "Child Pornography (CSAM)",
    section: "Section 67B",
    ipc: "POCSO Act / IPC 376 / BNS",
    category: "content",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "First: 5 Yrs | Repeat: 7 Yrs",
    fine: "First: ₹10L | Repeat: ₹10L",
    shortDesc: "Publishing, transmitting, or facilitating online child sexual abuse material (CSAM).",
    legalExplanation: "Section 67B (inserted by 2008 Amendment) specifically targets child sexual abuse material online. It covers: publishing/transmitting sexually explicit acts involving children; collecting, seeking, browsing, downloading or exchanging such content; facilitating such abuse online. Also read with POCSO Act for enhanced penalties.",
    studentExplanation: "Any content — images, videos, text — that sexually exploits children online is covered under 67B. Even browsing or downloading such content is a criminal offence.",
    realWorldExample: "Operation Blackface by CBI in 2022 busted a network of individuals sharing CSAM through encrypted messaging apps — prosecuted under IT Act 67B and POCSO.",
    prevention: [
      "Report CSAM to NCMEC CyberTipline or cybercrime.gov.in",
      "Platforms must use PhotoDNA to detect CSAM automatically",
      "Educate children about online safety",
      "Enable parental controls and monitoring",
      "Never download or share content involving minors"
    ],
    caseLaw: [
      { case: "CBI v. CSAM Network Case (2018)", summary: "Multi-state operation leading to arrests under both IT Act 67B and POCSO Act." }
    ],
    examTags: ["Section 67B", "POCSO", "2008 Amendment", "Highest Content Penalty"],
    mnemonic: "67B = B for 'Babies/Children' — protecting children online"
  },
  {
    id: 9,
    icon: "👁️",
    title: "Violation of Privacy",
    section: "Section 66E",
    ipc: "IPC 509 / BNS 79",
    category: "data",
    severity: "high",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹2 Lakhs",
    shortDesc: "Intentionally capturing, publishing or transmitting the image of a private area of a person without consent.",
    legalExplanation: "Section 66E (2008 Amendment) protects against voyeurism and non-consensual intimate image sharing. It covers intentional capture, publishing, or transmission of images of private body parts under circumstances violating privacy. This includes 'revenge porn' scenarios and hidden camera cases.",
    studentExplanation: "Taking upskirt photos, installing hidden cameras in changing rooms, or sharing intimate images of someone without consent = Sec 66E violation.",
    realWorldExample: "A person secretly records a colleague in a washroom and shares it online. This is a direct violation of Section 66E.",
    prevention: [
      "Check for hidden cameras in hotel rooms and changing areas",
      "Report non-consensual intimate image sharing immediately",
      "Use anti-surveillance apps to detect hidden cameras",
      "Know your rights — approach cybercrime police with screenshots",
      "Platforms must have takedown mechanisms for such content"
    ],
    caseLaw: [
      { case: "State v. Umashankar (2015)", summary: "Conviction for installing hidden camera in rental accommodation — upheld under Sec 66E." }
    ],
    examTags: ["Section 66E", "Voyeurism", "Privacy", "2008 Amendment"],
    mnemonic: "66E = E for 'Eye' — illegal surveillance/peeping"
  },
  {
    id: 10,
    icon: "🔐",
    title: "Breach of Confidentiality",
    section: "Section 72 / 72A",
    ipc: "IPC 408 / BNS",
    category: "data",
    severity: "medium",
    bailable: true,
    cognizable: false,
    nature: "Criminal",
    imprisonment: "2 Years (72) | 3 Years (72A)",
    fine: "₹1 Lakh (72) | ₹5 Lakh (72A)",
    shortDesc: "Disclosing confidential information accessed in the course of powers conferred under the IT Act.",
    legalExplanation: "Section 72 punishes any person who has secured access to electronic records/information/document under IT Act powers and discloses it without consent. Section 72A (2008) specifically covers intermediaries/service providers disclosing personal information in breach of lawful contract.",
    studentExplanation: "A network administrator who accesses your private emails in the course of their work and reveals the contents to others violates Section 72. ISPs sharing user data without consent violates 72A.",
    realWorldExample: "A telecom company employee accesses call records of a customer and shares them with a third party for money. This violates Section 72A.",
    prevention: [
      "Sign strong NDAs with employees handling sensitive data",
      "Implement need-to-know access policies",
      "Audit data access logs regularly",
      "Train employees on data protection obligations",
      "Ensure data sharing agreements comply with IT Act"
    ],
    caseLaw: [
      { case: "CBI v. Telecom Employee (2013)", summary: "ISP employee convicted for selling customer call records — landmark 72A case." }
    ],
    examTags: ["Section 72", "Section 72A", "Data Confidentiality"],
    mnemonic: "72 = 7+2 = 9 = Section 9 of Evidence Act also deals with identity/confidentiality parallels"
  },
  {
    id: 11,
    icon: "📝",
    title: "Tampering with Source Code",
    section: "Section 65",
    ipc: "IPC 463 / BNS 336",
    category: "system",
    severity: "high",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹2 Lakhs",
    shortDesc: "Knowingly or intentionally concealing, destroying, altering, or causing another to conceal/destroy source code.",
    legalExplanation: "Section 65 is one of the earliest provisions. It protects source code — the intellectual property and operational foundation of software. It penalizes: concealment, destruction, alteration, or intentional omission of source code mandatorily maintained by law.",
    studentExplanation: "Deleting or modifying the source code of software to remove evidence of a crime, or to insert backdoors = Section 65.",
    realWorldExample: "A software developer working for a company deletes the source code of a proprietary product before leaving to start a competing venture.",
    prevention: [
      "Use version control systems (Git, SVN) with audit trails",
      "Restrict source code access on need-to-know basis",
      "Regular code backups in secure, immutable storage",
      "Monitor for unauthorized code changes",
      "Watermark proprietary source code"
    ],
    caseLaw: [
      { case: "Microsoft Corp v. Yogesh Papat (2005)", summary: "Alteration of software source code constituted offence under Sec 65 — piracy + tampering." }
    ],
    examTags: ["Section 65", "Source Code", "IP Protection"],
    mnemonic: "65 = 6+5 = 11 = Software has 11 core files? No — 65 = S for Source Code"
  },
  {
    id: 12,
    icon: "🎣",
    title: "Phishing Attacks",
    section: "Section 66 / 66C / 66D",
    ipc: "IPC 420 / BNS 318",
    category: "financial",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹1-5 Lakhs",
    shortDesc: "Fraudulently deceiving individuals to reveal confidential information through fake websites or emails.",
    legalExplanation: "Phishing combines multiple IT Act offences: Section 66 (unauthorized access), 66C (identity theft using stolen credentials), 66D (impersonation of banks/institutions). Also involves IPC 420 (cheating). A phishing attack typically involves creating a fraudulent clone website and sending deceptive emails.",
    studentExplanation: "Fake bank email → you click → fake website → enter details → hacker steals credentials and money. That's phishing — combining Sections 66, 66C, and 66D.",
    realWorldExample: "Fake SBI internet banking website created by fraudsters — thousands of customers tricked into entering credentials. Mass phishing prosecution under IT Act.",
    prevention: [
      "Always check URL before entering credentials (HTTPS + correct domain)",
      "Enable anti-phishing filters in browsers",
      "Banks NEVER ask for OTPs via email/call",
      "Use password managers — they won't autofill on fake sites",
      "Enable email authentication (SPF, DKIM, DMARC) for organizations"
    ],
    caseLaw: [
      { case: "State of Karnataka v. Firos (2011)", summary: "Phishing case — creation of fake banking portal resulted in conviction under IT Act." }
    ],
    examTags: ["Phishing", "Section 66C", "Most Common Crime", "Banking Fraud"],
    mnemonic: "PHISH = Pretend + Harvest + Identity + Steal + Hack"
  },
  {
    id: 13,
    icon: "📧",
    title: "Email Spoofing",
    section: "Section 66 / 66D / 77B",
    ipc: "IPC 465 / BNS 336",
    category: "identity",
    severity: "high",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹2 Lakhs",
    shortDesc: "Sending emails with a forged sender address to deceive the recipient about the origin of the message.",
    legalExplanation: "Email spoofing involves manipulating email headers to appear as a trusted source. Under IT Act, this constitutes: 66D (cheating by impersonation), 66 (hacking/unauthorized access), and potentially 43 (damage to systems). It's also covered under IPC provisions related to forgery.",
    studentExplanation: "Sending an email that looks like it's from your professor or bank, but it's really from a fraudster = Email spoofing. The 'From' address is faked.",
    realWorldExample: "An employee receives an email appearing to be from the CEO asking them to transfer ₹20 lakhs urgently. The email domain was spoofed. This is a classic Business Email Compromise (BEC) attack.",
    prevention: [
      "Organizations must implement SPF, DKIM, and DMARC email records",
      "Train employees to verify financial requests via phone callback",
      "Use email security gateways (Proofpoint, Mimecast)",
      "Check email headers when suspicious",
      "Enable advanced threat protection in email services"
    ],
    caseLaw: [
      { case: "State v. IT Company Employee (2016)", summary: "Employee spoofed CEO's email to redirect vendor payments — convicted under IT Act 66D." }
    ],
    examTags: ["Email Spoofing", "Section 66D", "BEC Attack"],
    mnemonic: "SPOOF = Sender Pretends Only One's Fake"
  },
  {
    id: 14,
    icon: "👻",
    title: "Cyber Stalking",
    section: "Section 66A (struck down) / IPC 354D / BNS 78",
    ipc: "IPC 354D / BNS 78",
    category: "content",
    severity: "high",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years (First) / 5 Years (Repeat)",
    fine: "As per court",
    shortDesc: "Repeatedly following, monitoring, or contacting a person online causing fear or distress.",
    legalExplanation: "After Section 66A was struck down (Shreya Singhal case, 2015), cyber stalking is now primarily prosecuted under IPC 354D (inserted by Criminal Law Amendment 2013) / BNS 78. It covers following a person on internet/email/any electronic communication repeatedly, despite clear indication of disinterest.",
    studentExplanation: "Continuously messaging someone on Instagram who has blocked you, tracking their location via spyware, or monitoring all their online activity = Cyber Stalking under IPC 354D.",
    realWorldExample: "A person creates multiple fake accounts to follow and message their ex despite being blocked. Prosecuted under IPC 354D for cyber stalking.",
    prevention: [
      "Block and report stalkers on all platforms",
      "Keep your location and profile details private",
      "Document all evidence (screenshots, logs)",
      "File complaint at cybercrime.gov.in",
      "Use strong privacy settings on all social media"
    ],
    caseLaw: [
      { case: "Shreya Singhal v. Union of India (2015)", summary: "SC struck down Sec 66A as unconstitutional for being vague and violating free speech." },
      { case: "State of Maharashtra v. Cyber Stalker (2019)", summary: "Conviction under IPC 354D for persistent online harassment of a woman." }
    ],
    examTags: ["Sec 66A Struck Down", "IPC 354D", "Women's Safety", "Landmark Case"],
    mnemonic: "354D = D for Digital Stalking — follow digits, face justice"
  },
  {
    id: 15,
    icon: "💸",
    title: "Online Fraud / Cyber Fraud",
    section: "Section 66 / 66C / 66D",
    ipc: "IPC 420 / IPC 465 / BNS 318",
    category: "financial",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3-7 Years",
    fine: "₹1-10 Lakhs",
    shortDesc: "Using electronic means to deceive someone for financial gain — includes UPI fraud, investment scams, lottery frauds.",
    legalExplanation: "Online fraud encompasses a wide range of activities: fake investment platforms, lottery scams, advance fee frauds, UPI manipulation, fake e-commerce sites, and more. Multiple IT Act sections apply simultaneously — 66 (system access), 66C (identity theft), 66D (impersonation) — along with IPC 420.",
    studentExplanation: "You get a call saying you've won ₹50 lakhs, pay ₹5000 processing fee. You pay. No prize. That's online fraud. Also includes fake trading apps showing fake profits.",
    realWorldExample: "Jamtara scam — a village-based operation running large-scale SIM swap and vishing frauds, looting crores from bank customers across India.",
    prevention: [
      "Never pay 'processing fees' to claim prizes",
      "Verify investment platforms with SEBI/RBI registration",
      "Use UPI only on official apps",
      "Enable transaction alerts and limits",
      "Report fraud to NCRP (cybercrime.gov.in) and 1930 helpline"
    ],
    caseLaw: [
      { case: "Jamtara Vishing Fraud Case (2019-ongoing)", summary: "Mass prosecution of phone-based banking fraudsters — largest cybercrime crackdown in India." }
    ],
    examTags: ["Most Common Crime", "Online Fraud", "Section 66C", "Helpline 1930"],
    mnemonic: "FRAUD = Fake + Robbery + Acting + Under + Disguise"
  },
  {
    id: 16,
    icon: "🦠",
    title: "Malware Distribution",
    section: "Section 43(c) / Section 66",
    ipc: "IPC 426 / BNS 324",
    category: "system",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹5 Lakhs",
    shortDesc: "Introducing or spreading viruses, malware, Trojans, or other malicious programs in computer systems.",
    legalExplanation: "Section 43(c) deals with the introduction of computer contaminants/viruses. When done dishonestly or fraudulently, Section 66 applies. This covers all forms of malware — viruses, worms, Trojans, spyware, adware, and ransomware.",
    studentExplanation: "Creating and spreading a virus that deletes files, or distributing a keylogger to steal passwords = malware distribution under Sec 43(c) + 66.",
    realWorldExample: "Wannacry ransomware (2017) crippled hospitals, banks and government systems globally. Distribution and deployment of such malware constitutes Section 66 in India.",
    prevention: [
      "Install and regularly update reputed antivirus software",
      "Never open attachments from unknown senders",
      "Keep OS and applications patched",
      "Use application whitelisting in corporate environments",
      "Regular offline backups to prevent ransomware impact"
    ],
    caseLaw: [
      { case: "WannaCry Impact, India CERT-In Advisory (2017)", summary: "CERT-In issued emergency advisories as Indian systems were hit — legal framework under Sec 66 invoked." }
    ],
    examTags: ["Section 43(c)", "Malware", "Virus", "Ransomware"],
    mnemonic: "43C = C for 'Contaminant' — computer contaminant/virus"
  },
  {
    id: 17,
    icon: "🔒",
    title: "Ransomware Attacks",
    section: "Section 43 / 66 / 66F (if national threat)",
    ipc: "IPC 384 / BNS 308",
    category: "system",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years to Life (if 66F)",
    fine: "₹5 Lakhs+",
    shortDesc: "Encrypting victim's data and demanding ransom for decryption key using malware.",
    legalExplanation: "Ransomware attacks combine multiple offences: Section 43 (unauthorized access and damage), Section 66 (hacking with dishonest intent), Section 383/384 IPC (extortion). If the target is critical infrastructure (hospitals, power grids), Section 66F (cyber terrorism) may also apply, carrying life imprisonment.",
    studentExplanation: "Hacker locks your files with encryption and demands ₹5 lakh in Bitcoin to unlock them. The attack = Sec 66. The ransom demand = Extortion (IPC 384). If hospitals/government = Sec 66F.",
    realWorldExample: "AIIMS Delhi ransomware attack (2022) — hackers demanded ₹200 crore ransom, paralysing the hospital's digital operations for weeks.",
    prevention: [
      "Maintain regular offline/cloud backups (3-2-1 rule)",
      "Never pay ransom — report to CERT-In",
      "Segment networks to limit spread",
      "Use endpoint detection and response (EDR) tools",
      "Practice incident response drills"
    ],
    caseLaw: [
      { case: "AIIMS Delhi Ransomware Case (2022)", summary: "NIA and CBI investigation invoked IT Act Sec 66F — state-sponsored attack suspected." }
    ],
    examTags: ["Ransomware", "Section 66F", "AIIMS Attack", "Critical Infrastructure"],
    mnemonic: "RANSOM = Restrict Access + Never Share Key + Seek Money"
  },
  {
    id: 18,
    icon: "🌊",
    title: "DoS / DDoS Attack",
    section: "Section 43(e) / Section 66",
    ipc: "IPC 426 / BNS 324",
    category: "system",
    severity: "high",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹5 Lakhs",
    shortDesc: "Flooding servers with traffic to make services unavailable — Denial of Service or Distributed DoS.",
    legalExplanation: "Section 43(e) covers disruption of computer systems. DDoS attacks that deny authorized users access to services fall under this provision. When done with dishonest intent, Sec 66 applies. If targeting critical infrastructure, Sec 66F may apply.",
    studentExplanation: "Imagine 1 million bots all requesting your website simultaneously, crashing it for real users. That's a DDoS attack — illegal under Sec 43(e).",
    realWorldExample: "In 2022, multiple Indian banking and government websites were targeted by a hacktivist group using DDoS attacks. CERT-In issued advisories under IT Act.",
    prevention: [
      "Use Content Delivery Networks (CDN) with DDoS protection",
      "Implement rate limiting and IP blocking rules",
      "Use cloud-based DDoS mitigation services (Cloudflare, AWS Shield)",
      "Monitor traffic anomalies with SIEM tools",
      "Maintain incident response plan for availability attacks"
    ],
    caseLaw: [
      { case: "Anonymous India DDoS Case (2012)", summary: "Hacktivists downed government sites — first major DDoS action investigated under IT Act 66." }
    ],
    examTags: ["DDoS", "Section 43(e)", "Service Disruption"],
    mnemonic: "DDoS = Drown + Deny + overload + Servers"
  },
  {
    id: 19,
    icon: "📋",
    title: "Electronic Forgery",
    section: "Section 66 / Section 74",
    ipc: "IPC 463-471 / BNS 336-344",
    category: "financial",
    severity: "high",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "2-7 Years",
    fine: "₹2 Lakhs+",
    shortDesc: "Creating or using forged electronic records, documents, or certificates with intent to deceive.",
    legalExplanation: "Section 74 punishes publication of digital signature certificates for fraudulent purposes. Electronic forgery is also covered under Section 66 read with IPC forgery provisions. This includes fake electronic records, altered government certificates, forged digital agreements, and manipulated images of documents.",
    studentExplanation: "Editing a PDF of your marksheet to show 95% instead of 55%, or creating a fake digital ID card = Electronic Forgery.",
    realWorldExample: "Accused submits digitally forged caste certificates to secure government jobs. Detected by verification systems — prosecuted under IT Act and IPC forgery sections.",
    prevention: [
      "Use digital signatures with trusted Certificate Authorities",
      "Implement document verification systems",
      "Use metadata analysis tools to detect editing",
      "Blockchain-based document verification for critical records",
      "Train officials to verify digital documents through official portals"
    ],
    caseLaw: [
      { case: "State v. Fake Certificate Case, Rajasthan (2018)", summary: "Forged digital marksheets detected — IPC and IT Act forgery sections applied." }
    ],
    examTags: ["Section 74", "Electronic Forgery", "Digital Documents"],
    mnemonic: "FORGE = Fake Original Records Generate Evil"
  },
  {
    id: 20,
    icon: "✍️",
    title: "Digital Signature Fraud",
    section: "Section 71 / Section 73 / Section 74",
    ipc: "IPC 463 / BNS 336",
    category: "financial",
    severity: "high",
    bailable: true,
    cognizable: false,
    nature: "Criminal",
    imprisonment: "2 Years",
    fine: "₹1 Lakh",
    shortDesc: "Misrepresenting, fraudulently obtaining, or misusing digital signature certificates.",
    legalExplanation: "Section 71 punishes misrepresentation or suppression of material facts to obtain digital signature certificates. Section 73 prohibits publishing digital signature certificates for fraudulent purposes. Section 74 covers creating or signing documents knowing the signature is false.",
    studentExplanation: "Getting a digital signature certificate by lying about your identity, or using someone else's DSC to sign contracts = Digital Signature Fraud.",
    realWorldExample: "Company directors use forged digital signatures to file fraudulent MCA/ROC documents to transfer company assets — a common corporate crime.",
    prevention: [
      "Protect your DSC USB token with strong passwords",
      "Never share your digital signature token with anyone",
      "Verify DSC certificate authority before accepting signed documents",
      "Revoke DSC immediately if token is lost/stolen",
      "Audit all transactions signed using your DSC regularly"
    ],
    caseLaw: [
      { case: "MCA ROC Fraud Case (2019)", summary: "Company directors used stolen DSC tokens to file fraudulent company records — IT Act Sec 73/74 applied." }
    ],
    examTags: ["Section 71", "Section 73", "DSC Fraud"],
    mnemonic: "71,73,74 = Digital Signature trilogy — Misrepresent, Publish False, Use Fraudulently"
  },
  {
    id: 21,
    icon: "🌐",
    title: "Website Defacement",
    section: "Section 43(a) / Section 66",
    ipc: "IPC 426 / BNS 324",
    category: "system",
    severity: "high",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹5 Lakhs",
    shortDesc: "Unauthorized modification or replacement of a website's content — often for political or ideological reasons.",
    legalExplanation: "Website defacement constitutes unauthorized access (Sec 43a) and damage (Sec 43c). When done with dishonest/fraudulent intent, Section 66 applies. Government website defacement may involve additional charges under Official Secrets Act.",
    studentExplanation: "Hacking into a company's website and replacing the homepage with a 'HACKED BY' message = Website Defacement. Fun for hackers, criminal under IT Act.",
    realWorldExample: "Pakistan-based hacktivist group defaced multiple Indian government websites during Indo-Pak tensions. CERT-In tracked and reported these under IT Act.",
    prevention: [
      "Keep CMS (WordPress, etc.) always updated",
      "Use WAF (Web Application Firewall)",
      "Regular security audits and penetration testing",
      "Restrict admin panel access by IP/2FA",
      "Monitor for unauthorized file changes (file integrity monitoring)"
    ],
    caseLaw: [
      { case: "State v. Website Defacement Case, Gujarat (2012)", summary: "Hacker who defaced police website convicted under IT Act Sec 66." }
    ],
    examTags: ["Website Defacement", "Section 66", "Hacktivism"],
    mnemonic: "DEFACE = Destroy + Erase + Form + Abuse + Content + Engage crime"
  },
  {
    id: 22,
    icon: "📱",
    title: "Social Media Offences",
    section: "Section 66 / 66A (struck down) / 67",
    ipc: "IPC 499-500 / BNS 356",
    category: "content",
    severity: "medium",
    bailable: true,
    cognizable: false,
    nature: "Criminal / Civil",
    imprisonment: "2-3 Years",
    fine: "₹1-5 Lakhs",
    shortDesc: "Posting defamatory, morphed, hateful, or fake content on social media platforms.",
    legalExplanation: "After the striking down of Sec 66A, social media offences are now covered by: Sec 67 (obscene content), Sec 66C/66D (fake profiles/impersonation), IPC 499-500 (defamation — now civil under BNS), and platform-specific IT Rules 2021 obligations. Hate speech may also involve IPC 153A/295A.",
    studentExplanation: "Morphing someone's photo to make obscene images = Sec 67. Creating a fake profile = Sec 66D. Posting hateful content = IPC 153A/295A.",
    realWorldExample: "A person morphs a classmate's photo with an obscene image and circulates it on WhatsApp groups = Sec 66E + Sec 67 + Sec 66D.",
    prevention: [
      "Use privacy settings to limit who can see your photos",
      "Report fake profiles/morphed images to platform and cybercrime.gov.in",
      "Screenshot and preserve evidence before reporting",
      "Platforms must act within 24-72 hours under IT Rules 2021",
      "Use reverse image search to find unauthorized use of your photos"
    ],
    caseLaw: [
      { case: "Shreya Singhal v. Union of India (2015)", summary: "Section 66A struck down as unconstitutional — landmark digital free speech case." }
    ],
    examTags: ["Sec 66A Struck Down", "Social Media", "IT Rules 2021", "Landmark"],
    mnemonic: "SOCIAL = Sharing Offensive Content Invites Act Litigation"
  },
  {
    id: 23,
    icon: "🏢",
    title: "Intermediary Violations",
    section: "Section 79 / IT Rules 2021",
    ipc: "N/A — Platform Liability",
    category: "content",
    severity: "medium",
    bailable: true,
    cognizable: false,
    nature: "Civil / Criminal (if non-compliant)",
    imprisonment: "Up to 2 Years (Officers)",
    fine: "As determined",
    shortDesc: "Social media / internet platforms failing to comply with IT Act rules — due diligence obligations.",
    legalExplanation: "Section 79 provides 'safe harbour' to intermediaries if they follow due diligence norms under IT Rules 2021 (Intermediary Guidelines). Significant Social Media Intermediaries (SSMIs) with 5M+ users must: appoint Chief Compliance Officer, Nodal Contact Person, Grievance Officer; take down flagged content within 24-36 hours; provide traceability for encrypted messages when ordered by court.",
    studentExplanation: "WhatsApp, Twitter, Facebook are 'intermediaries'. If they don't follow government rules (appoint officers, remove content, cooperate with investigations), they lose legal protection and become liable for content on their platform.",
    realWorldExample: "Twitter lost its safe harbour protection in India in 2021 for non-compliance with IT Rules 2021 — lost intermediary status temporarily.",
    prevention: [
      "Platforms must appoint required officers and register with MeitY",
      "Timely compliance with takedown orders",
      "Publish quarterly transparency reports",
      "Maintain user complaint redressal mechanisms",
      "Implement proactive monitoring for illegal content"
    ],
    caseLaw: [
      { case: "Twitter Inc v. Union of India (2021)", summary: "Platform lost safe harbour for failing to appoint required compliance officers under IT Rules 2021." }
    ],
    examTags: ["Section 79", "IT Rules 2021", "Safe Harbour", "Intermediary Liability"],
    mnemonic: "79 = Section 79 = Safe Harbour — follow rules to stay safe"
  },
  {
    id: 24,
    icon: "📡",
    title: "Unauthorized Interception",
    section: "Section 69 / Telegraph Act",
    ipc: "IPC 419 / BNS 319",
    category: "data",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "7 Years",
    fine: "As per court",
    shortDesc: "Illegal interception of electronic communications — email, calls, messages — without government authorization.",
    legalExplanation: "Section 69 authorizes the government to intercept, monitor, or decrypt information in the interest of national security, sovereignty, or investigation of offences. Unauthorized interception (without government order) is a serious criminal offence. The IT (Procedure for Safeguards for Interception) Rules 2009 govern lawful interception.",
    studentExplanation: "Installing spyware on someone's phone to read their WhatsApp messages or record calls without authorization = Unauthorized Interception under Sec 69.",
    realWorldExample: "The Pegasus spyware controversy in India — allegations of unauthorized interception of politicians', journalists' and activists' phones using commercial spyware.",
    prevention: [
      "Use end-to-end encrypted communication apps",
      "Regularly check devices for spyware (use tools like MVT)",
      "Be aware of Pegasus-style zero-click exploits",
      "Report unauthorized surveillance to cybercrime authorities",
      "Organizations must comply with lawful intercept orders only"
    ],
    caseLaw: [
      { case: "PUCL v. Union of India (1996)", summary: "SC laid down guidelines for phone tapping — extended to digital communications under IT Act." },
      { case: "Pegasus Case, Supreme Court (2021)", summary: "SC appointed technical committee to investigate alleged illegal use of spyware on Indian citizens." }
    ],
    examTags: ["Section 69", "Surveillance", "Interception", "Pegasus"],
    mnemonic: "69 = Two faces watching each other = Surveillance provision"
  },
  {
    id: 25,
    icon: "😈",
    title: "Cyber Extortion",
    section: "Section 66 / 66E / IPC 383-384",
    ipc: "IPC 383-385 / BNS 308",
    category: "financial",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3-7 Years",
    fine: "₹2-10 Lakhs",
    shortDesc: "Threatening to harm, expose private data, or perform cyberattack unless paid money — sextortion, data extortion.",
    legalExplanation: "Cyber extortion combines IT Act offences (Sec 66, 66E for private images) with IPC 383-384 (extortion/blackmail). Sextortion — threatening to publish intimate images unless paid — is especially prevalent. The IT Act 66E and IPC 354A/384 jointly address this.",
    studentExplanation: "Hacker obtains your private photos and threatens to post them unless you pay ₹50,000 = Sextortion = Cyber Extortion. Report it — don't pay!",
    realWorldExample: "Honeytrap sextortion network busted in 2021 — fraudsters lured victims through fake profiles on dating apps, recorded video calls, then extorted money.",
    prevention: [
      "NEVER pay cyber extortionists — it encourages them",
      "Report immediately to cybercrime.gov.in or 1930",
      "Preserve all evidence before reporting",
      "Do not share intimate photos with anyone online",
      "Use strong privacy settings and be cautious with video calls"
    ],
    caseLaw: [
      { case: "Sextortion Network Bust, Rajasthan (2021)", summary: "Gang of 50+ arrested for sextortion via fake social media profiles — IT Act + IPC 384 applied." }
    ],
    examTags: ["Sextortion", "Cyber Extortion", "IPC 384", "Section 66E"],
    mnemonic: "EXTORT = Extract + X(rated) + Threaten + Online + Ransom + Trap"
  },
  {
    id: 26,
    icon: "₿",
    title: "Cryptocurrency Fraud",
    section: "Section 66 / 66C / 66D / PMLA",
    ipc: "IPC 420 / BNS 318",
    category: "financial",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal / PMLA",
    imprisonment: "3-7 Years",
    fine: "₹5 Lakhs+ / Asset Confiscation",
    shortDesc: "Fraud involving cryptocurrency — fake exchanges, Ponzi schemes, rug pulls, wallet theft.",
    legalExplanation: "Cryptocurrency fraud involves IT Act provisions (Sec 66, 66C, 66D) combined with PMLA (money laundering) and SEBI regulations. Common forms: fake crypto exchanges, pump-and-dump schemes, wallet hacking, fake NFT marketplaces, and Ponzi schemes. PMLA applies as crypto transactions are now classified as VDA under Finance Act 2022.",
    studentExplanation: "Fake exchange tricks you to deposit Bitcoin → exchange disappears with your funds = Rug Pull/Crypto Fraud. Covered under IT Act + PMLA + IPC 420.",
    realWorldExample: "GainBitcoin Ponzi scheme by Amit Bhardwaj — defrauded 8,000+ investors of ₹2,000 crores in Bitcoin. Arrested under IT Act and PMLA.",
    prevention: [
      "Use only SEBI-registered/RBI-regulated crypto platforms",
      "Store crypto in hardware wallets, not exchange wallets",
      "Verify exchange legitimacy before depositing",
      "Be sceptical of 'guaranteed returns' in crypto",
      "Report crypto fraud to ED (PMLA) and cybercrime portal"
    ],
    caseLaw: [
      { case: "GainBitcoin Case — Amit Bhardwaj (2018)", summary: "India's largest crypto Ponzi scheme — IT Act + PMLA charges, assets seized." }
    ],
    examTags: ["Crypto Fraud", "PMLA", "Section 66", "Virtual Digital Assets"],
    mnemonic: "CRYPTO = Crypt + Robbery + Yet + Prosecution + Trails + Offline"
  },
  {
    id: 27,
    icon: "🎭",
    title: "Deepfake Misuse",
    section: "Section 66E / 67 / 67A",
    ipc: "IPC 499-500 / BNS 356 / IPC 354C",
    category: "emerging",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3-5 Years",
    fine: "₹2-10 Lakhs",
    shortDesc: "Using AI to create realistic fake videos/images of real people — especially for defamation, non-consensual intimate content, or fraud.",
    legalExplanation: "Deepfakes are currently addressed through existing IT Act provisions: Sec 66E (violation of privacy via intimate deepfakes), Sec 67/67A (obscene material), Sec 66D (impersonation using deepfake for fraud). MeitY issued advisories in 2023-24 requiring platforms to detect and remove deepfake content promptly under IT Rules 2021.",
    studentExplanation: "Creating a deepfake video of a politician admitting to corruption, or creating a fake intimate video of a celebrity without consent = Deepfake Misuse. Multiple IT Act sections apply.",
    realWorldExample: "Rashmika Mandanna deepfake controversy (2023) — actor's face swapped onto intimate video; PM Modi called for stricter deepfake laws; MeitY issued emergency advisory to platforms.",
    prevention: [
      "Platforms must implement deepfake detection tools (AI watermarking)",
      "Report deepfake content to platform and cybercrime.gov.in",
      "India working on dedicated deepfake regulations (Digital India Act)",
      "Use ContentCredentials/C2PA standard to authenticate real media",
      "Limit public availability of your photos/videos online"
    ],
    caseLaw: [
      { case: "Rashmika Mandanna Deepfake Case (2023)", summary: "MeitY invoked IT Rules 2021 to direct platforms to remove deepfake content within 24 hours." }
    ],
    examTags: ["Deepfake", "Section 66E", "Emerging Crime", "2023 Advisory", "Most Recent"],
    mnemonic: "DEEPFAKE = Deep AI + Everyone's Face + Abused + Kriminal Evidence"
  },
  {
    id: 28,
    icon: "🤖",
    title: "AI-Enabled Cyber Crimes",
    section: "Section 66 / 66C / 67 / IT Rules 2021",
    ipc: "IPC 420 / BNS 318",
    category: "emerging",
    severity: "critical",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3-5 Years",
    fine: "₹5 Lakhs+",
    shortDesc: "Using artificial intelligence to commit cybercrimes — AI-generated phishing, voice cloning, AI fraud, autonomous malware.",
    legalExplanation: "AI-enabled crimes are the newest frontier in cyber law. These include: AI-generated phishing emails (near-perfect social engineering), voice cloning for fraud, autonomous malware (AI-driven), AI-powered OSINT for stalking, and deepfakes. India does not yet have dedicated AI crime legislation; existing IT Act provisions are applied with IT Rules 2021 requiring platforms to use AI tools to detect such content.",
    studentExplanation: "Hacker uses AI to clone your father's voice and calls you saying 'I had an accident, send ₹1 lakh immediately' = AI Voice Fraud. Still covered under existing IT Act + IPC sections.",
    realWorldExample: "In 2024, multiple Kerala cases reported AI voice cloning fraud where elderly parents received calls from 'children in emergency' — all fake, using 30-second voice samples from social media.",
    prevention: [
      "Create a 'family code word' for emergency situations",
      "Always call back on known number before sending money",
      "Use AI detection tools for voice/video authenticity",
      "India's Digital India Act (upcoming) will address AI crimes",
      "Report AI-enabled fraud to cybercrime.gov.in immediately"
    ],
    caseLaw: [
      { case: "AI Voice Cloning Fraud Cases, Kerala (2024)", summary: "Multiple arrests for AI-generated voice fraud — IT Act 66D and IPC 420 applied." }
    ],
    examTags: ["AI Crime", "Voice Cloning", "Emerging", "2024 Cases", "Digital India Act"],
    mnemonic: "AI CRIME = Automated Intelligent Criminal Replicas Imitating Me Everywhere"
  },
  {
    id: 29,
    icon: "🔗",
    title: "Fake Profiles / Online Impersonation",
    section: "Section 66D / 66C",
    ipc: "IPC 419 / BNS 319",
    category: "identity",
    severity: "high",
    bailable: false,
    cognizable: true,
    nature: "Criminal",
    imprisonment: "3 Years",
    fine: "₹1 Lakh",
    shortDesc: "Creating fake social media profiles or websites impersonating real people, celebrities, or organizations.",
    legalExplanation: "Creating a fake Facebook, Instagram, or LinkedIn profile of a real person and using it to communicate, defraud, or defame them constitutes Section 66D (cheating by impersonation). If it uses stolen credentials/data to build credibility, Section 66C (identity theft) also applies.",
    studentExplanation: "Someone creates a fake Instagram account with your photos and messages your friends asking for money. That's Fake Profile + Cheating by Impersonation = Sec 66D.",
    realWorldExample: "A fraudster created a fake profile of actor Amitabh Bachchan on Instagram and ran a fake cryptocurrency lottery scheme — Sections 66C, 66D, and IPC 420 applied.",
    prevention: [
      "Regularly search your name on social media platforms",
      "Report fake profiles using platform's report tools",
      "Verify accounts requesting money from 'familiar' people",
      "Enable two-factor authentication to prevent account hijacking",
      "File complaint at cybercrime.gov.in for immediate action"
    ],
    caseLaw: [
      { case: "State v. Fake Celebrity Profile Case (2020)", summary: "Fraudsters using fake Bollywood star profiles for crypto scams — convicted under IT Act 66C/66D." }
    ],
    examTags: ["Section 66D", "Fake Profile", "Impersonation", "Social Media"],
    mnemonic: "66D = D for 'Duplicate' — duplicate identity online"
  }
];

/* TIMELINE DATA */
const TIMELINE_DATA = [
  { year: "2000", title: "IT Act, 2000 Enacted", desc: "India's primary cyber law enacted by Parliament on 17 June 2000. Gave legal recognition to electronic transactions, digital signatures, and e-governance. Sections 43, 65, 66, 67, 72 were original provisions." },
  { year: "2004", title: "First IT Act Conviction — Suhas Katti Case", desc: "State of Tamil Nadu v. Suhas Katti — first successful conviction under IT Act. Accused sent obscene and threatening messages about a woman online. Conviction in just 7 days — landmark case for cybercrime prosecution." },
  { year: "2005", title: "BPO Data Theft & Bazee.com Case", desc: "Pune BPO Mphasis fraud exposed data theft vulnerabilities. Bazee.com CEO Avnish Bajaj arrested in MMS obscenity case — highlighted intermediary liability and online obscenity law." },
  { year: "2008", title: "IT (Amendment) Act, 2008", desc: "Landmark amendment added Sections 66A-66F, 67A, 67B, 69A, 72A, 79. Introduced identity theft (66C), cheating by impersonation (66D), privacy violations (66E), cyber terrorism (66F), CSAM (67B), and intermediary guidelines (79)." },
  { year: "2009", title: "IT Rules for Interception & Blocking", desc: "IT (Procedure for Safeguards for Interception) Rules 2009 enacted — governing lawful surveillance and decryption powers under Section 69. Critical for law enforcement and intelligence operations." },
  { year: "2011", title: "IT Rules 2011 — Intermediary Guidelines", desc: "IT (Intermediary Guidelines) Rules 2011 enacted. Required intermediaries to publish privacy policies, remove unlawful content within 36 hours, and cooperate with investigations." },
  { year: "2015", title: "Shreya Singhal — Section 66A Struck Down", desc: "Supreme Court unanimously struck down Section 66A as unconstitutional in Shreya Singhal v. Union of India (AIR 2015 SC 1523). Section 66A was overbroad and violated Article 19(1)(a). Landmark digital free speech judgment." },
  { year: "2021", title: "IT Rules 2021 — Intermediary Guidelines 2.0", desc: "New rules mandated Significant Social Media Intermediaries (5M+ users) to appoint CRO, Nodal Officer, Grievance Officer; enabled traceability for encrypted messages; created Grievance Appellate Committee (GAC) for content moderation disputes." },
  { year: "2022", title: "AIIMS Ransomware Attack & DPDP Act Drafts", desc: "AIIMS Delhi hit by major ransomware attack — highlighted critical infrastructure vulnerabilities. First draft of DPDP (Digital Personal Data Protection) Bill tabled. Section 66F invoked." },
  { year: "2023", title: "DPDP Act 2023 Enacted & Deepfake Advisory", desc: "Digital Personal Data Protection Act 2023 enacted — India's first dedicated data protection law. MeitY issued deepfake advisory following Rashmika Mandanna case requiring platforms to act within 24 hours." },
  { year: "2024", title: "Digital India Act — Proposed Replacement", desc: "Government proposed Digital India Act to replace IT Act 2000 — to address AI crimes, deepfakes, online harms, platform accountability, and emerging technologies. Consultations ongoing." }
];

/* QUIZ QUESTIONS */
const QUIZ_QUESTIONS = [
  { q: "Which section of the IT Act deals with 'Identity Theft'?", opts: ["Section 66B","Section 66C","Section 66D","Section 67"], ans: 1, exp: "Section 66C (inserted by 2008 Amendment) deals with fraudulently using another person's electronic signature, password, or unique identification." },
  { q: "What is the maximum punishment under Section 66F (Cyber Terrorism)?", opts: ["3 Years","7 Years","10 Years","Life Imprisonment"], ans: 3, exp: "Section 66F — Cyber Terrorism — carries the maximum punishment of Life Imprisonment, making it the most severe IT Act offence." },
  { q: "Section 66A of the IT Act was struck down as unconstitutional in which case?", opts: ["Bajaj v. State","Shreya Singhal v. Union of India","PUCL v. Union of India","Suhas Katti Case"], ans: 1, exp: "Shreya Singhal v. Union of India (2015) — Supreme Court struck down Section 66A for violating Article 19(1)(a) of the Constitution." },
  { q: "Which section specifically deals with 'Cheating by Personation' using a computer?", opts: ["Section 66A","Section 66C","Section 66D","Section 66E"], ans: 2, exp: "Section 66D — inserted by IT Amendment 2008 — deals with cheating by personation using any computer resource or communication device." },
  { q: "Child pornography (CSAM) online is specifically covered under which section?", opts: ["Section 67","Section 67A","Section 67B","Section 66E"], ans: 2, exp: "Section 67B (inserted 2008) specifically criminalizes online child sexual abuse material including browsing, downloading, and distributing CSAM." },
  { q: "What is the punishment under Section 66 (Hacking) of the IT Act?", opts: ["1 Year / ₹1L","2 Years / ₹2L","3 Years / ₹5L","5 Years / ₹10L"], ans: 2, exp: "Section 66 provides imprisonment up to 3 years or fine up to ₹5 lakhs or both, for dishonestly or fraudulently committing Section 43 acts." },
  { q: "Which section provides 'Safe Harbour' protection to intermediaries?", opts: ["Section 72","Section 75","Section 79","Section 81"], ans: 2, exp: "Section 79 provides safe harbour to intermediaries — they are not liable for third-party information if they follow due diligence norms under IT Rules 2021." },
  { q: "Section 72A of the IT Act deals with?", opts: ["Interception powers","Penalty for disclosure of information in breach of lawful contract","Tampering with source code","Digital signature fraud"], ans: 1, exp: "Section 72A (2008 Amendment) — Penalty for disclosure of information in breach of a lawful contract — targets intermediaries/service providers who wrongfully share personal data." },
  { q: "Which section covers violation of bodily privacy (capturing private images without consent)?", opts: ["Section 66A","Section 66C","Section 66D","Section 66E"], ans: 3, exp: "Section 66E (2008 Amendment) — intentionally capturing, publishing or transmitting the image of a private area of a person without consent — covers voyeurism." },
  { q: "The first IT Act conviction in India was in which case?", opts: ["Avnish Bajaj Case","Pune BPO Case","State of TN v. Suhas Katti","Shreya Singhal Case"], ans: 2, exp: "State of Tamil Nadu v. Suhas Katti (2004) — first conviction under IT Act for sending obscene and threatening messages about a woman online." },
  { q: "Section 43 of the IT Act deals with?", opts: ["Criminal hacking","Penalties for damage to computer/data without authorization","Cyber terrorism","Obscenity"], ans: 1, exp: "Section 43 provides for civil liability (compensation up to ₹5 crore) for unauthorized access, downloading, introduction of virus, damage, disruption, denial of access, etc." },
  { q: "Under IT Act 2008, which section deals with obscene sexual acts in electronic form?", opts: ["Section 67","Section 67A","Section 67B","Section 67C"], ans: 1, exp: "Section 67A (inserted 2008) deals with material containing sexually explicit acts in electronic form. Punishment: First offence — 5 yrs + ₹10L. Repeat — 7 yrs + ₹10L." },
  { q: "Section 65 of the IT Act protects?", opts: ["Digital Signatures","Source Code","Encrypted Data","Electronic Records"], ans: 1, exp: "Section 65 punishes concealment, destruction, or alteration of source code which is required to be maintained by law — protecting software intellectual property." },
  { q: "Which authority issues emergency advisories for cybersecurity incidents in India?", opts: ["NIA","CBI","CERT-In","TRAI"], ans: 2, exp: "CERT-In (Computer Emergency Response Team — India) under MeitY is India's national nodal agency for cybersecurity incident response." },
  { q: "The IT (Amendment) Act, 2008 inserted how many new sections?", opts: ["3 sections","5 sections","8 sections","More than 10 major additions"], ans: 3, exp: "The 2008 Amendment was comprehensive — inserting 66A-66F, 67A, 67B, 69A, 72A, updating Sections 43, 66, 79, and more — fundamentally transforming the IT Act." }
];

/* FLASHCARD DATA */
const FLASHCARD_DATA = [
  { q: "What is Section 43 of the IT Act?", a: "Civil liability for unauthorized access, downloading, introducing viruses, damage, or denial of service. Compensation up to ₹5 crore.", section: "Section 43" },
  { q: "What is Section 66 of the IT Act?", a: "Criminal hacking — Section 43 acts done dishonestly or fraudulently. Punishment: 3 years imprisonment + ₹5 lakh fine.", section: "Section 66" },
  { q: "What does Section 66C deal with?", a: "Identity Theft — fraudulently using another person's electronic signature, password, or unique identification feature. Punishment: 3 years + ₹1 lakh.", section: "Section 66C (2008)" },
  { q: "What does Section 66D deal with?", a: "Cheating by Personation — cheating someone by impersonating another person using computer/communication device. 3 years + ₹1 lakh.", section: "Section 66D (2008)" },
  { q: "What does Section 66E deal with?", a: "Violation of Privacy — capturing, publishing, or transmitting images of private areas without consent (voyeurism/intimate images). 3 years + ₹2 lakh.", section: "Section 66E (2008)" },
  { q: "What is the punishment under Section 66F (Cyber Terrorism)?", a: "Life Imprisonment — the most severe punishment in the IT Act, for threatening national security/sovereignty using computer resources.", section: "Section 66F (2008)" },
  { q: "What does Section 65 cover?", a: "Tampering with Computer Source Code — concealing, destroying, or altering source code required to be maintained by law. 3 years + ₹2 lakh.", section: "Section 65" },
  { q: "What does Section 67 cover?", a: "Publishing or transmitting obscene material in electronic form. First offence: 3 years + ₹5 lakh. Repeat: 5 years + ₹10 lakh.", section: "Section 67" },
  { q: "What is Section 67B?", a: "Online Child Sexual Abuse Material (CSAM) — publishing, transmitting, or collecting sexually explicit content involving children. 5-7 years + ₹10 lakh.", section: "Section 67B (2008)" },
  { q: "Why was Section 66A struck down?", a: "SC struck down Sec 66A in Shreya Singhal v. Union of India (2015) as it was unconstitutionally vague and violated Article 19(1)(a) — freedom of speech.", section: "Section 66A — STRUCK DOWN" },
  { q: "What is Section 79 of the IT Act?", a: "Safe Harbour for intermediaries — platforms not liable for third-party content if they follow due diligence norms under IT Rules 2021.", section: "Section 79" },
  { q: "What is Section 72 of the IT Act?", a: "Penalty for breach of confidentiality — disclosing information accessed under IT Act powers without consent. 2 years + ₹1 lakh.", section: "Section 72" },
  { q: "What is Section 69 of the IT Act?", a: "Power to issue directions for interception, monitoring, or decryption of information — lawful surveillance provision for national security.", section: "Section 69" },
  { q: "What year was the IT Act enacted?", a: "2000 — The Information Technology Act was enacted on 17 June 2000 and came into force on 17 October 2000.", section: "IT Act, 2000" },
  { q: "What is the helpline number for cyber fraud in India?", a: "1930 — National Cybercrime Helpline. Also report at cybercrime.gov.in for all cyber offences.", section: "MHA Cybercrime Portal" },
  { q: "What does CERT-In stand for?", a: "Computer Emergency Response Team — India. National nodal agency under MeitY for cybersecurity incident response and advisories.", section: "CERT-In" },
  { q: "What is the DPDP Act 2023?", a: "Digital Personal Data Protection Act 2023 — India's first dedicated data protection law governing collection, processing, and storage of personal data.", section: "DPDP Act 2023" },
  { q: "What is Section 43(c) of the IT Act?", a: "Introduction of computer contaminant or virus — penalizes spreading malware, viruses, ransomware into computer systems.", section: "Section 43(c)" },
  { q: "What does 'cognizable offence' mean?", a: "Police can arrest without a warrant and begin investigation without court permission. Most serious IT Act offences (Sec 66F, 66, 67B) are cognizable.", section: "Criminal Procedure" },
  { q: "What are 'Significant Social Media Intermediaries' (SSMI)?", a: "Platforms with 5 million+ registered users in India — must appoint Chief Compliance Officer, Nodal Officer, Grievance Officer under IT Rules 2021.", section: "IT Rules 2021" }
];

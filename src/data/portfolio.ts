// Central source of truth for profile, projects, skills and engineering stories.
export const profile = {
  name: "Shivakumar Narsing",
  firstName: "Shivakumar",
  role: "React Native Developer & Mobile Software Engineer",
  location: "Hyderabad, India",
  email: "narsingshivakumar10@gmail.com",
  linkedin: "https://www.linkedin.com/in/narshingshivakumar/",
  github: "https://github.com/NarsingShivakumar",
  resume: "/Shivakumar_Narsing_React_Native_Mobile_Developer_Resume.pdf",
  introduction:
    "I build production mobile applications across healthcare and fintech, specializing in WebRTC telemedicine, Socket.IO real-time communication, digital lending, secure payments, native Android SDKs, medical IoT and offline-first architecture.",
};

export type Project = {
  number: string;
  label: string;
  name: string;
  tagline: string;
  description: string;
  contributions: string[];
  technologies: string[];
  theme: "reach" | "jeevika" | "metrics" | "auth" | "esp32";
  category: "Healthcare" | "Fintech" | "Security" | "IoT";
  image?: string;
  video?: string;
  link?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    label: "Healthcare · Telemedicine · Real-Time Systems",
    name: "REACH",
    tagline: "Real-time care. Connected diagnostics.",
    description:
      "Rapid Emergency Attentive Care Hotline — a connected telemedicine and clinical kiosk platform bringing doctors, patients and diagnostic devices together through real-time consultations and reliable healthcare workflows.",
    contributions: [
      "Developed WebRTC audio/video consultations, camera and microphone switching, Socket.IO signaling and real-time consultation events.",
      "Built patient–doctor communication, multilingual speech and translation workflows, and connection-state handling for network interruptions.",
      "Integrated 10+ healthcare devices using BLE/GATT, Bluetooth Classic, NFC, USB/UVC, vendor SDKs and Java/Kotlin native modules.",
      "Implemented offline-first vitals and report workflows with SQLite and WatermelonDB, local persistence and backend synchronization.",
      "Built NFC-assisted pairing, BLE notification handling and diagnostic packet parsing for ECG, stethoscope, SpO₂, BP and glucose devices.",
      "Developed controller/host communication over Wi-Fi hotspots and LAN TCP/IP, including connection recovery and device-state coordination.",
    ],
    technologies: [
      "React Native CLI",
      "WebRTC",
      "Socket.IO",
      "Real-time communication",
      "TypeScript",
      "Android Native",
      "BLE / GATT",
      "NFC / USB",
      "TCP/IP",
      "Vendor SDKs",
      "WatermelonDB",
      "SQLite",
    ],
    theme: "reach",
    category: "Healthcare",
    link: "https://www.reachaimedtech.com/",
    linkLabel: "Explore REACH platform",
  },
  {
    number: "02",
    label: "Fintech · Digital Lending · Payments",
    name: "Jeevika Nidhi",
    tagline: "Secure financial workflows, from onboarding to repayment.",
    description:
      "A digital lending and financial services mobile application supporting loan origination, multi-stage approvals, customer identity verification, EMI repayments and location-aware field operations.",
    contributions: [
      "Developed digital loan application, approval and loan-management workflows with multi-stage business processes.",
      "Integrated payment gateways and EMI repayment workflows, including transaction-facing application states.",
      "Built digital KYC, document capture and identity-verification workflows, including OCR-based data extraction.",
      "Implemented GPS geofencing, Google Maps integration, geotagged image uploads and field-agent location verification.",
      "Applied Android Keystore, encryption, tokenization and secure storage for sensitive mobile application data.",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Payment Gateways",
      "Digital Lending",
      "EMI",
      "OCR / KYC",
      "Android Keystore",
      "Google Maps",
      "GPS Geofencing",
      "Geotagging",
      "REST APIs",
    ],
    theme: "jeevika",
    category: "Fintech",
  },
  {
    number: "03",
    label: "Healthcare · Analytics · Health Records",
    name: "REACH AI Health Metrics",
    tagline: "A clearer picture of employee health.",
    description:
      "A role-based healthcare application for accessing diagnostic results, clinical certificates, medical records and structured vital-sign analytics.",
    contributions: [
      "Built role-based access and healthcare workflows for viewing health records and diagnostic results.",
      "Created structured vitals displays, health analytics, report screens and in-app PDF/document viewing.",
      "Connected secure REST APIs with reusable mobile UI components and Redux Toolkit state management.",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "REST APIs",
      "Role-Based Access",
      "Health Analytics",
      "PDF Viewer",
    ],
    theme: "metrics",
    category: "Healthcare",
  },
  {
    number: "04",
    label: "Enterprise · Mobile Security · Authentication",
    name: "Mobile Authenticator",
    tagline: "Security that stays out of the way.",
    description:
      "A mobile authenticator focused on secure enterprise access, device-bound identity and offline one-time password generation.",
    contributions: [
      "Developed biometric sign-in and device identity verification flows.",
      "Implemented time-based one-time passwords (TOTP) and secure token storage.",
      "Designed clear, accessible authentication states for mobile users.",
    ],
    technologies: [
      "React Native",
      "Biometrics",
      "TOTP",
      "Secure Storage",
      "Device Binding",
      "Android Keystore",
    ],
    theme: "auth",
    category: "Security",
  },
  {
    number: "05",
    label: "Embedded IoT · ESP32 · Connected Apps",
    name: "ESP32 & IoT Connected Apps",
    tagline: "Small devices. Real connections.",
    description:
      "Mobile-side IoT integration work connecting ESP32-class hardware and device controllers over BLE and local Wi-Fi.",
    contributions: [
      "Worked on IoT app connectivity for ESP32 and similar devices through mobile-to-device links.",
      "Built device-state and command workflows around Bluetooth and hotspot/local-IP networking.",
      "Focused on connection lifecycle, sensor data handling and responsive monitoring interfaces.",
    ],
    technologies: [
      "ESP32",
      "IoT Apps",
      "BLE / GATT",
      "Wi-Fi",
      "Local IP",
      "Device-to-device",
    ],
    theme: "esp32",
    category: "IoT",
  },
];

export const capabilities = [
  {
    number: "01",
    title: "Healthcare & real-time communication",
    detail:
      "WebRTC consultations, Socket.IO signaling, real-time clinical workflows, diagnostic data and reliable offline care.",
  },
  {
    number: "02",
    title: "Fintech & secure financial workflows",
    detail:
      "Digital lending, loan approvals, payments, EMI, digital KYC, geofencing and secure mobile storage.",
  },
  {
    number: "03",
    title: "Native modules & connected devices",
    detail:
      "Java/Kotlin Android modules, vendor SDKs, medical IoT, BLE/GATT, NFC, USB/UVC, ESP32 and local TCP/IP communication.",
  },
  {
    number: "04",
    title: "Architecture & production reliability",
    detail:
      "Redux Toolkit, RTK Query, REST APIs, WatermelonDB, SQLite, offline sync, secure authentication and mobile releases.",
  },
];

export const skillGroups = [
  {
    title: "Core mobile engineering",
    items: [
      "React Native CLI",
      "React.js",
      "TypeScript",
      "JavaScript",
      "Android",
      "iOS",
      "React Navigation",
      "Reusable Components",
      "Responsive Layouts",
    ],
  },
  {
    title: "Real-time communication",
    items: [
      "WebRTC",
      "Socket.IO",
      "WebSocket Transport / Signaling",
      "Audio / Video Consultations",
      "TCP/IP Sockets",
      "Camera / Mic Switching",
      "Connection Recovery",
      "Real-Time Events",
    ],
  },
  {
    title: "Healthcare engineering",
    items: [
      "Telemedicine",
      "Healthcare IoT",
      "Medical Device SDKs",
      "Patient Monitoring",
      "Diagnostic Workflows",
      "Clinical Reports",
      "Health Analytics",
      "PDF / Document Handling",
      "Sensor Packet Parsing",
      "ECG / Stethoscope / SpO₂",
    ],
  },
  {
    title: "Fintech engineering",
    items: [
      "Payment Gateway Integration",
      "Digital Lending",
      "Loan Origination",
      "Multi-Stage Approvals",
      "EMI / Repayments",
      "Digital KYC",
      "OCR",
      "Google Maps",
      "GPS Geofencing",
      "Geotagged Verification",
    ],
  },
  {
    title: "Native & connected systems",
    items: [
      "Java",
      "Kotlin",
      "Android SDK",
      "Custom Native Modules",
      "Vendor SDK Integration",
      "BLE / GATT",
      "Bluetooth Classic",
      "NFC",
      "USB / UVC",
      "ESP32 / IoT",
      "Wi-Fi Hotspot / LAN",
      "Device-to-Device Communication",
    ],
  },
  {
    title: "Architecture & data management",
    items: [
      "Redux Toolkit",
      "RTK Query",
      "REST APIs",
      "Axios",
      "SQLite",
      "WatermelonDB",
      "Offline-First Architecture",
      "Background Sync",
      "Local Action Queues",
    ],
  },
  {
    title: "Mobile security & identity",
    items: [
      "Biometrics",
      "TOTP",
      "Android Keystore",
      "Secure Token Storage",
      "Encryption / Tokenization",
      "Device Binding",
      "Role-Based Access",
      "Identity Verification",
    ],
  },
  {
    title: "Production & release engineering",
    items: [
      "Firebase",
      "Crashlytics",
      "FCM",
      "Native Debugging",
      "Gradle",
      "Git / GitHub",
      "Google Play Console",
      "App Store Connect",
    ],
  },
];

export const career = [
  {
    role: "Associate Mobile Application Developer",
    company: "Leadwinner Corp Pvt Ltd",
    period: "Dec 2024 — Present",
    description:
      "Building production React Native applications across healthcare and fintech: WebRTC consultations, Socket.IO events, diagnostic device SDKs, digital lending and payments, secure identity workflows, native Android modules, offline sync and mobile releases.",
  },
];

export type EngineeringFlow = {
  id: string;
  shortTitle: string;
  category: string;
  overline: string;
  title: string;
  description: string;
  steps: string[];
  details: string[];
  tech: string[];
};

// Descriptions summarize experience; sequences are illustrative, not proprietary architecture.
export const engineeringFlows: EngineeringFlow[] = [
  {
    id: "realtime",
    shortTitle: "WebRTC & telemedicine",
    category: "Real-time media and signaling",
    overline: "REAL-TIME HEALTHCARE",
    title: "Connect patients and doctors in real time.",
    description:
      "Telemedicine brings media capture, call signaling, session state and network recovery together. WebRTC handles media; Socket.IO coordinates consultation events and signaling. WebSocket is a transport Socket.IO can use, not the same protocol.",
    steps: [
      "Call / signaling",
      "WebRTC peers",
      "Audio / video",
      "Consultation UI",
    ],
    details: [
      "Build patient–doctor audio/video consultations and camera/microphone switching.",
      "Coordinate consultation events and call state with Socket.IO; handle connectivity changes and reconnection workflows.",
      "Support multilingual transcription/translation flows, notifications and production troubleshooting.",
    ],
    tech: [
      "WebRTC",
      "Socket.IO",
      "WebSocket Transport",
      "Audio / Video",
      "FCM",
    ],
  },
  {
    id: "fintech",
    shortTitle: "Lending & payments",
    category: "Financial workflows",
    overline: "FINTECH ENGINEERING",
    title: "From digital onboarding to repayments.",
    description:
      "Financial mobile workflows coordinate identity verification, location checks, loan application states, approvals and payment interfaces. The server remains authoritative for financial transaction state.",
    steps: [
      "KYC / location",
      "Loan application",
      "Approval flow",
      "EMI / payments",
    ],
    details: [
      "Build loan application and multi-stage approval workflows with customer identity verification.",
      "Integrate payment gateways and repayment interfaces; represent payment and application states clearly.",
      "Use GPS geofencing, geotagged evidence and secure storage for sensitive field workflows.",
    ],
    tech: [
      "Digital Lending",
      "Payment Gateways",
      "EMI",
      "OCR / KYC",
      "Google Maps",
      "Geofencing",
    ],
  },
  {
    id: "ble",
    shortTitle: "Medical IoT & BLE",
    category: "Wireless diagnostics",
    overline: "CONNECTED HEALTHCARE",
    title: "From sensor packets to usable measurements.",
    description:
      "Healthcare hardware integration means handling the device lifecycle, not merely displaying a final reading.",
    steps: [
      "BLE discovery",
      "GATT connect",
      "Notify & parse",
      "Vitals / report",
    ],
    details: [
      "Discover and connect devices; subscribe to characteristic notifications and parse measurement payloads.",
      "Handle disconnects, reconnection, permissions and device-specific Android behavior.",
      "Turn data from ECG, stethoscope, SpO₂, BP and other sensors into mobile diagnostic workflows.",
    ],
    tech: [
      "BLE",
      "GATT",
      "Bluetooth Classic",
      "Java / Kotlin",
      "React Native",
      "Device SDKs",
    ],
  },
  {
    id: "offline",
    shortTitle: "Offline-first data",
    category: "Sync & architecture",
    overline: "RESILIENT MOBILE DATA",
    title: "Keep critical workflows moving offline.",
    description:
      "Connectivity can disappear during field deployments, so critical local records must survive temporary network failures.",
    steps: [
      "Capture data",
      "Local database",
      "Sync / reconcile",
      "Backend API",
    ],
    details: [
      "Persist patient vitals and reports locally using SQLite and WatermelonDB.",
      "Model offline queues and synchronization rather than relying on uninterrupted internet.",
      "Use Redux Toolkit / RTK Query and REST APIs to manage application and server state.",
    ],
    tech: ["WatermelonDB", "SQLite", "Redux Toolkit", "RTK Query", "REST APIs"],
  },
  {
    id: "security",
    shortTitle: "Mobile security",
    category: "Identity & protected data",
    overline: "SENSITIVE DATA HANDLING",
    title: "Build trust into every workflow.",
    description:
      "Healthcare and financial applications require secure handling of identity, application tokens and sensitive local data.",
    steps: [
      "Identity / KYC",
      "Secure storage",
      "Policy checks",
      "Protected workflow",
    ],
    details: [
      "Apply Android Keystore, encryption, tokenization and secure storage to sensitive mobile workflows.",
      "Integrate biometric authentication, device identity verification and OTP/TOTP flows.",
      "Implement GPS geofencing, payment-related constraints and capture location context where required.",
    ],
    tech: [
      "Android Keystore",
      "Biometrics",
      "TOTP",
      "Secure Storage",
      "OCR / KYC",
      "Geofencing",
    ],
  },
  {
    id: "native",
    shortTitle: "Native modules & SDKs",
    category: "Android integrations",
    overline: "BEYOND JAVASCRIPT",
    title: "Bridge React Native to real hardware.",
    description:
      "Custom Android native modules expose SDK functionality and hardware capabilities to React Native applications.",
    steps: [
      "Vendor SDK / USB",
      "Kotlin / Java",
      "RN native bridge",
      "App feature",
    ],
    details: [
      "Integrate medical vendor SDKs, device permissions, native callbacks and custom hardware interfaces.",
      "Implement Android modules that expose native events and device data to React Native screens and state.",
      "Work with external USB/UVC cameras, audio devices and platform-specific debugging.",
    ],
    tech: [
      "Android SDK",
      "Java",
      "Kotlin",
      "Native Modules",
      "USB / UVC",
      "Third-party SDKs",
    ],
  },
  {
    id: "local",
    shortTitle: "Hotspot & TCP/IP",
    category: "Device-to-device networking",
    overline: "LOCAL NETWORK COMMUNICATION",
    title: "Connect devices without a cloud dependency.",
    description:
      "A controller and host communicate over a shared Wi-Fi network or hotspot using reachable local IP endpoints.",
    steps: [
      "Join hotspot / LAN",
      "Connect by IP",
      "Exchange events",
      "Handle reconnection",
    ],
    details: [
      "Set up host-to-controller communication on the same local network using IP-address-based endpoints.",
      "Coordinate device-to-device commands, test state and real-time messages.",
      "Account for Wi-Fi loss, stale connection state, host reachability and network recovery.",
    ],
    tech: [
      "TCP/IP",
      "Wi-Fi Hotspot",
      "LAN",
      "Host / Controller",
      "Connection Lifecycle",
    ],
  },
  {
    id: "esp32",
    shortTitle: "ESP32 & IoT",
    category: "Connected controllers",
    overline: "CONNECTED DEVICE APPLICATIONS",
    title: "An app that talks to the physical world.",
    description:
      "ESP32-class hardware brings discovery, device status, commands and connectivity into the mobile experience.",
    steps: [
      "ESP32 / sensor",
      "BLE or Wi-Fi",
      "Data / commands",
      "Mobile controller",
    ],
    details: [
      "Connect mobile interfaces to ESP32-class devices using the available wireless channel.",
      "Build monitoring and control flows around device state, commands and sensor readings.",
      "Handle network availability, disconnects and understandable connection feedback.",
    ],
    tech: ["ESP32", "IoT Apps", "BLE / GATT", "Wi-Fi", "Local IP"],
  },
];

export const diagnosticDevices = [
  "6 / 12-lead ECG",
  "AI stethoscope",
  "Spirometry",
  "Blood pressure",
  "SpO₂",
  "Glucometer",
  "Weight scale",
  "Hemoglobin",
  "Creatinine",
  "Lipid profile",
  "USB camera / audio",
  "ESP32 / IoT controllers",
];

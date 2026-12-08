import { ArrowUpRight, Download } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "../data/portfolio";

const details = [
  "Developed React Native healthcare applications with WebRTC audio/video consultations, Socket.IO signaling, real-time clinical events and media-device controls.",
  "Developed digital lending, multi-stage approvals, payment gateway and EMI workflows, digital KYC, OCR and GPS-based geofencing for financial services.",
  "Integrated 10+ medical devices through Java/Kotlin native modules, vendor SDKs, BLE/GATT, NFC, USB/UVC and local TCP/IP networking.",
  "Built offline-first data workflows with SQLite and WatermelonDB, Redux Toolkit / RTK Query, secure authentication, native debugging and mobile releases.",
];
export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="experience-section experience-editorial section-pad"
    >
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div>
              <span className="section-eyebrow">06 / EXPERIENCE</span>
              <h2>
                Hands-on work.
                <br />
                <em>Real-world systems.</em>
              </h2>
            </div>
            <p>
              Production mobile engineering across healthcare, fintech,
              real-time media, native integrations, secure data and dependable
              releases.
            </p>
          </div>
        </Reveal>
        <div className="editorial-experience-list">
          <Reveal>
            <article className="editorial-experience-item">
              <div className="editorial-experience-meta">
                <span>2024 — PRESENT</span>
                <span>FULL-TIME · HYDERABAD</span>
              </div>
              <div className="editorial-experience-body">
                <span className="experience-kind">PROFESSIONAL EXPERIENCE</span>
                <h3>Associate Mobile Application Developer</h3>
                <p className="experience-company">Leadwinner Corp Pvt Ltd</p>
                <p>
                  Building and shipping production React Native applications
                  across healthcare and financial services, from telemedicine
                  and connected diagnostics to secure digital lending and
                  payments.
                </p>
                <ul>
                  {details.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="editorial-experience-tags">
                  {[
                    "React Native",
                    "TypeScript",
                    "WebRTC",
                    "Socket.IO",
                    "Payments",
                    "KYC / OCR",
                    "Java / Kotlin",
                    "BLE / NFC / USB",
                    "WatermelonDB",
                  ].map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
          <Reveal>
            <article className="editorial-experience-item">
              <div className="editorial-experience-meta">
                <span>2021 — 2023</span>
                <span>TELANGANA, INDIA</span>
              </div>
              <div className="editorial-experience-body">
                <span className="experience-kind">ACADEMIC FOUNDATION</span>
                <h3>Master of Science, Computer Science</h3>
                <p className="experience-company">Kakatiya University</p>
                <p>
                  Formal training in software development, computer science
                  principles and technical problem-solving, applied to
                  real-world mobile systems.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
        <Reveal>
          <a className="experience-download" href={profile.resume} download>
            Download résumé <Download size={16} />
            <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

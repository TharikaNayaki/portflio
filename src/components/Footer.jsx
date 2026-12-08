import { ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          &copy; {year} {PROFILE.name} · {PROFILE.degree}, {PROFILE.college}
        </span>
        <a
          href="#home"
          style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", color: "var(--violet-bright)" }}
        >
          <span>Back to top</span>
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}

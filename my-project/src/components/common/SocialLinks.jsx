import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import "./SocialLinks.css";

export default function SocialLinks() {
  return (
    <>
      <a
        href="https://www.youtube.com/@hmiftelkompurwokerto9584"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube HMIF Telkom University Purwokerto"
      >
        <FaYoutube className="social-logo social-logo--youtube" aria-hidden="true" />
      </a>
      <a
        href="https://www.instagram.com/hmif_telkompurwokerto/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram HMIF Telkom University Purwokerto"
      >
        <FaInstagram className="social-logo social-logo--instagram" aria-hidden="true" />
      </a>
      <a
        href="https://www.linkedin.com/company/hmif-it-telkom-purwokerto/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn HMIF Telkom University Purwokerto"
      >
        <FaLinkedinIn className="social-logo social-logo--linkedin" aria-hidden="true" />
      </a>
    </>
  );
}

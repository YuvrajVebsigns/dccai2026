import { FaLinkedinIn } from 'react-icons/fa6';

export default function FounderLinkedInLink() {
  return (
    <a
      href="https://www.linkedin.com/in/mathuranoop?originalSubdomain=ae"
      target="_blank"
      rel="noopener noreferrer"
      className="founder-linkedin-link"
      aria-label="Anoop Mathur on LinkedIn"
    >
      <FaLinkedinIn size={18} aria-hidden="true" />
    </a>
  );
}

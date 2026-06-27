import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { profile } from "@/lib/data";

export default function SocialLinks({ size = 22 }: { size?: number }) {
  const links = [
    { href: profile.socials.github, label: "GitHub", Icon: FaGithub },
    { href: profile.socials.linkedin, label: "LinkedIn", Icon: FaLinkedin },
    { href: profile.socials.email, label: "Email", Icon: FiMail },
  ];

  return (
    <div className="flex items-center gap-5">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label={label}
          className="text-muted transition-colors hover:text-primary"
        >
          <Icon size={size} />
        </a>
      ))}
    </div>
  );
}

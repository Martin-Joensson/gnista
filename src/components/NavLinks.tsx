import { Link } from "react-router";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Styles", to: "/styles" },
  { label: "Inspiration", to: "/inspiration" },
  { label: "Demo Api", to: "/demo-api" },
];

type NavLinksProps = {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

export const NavLinks = ({
  className = "",
  linkClassName = "",
  onNavigate,
}: NavLinksProps) => {
  return (
    <nav className={className} aria-label="Main navigation">
      {navLinks.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          onClick={onNavigate}
          className={linkClassName}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};
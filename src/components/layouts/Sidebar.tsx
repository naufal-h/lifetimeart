import Link from "next/link";

type NavLink = {
  href: string;
  label: string;
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLink[];
}

export default function Sidebar({ isOpen, onClose, navLinks }: SidebarProps) {
  return (
    <div
      className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "pointer-events-none opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
    >
      <div
        className={`absolute inset-0 bg-black/95 backdrop-blur-md transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex h-full flex-col justify-center">
          <ul className="pl-18 space-y-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block py-4 text-2xl font-medium text-white transition-colors duration-300 hover:text-gray-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

import { faHome, faRegistered } from "@fortawesome/free-regular-svg-icons";
import { faBox, faSignIn } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

const links = [
  { name: "Home", href: "/", icon: faHome },
  { name: "Cart", href: "/cart", icon: faBox },
  { name: "Register", href: "/register", icon: faRegistered },
  { name: "Sign-in", href: "/signin", icon: faSignIn },
];

export default function Nav() {
  return (
    <nav className="flex items-center justify-between p-4 w-2xl">
      {links.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          className="bg-gray-200 text-gray-800 px-3 py-2 rounded-full flex items-center"
        >
          {link.icon && (
            <FontAwesomeIcon
              icon={link.icon}
              width={20}
              height={20}
              className="mr-2 mb-1 inline-block"
            />
          )}
          <p className="inline-block">{link.name}</p>
        </Link>
      ))}
    </nav>
  );
}

"use client";

import Link from "next/link";
import Container from "../Container";
import { usePathname } from "next/navigation";

const Header = () => {
  const navItems = [
    { id: 1, href: "/", title: "home" },
    { id: 2, href: "/catalog", title: "catalog" },
    { id: 3, href: "/about", title: "about" },
    { id: 4, href: "/contact", title: "contact" },
  ];

  const pathName = usePathname();
  console.log(pathName);

  return (
    <header className="py-8 bg-slate-900 text-white">
      <Container>
        <nav className="flex items-center justify-between">
          <div>
            <Link
              href="/"
              className="capitalize text-3xl font-medium text-amber-300"
            >
              logo
            </Link>
          </div>
          <div className="flex items-center gap-x-5">
            {navItems.map(({ id, href, title }) => {
              return (
                <Link
                  key={id}
                  href={href}
                  className={`relative capitalize text-2xl font-light ${
                    pathName === href ? "active" : "passive"
                  }`}
                >
                  {title}
                </Link>
              );
            })}
          </div>
        </nav>
      </Container>
    </header>
  );
};

export default Header;

"use client";

import Logo from "@/public/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { BiMenu, BiX, BiChevronDown } from "react-icons/bi";
import { links, NavLink } from "./links";
import { useLocale, useTranslations } from "next-intl";
import Cookies from "js-cookie";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const router = useRouter();
  const locale = useLocale();
  const pathName = usePathname();
  const t = useTranslations("Globals");

  const normalizedPath = pathName.startsWith(`/${locale}`)
    ? pathName.replace(`/${locale}`, "")
    : pathName;

  const handleLanguageChange = (selectedLocale: string) => {
    Cookies.set("NEXT_LOCALE", selectedLocale, { expires: 365 });

    let newPath;
    if (selectedLocale === "en") {
      newPath = normalizedPath === "" ? "/" : normalizedPath;
    } else {
      newPath = `/ar${normalizedPath === "" ? "/" : normalizedPath}`;
    }
    router.push(newPath);
    setIsLangMenuOpen(false);
  };

  const languageOptions = [
    { key: "en", label: "English" },
    { key: "ar", label: "العربية" },
  ];

  return (
    <nav className="z-50 
       mx-auto bg-[#e7e3e1f4] w-full py-4 shadow-md ">
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <Link href={locale === "en" ? "/" : "/ar"}>
          <Image src={Logo} alt="Logo" width={100} height={40} />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8  text-base">
          {links.map((link: NavLink) => (
            <Link
              key={link.label}
              href={locale === "en" ? link.href : `/${locale}${link.href}`}
              className="transition hover:opacity-80"
            >
              {t(link.label)}
            </Link>
          ))}
        </div>

         <div className="flex items-center gap-4 space-x-4">
          {/* Language Dropdown */}
          <div className="relative">
            <button
              className="flex items-center gap-1 border border-white/20 px-4 py-2 rounded-md text-sm hover:bg-white/10 transition"
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
            >
              {locale === "ar" ? "AR" : "EN"}
              <BiChevronDown className="text-lg" />
            </button>

            {isLangMenuOpen && (
              <div className="absolute right-0 mt-2 w-32 rounded-md bg-[#ffffff] shadow-lg z-50">
                {languageOptions.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => handleLanguageChange(item.key)}
                    className={`block w-full px-4 py-2 text-left text-sm hover:bg-white/10 ${
                      item.key === locale ? "bg-white/20" : ""
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

         
           <button
            className="md:hidden p-2 border border-white/20 rounded-md"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <BiX className="text-xl" /> : <BiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#fffefe]  px-4 py-4 space-y-4">
          {links.map((link: NavLink) => (
            <Link
              key={link.label}
              href={locale === "en" ? link.href : `/${locale}${link.href}`}
              className="block transition hover:opacity-80"
              onClick={() => setIsMenuOpen(false)}
            >
              {t(link.label)}
            </Link>
          ))}

          

        </div>
      )}
    </nav>
  );
}

"use client";
import { GrTechnology } from "react-icons/gr";
import { IoCloseSharp } from "react-icons/io5";

import Link from "next/link";
import style from "./header.module.css";
import { useState } from "react";
import { IoMenu } from "react-icons/io5";

interface navbarProps {
  idAdmin: boolean;
}

const Navbar = ({ idAdmin }: navbarProps) => {
  const [toggle, setToggel] = useState(false);
  return (
    <nav className={style.navbar}>
      <div>
        <Link href="/" className={style.logo}>
          <GrTechnology />
        </Link>
        <div className={style.menu}>
          {!toggle ? (
            <IoMenu onClick={() => setToggel((prev) => !prev)} />
          ) : (
            <IoCloseSharp onClick={() => setToggel((prev) => !prev)} />
          )}
        </div>
      </div>

      <div
        className={style.navLinksWrapper}
        style={{
          clipPath: (toggle && "polygon(0 0, 100% 0, 100% 100%, 0 100%)") || "",
        }}
      >
        <ul className={style.navLinks}>
          <Link
            onClick={() => setToggel(false)}
            className={style.navLink}
            href="/"
          >
            home
          </Link>
          <Link
            onClick={() => setToggel(false)}
            className={style.navLink}
            href="/about"
          >
            about
          </Link>
          <Link
            onClick={() => setToggel(false)}
            className={style.navLink}
            href="/articles?pageNumber=1"
          >
            articles
          </Link>
          {idAdmin && (
            <Link
              onClick={() => setToggel(false)}
              className={style.navLink}
              href="/admin"
            >
              admin
            </Link>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

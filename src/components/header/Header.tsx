import Link from "next/link";

import style from "./header.module.css";
import Navbar from "./Navbar";

import { cookies } from "next/headers";
import { verifyTokenForPage } from "@/utils/verifyToken";
import LogoutButton from "./LogoutButton";

const Header = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("jwtToken")?.value || "";
  const payload = verifyTokenForPage(token);
  return (
    <header className={style.header}>
      <Navbar idAdmin={payload?.isAdmin || false} />
      <div className={style.right}>
        {payload ? (
          <>
            <strong>{payload.username}</strong>
            <LogoutButton />
          </>
        ) : (
          <>
            <Link className={style.btn} href="/login">
              login
            </Link>
            <Link className={style.btn} href="/register">
              register
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;

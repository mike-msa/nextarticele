import jwt from "jsonwebtoken";
import { jwtPayload } from "./types";

import { serialize } from "cookie";

//generate Token

export function generatToken(jwtPayload: jwtPayload) {
  const privetkey = process.env.TOKEN_SECRET as string;
  const token = jwt.sign(jwtPayload, privetkey, { expiresIn: "30d" });

  return token;
}

//set cookie with jwt
export function setCookie(jwtPayload: jwtPayload): string {
  const token = generatToken(jwtPayload);

  const cookie = serialize("jwtToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return cookie;
}

import jwt from "jsonwebtoken";
import { jwtPayload } from "@/utils/types";
import { NextRequest } from "next/server";

// verifyToken for api token
export function verifyToken(requset: NextRequest): jwtPayload | null {
  try {
    // 从请求中获取名为"jwtToken"的cookie
    const authToken = requset.cookies.get("jwtToken");
    // 获取cookie的值，如果不存在则为undefined
    const token = authToken?.value as string;
    // 如果token不存在，返回null
    if (!token) return null;

    const privetKey = process.env.TOKEN_SECRET as string;
    const userPayload = jwt.verify(token, privetKey) as jwtPayload;
    return userPayload;
  } catch (error) {
    console.log(error);
    return null;
  }
}

// verifyToken For Page
export function verifyTokenForPage(token: string): jwtPayload | null {
  try {
    const privetKey = process.env.TOKEN_SECRET as string;
    const userPayload = jwt.verify(token, privetKey) as jwtPayload;
    if (!userPayload) return null;
    return userPayload;
  } catch (error) {
    console.log(error);
    return null;
  }
}

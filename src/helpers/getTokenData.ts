import { NextRequest } from "next/server";
import Jwt from "jsonwebtoken";
import toast from "react-hot-toast";

export function getTokenData(request: NextRequest) {
  try {
    const token = request.cookies.get("token")?.value || "";
    const decodedToken: any = Jwt.verify(token, process.env.TOKEN_SECRET!);
    return decodedToken.id;
  } catch (error: any) {
    console.error("can't fetch token detials", error.message);
    toast.error(error.message);
  }
}

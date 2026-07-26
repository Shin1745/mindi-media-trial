import { NextResponse } from "next/server";
import siteData from "@/data/mockData.json";

export async function GET() {
  return NextResponse.json(siteData);
}
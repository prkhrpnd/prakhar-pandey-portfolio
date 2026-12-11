import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const pngPath = path.join(process.cwd(), "public/images/prakhar.png");
  const jpgPath = path.join(process.cwd(), "public/images/prakhar.jpg");
  const fallbackPath = path.join(
    process.cwd(),
    "public/images/profile-placeholder.svg"
  );

  if (fs.existsSync(pngPath)) {
    const buf = fs.readFileSync(pngPath);
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
      },
    });
  }

  if (fs.existsSync(jpgPath)) {
    const buf = fs.readFileSync(jpgPath);
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
      },
    });
  }

  const svg = fs.readFileSync(fallbackPath);
  return new NextResponse(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=60",
    },
  });
}

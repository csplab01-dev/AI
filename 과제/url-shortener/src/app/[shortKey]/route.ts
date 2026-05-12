import { redirect } from "next/navigation";
import { redirectToOriginal } from "@/lib/url-shortener";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ shortKey: string }> }
) {
  const shortKey = (await params).shortKey;

  let originalUrl: string;

  try {
    originalUrl = redirectToOriginal(shortKey);
  } catch (error: any) {
    // URL을 찾을 수 없거나 만료된 경우만 404 응답
    return new Response(error.message || "URL을 찾을 수 없습니다.", { status: 404 });
  }

  // redirect는 try-catch 밖에서 호출해야 정상 작동합니다.
  redirect(originalUrl);
}

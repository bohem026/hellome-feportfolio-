import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

export async function GET() {
  try {
    /**
     * DB에서 최신 이력서 메타데이터 조회
     */
    const { data: doc, error: dbError } = await supabaseAdmin
      .from("site_documents")
      .select("storage_path, display_file_name")
      .eq("id", "resume")
      .maybeSingle();

    if (dbError || !doc) {
      return NextResponse.json(
        { error: "현재 등록된 이력서 파일이 없습니다." },
        { status: 404 },
      );
    }

    /**
     * Private Storage에서 60초 유효 임시 다운로드 URL 생성
     */
    const { data: signed, error: signError } = await supabaseAdmin.storage
      .from("resumes")
      .createSignedUrl(doc.storage_path, 60, {
        download: doc.display_file_name,
      });

    if (signError || !signed?.signedUrl) {
      return NextResponse.json(
        { error: "다운로드 링크 발급에 실패했습니다." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      url: signed.signedUrl,
      fileName: doc.display_file_name,
    });
  } catch (err) {
    console.error("GET /api/resume/download error:", err);
    return NextResponse.json(
      { error: "서버 내부 오류가 발생했습니다." },
      { status: 500 },
    );
  }
}

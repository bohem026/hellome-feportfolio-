"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/utils/supabase/client";

export interface ResumeDocumentMeta {
  id: string;
  storage_path: string;
  display_file_name: string;
  file_size_label: string | null;
  updated_at: string;
}

export function useResume() {
  const supabase = createClient();

  const [resumeDoc, setResumeDoc] = useState<ResumeDocumentMeta | null>(null);
  const [isResumeLoading, setIsResumeLoading] = useState<boolean>(true);
  const [isResumeUploading, setIsResumeUploading] = useState<boolean>(false);
  const [isResumeDownloading, setIsResumeDownloading] =
    useState<boolean>(false);

  /**
   * DB에서 최신 이력서 메타데이터 조회
   */
  const fetchResumeMeta = useCallback(async () => {
    try {
      setIsResumeLoading(true);

      const { data, error } = await supabase
        .from("site_documents")
        .select("*")
        .eq("id", "resume")
        .maybeSingle();

      if (error) throw error;
      setResumeDoc(data as ResumeDocumentMeta | null);
    } catch (err) {
      console.error("Failed to fetch resume metadata:", err);
    } finally {
      setIsResumeLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchResumeMeta();
  }, [fetchResumeMeta]);

  /**
   * 이력서 파일 업로드
   * - Private Storage 'resumes'
   */
  const uploadResume = useCallback(
    async (file: File) => {
      if (file.type !== "application/pdf") {
        throw new Error("PDF 형식의 파일만 업로드할 수 있습니다.");
      }

      try {
        setIsResumeUploading(true);

        const storagePath = "latest/JooHusan_Resume.pdf";
        const fileSizeMb = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;

        const { error: uploadError } = await supabase.storage
          .from("resumes")
          .upload(storagePath, file, {
            contentType: "application/pdf",
            upsert: true,
          });

        if (uploadError) throw uploadError;

        const { error: dbError } = await supabase
          .from("site_documents")
          .upsert({
            id: "resume",
            storage_path: storagePath,
            display_file_name: file.name,
            file_size_label: fileSizeMb,
            updated_at: new Date().toISOString(),
          });

        if (dbError) throw dbError;

        await fetchResumeMeta();
      } finally {
        setIsResumeUploading(false);
      }
    },
    [supabase, fetchResumeMeta],
  );

  /**
   * 이력서 원클릭 다운로드 실행
   * - 서버에서 다운로드 링크 발급 후, 브라우저에서 다운로드 실행
   */
  const downloadResume = useCallback(async () => {
    try {
      setIsResumeDownloading(true);

      const res = await fetch("/api/resume/download");
      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || "다운로드 링크 발급에 실패했습니다.");
      }

      const link = document.createElement("a");
      link.href = data.url;
      link.download = data.fileName || "주후산_프론트엔드_개발자_이력서.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setIsResumeDownloading(false);
    }
  }, []);

  return {
    resumeDoc,
    isResumeLoading,
    isResumeUploading,
    isResumeDownloading,
    fetchResumeMeta,
    uploadResume,
    downloadResume,
  };
}

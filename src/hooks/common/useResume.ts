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
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * DB에서 최신 이력서 메타데이터 조회
   */
  const fetchResumeMeta = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from("site_documents")
        .select("*")
        .eq("id", "resume")
        .maybeSingle();

      if (fetchError) throw fetchError;
      setResumeDoc(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "이력서 정보 조회에 실패했습니다.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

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
        throw new Error("PDF 파일만 업로드할 수 있습니다.");
      }

      try {
        setIsUploading(true);
        setError(null);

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
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "이력서 업로드에 실패했습니다.";
        setError(message);
        throw err;
      } finally {
        setIsUploading(false);
      }
    },
    [fetchResumeMeta],
  );

  /**
   * 이력서 원클릭 다운로드 실행
   * - 서버에서 다운로드 링크 발급 후, 브라우저에서 다운로드 실행
   */
  const downloadResume = useCallback(async () => {
    try {
      setIsDownloading(true);
      setError(null);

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
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "이력서 다운로드에 실패했습니다.";
      setError(message);
      throw err;
    } finally {
      setIsDownloading(false);
    }
  }, []);

  return {
    resumeDoc,
    isLoading,
    isUploading,
    isDownloading,
    error,
    fetchResumeMeta,
    uploadResume,
    downloadResume,
  };
}

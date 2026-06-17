import React, { useState } from "react";
import { AnalysisData, GroundingMetadata } from "../types";
import { Sparkles, ArrowLeft, Star, Shield, Download, Globe } from "lucide-react";
import { motion } from "motion/react";

interface ResultCardProps {
  data: AnalysisData;
  grounding?: GroundingMetadata;
  title: string;
  contentType: string;
  onReset: () => void;
  isFallback?: boolean;
  warningMessage?: string;
  studentName: string;
  onSavedToDashboard: () => void;
}

export function ResultCard({
  data,
  grounding,
  title,
  contentType,
  onReset,
  isFallback,
  warningMessage,
  studentName,
  onSavedToDashboard,
}: ResultCardProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const handleSaveToDashboard = async () => {
    setIsSaving(true);
    setSaveError("");
    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_name: studentName,
          title: title,
          digital_content_type: contentType,
          refined_reason: data.refined_reason,
          content_description: data.content_description,
          ai_educational_note: data.ai_educational_note,
          image_prompt: data.image_prompt,
        }),
      });

      const json = await res.json();
      if (json.success) {
        onSavedToDashboard();
      } else {
        throw new Error(json.error || "공유 보드 저장에 실패했습니다.");
      }
    } catch (err: any) {
      console.error(err);
      setSaveError(err.message || "서버 통신 실패");
    } finally {
      setIsSaving(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Fallback Educational Sandbox Warning Alert (Task 1, 2, 3 protection) */}
      {isFallback && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-amber-50 border-2 border-amber-300 rounded-2xl text-slate-800 flex items-start gap-3 shadow-xs"
        >
          <div className="text-2xl mt-0.5">💡</div>
          <div>
            <h4 className="font-extrabold text-sm text-slate-900">
              [안내] 비상 안전 교육 모드 작동 중!
            </h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {warningMessage || "현재 인공지능 서버의 쿼타 사용 한도가 가득 차서, 오류 없이 수업을 계속 진행할 수 있게 보장해주는 '만능 분석 사전 세트'가 대신 가동되었습니다. 카드 디자인은 아주 예쁘게 정상 발급되었답니다!"}
            </p>
            <p className="text-[10px] text-amber-700 font-bold mt-1">
              * 선생님 Tip: AI 스튜디오 오른쪽 상단의 'Secrets' 패널에서 GEMINI_API_KEY가 올바른지 살짝 점검하시면 오리지널 생성 기능도 활성화됩니다.
            </p>
          </div>
        </motion.div>
      )}

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 text-sm text-slate-600 hover:text-indigo-600 font-bold bg-white px-3 py-2.5 rounded-xl border-2 border-slate-200 transition cursor-pointer font-sans w-full sm:w-auto"
        >
          <ArrowLeft size={16} />
          <span>다시 작성하기</span>
        </button>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          {saveError && (
            <span className="text-xs text-rose-500 font-bold flex items-center justify-center py-2 px-3 bg-rose-50 rounded-xl border border-rose-100">
              🚨 {saveError}
            </span>
          )}

          <button
            onClick={handleSaveToDashboard}
            disabled={isSaving}
            className="flex items-center justify-center gap-2 text-sm text-white font-extrabold bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl transition cursor-pointer font-sans w-full sm:w-auto shadow-xs active:scale-95"
          >
            <Sparkles size={16} />
            <span>{isSaving ? "보드에 저장 중..." : "🏫 공유 대시보드 저장하기"}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 text-sm text-indigo-700 font-bold bg-indigo-50 hover:bg-indigo-100 px-4 py-2.5 rounded-xl border-2 border-indigo-200 transition cursor-pointer font-sans w-full sm:w-auto"
          >
            <Download size={16} />
            <span>카드 프린트하기</span>
          </button>
        </div>
      </div>

      {/* Main Collectible Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        id="printable-card"
        className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-amber-400 max-w-2xl mx-auto"
      >
        {/* Sparkle background elements */}
        <div className="absolute top-4 right-4 text-amber-300 opacity-60">
          <Star size={32} className="animate-pulse" fill="#fcd34d" />
        </div>
        <div className="absolute bottom-6 left-6 text-amber-400 opacity-30">
          <Sparkles size={40} className="animate-bounce" />
        </div>

        {/* Card Header */}
        <div className="text-center mb-8">
          <div className="inline-block px-3.5 py-1 bg-amber-400 text-slate-950 font-black text-xs rounded-full uppercase tracking-widest shadow-md">
            👑 대단해! 초등 추천 콘텐츠 마스터 카드
          </div>
          <h2 className="text-2xl sm:text-3xl font-black mt-3 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-amber-200 drop-shadow-md">
            {title}
          </h2>
          <span className="inline-block mt-1 text-indigo-300 font-bold text-xs bg-indigo-900/50 px-2.5 py-0.5 rounded-md border border-indigo-800">
            {contentType}
          </span>
        </div>

        {/* Content sections Grid */}
        <div className="space-y-5 text-left">
          {/* Section 1: Refined Reason (Task 1 UI) */}
          <div className="bg-white/5 rounded-2xl p-4.5 border border-white/10 relative">
            <span className="absolute -top-3 left-4 bg-emerald-500 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
              ✨ 다듬어진 나만의 추천글
            </span>
            <p className="text-sm sm:text-[15px] leading-relaxed text-amber-100 font-medium pt-1.5 font-sans">
              "{data.refined_reason}"
            </p>
          </div>

          {/* Section 2: Real-time Description (Task 2 UI) */}
          <div className="bg-white/5 rounded-2xl p-4.5 border border-white/10 relative">
            <span className="absolute -top-3 left-4 bg-sky-500 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
              🔍 실시간 돋보기 검색 설명
            </span>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-200 pt-1.5">
              {data.content_description}
            </p>
          </div>

          {/* Section 3: Educational Note (Task 3 UI) */}
          <div className="bg-amber-500/10 rounded-2xl p-4 border border-amber-500/20 relative">
            <span className="absolute -top-3 left-4 bg-amber-400 text-slate-950 text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
              💡 초등 생활 지침 & 질문 대화상자
            </span>
            <div className="flex gap-2.5 pt-1.5 items-start">
              <Shield className="text-amber-400 shrink-0 mt-0.5" size={16} />
              <p className="text-xs sm:text-sm leading-relaxed text-amber-200">
                {data.ai_educational_note}
              </p>
            </div>
          </div>
        </div>

        {/* Footer info & Web Verification Sources */}
        <div className="mt-8 pt-4 border-t border-white/10 text-center">
          <p className="text-[10px] text-slate-500 tracking-wider">
            초등학교 수업 디지털 에듀테크 &copy; {new Date().getFullYear()} - 이 카드는 AI 분석 엔진이 안전하게 검증했습니다.
          </p>

          {grounding && grounding.sources && grounding.sources.length > 0 && (
            <div className="mt-3 bg-slate-950/40 p-2.5 rounded-xl border border-indigo-900/30 text-left">
              <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 mb-1.5">
                <Globe size={11} className="text-sky-400" />
                인터넷에서 발견한 유익한 추천 링크:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {grounding.sources.map((src, index) => (
                  <a
                    key={index}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] bg-slate-900 hover:bg-slate-850 px-2 py-1 rounded text-sky-300 hover:text-sky-200 border border-slate-800 transition max-w-[200px] truncate"
                  >
                    {src.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

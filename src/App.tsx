import React, { useState } from "react";
import { AppPhase, StudentInput, AnalysisData, GroundingMetadata } from "./types";
import { InstructionSection } from "./components/InstructionSection";
import { ContentForm } from "./components/ContentForm";
import { ResultCard } from "./components/ResultCard";
import { SharedDashboard } from "./components/SharedDashboard";
import { Sparkles, ShieldAlert, Star, School, Award, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [phase, setPhase] = useState<AppPhase>(AppPhase.INPUT);
  const [studentInput, setStudentInput] = useState<StudentInput | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisData | null>(null);
  const [groundingInfo, setGroundingInfo] = useState<GroundingMetadata | null>(null);
  const [loadingStep, setLoadingStep] = useState("");
  const [error, setError] = useState("");
  const [isSimulation, setIsSimulation] = useState(false);
  const [fallbackMessage, setFallbackMessage] = useState("");

  const handleStartAnalysis = async (input: StudentInput) => {
    setPhase(AppPhase.ANALYZING);
    setStudentInput(input);
    setError("");
    setIsSimulation(false);
    setFallbackMessage("");
    setLoadingStep("인터넷에서 관련 보물 지식 검색하는 중...");

    const steps = [
      "인공지능 도서관에서 어울리는 단어를 찾는 중...",
      "학생의 귀여운 오타와 맞춤법 교정하는 중...",
      "초등학생이 안전하게 사용할 수 있게 교육적 가치 분석 중...",
      "멋진 그림 프롬프트를 화가가 캔버스에 그리는 중..."
    ];

    let currentStepIdx = 0;
    const interval = setInterval(() => {
      if (currentStepIdx < steps.length) {
        setLoadingStep(steps[currentStepIdx]);
        currentStepIdx++;
      }
    }, 1500);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
      });

      const json = await response.json();
      clearInterval(interval);

      if (json.success && json.data) {
        setAnalysisResult(json.data);
        setGroundingInfo(json.grounding);
        if (json.isFallback) {
          setIsSimulation(true);
          setFallbackMessage(json.warning || "");
        }
        setPhase(AppPhase.RESULT);
      } else {
        throw new Error(json.error || "분석 도중에 예상치 못한 응답이 왔어요.");
      }
    } catch (err: any) {
      clearInterval(interval);
      console.error(err);
      setError(err.message || "콘텐츠를 불러오는 도중 오류가 발생했습니다.");
      setPhase(AppPhase.INPUT);
    }
  };

  const handleReset = () => {
    setPhase(AppPhase.INPUT);
    setStudentInput(null);
    setAnalysisResult(null);
    setGroundingInfo(null);
    setIsSimulation(false);
    setFallbackMessage("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-12 selection:bg-indigo-100">
      {/* Decorative Top header for school environment */}
      <div className="bg-amber-400 text-slate-900 py-2 px-4 font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 shadow-xs border-b border-amber-500">
        <School size={16} />
        <span>초등 에듀테크 AI 디지털 수업 플랫폼 (Gemini 3.5 & Google Search Grounding 연동)</span>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-8">
        
        {/* Main Brand Header */}
        <header className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 font-bold text-xs mb-3 shadow-xs"
          >
            <Award size={14} className="text-indigo-600 animate-bounce" />
            <span>AI 초등 교육 솔루션 - 맛있는 글쓰기 엔진</span>
          </motion.div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight flex items-center justify-center gap-2.5">
            <Sparkles className="text-amber-500 font-black shrink-0" size={32} />
            <span className="bg-gradient-to-r from-emerald-600 via-indigo-600 to-amber-500 bg-clip-text text-transparent">
              반짝반짝 디지털 콘텐츠 추천 카드
            </span>
          </h1>

          <p className="mt-2.5 text-sm sm:text-base text-gray-500 max-w-lg mx-auto leading-relaxed">
            내가 좋아하는 웹툰, 게임, 비디오를 적으면 똑똑한 AI 선생님이 멋진 추천글, 객관적 설명, 시각적 카드로 꾸며 줍니다!
          </p>
        </header>

        {/* Global Navigation Tabs */}
        <div className="flex justify-center gap-2.5 mb-8 bg-slate-200/60 p-1.5 rounded-2xl max-w-sm mx-auto border border-slate-200/80">
          <button
            onClick={() => setPhase(AppPhase.INPUT)}
            className={`px-5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 ${
              phase === AppPhase.INPUT || phase === AppPhase.ANALYZING || phase === AppPhase.RESULT
                ? "bg-white text-indigo-750 shadow-xs"
                : "text-slate-500 hover:text-slate-805"
            }`}
          >
            ✏️ 추천서 작성
          </button>
          <button
            onClick={() => setPhase(AppPhase.DASHBOARD)}
            className={`px-5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 ${
              phase === AppPhase.DASHBOARD
                ? "bg-white text-indigo-755 shadow-xs"
                : "text-slate-500 hover:text-slate-805"
            }`}
          >
            🏫 우리반 공유 보드
          </button>
        </div>

        {/* Global Error Banner */}
        {error && (
          <div className="bg-rose-50 border-2 border-rose-200 text-rose-700 px-4 py-3 rounded-2xl mb-8 flex items-start gap-3">
            <ShieldAlert size={20} className="shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm">에러가 발생했어요! 선생님께 문의하거나 다시 해봐요.</p>
              <p className="text-xs text-rose-500 mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Dynamic Screen Phase Renders */}
        <AnimatePresence mode="wait">
          {phase === AppPhase.INPUT && (
            <motion.div
              key="input-phase"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <InstructionSection />
              <ContentForm onSubmit={handleStartAnalysis} isLoading={false} />
            </motion.div>
          )}

          {phase === AppPhase.ANALYZING && (
            <motion.div
              key="analyzing-phase"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-3xl p-10 shadow-lg text-center flex flex-col items-center justify-center min-h-[350px] border border-slate-100"
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-full border-4 border-dashed border-indigo-600 border-t-white animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-indigo-600 font-bold">
                  <Sparkles size={28} className="animate-pulse" />
                </div>
              </div>

              <h2 className="text-lg font-black text-slate-800">
                AI 친구가 제출한 글을 세심하게 읽고 있어요!
              </h2>
              
              <div className="mt-4 inline-flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-xl text-indigo-700 font-bold text-xs shadow-xs border border-indigo-100">
                <RefreshCw size={14} className="animate-spin text-indigo-600" />
                <span>{loadingStep}</span>
              </div>

              <div className="mt-8 max-w-sm text-center">
                <p className="text-xs text-slate-400 leading-normal">
                  구글 검색 엔진(Search Grounding)을 활용해 콘텐츠의 최신 정보를 찾아보고 맞춤법을 공부하고 있습니다. 10초 이내에 멋있는 카드가 배달됩니다.
                </p>
                
                {studentInput && (
                  <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <p className="text-[11px] text-slate-400 font-bold uppercase">내가 쓴 글:</p>
                    <p className="text-xs text-slate-500 truncate italic mt-0.5">"{studentInput.reason}"</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {phase === AppPhase.RESULT && analysisResult && studentInput && (
            <motion.div
              key="result-phase"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <ResultCard
                data={analysisResult}
                grounding={groundingInfo || undefined}
                title={studentInput.title}
                contentType={studentInput.digital_content_type}
                onReset={handleReset}
                isFallback={isSimulation}
                warningMessage={fallbackMessage}
                studentName={studentInput.student_name}
                onSavedToDashboard={() => setPhase(AppPhase.DASHBOARD)}
              />
            </motion.div>
          )}

          {phase === AppPhase.DASHBOARD && (
            <motion.div
              key="dashboard-phase"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <SharedDashboard onBackToInput={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Helpful Tips for Teachers */}
        <footer className="mt-12 text-center text-xs text-slate-400 space-y-2">
          <p className="flex items-center justify-center gap-1.5 font-medium">
            <Sparkles size={14} className="text-emerald-500 animate-pulse" />
            초등학교 수업 시간(국어, 실과, 도덕)에 연계하여 활용하기 매우 좋습니다.
          </p>
          <p>
            * 본 서비스를 통해 분석된 정보와 이미지는 Gemini 및 Google Search Grounding 인프라에서 검증한 추천 결과입니다.
          </p>
        </footer>

      </div>
    </div>
  );
}

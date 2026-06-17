import React from "react";
import { Sparkles, Search, ShieldCheck, School } from "lucide-react";
import { motion } from "motion/react";

export function InstructionSection() {
  const cards = [
    {
      icon: Sparkles,
      color: "text-amber-500 bg-amber-50 border-amber-200",
      title: "반짝반짝 문장 교정",
      desc: "우리가 짧거나 실수한 맞춤법을 AI가 뜻을 해치지 않고 예쁜 문장으로 다듬어 줘요.",
    },
    {
      icon: Search,
      color: "text-sky-500 bg-sky-50 border-sky-200",
      title: "실시간 정보 돋보기",
      desc: "우리가 쓴 작품을 인공지능이 인터넷에서 실시간으로 찾아보고, 무엇을 하는 작품인지 알려 줘요.",
    },
    {
      icon: ShieldCheck,
      color: "text-emerald-500 bg-emerald-50 border-emerald-200",
      title: "건강한 디지털 생활",
      desc: "콘텐츠를 볼 때 꼭 지켜야 할 약속과, 함께 생각하고 토론할 수 있는 거리를 알려 줘요.",
    },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border-2 border-dashed border-sky-200 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-sky-100 rounded-xl text-sky-600">
          <School size={24} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            교실에서 배울 준비가 되셨나요?
          </h2>
          <p className="text-xs text-gray-500">
            선생님과 학생들이 함께 사용하는 즐거운 디지털 학습 분석기입니다.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-4 rounded-xl border flex flex-col sm:flex-row gap-3 items-start ${card.color}`}
            >
              <div className="p-2 bg-white rounded-lg shadow-xs mt-0.5 shrink-0">
                <Icon size={18} className="shrink-0" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-800">{card.title}</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/50 p-2.5 rounded-lg">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs text-gray-500 font-medium">
            실시간 정보 검색 그라운딩 엔진 작동 중
          </span>
        </div>
        <span className="text-xs text-indigo-600 font-semibold bg-indigo-50 px-2 py-1 rounded-sm">
          Gemini 3.5 + Google Search 활성화
        </span>
      </div>
    </div>
  );
}

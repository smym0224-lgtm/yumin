import React, { useState } from "react";
import { StudentInput } from "../types";
import { Sparkles, Gamepad, Film, BookOpen, Music, Book, GraduationCap } from "lucide-react";
import { motion } from "motion/react";

interface ContentFormProps {
  onSubmit: (input: StudentInput) => void;
  isLoading: boolean;
}

const CATEGORIES = [
  { value: "디지털 영상", icon: Film, label: "🎬 디지털 영상" },
  { value: "디지털 도서", icon: BookOpen, label: "📚 디지털 도서" },
  { value: "디지털 음악", icon: Music, label: "🎵 디지털 음악" },
  { value: "디지털 만화", icon: Book, label: "📱 디지털 만화" },
  { value: "디지털 게임", icon: Gamepad, label: "🎮 디지털 게임" },
  { value: "디지털 학습", icon: GraduationCap, label: "💡 디지털 학습" },
];

export function ContentForm({ onSubmit, isLoading }: ContentFormProps) {
  const [studentName, setStudentName] = useState("");
  const [type, setType] = useState("");
  const [title, setTitle] = useState("");
  const [reason, setReason] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentName.trim()) {
      setValidationError("내 이름이나 멋진 닉네임을 입력해 주세요!");
      return;
    }
    if (!type.trim()) {
      setValidationError("콘텐츠 종류를 선택해 주세요!");
      return;
    }
    if (!title.trim()) {
      setValidationError("콘텐츠의 정확한 제목을 입력해 주세요!");
      return;
    }
    if (!reason.trim()) {
      setValidationError("추천하고 싶은 이유를 편하게 작성해 주세요!");
      return;
    }
    if (reason.length < 5) {
      setValidationError("추천 이유를 최소 5자 이상 적어 주시면 더 완성도 높은 분석이 완성돼요!");
      return;
    }

    setValidationError("");
    onSubmit({
      student_name: studentName.trim(),
      digital_content_type: type,
      title: title.trim(),
      reason: reason.trim(),
    });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border-2 border-slate-100">
      <form onSubmit={handleFormSubmit} className="space-y-5">
        {/* Student Name */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">1</span>
            내 이름(또는 귀여운 별명)을 적어 봐요
          </label>
          <input
            type="text"
            placeholder="예: 3학년 2반 김민우, 용맹한 사자"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              setValidationError("");
            }}
            className="w-full px-4 py-2.5 text-sm rounded-xl border-2 border-gray-200 focus:border-rose-500 focus:outline-none bg-rose-50/10 placeholder-gray-400"
          />
        </div>

        {/* Category Selector */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">2</span>
            어떤 디지털 작품인가요?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = type === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => {
                    setType(cat.value);
                    setValidationError("");
                  }}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 text-center transition cursor-pointer ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700 font-bold shadow-xs"
                      : "border-gray-200 bg-slate-50 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon size={18} className="mb-1" />
                  <span className="text-xs">{cat.value}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Title Input */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold">3</span>
            작품의 제목(이름)을 적어 줘요
          </label>
          <input
            type="text"
            placeholder="정확한 영화나 게임 명칭을 적어 주면 참 유익해요!"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setValidationError("");
            }}
            className="w-full px-4 py-2.5 text-sm rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none bg-indigo-50/10 placeholder-gray-400"
          />
        </div>

        {/* Reason Input */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">4</span>
            친구들에게 추천해주고 싶은 이유를 자유롭게 써 봐요
          </label>
          <p className="text-xs text-gray-400 mb-2.5 ml-7">
            완벽하지 않아도 돼요! 귀여운 오타나 짧은 생각도 AI가 마법처럼 멋지게 완성해 드립니다.
          </p>
          <textarea
            placeholder="예: 진짜 꿀잼이에여 고양이가 넘나 보들보들하고 폰으로 매일 보고싶어요."
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              setValidationError("");
            }}
            rows={4}
            className="w-full px-4 py-3 text-sm rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:outline-none bg-amber-50/10 placeholder-gray-400 leading-relaxed font-sans"
          />
        </div>

        {/* Validation Alert */}
        {validationError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-600 text-xs font-medium"
          >
            ⚠️ {validationError}
          </motion.div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full cursor-pointer bg-gradient-to-r from-emerald-500 via-indigo-500 to-amber-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:scale-100 transition duration-300 flex items-center justify-center gap-2"
        >
          <Sparkles size={20} className="animate-pulse" />
          <span>친구들한테 자랑할 추천 카드AI 분석하기</span>
        </button>
      </form>
    </div>
  );
}

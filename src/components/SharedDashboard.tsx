import React, { useState, useEffect } from "react";
import { SavedCard } from "../types";
import { Search, Compass, BookOpen, Clock, X, ArrowLeft, Download, Eye, Sparkles, HelpCircle, GraduationCap, Tag, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SharedDashboardProps {
  onBackToInput: () => void;
}

export function SharedDashboard({ onBackToInput }: SharedDashboardProps) {
  const [cards, setCards] = useState<SavedCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCard, setSelectedCard] = useState<SavedCard | null>(null);
  const [selectedTypeFilter, setSelectedTypeFilter] = useState("전체");

  const fetchCards = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/cards");
      const json = await res.json();
      if (json.success && json.cards) {
        setCards(json.cards);
      }
    } catch (err) {
      console.error("Failed to load global shared board cards:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  // Filter cards based on type and query
  const filteredCards = cards.filter((card) => {
    const matchesSearch =
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.student_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.refined_reason.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType =
      selectedTypeFilter === "전체" ||
      card.digital_content_type === selectedTypeFilter;

    return matchesSearch && matchesType;
  });

  // Unique categories for filtration
  const categories = ["전체", ...Array.from(new Set(cards.map((c) => c.digital_content_type)))];

  // Helper stats
  const totalSubmissions = cards.length;
  const gameCount = cards.filter(c => c.digital_content_type.includes("게임") || c.digital_content_type.toLowerCase().includes("game")).length;
  const webtoonCount = cards.filter(c => c.digital_content_type.includes("웹툰") || c.digital_content_type.includes("만화") || c.digital_content_type.toLowerCase().includes("toon")).length;
  const videoCount = totalSubmissions - gameCount - webtoonCount;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header and Controller */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/70 backdrop-blur-md p-6 rounded-3xl border-2 border-slate-100 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 mb-1">
            <GraduationCap size={20} />
            <span className="text-xs font-black tracking-wider uppercase">우리 반 다함께 온 책 교실</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            🌈 친구들의 추천 콘텐츠 대시보드
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            우리 반 친구들이 직접 발굴하고 분석한 알차고 유익한 미디어 지식 카드를 모아 읽는 공간이에요.
          </p>
        </div>

        <button
          onClick={onBackToInput}
          className="self-start md:self-center bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm px-5 py-3 rounded-2xl shadow-sm transition hover:scale-103 cursor-pointer flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          <span>나도 추천 카드 만들기</span>
        </button>
      </div>

      {/* Classroom Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white p-5 rounded-3xl shadow-xs relative overflow-hidden">
          <div className="absolute right-3 bottom-2 text-indigo-400 opacity-40">
            <Compass size={80} />
          </div>
          <p className="text-[11px] font-black tracking-widest text-indigo-100 uppercase">총 누적 카드 발급</p>
          <p className="text-3xl font-black mt-2">{totalSubmissions} <span className="text-lg font-bold">장</span></p>
          <p className="text-[10px] text-indigo-100 mt-1">우리가 완성한 미디어 보물 지도</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border-2 border-slate-100 flex flex-col justify-between shadow-xs">
          <div>
            <p className="text-[10px] font-extrabold text-slate-400 tracking-widest uppercase">🎮 게임 추천 비율</p>
            <p className="text-2xl font-black mt-1 text-emerald-600">{gameCount} <span className="text-xs text-slate-400">건</span></p>
          </div>
          <p className="text-[10px] text-slate-500">지식을 키워주는 스마트 플레이</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border-2 border-slate-100 flex flex-col justify-between shadow-xs">
          <div>
            <p className="text-[10px] font-extrabold text-slate-400 tracking-widest uppercase">📚 만화/웹툰 추천</p>
            <p className="text-2xl font-black mt-1 text-pink-600">{webtoonCount} <span className="text-xs text-slate-400">건</span></p>
          </div>
          <p className="text-[10px] text-slate-500">풍부한 감성과 상상력 공간</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border-2 border-slate-100 flex flex-col justify-between shadow-xs">
          <div>
            <p className="text-[10px] font-extrabold text-slate-400 tracking-widest uppercase">🎬 영상 및 기타 미디어</p>
            <p className="text-2xl font-black mt-1 text-amber-600">{videoCount} <span className="text-xs text-slate-400">건</span></p>
          </div>
          <p className="text-[10px] text-slate-500">배움과 재미가 공존하는 영상</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-50 p-4 rounded-3xl border-2 border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
        {/* Search Bar */}
        <div className="relative w-full sm:max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="친구 이름, 작품 제목, 핵심 단어로 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-slate-200 rounded-2xl text-sm focus:outline-hidden focus:border-indigo-500 transition font-sans text-slate-800"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5 self-start sm:self-center">
          {categories.slice(0, 7).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedTypeFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedTypeFilter === cat
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Card Grid */}
      {loading ? (
        <div className="py-24 text-center">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm font-bold text-slate-500">친구들이 올린 보물을 가져오는 중이에요...</p>
        </div>
      ) : filteredCards.length === 0 ? (
        <div className="py-20 bg-slate-50/50 rounded-3xl text-center border-2 border-dashed border-slate-200">
          <p className="text-slate-400 text-3xl mb-3">🎐</p>
          <h3 className="font-extrabold text-slate-700 text-sm">아직 조건에 맞는 추천 카드가 없어요!</h3>
          <p className="text-slate-400 text-xs mt-1">첫 번째로 친구들에게 재미난 디지털 보정을 선물해 주는 멋진 주역이 되어 볼까요?</p>
          <button
            onClick={onBackToInput}
            className="mt-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold text-xs px-4 py-2.5 rounded-xl border border-indigo-200 cursor-pointer"
          >
            추천 카드 만들러 가기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredCards.map((card, idx) => (
              <motion.div
                key={card.id || idx}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-3xl border-2 border-slate-100 hover:border-indigo-200 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  {/* Student Signature */}
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-[11px] font-black rounded-lg">
                      🧑‍🎓 {card.student_name} 학생의 분석
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock size={11} />
                      {new Date(card.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-slate-900 tracking-tight leading-tight">
                    {card.title}
                  </h3>
                  <div className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-black rounded-sm mt-1 mb-3">
                    {card.digital_content_type}
                  </div>

                  {/* Refined Reason */}
                  <p className="text-xs.5 leading-relaxed text-slate-600 line-clamp-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    "{card.refined_reason}"
                  </p>
                </div>

                {/* Footer Expand Button */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Tag size={12} />
                    <span className="text-[10px] font-semibold truncate max-w-[150px]">
                      우리 반 미디어 추천
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedCard(card)}
                    className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-extrabold cursor-pointer"
                  >
                    <span>자세히 크게보기</span>
                    <Eye size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Detail Overlay Modal when Card is selected */}
      <AnimatePresence>
        {selectedCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-amber-400 my-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCard(null)}
                className="absolute top-4 right-4 bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-full cursor-pointer transition"
              >
                <X size={18} />
              </button>

              {/* Sparkle background elements */}
              <div className="absolute top-4 left-4 text-amber-300 opacity-60">
                <Star size={24} className="animate-pulse" fill="#fcd34d" />
              </div>

              {/* Card Header */}
              <div className="text-center mb-6 mt-2">
                <div className="inline-block px-3 py-0.5 bg-amber-400 text-slate-950 font-black text-xs rounded-full uppercase tracking-widest shadow-md">
                  🧑‍🎓 {selectedCard.student_name} 우수 추천 콘텐츠 마스터 카드
                </div>
                <h2 className="text-2xl sm:text-3xl font-black mt-3 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-amber-200 drop-shadow-md">
                  {selectedCard.title}
                </h2>
                <span className="inline-block mt-1 text-indigo-300 font-bold text-xs bg-indigo-900/50 px-2.5 py-0.5 rounded-md border border-indigo-800">
                  {selectedCard.digital_content_type}
                </span>
              </div>

              {/* Content sections Grid */}
              <div className="space-y-5 text-left">
                {/* Section 1: Refined Reason */}
                <div className="bg-white/5 rounded-2xl p-4.5 border border-white/10 relative">
                  <span className="absolute -top-3 left-4 bg-emerald-500 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                    ✨ 다듬어진 맛깔나는 추천글
                  </span>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-amber-100 font-medium pt-1.5 font-sans">
                    "{selectedCard.refined_reason}"
                  </p>
                </div>

                {/* Section 2: Description */}
                <div className="bg-white/5 rounded-2xl p-4.5 border border-white/10 relative">
                  <span className="absolute -top-3 left-4 bg-sky-500 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                    🔍 실시간 돋보기 지식 설명
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-200 pt-1.5">
                    {selectedCard.content_description}
                  </p>
                </div>

                {/* Section 3: Educational Note */}
                <div className="bg-amber-500/10 rounded-2xl p-4 border border-amber-500/20 relative">
                  <span className="absolute -top-3 left-4 bg-amber-400 text-slate-950 text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                    💡 우리 반 스마트 미디어 다짐 & 질문
                  </span>
                  <div className="flex gap-2.5 pt-1.5 items-start">
                    <span className="text-amber-400 shrink-0 text-base mt-0.5">🌟</span>
                    <p className="text-xs sm:text-sm leading-relaxed text-amber-200">
                      {selectedCard.ai_educational_note}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action and Download footer within details modal */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                <p className="text-[10px] text-slate-500">
                  완성일: {new Date(selectedCard.createdAt).toLocaleString()}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-4 py-2 rounded-xl transition cursor-pointer shadow-sm"
                  >
                    <Download size={13} />
                    <span>프린트하기</span>
                  </button>
                  <button
                    onClick={() => setSelectedCard(null)}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer"
                  >
                    닫기
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

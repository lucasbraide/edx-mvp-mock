"use client";

import { useState, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  FileText,
  Headphones,
  Lock,
  Video,
  X,
  Settings,
  ChevronRight,
} from "lucide-react";
import {
  mockStudent,
  mockMapData,
  contentByLevel,
  adaptiveRecommended,
  resolveContentTitle,
  type NodeStatus,
  type RecommendedContent,
  type AdaptiveContent,
} from "./mock-data";
import { useOnboardingStore } from "@/store/onboarding";
import { useDashboardStore } from "@/store/dashboard";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const TYPE_ICON: Record<string, React.ReactNode> = {
  video: <Video size={18} />,
  text: <FileText size={18} />,
  audio: <Headphones size={18} />,
};

const MOCK_TEXT = `As frações são uma forma de representar partes de um todo. Quando precisamos somar frações com denominadores diferentes, o primeiro passo é encontrar o mínimo múltiplo comum (MMC) entre os denominadores.

Por exemplo, para somar ½ + ⅓, encontramos o MMC de 2 e 3, que é 6. Convertemos cada fração: ½ vira 3/6 e ⅓ vira 2/6. Assim, ½ + ⅓ = 3/6 + 2/6 = 5/6.

Essa técnica funciona para qualquer par de frações. Basta transformar ambas para que tenham o mesmo denominador antes de somar os numeradores. Com prática, você perceberá padrões que tornam o cálculo mais rápido e intuitivo.`;

// ─── Profile Modal ────────────────────────────────────────────────────────────

const AVATAR_EMOJIS = ["🦊", "🐼", "🦁", "🐸", "🦋", "🐬", "🦅", "🐉", "🌟", "🚀", "⚡", "🎮", "⚽", "🎵", "🎨", "🔬"];

function ProfileModal({ onClose }: { onClose: () => void }) {
  const studentName = useOnboardingStore((s) => s.studentName);
  const setField = useOnboardingStore((s) => s.setField);
  const avatarEmoji = useDashboardStore((s) => s.avatarEmoji);
  const setAvatarEmoji = useDashboardStore((s) => s.setAvatarEmoji);
  const [nameInput, setNameInput] = useState(studentName || mockStudent.name);
  const [selectedEmoji, setSelectedEmoji] = useState(avatarEmoji);

  function handleSave() {
    setField("studentName", nameInput);
    setAvatarEmoji(selectedEmoji);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      style={{ background: "rgba(14,14,14,0.5)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.25 }}
        className="w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl p-6 space-y-5"
        style={{ background: "white" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold" style={{ color: "var(--ink)" }}>
            Editar perfil ✏️
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "var(--cream)" }}
            aria-label="Fechar"
          >
            <X size={16} style={{ color: "var(--muted)" }} />
          </button>
        </div>

        {/* Name input */}
        <div>
          <label className="text-xs font-semibold mb-1.5 block" style={{ color: "var(--muted)" }}>
            Seu nome
          </label>
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="w-full rounded-xl px-4 py-3 text-sm font-medium outline-none"
            style={{
              background: "var(--cream)",
              color: "var(--ink)",
              border: "1.5px solid var(--border)",
            }}
            placeholder="Digite seu nome"
          />
        </div>

        {/* Emoji picker */}
        <div>
          <label className="text-xs font-semibold mb-2 block" style={{ color: "var(--muted)" }}>
            Escolha seu avatar
          </label>
          <div className="grid grid-cols-8 gap-1.5">
            {AVATAR_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                onClick={() => setSelectedEmoji(emoji)}
                className="h-9 rounded-lg flex items-center justify-center text-xl transition-all"
                style={{
                  background: selectedEmoji === emoji ? "#E1F5EE" : "var(--cream)",
                  border: selectedEmoji === emoji ? "2px solid var(--accent)" : "2px solid transparent",
                }}
                aria-label={emoji}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications toggle (visual only) */}
        <div className="flex items-center justify-between py-1">
          <span className="text-sm font-medium" style={{ color: "var(--ink)" }}>
            🔔 Notificações de lembrete
          </span>
          <div
            className="w-10 h-6 rounded-full flex items-center px-0.5 cursor-pointer"
            style={{ background: "var(--accent)" }}
          >
            <div className="w-5 h-5 rounded-full bg-white ml-auto" />
          </div>
        </div>

        {/* Save button */}
        <button
          onClick={handleSave}
          className="w-full py-3.5 rounded-xl text-sm font-bold text-white"
          style={{ background: "var(--accent)" }}
        >
          Salvar ✅
        </button>
      </motion.div>
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────

function DashboardHeader({ onOpenProfile }: { onOpenProfile: () => void }) {
  const studentName = useOnboardingStore((s) => s.studentName);
  const xp = useDashboardStore((s) => s.xp);
  const streak = useDashboardStore((s) => s.streak);
  const avatarEmoji = useDashboardStore((s) => s.avatarEmoji);
  const displayName = studentName || mockStudent.name;

  return (
    <header
      className="sticky top-0 z-40 px-4 py-3 flex items-center justify-between"
      style={{ background: "white", borderBottom: "1px solid var(--border)" }}
    >
      {/* Left: greeting */}
      <div className="flex flex-col">
        <span className="text-xs" style={{ color: "var(--muted)" }}>
          Olá de volta! 👋
        </span>
        <span className="text-base font-bold leading-tight" style={{ color: "var(--ink)" }}>
          {displayName}
        </span>
      </div>

      {/* Center: XP + streak */}
      <div className="flex items-center gap-2">
        <div
          className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold"
          style={{ background: "#FFEAA7", color: "#C97A00" }}
        >
          ⚡ {xp} XP
        </div>
        {streak > 0 && (
          <div
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold"
            style={{ background: "#FAEEDA", color: "#92600A" }}
          >
            🔥 {streak} dias
          </div>
        )}
      </div>

      {/* Right: avatar + settings */}
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenProfile}
          className="w-9 h-9 rounded-full flex items-center justify-center text-xl transition-transform hover:scale-105"
          style={{ background: "var(--cream)" }}
          aria-label="Abrir perfil"
        >
          {avatarEmoji}
        </button>
        <button
          onClick={onOpenProfile}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "var(--cream)" }}
          aria-label="Configurações"
        >
          <Settings size={16} style={{ color: "var(--muted)" }} />
        </button>
      </div>
    </header>
  );
}

// ─── Bottom Nav ───────────────────────────────────────────────────────────────

type Tab = "trilha" | "mapa" | "perfil";

const NAV_TABS: { id: Tab; label: string; emoji: string }[] = [
  { id: "trilha", label: "Trilha", emoji: "🎯" },
  { id: "mapa", label: "Mapa", emoji: "🗺️" },
  { id: "perfil", label: "Perfil", emoji: "👤" },
];

function BottomNav({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 flex lg:hidden"
      style={{
        background: "white",
        borderTop: "1px solid var(--border)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      {NAV_TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className="flex-1 flex flex-col items-center justify-center gap-1 py-2 relative"
          style={{ minHeight: 56 }}
          aria-label={tab.label}
        >
          {active === tab.id && (
            <motion.div
              layoutId="bottom-nav-indicator"
              className="absolute top-0 left-4 right-4 h-0.5 rounded-full"
              style={{ background: "var(--accent)" }}
            />
          )}
          <span className="text-xl leading-none">{tab.emoji}</span>
          <span
            className="text-[10px] font-semibold"
            style={{ color: active === tab.id ? "var(--accent)" : "var(--muted)" }}
          >
            {tab.label}
          </span>
        </button>
      ))}
    </nav>
  );
}

function DesktopTabs({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <div
      className="hidden lg:flex border-b"
      style={{ background: "white", borderColor: "var(--border)" }}
      role="tablist"
    >
      {NAV_TABS.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => onChange(tab.id)}
          className="relative flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-colors"
          style={{ color: active === tab.id ? "var(--ink)" : "var(--muted)" }}
        >
          <span>{tab.emoji}</span>
          {tab.label}
          {active === tab.id && (
            <motion.div
              layoutId="desktop-tab-indicator"
              className="absolute bottom-0 left-0 right-0 h-0.5"
              style={{ background: "var(--accent)" }}
            />
          )}
        </button>
      ))}
    </div>
  );
}

// ─── Video Player ─────────────────────────────────────────────────────────────

function VideoPlayer({
  youtubeId,
  isPlaying,
  onPlay,
}: {
  youtubeId: string;
  isPlaying: boolean;
  onPlay: () => void;
}) {
  const thumbnail = `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;

  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-black" style={{ aspectRatio: "16/9" }}>
      {isPlaying ? (
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
          className="absolute inset-0 w-full h-full"
          allow="autoplay; fullscreen"
          allowFullScreen
          title="Conteúdo educativo"
        />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={thumbnail}
            alt="Thumbnail do vídeo"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
            <button
              onClick={onPlay}
              className="w-16 h-16 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
              style={{ background: "rgba(255,255,255,0.92)" }}
              aria-label="Reproduzir vídeo"
            >
              <Play size={26} fill="#2D6A4F" color="#2D6A4F" className="ml-1" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Audio Player ─────────────────────────────────────────────────────────────

function AudioPlayer() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0.3);
  const [speedIdx, setSpeedIdx] = useState(1);
  const speeds = [0.75, 1, 1.25, 1.5, 2];
  const duration = 8 * 60;

  return (
    <div className="rounded-xl p-5" style={{ background: "var(--cream)" }}>
      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={() => setPlaying(!playing)}
          className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
          style={{ background: "var(--accent)" }}
          aria-label={playing ? "Pausar" : "Reproduzir"}
        >
          {playing ? (
            <Pause size={20} fill="white" />
          ) : (
            <Play size={20} fill="white" className="ml-0.5" />
          )}
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate" style={{ color: "var(--ink)" }}>
            Frações com denominadores diferentes
          </p>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
            Narrado por Génio IA
          </p>
        </div>
        <button
          onClick={() => setSpeedIdx((i) => (i + 1) % speeds.length)}
          className="text-xs font-semibold px-2.5 py-1 rounded-md flex-shrink-0"
          style={{ background: "var(--border)", color: "var(--ink)" }}
        >
          {speeds[speedIdx]}×
        </button>
      </div>

      <div
        className="w-full h-1.5 rounded-full cursor-pointer"
        style={{ background: "rgba(14,14,14,0.12)" }}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setProgress(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
        }}
      >
        <div
          className="h-full rounded-full"
          style={{ width: `${progress * 100}%`, background: "var(--accent)" }}
        />
      </div>
      <div className="flex justify-between text-xs mt-1.5" style={{ color: "var(--muted)" }}>
        <span>{formatTime(progress * duration)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}

// ─── Content Hero Card (Trilha tab) ──────────────────────────────────────────

function ContentHeroCard({
  content,
}: {
  content: (typeof contentByLevel)["intermediate"]["currentContent"];
}) {
  const router = useRouter();
  const diagnosisResult = useOnboardingStore((s) => s.diagnosisResult);
  const currentLevel = useDashboardStore((s) => s.currentLevel);
  const level = currentLevel ?? diagnosisResult?.level ?? "intermediate";

  const videoProgress = useDashboardStore((s) => s.videoProgress);
  const videoCompleted = useDashboardStore((s) => s.videoCompleted);
  const setVideoProgress = useDashboardStore((s) => s.setVideoProgress);
  const markContentCompleted = useDashboardStore((s) => s.markContentCompleted);
  const addXP = useDashboardStore((s) => s.addXP);

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<"video" | "text" | "audio">("video");
  const [justCompleted, setJustCompleted] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  const pct = Math.round(videoProgress * 100);

  function handleProgressClick(e: React.MouseEvent<HTMLDivElement>) {
    if (!barRef.current) return;
    const rect = barRef.current.getBoundingClientRect();
    let newP = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (newP >= 0.9) newP = 1;
    setVideoProgress(newP);
    if (newP >= 1 && !videoCompleted) {
      markContentCompleted("main");
      addXP(15);
      setJustCompleted(true);
      setTimeout(() => setJustCompleted(false), 3000);
    }
  }

  const tabs = [
    { id: "video" as const, label: "Vídeo", icon: <Video size={13} /> },
    { id: "text" as const, label: "Texto", icon: <FileText size={13} /> },
    { id: "audio" as const, label: "Áudio", icon: <Headphones size={13} /> },
  ];

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: "white", border: "1px solid var(--border)" }}
    >
      {/* Header */}
      <div className="px-5 pt-5 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ background: `${content.subjectColor}18`, color: content.subjectColor }}
          >
            {content.subject}
          </span>
          <span
            className="text-xs px-2.5 py-1 rounded-full"
            style={{ background: "var(--cream)", color: "var(--muted)" }}
          >
            {content.grade}
          </span>
          <span
            className="ml-auto text-xs font-medium px-2.5 py-1 rounded-full"
            style={{ background: "#FFF4E3", color: "#C97A00" }}
          >
            Em andamento
          </span>
        </div>
        <h2
          className="text-xl font-bold leading-snug"
          style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
        >
          {content.title}
        </h2>
      </div>

      {/* Tabs + content */}
      <div className="px-5 pb-5">
        <div
          className="flex gap-1 p-1 rounded-lg mb-4"
          style={{ background: "var(--cream)" }}
          role="tablist"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-md transition-all"
              style={{
                background: activeTab === tab.id ? "white" : "transparent",
                color: activeTab === tab.id ? "var(--ink)" : "var(--muted)",
                boxShadow: activeTab === tab.id ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "video" && (
              <VideoPlayer
                youtubeId={content.youtubeId}
                isPlaying={isVideoPlaying}
                onPlay={() => setIsVideoPlaying(true)}
              />
            )}
            {activeTab === "text" && (
              <div
                className="rounded-xl p-5 text-base"
                style={{
                  background: "var(--cream)",
                  color: "var(--ink)",
                  lineHeight: 1.8,
                  whiteSpace: "pre-line",
                }}
              >
                {MOCK_TEXT}
              </div>
            )}
            {activeTab === "audio" && <AudioPlayer />}
          </motion.div>
        </AnimatePresence>

        {/* Video progress bar */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs mb-2" style={{ color: "var(--muted)" }}>
            <span>Progresso do vídeo</span>
            <span className="font-bold" style={{ color: pct >= 100 ? "#2D6A4F" : "var(--accent)" }}>
              {pct >= 100 ? "✅ Concluído!" : `${pct}%`}
            </span>
          </div>
          <div
            ref={barRef}
            className="h-3 rounded-full overflow-hidden cursor-pointer"
            style={{ background: "var(--cream)" }}
            onClick={handleProgressClick}
            title="Clique para simular progresso"
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: pct >= 100 ? "#2D6A4F" : "var(--accent)" }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
          <p className="text-[10px] mt-1" style={{ color: "var(--muted)" }}>
            Clique na barra para simular progresso
          </p>
        </div>

        {/* Completion celebration */}
        <AnimatePresence>
          {justCompleted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-3 rounded-xl p-3 text-center text-sm font-bold"
              style={{ background: "#E1F5EE", color: "#2D6A4F" }}
            >
              🎉 Conteúdo concluído! +15 XP
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiz CTA */}
        <button
          onClick={() => videoCompleted && router.push(`/dashboard/quiz?level=${level}`)}
          className="mt-4 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition-all"
          style={{
            background: videoCompleted ? "var(--accent)" : "var(--cream)",
            color: videoCompleted ? "white" : "var(--muted)",
            cursor: videoCompleted ? "pointer" : "not-allowed",
          }}
          disabled={!videoCompleted}
        >
          {videoCompleted ? (
            <>Iniciar questões 🚀 <ChevronRight size={16} /></>
          ) : (
            <><Lock size={14} /> Assista o vídeo primeiro</>
          )}
        </button>
      </div>
    </div>
  );
}

// ─── Adaptive Content Card ────────────────────────────────────────────────────

function AdaptiveCard({ item, interests }: { item: AdaptiveContent; interests: string[] }) {
  const markContentCompleted = useDashboardStore((s) => s.markContentCompleted);
  const resolved = resolveContentTitle(item, interests);
  const isLocked = item.status === "locked";

  return (
    <div
      className="rounded-xl overflow-hidden flex-shrink-0 transition-all"
      style={{
        width: 200,
        background: "white",
        border: "1px solid var(--border)",
        opacity: isLocked ? 0.55 : 1,
        cursor: isLocked ? "not-allowed" : "pointer",
      }}
      onClick={() => !isLocked && markContentCompleted(String(item.id))}
    >
      {/* Thumbnail */}
      <div
        className="w-full flex flex-col items-center justify-center gap-1"
        style={{ height: 90, background: resolved.thumbnailColor || `${item.subjectColor}18` }}
      >
        <span className="text-3xl">{resolved.emoji}</span>
      </div>

      {/* Body */}
      <div className="p-3">
        <span
          className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
          style={{ background: `${item.subjectColor}18`, color: item.subjectColor }}
        >
          {item.subject}
        </span>
        <p
          className="text-xs font-medium mt-1.5 leading-snug"
          style={{
            color: "var(--ink)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          } as React.CSSProperties}
        >
          {resolved.title}
        </p>
        <p className="text-[10px] mt-1" style={{ color: "var(--muted)" }}>
          {item.type === "video" ? "▶" : item.type === "text" ? "📖" : "🎧"} {item.duration}
        </p>
      </div>
    </div>
  );
}

function ExploreCard({ item }: { item: RecommendedContent }) {
  const isLocked = item.status === "locked";
  return (
    <div
      className="flex items-center gap-3 p-3 rounded-xl"
      style={{
        background: "white",
        border: "1px solid var(--border)",
        opacity: isLocked ? 0.6 : 1,
      }}
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${item.subjectColor}18`, color: item.subjectColor }}
      >
        {isLocked ? <Lock size={16} /> : TYPE_ICON[item.type]}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium truncate" style={{ color: "var(--ink)" }}>
          {item.title}
        </p>
        <p className="text-[10px]" style={{ color: "var(--muted)" }}>
          {item.subject} · {item.duration}
        </p>
      </div>
      {isLocked && (
        <span className="text-[10px] font-semibold" style={{ color: "var(--muted)" }}>
          Em breve 🔒
        </span>
      )}
    </div>
  );
}

// ─── Trilha Tab ───────────────────────────────────────────────────────────────

function TrilhaTab() {
  const diagnosisResult = useOnboardingStore((s) => s.diagnosisResult);
  const interests = useOnboardingStore((s) => s.interests);
  const currentLevel = useDashboardStore((s) => s.currentLevel);
  const level = currentLevel ?? diagnosisResult?.level ?? "intermediate";
  const levelData = contentByLevel[level];

  return (
    <div className="px-4 py-5 space-y-6 pb-24 lg:pb-8">
      {/* Content hero */}
      <ContentHeroCard content={levelData.currentContent} />

      {/* Adaptive recommended */}
      <section>
        <h2 className="text-base font-bold mb-3" style={{ color: "var(--ink)" }}>
          Sua trilha agora 🎯
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {adaptiveRecommended.slice(0, 4).map((item) => (
            <AdaptiveCard key={item.id} item={item} interests={interests} />
          ))}
        </div>
      </section>

      {/* Explore more */}
      <section>
        <h2 className="text-base font-bold mb-3" style={{ color: "var(--ink)" }}>
          Explorar mais 🔍
        </h2>
        <div className="space-y-2">
          {levelData.recommended.slice(2).map((item) => (
            <ExploreCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── Mapa Tab ─────────────────────────────────────────────────────────────────

const NODE_R = 20;
const PAD_X = 20;
const SVG_WIDTH = 340;
const LABEL_H = 16;
const NODE_GAP = 12;
const CLUSTER_GAP = 24;

const STATUS_STYLE: Record<NodeStatus, { fill: string; stroke: string; textFill: string }> = {
  mastered: { fill: "#2D6A4F", stroke: "#2D6A4F", textFill: "white" },
  in_progress: { fill: "#E1F5EE", stroke: "#2D6A4F", textFill: "#2D6A4F" },
  gap: { fill: "#FAEEDA", stroke: "#EF9F27", textFill: "#C97A00" },
  locked: { fill: "#F1EFE8", stroke: "#D3D1C7", textFill: "#A0A0A0" },
};

const STATUS_LABEL: Record<NodeStatus, string> = {
  mastered: "✅ Dominado",
  in_progress: "⏳ Em progresso",
  gap: "⚠️ Atenção",
  locked: "🔒 Bloqueado",
};

function nodeXs(count: number): number[] {
  const start = PAD_X + NODE_R;
  const end = SVG_WIDTH - PAD_X - NODE_R;
  if (count === 1) return [SVG_WIDTH / 2];
  return Array.from({ length: count }, (_, i) => start + (i * (end - start)) / (count - 1));
}

function KnowledgeMapSVG({ subject }: { subject: "math" | "portuguese" }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tappedId, setTappedId] = useState<string | null>(null);
  const data = mockMapData[subject];

  const activeId = hoveredId ?? tappedId;

  const { positions, labelYs, svgHeight } = useMemo(() => {
    const pos: Record<string, { x: number; y: number }> = {};
    const lys: number[] = [];
    let cy = 8;

    data.clusters.forEach((cluster) => {
      lys.push(cy);
      const xs = nodeXs(cluster.nodes.length);
      const nodeY = cy + LABEL_H + NODE_GAP + NODE_R;
      cluster.nodes.forEach((node, i) => {
        pos[node.id] = { x: xs[i], y: nodeY };
      });
      cy += LABEL_H + NODE_GAP + NODE_R * 2 + CLUSTER_GAP;
    });

    return { positions: pos, labelYs: lys, svgHeight: cy - CLUSTER_GAP + 12 };
  }, [data]);

  const activeNode = useMemo(() => {
    if (!activeId) return null;
    for (const c of data.clusters) {
      const n = c.nodes.find((n) => n.id === activeId);
      if (n) return n;
    }
    return null;
  }, [activeId, data]);

  return (
    <svg
      width="100%"
      viewBox={`0 0 ${SVG_WIDTH} ${svgHeight}`}
      style={{ display: "block" }}
    >
      {/* Connections */}
      {data.clusters.map((cluster) =>
        cluster.connections.map(([fromId, toId]) => {
          const from = positions[fromId];
          const to = positions[toId];
          if (!from || !to) return null;
          const fromNode = cluster.nodes.find((n) => n.id === fromId);
          const toNode = cluster.nodes.find((n) => n.id === toId);
          const dashed = fromNode?.status === "locked" || toNode?.status === "locked";
          return (
            <line
              key={`${fromId}-${toId}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="#D3D1C7"
              strokeWidth={2}
              strokeDasharray={dashed ? "4 3" : undefined}
            />
          );
        })
      )}

      {/* Cluster labels */}
      {data.clusters.map((cluster, i) => (
        <text
          key={cluster.name}
          x={PAD_X}
          y={labelYs[i] + 12}
          fontSize={9}
          fontWeight={700}
          fill="#6B6560"
          letterSpacing={0.8}
        >
          {cluster.name.toUpperCase()}
        </text>
      ))}

      {/* Nodes */}
      {data.clusters.map((cluster) =>
        cluster.nodes.map((node) => {
          const pos = positions[node.id];
          if (!pos) return null;
          const style = STATUS_STYLE[node.status];
          const isActive = activeId === node.id;

          return (
            <g key={node.id}>
              {/* Pulse ring for current */}
              {node.isCurrent && (
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r={NODE_R + 7}
                  fill="none"
                  stroke="#2D6A4F"
                  strokeWidth={2}
                  animate={{ r: [NODE_R + 5, NODE_R + 11, NODE_R + 5], opacity: [0.5, 0.1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              )}

              {/* Main circle */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={NODE_R}
                fill={style.fill}
                stroke={style.stroke}
                strokeWidth={isActive ? 3 : 2}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setTappedId(tappedId === node.id ? null : node.id)}
              />

              {/* Icon */}
              <text
                x={pos.x}
                y={pos.y + 5}
                textAnchor="middle"
                fontSize={13}
                fill={style.textFill}
                style={{ pointerEvents: "none", userSelect: "none" }}
              >
                {node.status === "mastered" && "✓"}
                {node.status === "in_progress" && "◐"}
                {node.status === "gap" && "⚠"}
                {node.status === "locked" && "🔒"}
              </text>

              {/* Label below node */}
              <text
                x={pos.x}
                y={pos.y + NODE_R + 13}
                textAnchor="middle"
                fontSize={8}
                fontWeight={600}
                fill="#6B6560"
                style={{ pointerEvents: "none", userSelect: "none" }}
              >
                {node.label.length > 12 ? node.label.slice(0, 11) + "…" : node.label}
              </text>
            </g>
          );
        })
      )}

      {/* Tooltip */}
      {activeNode && activeId && positions[activeId] && (() => {
        const pos = positions[activeId];
        const tw = Math.max(activeNode.label.length * 7 + 16, 100);
        const tx = Math.max(PAD_X, Math.min(SVG_WIDTH - PAD_X - tw, pos.x - tw / 2));
        const ty = pos.y - NODE_R - 44;
        return (
          <g style={{ pointerEvents: "none" }}>
            <rect x={tx} y={ty} width={tw} height={36} rx={6} fill="#0E0E0E" opacity={0.9} />
            <text x={tx + tw / 2} y={ty + 14} textAnchor="middle" fontSize={10} fontWeight={600} fill="white">
              {activeNode.label}
            </text>
            <text x={tx + tw / 2} y={ty + 27} textAnchor="middle" fontSize={9} fill="rgba(255,255,255,0.7)">
              {STATUS_LABEL[activeNode.status]}
            </text>
          </g>
        );
      })()}
    </svg>
  );
}

function MapTab() {
  const [subject, setSubject] = useState<"math" | "portuguese">("math");
  const data = mockMapData[subject];

  const stats = useMemo(() => {
    let mastered = 0, inProgress = 0, gap = 0;
    data.clusters.forEach((c) => {
      c.nodes.forEach((n) => {
        if (n.status === "mastered") mastered++;
        else if (n.status === "in_progress") inProgress++;
        else if (n.status === "gap") gap++;
      });
    });
    return { mastered, inProgress, gap };
  }, [data]);

  return (
    <div className="px-4 py-5 pb-24 lg:pb-8">
      {/* Subject selector */}
      <div className="flex gap-2 mb-4">
        {(["math", "portuguese"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setSubject(s)}
            className="flex-1 text-sm font-semibold py-2.5 rounded-xl transition-all"
            style={{
              background: subject === s ? (s === "math" ? "#E1F5EE" : "#E8F0FB") : "var(--cream)",
              color: subject === s ? (s === "math" ? "var(--accent)" : "#185FA5") : "var(--muted)",
              border: `1.5px solid ${subject === s ? (s === "math" ? "#74C69D" : "#9AB8E8") : "transparent"}`,
            }}
          >
            {s === "math" ? "🟢 Matemática" : "🔵 Português"}
          </button>
        ))}
      </div>

      {/* Quick stats */}
      <div className="flex gap-2 mb-4">
        {[
          { label: "dominadas", value: stats.mastered, color: "#2D6A4F", bg: "#E1F5EE", emoji: "✅" },
          { label: "em progresso", value: stats.inProgress, color: "#185FA5", bg: "#E8F0FB", emoji: "⏳" },
          { label: "com atenção", value: stats.gap, color: "#C97A00", bg: "#FAEEDA", emoji: "⚠️" },
        ].map(({ label, value, color, bg, emoji }) => (
          <div key={label} className="flex-1 rounded-xl p-2.5 text-center" style={{ background: bg }}>
            <div className="text-xl font-black" style={{ color }}>{emoji} {value}</div>
            <div className="text-[9px] font-medium mt-0.5" style={{ color }}>{label}</div>
          </div>
        ))}
      </div>

      {/* SVG map */}
      <AnimatePresence mode="wait">
        <motion.div
          key={subject}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="overflow-x-auto"
        >
          <KnowledgeMapSVG subject={subject} />
        </motion.div>
      </AnimatePresence>

      {/* Legend */}
      <div
        className="mt-4 rounded-xl p-3 grid grid-cols-2 gap-y-2 gap-x-4 text-xs"
        style={{ background: "var(--cream)", color: "var(--muted)" }}
      >
        {[
          { symbol: "✅", label: "Dominado" },
          { symbol: "⏳", label: "Em progresso" },
          { symbol: "⚠️", label: "Atenção" },
          { symbol: "🔒", label: "Bloqueado" },
        ].map(({ symbol, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span>{symbol}</span>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Perfil Tab ───────────────────────────────────────────────────────────────

function ProfileTab({ onEditProfile }: { onEditProfile: () => void }) {
  const studentName = useOnboardingStore((s) => s.studentName);
  const xp = useDashboardStore((s) => s.xp);
  const streak = useDashboardStore((s) => s.streak);
  const avatarEmoji = useDashboardStore((s) => s.avatarEmoji);
  const completedContentIds = useDashboardStore((s) => s.completedContentIds);
  const displayName = studentName || mockStudent.name;

  const badges = [
    { emoji: "🔥", label: "5 dias seguidos", unlocked: streak >= 5 },
    { emoji: "⚡", label: "50 XP ganhos", unlocked: xp >= 50 },
    { emoji: "✅", label: "Primeiro conteúdo", unlocked: completedContentIds.length >= 1 },
  ];

  return (
    <div className="px-4 py-5 pb-24 lg:pb-8 space-y-5">
      {/* Profile card */}
      <div
        className="rounded-2xl p-5 text-center"
        style={{ background: "white", border: "1px solid var(--border)" }}
      >
        <div className="text-6xl mb-3">{avatarEmoji}</div>
        <h2 className="text-xl font-bold" style={{ color: "var(--ink)" }}>{displayName}</h2>
        <p className="text-sm mt-0.5" style={{ color: "var(--muted)" }}>
          {mockStudent.grade} · {mockStudent.school}
        </p>
        <button
          onClick={onEditProfile}
          className="mt-4 flex items-center gap-1.5 mx-auto px-4 py-2 rounded-xl text-sm font-semibold"
          style={{ background: "var(--cream)", color: "var(--ink)" }}
        >
          ✏️ Editar perfil
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { value: xp, label: "XP total", emoji: "⚡", color: "#C97A00", bg: "#FFEAA7" },
          { value: streak, label: "dias seguidos", emoji: "🔥", color: "#92600A", bg: "#FAEEDA" },
          { value: mockStudent.sessionsThisWeek, label: "sessões esta semana", emoji: "📚", color: "#185FA5", bg: "#E8F0FB" },
          { value: completedContentIds.length, label: "conteúdos concluídos", emoji: "✅", color: "var(--accent)", bg: "#E1F5EE" },
        ].map(({ value, label, emoji, color, bg }) => (
          <div key={label} className="rounded-2xl p-4 text-center" style={{ background: bg }}>
            <div className="text-2xl mb-1">{emoji}</div>
            <div className="text-2xl font-black" style={{ color, fontFamily: "var(--font-serif)" }}>{value}</div>
            <div className="text-[10px] font-medium mt-0.5" style={{ color }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Conquistas */}
      <div>
        <h3 className="text-base font-bold mb-3" style={{ color: "var(--ink)" }}>
          Conquistas 🏆
        </h3>
        <div className="space-y-2">
          {badges.map(({ emoji, label, unlocked }) => (
            <div
              key={label}
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{
                background: unlocked ? "#E1F5EE" : "var(--cream)",
                opacity: unlocked ? 1 : 0.5,
              }}
            >
              <span className="text-2xl">{emoji}</span>
              <span
                className="text-sm font-medium"
                style={{ color: unlocked ? "var(--accent)" : "var(--muted)" }}
              >
                {label}
              </span>
              {unlocked && (
                <span className="ml-auto text-xs font-bold" style={{ color: "var(--accent)" }}>
                  ✓
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>("trilha");
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  return (
    <div className="flex flex-col" style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <DashboardHeader onOpenProfile={() => setProfileModalOpen(true)} />

      {/* Desktop tabs */}
      <DesktopTabs active={activeTab} onChange={setActiveTab} />

      {/* Tab content */}
      <div className="flex-1 lg:max-w-2xl lg:mx-auto lg:w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "trilha" && <TrilhaTab />}
            {activeTab === "mapa" && <MapTab />}
            {activeTab === "perfil" && <ProfileTab onEditProfile={() => setProfileModalOpen(true)} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile bottom nav */}
      <BottomNav active={activeTab} onChange={setActiveTab} />

      {/* Profile modal */}
      <AnimatePresence>
        {profileModalOpen && (
          <ProfileModal onClose={() => setProfileModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

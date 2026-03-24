"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { School, Building2, Home, ChevronLeft, Check, X } from "lucide-react";
import { useOnboardingStore, DiagnosticAnswer, DiagnosisResult, DiagnosisLevel } from "@/store/onboarding";
import { quizQuestions, selectVariant } from "./quiz-data";

// ─── Constants ────────────────────────────────────────────────────────────────

const TOTAL_STEPS = 21; // 0–20
const QUIZ_START = 9;
const QUIZ_END = 18; // inclusive
const LOADING_STEP = 19;
const RESULT_STEP = 20;

const EF1_GRADES = ["1º ano", "2º ano", "3º ano", "4º ano", "5º ano"];
const EF2_GRADES = ["6º ano", "7º ano", "8º ano", "9º ano"];

const schoolTypes = [
  { label: "Escola particular", icon: School },
  { label: "Escola pública", icon: Building2 },
  { label: "Educação domiciliar", icon: Home },
];

const interestOptions = [
  { emoji: "⚽", label: "Futebol" },
  { emoji: "🎮", label: "Games" },
  { emoji: "🎵", label: "Música" },
  { emoji: "🐾", label: "Animais" },
  { emoji: "🎨", label: "Artes" },
  { emoji: "🚀", label: "Tecnologia" },
  { emoji: "📚", label: "Leitura" },
  { emoji: "🏀", label: "Esportes" },
  { emoji: "🍕", label: "Culinária" },
];

const genderOptions = [
  { emoji: "👦", label: "Menino" },
  { emoji: "👧", label: "Menina" },
  { emoji: "🧒", label: "Prefiro não dizer" },
];

const goalOptions = [
  { emoji: "📉", value: "gaps", title: "Fechar lacunas", desc: "Ele tem dificuldades que precisam ser superadas" },
  { emoji: "🚀", value: "advanced", title: "Avançar além da série", desc: "Ele aprende rápido e precisa de mais desafio" },
  { emoji: "🗓️", value: "habit", title: "Criar hábito de estudo", desc: "Quero que ele estude com consistência" },
];

const faqItems = [
  {
    q: "O Génio substitui o professor ou a escola?",
    a: "Não. O Génio complementa o aprendizado escolar com uma trilha personalizada. Ele reforça o que o aluno aprende na escola com exemplos que fazem sentido para ele.",
  },
  {
    q: "Meu filho precisa saber usar tecnologia?",
    a: "Não precisa. A plataforma foi desenvolvida para ser muito simples — qualquer criança que saiba usar um celular consegue navegar sozinha.",
  },
  {
    q: "Com que frequência meu filho deve usar?",
    a: "Recomendamos sessões de 20 a 30 minutos, 3 a 5 vezes por semana. Mas o próprio tutor sugere a frequência ideal com base no objetivo que você escolher.",
  },
  {
    q: "Os dados do meu filho ficam seguros?",
    a: "Sim. Não coletamos dados sensíveis e seguimos rigorosamente o ECA e a LGPD. Nenhum dado é compartilhado com terceiros.",
  },
  {
    q: "Posso acompanhar o progresso do meu filho?",
    a: "Sim! Você terá acesso a um painel com o desempenho semanal, os tópicos estudados e o progresso em cada habilidade.",
  },
  {
    q: "Como o Génio sabe o que meu filho precisa aprender?",
    a: "Através do diagnóstico inicial — um quiz de 10 perguntas — o Génio mapeia as habilidades e lacunas do aluno e monta uma trilha sob medida.",
  },
];

// ─── Diagnosis logic ──────────────────────────────────────────────────────────

function calculateDiagnosis(answers: DiagnosticAnswer[]): DiagnosisResult {
  const mathAnswers = answers.filter((a) => a.subject === "Matemática");
  const portAnswers = answers.filter((a) => a.subject === "Português");
  const mathScore = mathAnswers.filter((a) => a.correct).length;
  const portScore = portAnswers.filter((a) => a.correct).length;
  const totalScore = mathScore + portScore;
  const level: DiagnosisLevel =
    totalScore <= 4 ? "basic" : totalScore <= 7 ? "intermediate" : "advanced";

  const strengths = answers
    .filter((a) => a.correct)
    .slice(-3)
    .map((a) => a.skillLabel);

  const gaps = answers
    .filter((a) => !a.correct)
    .slice(0, 3)
    .map((a) => a.skillLabel);

  return { level, score: totalScore, mathScore, portScore, strengths, gaps };
}

// ─── Spring config ────────────────────────────────────────────────────────────

const spring = { type: "spring" as const, stiffness: 300, damping: 28 };

// ─── Sub-components ───────────────────────────────────────────────────────────

function ProgressBar({ step }: { step: number }) {
  // Steps 0-2 are presentation, exclude from progress
  const progressStep = Math.max(0, step - 2);
  const progressTotal = TOTAL_STEPS - 3; // exclude presentation steps
  const pct = Math.min((progressStep / (progressTotal - 1)) * 100, 100);
  return (
    <div className="w-full h-1.5 bg-[var(--cream)] flex-shrink-0">
      <motion.div
        className="h-full bg-[var(--accent)] rounded-r-full"
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.35 }}
      />
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="p-2 -ml-2 text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
      aria-label="Voltar"
    >
      <ChevronLeft size={24} />
    </button>
  );
}

// ─── Presentation screens (steps 0–2) ─────────────────────────────────────────

function StepMission({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-6 text-center gap-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1
          className="text-5xl mb-1"
          style={{ fontFamily: "'Playfair Display', serif", color: "var(--ink)" }}
        >
          Génio
        </h1>
        <p className="text-xs tracking-widest uppercase text-[var(--muted)]">
          Tutor de IA personalizado
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="space-y-3 max-w-xs"
      >
        <h2
          className="text-2xl font-semibold leading-snug"
          style={{ color: "var(--ink)" }}
        >
          Seu filho merece um tutor que só existe para ele.
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-2 max-w-xs w-full"
      >
        {[
          "🎯 Diagnóstico do nível real em 5 minutos",
          "🗺️ Trilha de estudo criada só para ele",
          "💬 Tutor que fala com exemplos que ele ama",
        ].map((txt, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.45 + i * 0.1 }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-left"
            style={{ background: "var(--cream)", color: "var(--ink)" }}
          >
            {txt}
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.8 }}
        onClick={onNext}
        className="w-full max-w-xs py-4 rounded-2xl text-white font-semibold text-lg transition-all hover:-translate-y-0.5 active:scale-95"
        style={{ background: "var(--accent)" }}
      >
        Conhecer o Génio →
      </motion.button>
    </div>
  );
}

function StepHowItWorks({ onNext }: { onNext: () => void }) {
  const cards = [
    { emoji: "🔍", color: "#E8F4FD", textColor: "#185FA5", title: "Diagnóstico preciso", desc: "Descobrimos onde ele realmente está" },
    { emoji: "🗺️", color: "#E8F5EC", textColor: "#1A6B3A", title: "Trilha personalizada", desc: "Montamos um plano só para ele" },
    { emoji: "💬", color: "#F2E8FD", textColor: "#6B1A9B", title: "Tutor que fala a língua dele", desc: "Ele aprende com exemplos que ele ama" },
  ];

  const stats = [
    { value: "58%", label: "dos alunos têm lacunas invisíveis" },
    { value: "2×", label: "mais retenção com tutoria personalizada" },
    { value: "87%", label: "dos pais pagariam por acompanhamento individual" },
  ];

  return (
    <div className="flex flex-col flex-1 px-6 pt-8 pb-6 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-2xl font-semibold" style={{ color: "var(--ink)" }}>
          Como o Génio funciona?
        </h2>
      </motion.div>

      <div className="flex flex-col gap-3">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.15 }}
            className="flex items-center gap-4 px-4 py-4 rounded-2xl"
            style={{ background: card.color }}
          >
            <span className="text-3xl flex-shrink-0">{card.emoji}</span>
            <div>
              <p className="font-bold text-sm" style={{ color: card.textColor }}>{card.title}</p>
              <p className="text-sm text-[var(--muted)]">{card.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.45 }}
        className="grid grid-cols-3 gap-2"
      >
        {stats.map((s, i) => (
          <div key={i} className="text-center px-2 py-3 rounded-xl" style={{ background: "var(--cream)" }}>
            <p className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "var(--ink)" }}>{s.value}</p>
            <p className="text-xs text-[var(--muted)] leading-tight mt-1">{s.label}</p>
          </div>
        ))}
      </motion.div>

      <div className="mt-auto">
        <button
          onClick={onNext}
          className="w-full py-4 rounded-2xl text-white font-semibold text-lg transition-all hover:-translate-y-0.5 active:scale-95"
          style={{ background: "var(--accent)" }}
        >
          Entendi, vamos começar →
        </button>
      </div>
    </div>
  );
}

function StepFAQ({ onNext }: { onNext: () => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col flex-1 px-6 pt-8 pb-6 gap-6 min-h-0">
      <div>
        <h2 className="text-2xl font-semibold" style={{ color: "var(--ink)" }}>
          Alguma dúvida antes de começar?
        </h2>
        <p className="text-[var(--muted)] mt-1 text-sm">Clique para expandir.</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 -mx-1 px-1">
        {faqItems.map((item, i) => (
          <div
            key={i}
            className="rounded-2xl border-2 overflow-hidden transition-colors"
            style={{ borderColor: openIndex === i ? "var(--accent)" : "var(--cream)" }}
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left gap-3"
            >
              <span className="font-medium text-sm leading-snug" style={{ color: "var(--ink)" }}>
                {item.q}
              </span>
              <motion.span
                animate={{ rotate: openIndex === i ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="flex-shrink-0 text-[var(--muted)] text-lg leading-none"
              >
                ▾
              </motion.span>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-4 text-sm text-[var(--muted)] leading-relaxed">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            className="flex items-center justify-center gap-2 py-3 rounded-2xl border-2 text-sm font-medium transition-all active:scale-95"
            style={{ borderColor: "var(--cream)", color: "var(--muted)" }}
            disabled
          >
            🤖 Chatbot
          </button>
          <button
            className="flex items-center justify-center gap-2 py-3 rounded-2xl border-2 text-sm font-medium transition-all active:scale-95"
            style={{ borderColor: "var(--cream)", color: "var(--muted)" }}
            disabled
          >
            💬 Equipe
          </button>
        </div>
      </div>

      <div className="flex-shrink-0 space-y-2">
        <button
          onClick={onNext}
          className="w-full py-4 rounded-2xl text-white font-semibold text-lg transition-all hover:-translate-y-0.5 active:scale-95"
          style={{ background: "var(--accent)" }}
        >
          Continuar →
        </button>
        <button
          onClick={onNext}
          className="w-full py-2 text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
        >
          Não tenho dúvidas →
        </button>
      </div>
    </div>
  );
}

// ─── Parent question screens (steps 3–7) ──────────────────────────────────────

function StepChildInfo({
  name,
  gender,
  age,
  onChangeName,
  onChangeGender,
  onChangeAge,
  onNext,
}: {
  name: string;
  gender: string;
  age: string;
  onChangeName: (v: string) => void;
  onChangeGender: (v: string) => void;
  onChangeAge: (v: string) => void;
  onNext: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { inputRef.current?.focus(); }, []);

  const canProceed = name.trim().length >= 2 && gender !== "" && age !== "" && Number(age) >= 5 && Number(age) <= 18;

  return (
    <div className="flex flex-col flex-1 px-6 pt-8 gap-6 min-h-0 overflow-y-auto pb-6">
      <div>
        <h2 className="text-2xl font-semibold" style={{ color: "var(--ink)" }}>
          Vamos começar pelo básico
        </h2>
      </div>

      {/* Nome */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--muted)]">Nome do seu filho</label>
        <input
          ref={inputRef}
          type="text"
          value={name}
          onChange={(e) => onChangeName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && canProceed && onNext()}
          placeholder="Ex: Lucas, Sofia..."
          className="w-full border-b-2 bg-transparent text-xl py-2 outline-none transition-colors"
          style={{
            borderColor: name.length >= 2 ? "var(--accent)" : "var(--cream)",
            color: "var(--ink)",
          }}
        />
      </div>

      {/* Gênero */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--muted)]">Gênero</label>
        <div className="grid grid-cols-3 gap-2">
          {genderOptions.map(({ emoji, label }) => (
            <button
              key={label}
              onClick={() => onChangeGender(label)}
              className="flex flex-col items-center justify-center py-4 rounded-2xl border-2 transition-all active:scale-95 gap-1"
              style={{
                borderColor: gender === label ? "var(--accent)" : "var(--cream)",
                background: gender === label ? "var(--accent)" : "var(--paper)",
                color: gender === label ? "white" : "var(--ink)",
              }}
            >
              <span className="text-2xl">{emoji}</span>
              <span className="text-xs font-medium leading-tight text-center">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Idade */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--muted)]">Quantos anos ele/ela tem?</label>
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={age}
            onChange={(e) => onChangeAge(e.target.value)}
            min={5}
            max={18}
            placeholder="Ex: 10"
            className="w-24 border-b-2 bg-transparent text-xl py-2 outline-none transition-colors text-center"
            style={{
              borderColor: age !== "" ? "var(--accent)" : "var(--cream)",
              color: "var(--ink)",
            }}
          />
          <span className="text-[var(--muted)]">anos</span>
        </div>
      </div>

      <div className="mt-auto pt-2">
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="w-full py-4 rounded-2xl text-white font-semibold text-lg transition-all disabled:opacity-40 active:scale-95"
          style={{ background: "var(--accent)" }}
        >
          Continuar
        </button>
      </div>
    </div>
  );
}

function StepGrade({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<"ef1" | "ef2">(() => {
    if (EF2_GRADES.includes(value)) return "ef2";
    return "ef1";
  });
  const grades = activeTab === "ef1" ? EF1_GRADES : EF2_GRADES;

  return (
    <div className="flex flex-col flex-1 px-6 pt-8 gap-6">
      <div>
        <h2 className="text-2xl font-semibold" style={{ color: "var(--ink)" }}>
          Em que ano ele está na escola?
        </h2>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 rounded-xl" style={{ background: "var(--cream)" }}>
        {(["ef1", "ef2"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all"
            style={{
              background: activeTab === tab ? "var(--paper)" : "transparent",
              color: activeTab === tab ? "var(--ink)" : "var(--muted)",
              boxShadow: activeTab === tab ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
            }}
          >
            {tab === "ef1" ? "Fundamental I · 1º ao 5º" : "Fundamental II · 6º ao 9º"}
          </button>
        ))}
      </div>

      {/* Grade cards */}
      <div className="grid grid-cols-3 gap-3">
        {grades.map((g) => (
          <button
            key={g}
            onClick={() => onChange(g)}
            className="flex flex-col items-center justify-center py-5 rounded-2xl border-2 transition-all active:scale-95"
            style={{
              borderColor: value === g ? "var(--accent)" : "var(--cream)",
              background: value === g ? "var(--accent)" : "var(--paper)",
              color: value === g ? "white" : "var(--ink)",
            }}
          >
            <span
              className="text-2xl leading-none"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {g.split("º")[0]}º
            </span>
            <span className="text-xs mt-1 opacity-70">ano</span>
            <span className="text-[10px] mt-0.5 opacity-50">{activeTab === "ef1" ? "EF I" : "EF II"}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepSchool({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col flex-1 px-6 pt-8 gap-6">
      <div>
        <h2 className="text-2xl font-semibold" style={{ color: "var(--ink)" }}>
          Que tipo de escola ele frequenta?
        </h2>
      </div>
      <div className="flex flex-col gap-3">
        {schoolTypes.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => onChange(label)}
            className="flex items-center gap-4 px-5 py-4 rounded-2xl border-2 text-left transition-all active:scale-[0.98]"
            style={{
              borderColor: value === label ? "var(--accent)" : "var(--cream)",
              background: value === label ? "#E1F5EE" : "var(--paper)",
              color: "var(--ink)",
            }}
          >
            <Icon
              size={22}
              style={{ color: value === label ? "var(--accent)" : "var(--muted)" }}
            />
            <span className="font-medium">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepInterests({
  value,
  onChange,
  onNext,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  onNext: () => void;
}) {
  const toggle = (item: string) => {
    if (value.includes(item)) {
      onChange(value.filter((i) => i !== item));
    } else {
      onChange([...value, item]);
    }
  };

  return (
    <div className="flex flex-col flex-1 px-6 pt-8 gap-6">
      <div>
        <h2 className="text-2xl font-semibold" style={{ color: "var(--ink)" }}>
          Quais são os interesses do seu filho?
        </h2>
        <p className="text-[var(--muted)] mt-2 text-sm">
          Escolha os que ele mais curte — isso personaliza os exemplos do tutor 🎯
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {interestOptions.map(({ emoji, label }) => {
          const active = value.includes(label);
          return (
            <button
              key={label}
              onClick={() => toggle(label)}
              className="px-4 py-2.5 rounded-full border-2 text-sm font-medium transition-all active:scale-95 flex items-center gap-1.5"
              style={{
                borderColor: active ? "var(--accent)" : "var(--cream)",
                background: active ? "var(--accent)" : "var(--paper)",
                color: active ? "white" : "var(--ink)",
              }}
            >
              <span>{emoji}</span>
              <span>{label}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-auto pb-6">
        <button
          onClick={onNext}
          disabled={value.length === 0}
          className="w-full py-4 rounded-2xl text-white font-semibold text-lg transition-all disabled:opacity-40 active:scale-95"
          style={{ background: "var(--accent)" }}
        >
          Continuar
        </button>
      </div>
    </div>
  );
}

function StepGoal({ onChange }: { onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col flex-1 px-6 pt-8 gap-6">
      <div>
        <h2 className="text-2xl font-semibold" style={{ color: "var(--ink)" }}>
          O que você quer para o seu filho?
        </h2>
      </div>
      <div className="flex flex-col gap-3">
        {goalOptions.map(({ emoji, value, title, desc }) => (
          <button
            key={value}
            onClick={() => onChange(value)}
            className="flex items-center gap-4 px-5 py-5 rounded-2xl border-2 text-left transition-all active:scale-[0.98]"
            style={{ borderColor: "var(--cream)", background: "var(--paper)" }}
          >
            <span className="text-3xl flex-shrink-0">{emoji}</span>
            <div>
              <p className="font-semibold" style={{ color: "var(--ink)" }}>{title}</p>
              <p className="text-sm text-[var(--muted)] mt-0.5">{desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Transition (step 8) ──────────────────────────────────────────────────────

function StepTransition({ name, onNext }: { name: string; onNext: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center flex-1 px-6 text-center gap-8"
      style={{ background: "var(--ink)" }}
    >
      <div className="space-y-4">
        <div className="text-5xl">🎯</div>
        <h2
          className="text-3xl font-bold text-white"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Agora é com você{name ? `, ${name}` : ""}!
        </h2>
        <p className="text-gray-300 text-lg max-w-xs leading-relaxed">
          Vou te fazer umas perguntas bem rápidas 🎯
        </p>
        <p className="text-gray-500 text-sm">Não tem certo ou errado — só seja você mesmo!</p>
      </div>
      <button
        onClick={onNext}
        className="px-10 py-4 rounded-2xl text-[var(--ink)] font-bold text-lg transition-all hover:-translate-y-0.5 active:scale-95"
        style={{ background: "var(--accent-light)" }}
      >
        Bora! 🚀
      </button>
    </div>
  );
}

// ─── Quiz question (steps 9–18) ───────────────────────────────────────────────

function QuizQuestion({
  questionIndex,
  interests,
  onAnswer,
}: {
  questionIndex: number;
  interests: string[];
  onAnswer: (answer: DiagnosticAnswer) => void;
}) {
  const base = quizQuestions[questionIndex];
  const q = selectVariant(base, interests);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const isCorrect = confirmed && selected === q.correct;

  const handleConfirm = () => {
    if (selected === null) return;
    setConfirmed(true);
  };

  const handleNext = () => {
    if (selected === null) return;
    onAnswer({
      questionId: q.id,
      subject: q.subject,
      skillLabel: q.skillLabel,
      selectedIndex: selected,
      correct: selected === q.correct,
    });
  };

  const quizNum = questionIndex + 1;

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Quiz header */}
      <div className="px-6 pt-4 pb-2 flex items-center gap-3 flex-shrink-0">
        <span
          className="text-sm font-semibold px-3 py-1 rounded-full"
          style={{
            background: q.subject === "Matemática" ? "#E8F4FD" : "#FDF3E8",
            color: q.subject === "Matemática" ? "#185FA5" : "#C97A00",
          }}
        >
          {q.subject}
        </span>
        <span className="text-sm text-[var(--muted)] ml-auto">{quizNum} de 10</span>
      </div>

      {/* Emoji + intro */}
      <div className="px-6 pb-2 text-center flex-shrink-0">
        <div className="text-5xl mb-2">{q.emoji}</div>
        <p className="text-sm italic text-[var(--muted)]">{q.intro}</p>
      </div>

      {/* Question */}
      <div className="px-6 flex-1 overflow-y-auto">
        <p
          className="text-lg font-medium leading-relaxed mb-5 whitespace-pre-line"
          style={{ color: "var(--ink)" }}
        >
          {q.question}
        </p>

        <div className="flex flex-col gap-3">
          {q.options.map((opt, i) => {
            let borderColor = "var(--cream)";
            let bg = "var(--paper)";
            let textColor = "var(--ink)";
            let icon = null;

            if (!confirmed) {
              if (selected === i) {
                borderColor = "var(--ink)";
              }
            } else {
              if (i === q.correct) {
                borderColor = "var(--accent)";
                bg = "#F0F7F4";
                icon = <Check size={18} className="flex-shrink-0" style={{ color: "var(--accent)" }} />;
              } else if (i === selected && selected !== q.correct) {
                borderColor = "#f87171";
                bg = "#FEF2F2";
                textColor = "#991b1b";
                icon = <X size={18} className="flex-shrink-0" style={{ color: "#f87171" }} />;
              }
            }

            return (
              <button
                key={i}
                onClick={() => !confirmed && setSelected(i)}
                disabled={confirmed}
                className="flex items-center gap-3 px-4 py-4 rounded-2xl border-2 text-left transition-all active:scale-[0.98]"
                style={{ borderColor, background: bg, color: textColor }}
              >
                <span
                  className="w-7 h-7 rounded-full border-2 flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{
                    borderColor: confirmed && i === selected ? borderColor : "currentColor",
                    opacity: 0.5,
                  }}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="font-medium flex-1">{opt}</span>
                {icon}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom area */}
      <div className="px-6 pb-6 pt-4 flex-shrink-0">
        {!confirmed ? (
          <button
            onClick={handleConfirm}
            disabled={selected === null}
            className="w-full py-4 rounded-2xl text-white font-semibold text-lg transition-all disabled:opacity-40 active:scale-[0.98]"
            style={{ background: "var(--accent)" }}
          >
            Confirmar
          </button>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="rounded-2xl p-4 space-y-3"
              style={{ background: isCorrect ? "#E1F5EE" : "#FEF2F2" }}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{isCorrect ? "🌟" : "😊"}</span>
                <span
                  className="font-bold"
                  style={{ color: isCorrect ? "var(--accent)" : "#dc2626" }}
                >
                  {isCorrect ? "Acertou! 🌟" : "Quase lá! 😊"}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
                {q.explanation}
              </p>
              <button
                onClick={handleNext}
                className="w-full py-3 rounded-xl text-white font-semibold transition-all active:scale-[0.98]"
                style={{ background: isCorrect ? "var(--accent)" : "#dc2626" }}
              >
                Entendi, próxima →
              </button>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

// ─── Loading + Result ─────────────────────────────────────────────────────────

function StepLoading({ name }: { name: string }) {
  const messages = [
    "Analisando suas respostas...",
    "Mapeando habilidades em Matemática...",
    "Verificando compreensão em Português...",
    "Montando seu perfil de aprendizagem...",
  ];
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((i) => Math.min(i + 1, messages.length - 1));
    }, 750);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="flex flex-col items-center justify-center flex-1 px-6 text-center gap-8"
      style={{ background: "var(--ink)" }}
    >
      <div className="relative w-20 h-20">
        <svg className="w-full h-full" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="34" fill="none" stroke="#1a2a1a" strokeWidth="6" />
          <motion.circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="var(--accent-light)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="60 160"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "40px 40px" }}
          />
        </svg>
      </div>

      <div className="h-8 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={msgIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-gray-300 text-lg"
          >
            {messages[msgIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="w-64 h-1.5 rounded-full overflow-hidden" style={{ background: "#1a2a1a" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: "var(--accent-light)" }}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.8, ease: "easeOut" }}
        />
      </div>

      {name && (
        <p className="text-gray-500 text-sm">Preparando o perfil de {name}...</p>
      )}
    </div>
  );
}

function StepResult({
  result,
  name,
  onFinish,
}: {
  result: DiagnosisResult;
  name: string;
  onFinish: () => void;
}) {
  const levelConfig: Record<string, { label: string; bg: string; color: string }> = {
    basic: { label: "Básico", bg: "#FAEEDA", color: "#C97A00" },
    intermediate: { label: "Intermediário", bg: "#E8F0FA", color: "#185FA5" },
    advanced: { label: "Avançado", bg: "#E1F5EE", color: "var(--accent)" },
  };
  const lvl = levelConfig[result.level];

  return (
    <motion.div
      initial={{ scale: 0.92, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={spring}
      className="flex flex-col flex-1 min-h-0"
      style={{ background: "var(--paper)" }}
    >
      <div className="flex-1 overflow-y-auto px-6 pt-8 pb-4 space-y-6">
        <div className="text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-full flex items-center justify-center" style={{ background: "#E1F5EE" }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 400, damping: 20 }}
            >
              <Check size={28} style={{ color: "var(--accent)" }} />
            </motion.div>
          </div>
          <h2
            className="text-2xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--ink)" }}
          >
            Pronto{name ? `, ${name}` : ""}!
          </h2>
          <p className="text-[var(--muted)]">Aqui está o seu perfil de aprendizagem.</p>
        </div>

        <div className="flex justify-center">
          <span
            className="px-5 py-2 rounded-full text-base font-bold"
            style={{ background: lvl.bg, color: lvl.color }}
          >
            Nível: {lvl.label}
          </span>
        </div>

        <div className="space-y-3">
          {[
            { label: "Matemática", score: result.mathScore, color: "#185FA5", bg: "#E8F0FA" },
            { label: "Português", score: result.portScore, color: "#C97A00", bg: "#FAEEDA" },
          ].map(({ label, score, color }, i) => (
            <div key={label}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium" style={{ color: "var(--ink)" }}>{label}</span>
                <span style={{ color }}>{score}/5</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--cream)" }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: color }}
                  initial={{ width: "0%" }}
                  animate={{ width: `${(score / 5) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.2, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl p-4 space-y-2" style={{ background: "#E1F5EE" }}>
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: "var(--accent)" }}>
              ✅ Você já sabe
            </p>
            {result.strengths.length > 0 ? (
              result.strengths.map((s, i) => (
                <motion.p
                  key={s}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="text-sm leading-snug"
                  style={{ color: "var(--ink)" }}
                >
                  {s}
                </motion.p>
              ))
            ) : (
              <p className="text-sm text-[var(--muted)]">Ainda descobrindo</p>
            )}
          </div>
          <div className="rounded-2xl p-4 space-y-2" style={{ background: "#FEF2F2" }}>
            <p className="text-xs font-bold uppercase tracking-wide text-red-500">
              ⚠️ Vamos trabalhar
            </p>
            {result.gaps.length > 0 ? (
              result.gaps.map((g, i) => (
                <motion.p
                  key={g}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="text-sm leading-snug"
                  style={{ color: "var(--ink)" }}
                >
                  {g}
                </motion.p>
              ))
            ) : (
              <p className="text-sm text-[var(--muted)]">Nenhuma lacuna!</p>
            )}
          </div>
        </div>
      </div>

      <div className="px-6 pb-8 pt-4 flex-shrink-0">
        <button
          onClick={onFinish}
          className="w-full py-4 rounded-2xl text-white font-semibold text-lg transition-all hover:-translate-y-0.5 active:scale-[0.98]"
          style={{ background: "var(--accent)" }}
        >
          Vamos começar por aqui →
        </button>
      </div>
    </motion.div>
  );
}

// ─── Main page (inner, needs useSearchParams) ─────────────────────────────────

function OnboardingInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const store = useOnboardingStore();

  // Detect ?mode=quiz to skip to quiz
  useEffect(() => {
    if (searchParams.get("mode") === "quiz" && store.step === 0) {
      store.setStep(8);
    }
  }, []);

  // Auto-advance after grade/school/goal selection
  const [pendingGrade, setPendingGrade] = useState<string | null>(null);
  const [pendingSchool, setPendingSchool] = useState<string | null>(null);
  const [pendingGoal, setPendingGoal] = useState<string | null>(null);

  useEffect(() => {
    if (pendingGrade) {
      store.setField("grade", pendingGrade);
      const t = setTimeout(() => { store.nextStep(); setPendingGrade(null); }, 350);
      return () => clearTimeout(t);
    }
  }, [pendingGrade]);

  useEffect(() => {
    if (pendingSchool) {
      store.setField("schoolType", pendingSchool);
      const t = setTimeout(() => { store.nextStep(); setPendingSchool(null); }, 350);
      return () => clearTimeout(t);
    }
  }, [pendingSchool]);

  useEffect(() => {
    if (pendingGoal) {
      store.setField("parentGoal", pendingGoal);
      const t = setTimeout(() => { store.nextStep(); setPendingGoal(null); }, 350);
      return () => clearTimeout(t);
    }
  }, [pendingGoal]);

  // Step 19 (LOADING_STEP): calculate diagnosis on mount
  useEffect(() => {
    if (store.step === LOADING_STEP) {
      const result = calculateDiagnosis(store.diagnosisAnswers);
      store.setDiagnosisResult(result);
      const t = setTimeout(() => { store.nextStep(); }, 3200);
      return () => clearTimeout(t);
    }
  }, [store.step]);

  const step = store.step;
  const isQuizStep = step >= QUIZ_START && step <= QUIZ_END;
  const questionIndex = isQuizStep ? step - QUIZ_START : 0;

  const isDark = step === 8 || step === LOADING_STEP;

  const handleQuizAnswer = (answer: DiagnosticAnswer) => {
    store.addDiagnosisAnswer(answer);
    store.nextStep();
  };

  const renderStep = () => {
    // Presentation
    if (step === 0) return <StepMission onNext={store.nextStep} />;
    if (step === 1) return <StepHowItWorks onNext={store.nextStep} />;
    if (step === 2) return <StepFAQ onNext={store.nextStep} />;

    // Parent questions
    if (step === 3)
      return (
        <StepChildInfo
          name={store.studentName}
          gender={store.gender}
          age={store.age}
          onChangeName={(v) => store.setField("studentName", v)}
          onChangeGender={(v) => store.setField("gender", v)}
          onChangeAge={(v) => store.setField("age", v)}
          onNext={store.nextStep}
        />
      );
    if (step === 4)
      return (
        <StepGrade
          value={pendingGrade ?? store.grade}
          onChange={setPendingGrade}
        />
      );
    if (step === 5)
      return (
        <StepSchool
          value={pendingSchool ?? store.schoolType}
          onChange={setPendingSchool}
        />
      );
    if (step === 6)
      return (
        <StepInterests
          value={store.interests}
          onChange={(v) => store.setField("interests", v)}
          onNext={store.nextStep}
        />
      );
    if (step === 7)
      return (
        <StepGoal
          onChange={setPendingGoal}
        />
      );

    // Transition
    if (step === 8) return <StepTransition name={store.studentName} onNext={store.nextStep} />;

    // Quiz
    if (isQuizStep)
      return (
        <QuizQuestion
          key={step}
          questionIndex={questionIndex}
          interests={store.interests}
          onAnswer={handleQuizAnswer}
        />
      );

    // Loading + Result
    if (step === LOADING_STEP) return <StepLoading name={store.studentName} />;
    if (step === RESULT_STEP && store.diagnosisResult)
      return (
        <StepResult
          result={store.diagnosisResult}
          name={store.studentName}
          onFinish={() => router.push("/dashboard")}
        />
      );
    return null;
  };

  // Back button: hide on presentation screens (0-2), loading, result
  const showBack = step > 2 && step !== LOADING_STEP && step !== RESULT_STEP;
  // Progress bar: show from step 3 onwards, hide on transition/loading
  const showProgress = step >= 3 && step !== 8 && step !== LOADING_STEP;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: isDark ? "var(--ink)" : "var(--paper)" }}
    >
      {/* Top bar */}
      {(showBack || showProgress) && (
        <div className="flex-shrink-0">
          {showBack && (
            <div className="px-4 pt-4 pb-1">
              <BackButton onClick={store.prevStep} />
            </div>
          )}
          {showProgress && <ProgressBar step={step} />}
        </div>
      )}

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -40, opacity: 0 }}
          transition={spring}
          className="flex flex-col flex-1 min-h-0"
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ─── Page export (wrapped in Suspense for useSearchParams) ────────────────────

export default function OnboardingPage() {
  return (
    <Suspense>
      <OnboardingInner />
    </Suspense>
  );
}

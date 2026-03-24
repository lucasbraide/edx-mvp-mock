"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "framer-motion";
import {
  quizByContent,
  buildRetryQuestions,
  getNextLevel,
  type ContentQuizQuestion,
  type QuizLevel,
} from "../mock-data";
import { useDashboardStore } from "@/store/dashboard";

// ─── Types ────────────────────────────────────────────────────────────────────

interface QuestionResult {
  questionId: string;
  correct: boolean;
  selectedIndex: number;
  timeSpentMs: number;
}

// ─── Quiz Intro ───────────────────────────────────────────────────────────────

function QuizIntro({ questions, onStart }: { questions: ContentQuizQuestion[]; onStart: () => void }) {
  const skillLabel = questions[0]?.skillLabel ?? "conteúdo atual";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center text-center px-8 py-16 gap-6"
    >
      <div className="text-7xl">🎮</div>
      <div>
        <h1 className="text-2xl font-black mb-2" style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}>
          Hora do desafio!
        </h1>
        <p className="text-base" style={{ color: "var(--muted)" }}>
          {questions.length} perguntas sobre <strong style={{ color: "var(--ink)" }}>{skillLabel}</strong>
        </p>
      </div>

      <div
        className="flex items-center gap-2 px-5 py-3 rounded-2xl text-lg font-bold"
        style={{ background: "#FFEAA7", color: "#C97A00" }}
      >
        ⚡ Você pode ganhar até {questions.length * 20} XP!
      </div>

      <div className="flex items-center gap-2 text-sm" style={{ color: "var(--muted)" }}>
        ⏱ 30 segundos por questão
      </div>

      <button
        onClick={onStart}
        className="w-full max-w-xs py-4 rounded-2xl text-white text-lg font-bold transition-transform hover:scale-[1.02] active:scale-95"
        style={{ background: "var(--accent)" }}
      >
        Começar! 🚀
      </button>
    </motion.div>
  );
}

// ─── Timer Circle ─────────────────────────────────────────────────────────────

function TimerCircle({ timeLeft, total }: { timeLeft: number; total: number }) {
  const pct = timeLeft / total;
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - pct);

  const color = timeLeft > 15 ? "#2D6A4F" : timeLeft > 8 ? "#F59E0B" : "#EF4444";
  const shouldPulse = timeLeft <= 5;

  return (
    <motion.div
      animate={shouldPulse ? { scale: [1, 1.15, 1] } : { scale: 1 }}
      transition={shouldPulse ? { duration: 0.6, repeat: Infinity } : {}}
      className="relative flex items-center justify-center"
      style={{ width: 48, height: 48 }}
    >
      <svg width="48" height="48" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="24" cy="24" r={radius} fill="none" stroke="var(--cream)" strokeWidth="4" />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: "stroke-dashoffset 1s linear, stroke 0.3s" }}
        />
      </svg>
      <span
        className="absolute text-xs font-black"
        style={{ color }}
      >
        {timeLeft}
      </span>
    </motion.div>
  );
}

// ─── Quiz Question ────────────────────────────────────────────────────────────

function QuizQuestion({
  question,
  index,
  total,
  onNext,
}: {
  question: ContentQuizQuestion;
  index: number;
  total: number;
  onNext: (correct: boolean, selectedIndex: number, timeSpentMs: number) => void;
}) {
  const TIMER_TOTAL = 30;
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_TOTAL);

  useEffect(() => {
    if (confirmed) return;
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval);
          // Timer esgotado — marca como errado
          const timeSpentMs = (TIMER_TOTAL - 1) * 1000;
          onNext(false, -1, timeSpentMs);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [confirmed, onNext]);

  function handleConfirm() {
    if (selected === null) return;
    setConfirmed(true);
  }

  function handleNext() {
    const isCorrect = selected === question.correct;
    const timeSpentMs = Math.min((TIMER_TOTAL - timeLeft) * 1000, TIMER_TOTAL * 1000);
    onNext(isCorrect, selected ?? -1, timeSpentMs);
    setSelected(null);
    setConfirmed(false);
    setTimeLeft(TIMER_TOTAL);
  }

  const isCorrect = selected === question.correct;

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col gap-5 px-4 py-6 pb-24"
    >
      {/* Progress + Timer */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold" style={{ color: "var(--muted)" }}>
            Questão {index + 1} de {total}
          </span>
          <TimerCircle timeLeft={timeLeft} total={TIMER_TOTAL} />
        </div>
        <div className="h-2 rounded-full" style={{ background: "var(--cream)" }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: "var(--accent)" }}
            animate={{ width: `${(index / total) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Emoji + intro */}
      <div className="text-center">
        <div className="text-5xl mb-2">{question.emoji}</div>
        <p className="text-sm italic" style={{ color: "var(--muted)" }}>{question.intro}</p>
      </div>

      {/* Question */}
      <p className="text-lg font-bold text-center leading-snug" style={{ color: "var(--ink)" }}>
        {question.question}
      </p>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, i) => {
          let bg = "white";
          let borderColor = "var(--border)";
          let textColor = "var(--ink)";

          if (confirmed) {
            if (i === question.correct) {
              bg = "#E1F5EE";
              borderColor = "#2D6A4F";
              textColor = "#2D6A4F";
            } else if (i === selected && !isCorrect) {
              bg = "#FEE2E2";
              borderColor = "#EF4444";
              textColor = "#DC2626";
            }
          } else if (selected === i) {
            bg = "#E1F5EE";
            borderColor = "var(--accent)";
            textColor = "var(--accent)";
          }

          return (
            <button
              key={i}
              onClick={() => !confirmed && setSelected(i)}
              className="w-full text-left px-5 py-4 rounded-2xl text-sm font-medium transition-all"
              style={{
                background: bg,
                border: `2px solid ${borderColor}`,
                color: textColor,
                cursor: confirmed ? "default" : "pointer",
              }}
              disabled={confirmed}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Feedback after confirmation */}
      <AnimatePresence>
        {confirmed && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl p-4 text-sm font-medium"
            style={{
              background: isCorrect ? "#E1F5EE" : "#FFF4E3",
              color: isCorrect ? "#2D6A4F" : "#C97A00",
            }}
          >
            {isCorrect ? (
              <p>🌟 Arrasou! <strong>+20 XP</strong></p>
            ) : (
              <p>😊 Quase lá! Veja a explicação: <em>{question.explanation}</em></p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action button */}
      <button
        onClick={confirmed ? handleNext : handleConfirm}
        disabled={selected === null && !confirmed}
        className="w-full py-4 rounded-2xl text-white text-base font-bold transition-all"
        style={{
          background: selected !== null || confirmed ? "var(--accent)" : "var(--cream)",
          color: selected !== null || confirmed ? "white" : "var(--muted)",
          cursor: selected !== null || confirmed ? "pointer" : "not-allowed",
        }}
      >
        {confirmed ? "Próxima →" : "Confirmar"}
      </button>
    </motion.div>
  );
}

// ─── Animated XP Counter ─────────────────────────────────────────────────────

function AnimatedXP({ target, delay }: { target: number; delay: number }) {
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsub = rounded.on("change", setDisplay);
    const timeout = setTimeout(() => {
      animate(motionVal, target, { duration: 1.2, ease: "easeOut" });
    }, delay * 1000);
    return () => {
      unsub();
      clearTimeout(timeout);
    };
  }, [target, delay, motionVal, rounded]);

  return <span>{display}</span>;
}

// ─── Quiz Diagnostic ──────────────────────────────────────────────────────────

function QuizDiagnostic({
  results,
  questions,
  xpEarned,
  level,
  seenIds,
  onAdvance,
  onRetry,
}: {
  results: QuestionResult[];
  questions: ContentQuizQuestion[];
  xpEarned: number;
  level: QuizLevel;
  seenIds: string[];
  onAdvance: () => void;
  onRetry: (retryQuestions: ContentQuizQuestion[]) => void;
}) {
  const score = results.filter((r) => r.correct).length;
  const pct = score / results.length;
  const nextLevel = getNextLevel(level);
  const [showDetails, setShowDetails] = useState(false);

  const staggerDelay = Math.min(results.length * 0.3, 1.5);
  const xpDelay = staggerDelay + 0.5;
  const avgTime = Math.round(results.reduce((acc, r) => acc + r.timeSpentMs, 0) / results.length / 1000);

  // Haptic on mount
  useEffect(() => {
    results.forEach((r, idx) => {
      setTimeout(() => {
        navigator.vibrate?.(r.correct ? [50] : [100, 50, 100]);
      }, idx * 300);
    });
  }, [results]);

  function handleCTA() {
    if (pct >= 0.8) {
      onAdvance();
    } else {
      const retryQs = buildRetryQuestions(
        results.filter((r) => !r.correct).map((r) => r.questionId),
        level,
        seenIds
      );
      onRetry(retryQs);
    }
  }

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.3 } },
  };
  const cardVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 py-6 pb-32 space-y-6 max-w-md mx-auto"
    >
      {/* Phase 1 — Reveal sequencial */}
      <div>
        <h2 className="text-lg font-black mb-4 text-center" style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}>
          Seu resultado 🏅
        </h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-2"
        >
          {results.map((result) => {
            const q = questions.find((q) => q.id === result.questionId);
            const summary = q ? q.question.slice(0, 50) + (q.question.length > 50 ? "…" : "") : "";
            return (
              <motion.div
                key={result.questionId}
                variants={cardVariants}
                className="flex items-center gap-3 px-4 py-3 rounded-2xl"
                style={{
                  background: result.correct ? "#E1F5EE" : "#FEE2E2",
                  border: `1.5px solid ${result.correct ? "#2D6A4F30" : "#EF444430"}`,
                }}
              >
                <span className="text-xl flex-shrink-0">{result.correct ? "✅" : "❌"}</span>
                <p
                  className="text-sm font-medium leading-snug flex-1"
                  style={{ color: result.correct ? "#2D6A4F" : "#DC2626" }}
                >
                  {summary}
                </p>
                <span className="text-xs flex-shrink-0" style={{ color: result.correct ? "#2D6A4F" : "#DC2626" }}>
                  {Math.round(result.timeSpentMs / 1000)}s
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Phase 2 — XP reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: xpDelay, type: "spring" }}
        className="flex flex-col items-center gap-2"
      >
        <div
          className="px-8 py-4 rounded-2xl text-2xl font-black flex items-center gap-2"
          style={{ background: "#FFEAA7", color: "#C97A00" }}
        >
          ⚡ +<AnimatedXP target={xpEarned} delay={xpDelay} /> XP
        </div>
        <p className="text-lg font-black" style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}>
          {score} de {results.length} corretas!
        </p>
      </motion.div>

      {/* Phase 3 — Error details */}
      {results.some((r) => !r.correct) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: xpDelay + 0.3 }}
        >
          <button
            onClick={() => setShowDetails((v) => !v)}
            className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{ background: "var(--cream)", color: "var(--ink)" }}
          >
            {showDetails ? "Fechar detalhes ↑" : "Ver detalhes dos erros 👁️"}
          </button>
          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mt-3 space-y-3"
              >
                {results
                  .filter((r) => !r.correct)
                  .map((result) => {
                    const q = questions.find((q) => q.id === result.questionId);
                    if (!q) return null;
                    return (
                      <div
                        key={result.questionId}
                        className="rounded-2xl p-4 space-y-1.5"
                        style={{ background: "#FEF2F2", border: "1.5px solid #EF444430" }}
                      >
                        <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                          ❌ {q.question}
                        </p>
                        {result.selectedIndex >= 0 && (
                          <p className="text-xs" style={{ color: "#DC2626" }}>
                            Você escolheu: {q.options[result.selectedIndex]}
                          </p>
                        )}
                        <p className="text-xs" style={{ color: "#2D6A4F" }}>
                          ✅ Correto: {q.options[q.correct]}
                        </p>
                        <p className="text-xs italic" style={{ color: "var(--muted)" }}>
                          💡 {q.explanation}
                        </p>
                      </div>
                    );
                  })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Phase 4 — Tempo médio */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: xpDelay + 0.5 }}
        className="text-center text-sm"
        style={{ color: "var(--muted)" }}
      >
        ⏱ Tempo médio: {avgTime}s por questão
      </motion.div>

      {/* Phase 5 — CTA adaptativo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: xpDelay + 0.7 }}
        className="space-y-3"
      >
        {pct >= 0.8 && !nextLevel ? (
          <>
            <p className="text-center text-base font-bold" style={{ color: "var(--ink)" }}>
              🏆 Incrível! Você dominou tudo!
            </p>
            <button
              onClick={onAdvance}
              className="w-full py-4 rounded-2xl text-white text-base font-bold"
              style={{ background: "#2D6A4F" }}
            >
              Voltar à trilha 🏆
            </button>
          </>
        ) : pct >= 0.8 ? (
          <>
            <p className="text-center text-sm" style={{ color: "var(--muted)" }}>
              Você está pronto para o próximo nível!
            </p>
            <button
              onClick={handleCTA}
              className="w-full py-4 rounded-2xl text-white text-base font-bold"
              style={{ background: "#2D6A4F" }}
            >
              Próxima trilha! 🚀
            </button>
          </>
        ) : pct >= 0.6 ? (
          <>
            <p className="text-center text-sm" style={{ color: "var(--muted)" }}>
              Vamos revisar as questões que você errou
            </p>
            <button
              onClick={handleCTA}
              className="w-full py-4 rounded-2xl text-white text-base font-bold"
              style={{ background: "#185FA5" }}
            >
              Reforçar o que errei 💪
            </button>
          </>
        ) : (
          <>
            <p className="text-center text-sm" style={{ color: "var(--muted)" }}>
              Vamos praticar mais um pouco!
            </p>
            <button
              onClick={handleCTA}
              className="w-full py-4 rounded-2xl text-white text-base font-bold"
              style={{ background: "#F59E0B" }}
            >
              Tentar de novo! 🔁
            </button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

// ─── Quiz Content ─────────────────────────────────────────────────────────────

function QuizContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const addXP = useDashboardStore((s) => s.addXP);
  const setCurrentLevel = useDashboardStore((s) => s.setCurrentLevel);

  const levelParam = (searchParams.get("level") ?? "intermediate") as QuizLevel;
  const [level] = useState<QuizLevel>(levelParam);

  const [questions, setQuestions] = useState<ContentQuizQuestion[]>(
    () => quizByContent[`${levelParam}_main`] ?? quizByContent["intermediate_main"] ?? []
  );

  const [phase, setPhase] = useState<"intro" | "question" | "diagnostic">("intro");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [xpEarned, setXpEarned] = useState(0);
  const [seenIds, setSeenIds] = useState<string[]>([]);

  function handleStart() {
    setPhase("question");
    setCurrentIdx(0);
    setResults([]);
    setXpEarned(0);
    setSeenIds(questions.map((q) => q.id));
  }

  function handleNext(correct: boolean, selectedIndex: number, timeSpentMs: number) {
    const result: QuestionResult = {
      questionId: questions[currentIdx].id,
      correct,
      selectedIndex,
      timeSpentMs,
    };

    setResults((prev) => {
      const updated = [...prev, result];
      if (currentIdx + 1 >= questions.length) {
        // All questions done — go to diagnostic
        const totalXp = updated.filter((r) => r.correct).length * 20;
        if (correct) {
          addXP(20);
          setXpEarned(totalXp);
        } else {
          setXpEarned(updated.filter((r) => r.correct).length * 20);
        }
        setPhase("diagnostic");
      } else {
        if (correct) {
          addXP(20);
          setXpEarned((x) => x + 20);
        }
        setCurrentIdx((i) => i + 1);
      }
      return updated;
    });
  }

  function handleAdvance() {
    const next = getNextLevel(level);
    if (next) {
      setCurrentLevel(next);
    }
    router.push("/dashboard");
  }

  function handleRetry(retryQuestions: ContentQuizQuestion[]) {
    setQuestions(retryQuestions);
    setSeenIds((prev) => [...prev, ...retryQuestions.map((q) => q.id)]);
    setPhase("intro");
    setCurrentIdx(0);
    setResults([]);
    setXpEarned(0);
  }

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen" style={{ background: "var(--paper)" }}>
        <p style={{ color: "var(--muted)" }}>Questões não encontradas.</p>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-40 px-4 py-3 flex items-center gap-3"
        style={{ background: "white", borderBottom: "1px solid var(--border)" }}
      >
        <button
          onClick={() => router.push("/dashboard")}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "var(--cream)" }}
          aria-label="Voltar"
        >
          ←
        </button>
        <span className="font-bold" style={{ color: "var(--ink)" }}>Quiz 🎮</span>
        <div
          className="ml-auto flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold"
          style={{ background: "#FFEAA7", color: "#C97A00" }}
        >
          ⚡ {xpEarned} XP
        </div>
      </header>

      <AnimatePresence mode="wait">
        {phase === "intro" && (
          <QuizIntro key="intro" questions={questions} onStart={handleStart} />
        )}
        {phase === "question" && (
          <QuizQuestion
            key={`q-${currentIdx}-${questions[currentIdx]?.id}`}
            question={questions[currentIdx]}
            index={currentIdx}
            total={questions.length}
            onNext={handleNext}
          />
        )}
        {phase === "diagnostic" && (
          <QuizDiagnostic
            key="diagnostic"
            results={results}
            questions={questions}
            xpEarned={xpEarned}
            level={level}
            seenIds={seenIds}
            onAdvance={handleAdvance}
            onRetry={handleRetry}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Page Export ──────────────────────────────────────────────────────────────

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen" style={{ background: "var(--paper)" }}>
          <p style={{ color: "var(--muted)" }}>Carregando quiz...</p>
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}

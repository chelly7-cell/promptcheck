
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

const MAX_CHARACTERS = 6000;

const SAMPLE_PROMPT =
  "Write a professional LinkedIn post announcing the launch of my new SaaS project. The target audience is software developers and tech founders. Keep the tone confident but friendly. Start with an engaging hook, explain the problem the product solves, highlight 3 key features, and finish with a question that encourages people to share their feedback. Keep it under 180 words.";

type Dimension = {
  score: number;
  feedback: string;
};

type Recommendation = {
  title: string;
  explanation: string;
};

type Analysis = {
  summary: string;
  overallScore: number;
  scores: {
    clarity: Dimension;
    specificity: Dimension;
    context: Dimension;
    constraints: Dimension;
    tokenEfficiency: Dimension;
  };
  strengths: string[];
  weaknesses: string[];
  recommendations: Recommendation[];
  optimizedPrompt: string;
};

type Usage = {
  prompt_tokens?: number;
  completion_tokens?: number;
  total_tokens?: number;
  neurons?: number;
};

type AnalyzeResponse = {
  success?: boolean;
  analysis?: Analysis;
  usage?: Usage | null;
  error?: string;
};

const DIMENSIONS = [
  { key: "clarity", label: "Clarity" },
  { key: "specificity", label: "Specificity" },
  { key: "context", label: "Context" },
  { key: "constraints", label: "Constraints" },
  { key: "tokenEfficiency", label: "Token efficiency" },
] as const;

function getScoreColor(score: number) {
  if (score >= 80) return "#54c99a";
  if (score >= 60) return "#f3b65e";
  return "#ff6b6b";
}

function getScoreLabel(score: number) {
  if (score >= 90) return "Excellent";
  if (score >= 80) return "Very good";
  if (score >= 70) return "Good";
  if (score >= 60) return "Fair";
  if (score >= 40) return "Needs improvement";
  return "Poor";
}

function ScoreBar({ score }: { score: number }) {
  return (
    <div className="h-[5px] overflow-hidden rounded-full bg-[#36393f]">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{
          width: `${Math.min(100, Math.max(0, score))}%`,
          backgroundColor: getScoreColor(score),
        }}
      />
    </div>
  );
}

function SectionTitle({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#ff786b]/10 text-[10px] font-bold text-[#ff9185]">
        {number}
      </span>
      <div>
        <h3 className="text-sm font-semibold text-[#f5f3f0]">{title}</h3>
        <p className="mt-1 text-[11px] leading-5 text-[#858990]">
          {description}
        </p>
      </div>
    </div>
  );
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-[#36393f] bg-[#17191c]/50 px-4 py-4 text-xs leading-6 text-[#858990]">
      {children}
    </div>
  );
}

function ReportCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-[#36393f] bg-[#202226] p-4 sm:p-5 ${className}`}
    >
      {children}
    </section>
  );
}

export default function AnalyzerWorkspace() {
  const [prompt, setPrompt] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [usage, setUsage] = useState<Usage | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const trimmedPrompt = prompt.trim();
  const wordCount = trimmedPrompt ? trimmedPrompt.split(/\s+/).length : 0;
  const characterCount = prompt.length;

  const canAnalyze =
    trimmedPrompt.length >= 20 &&
    trimmedPrompt.length <= MAX_CHARACTERS &&
    !isLoading;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (trimmedPrompt.length < 20) {
      setNotice("Your prompt needs at least 20 characters.");
      return;
    }

    if (trimmedPrompt.length > MAX_CHARACTERS) {
      setNotice("Your prompt cannot exceed 6,000 characters.");
      return;
    }

    setIsLoading(true);
    setNotice("");
    setAnalysis(null);
    setUsage(null);
    setCopyStatus("");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: trimmedPrompt }),
      });

      let data: AnalyzeResponse;

      try {
        data = (await response.json()) as AnalyzeResponse;
      } catch {
        throw new Error(
          "The server returned an invalid response. Please try again."
        );
      }

      if (!response.ok || !data.success || !data.analysis) {
        throw new Error(
          data.error || "Something went wrong during analysis."
        );
      }

      setAnalysis(data.analysis);
      setUsage(data.usage ?? null);

      window.setTimeout(() => {
        document.getElementById("analysis-report")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Could not analyze your prompt. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function resetAnalysis() {
    setAnalysis(null);
    setUsage(null);
    setNotice("");
    setCopyStatus("");
  }

  function handleClear() {
    setPrompt("");
    resetAnalysis();
  }

  function handleSample() {
    setPrompt(SAMPLE_PROMPT);
    resetAnalysis();
  }

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("Copied to clipboard!");
    } catch {
      setCopyStatus("Unable to copy. Please copy the text manually.");
    }
  }

  return (
    <main className="min-h-screen bg-[#17191c] text-[#f5f3f0]">
      <header className="sticky top-0 z-20 border-b border-[#36393f] bg-[#17191c]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff786b] text-lg font-black text-[#17191c]">
              P
            </span>
            <span className="text-lg font-bold tracking-tight">
              Prompt<span className="text-[#ff786b]">Check</span>
            </span>
          </Link>

          <nav className="flex items-center gap-5 text-sm">
            <Link
              href="/"
              className="hidden text-[#a6a8ad] transition hover:text-white sm:block"
            >
              Home
            </Link>
            <span className="rounded-lg border border-[#ff786b]/25 bg-[#ff786b]/10 px-3 py-1.5 text-xs font-medium text-[#ff9185]">
              Analyzer
            </span>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div className="mb-9 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#36393f] bg-[#202226] px-3 py-1.5 text-xs font-medium text-[#a6a8ad]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#54c99a]" />
            AI PROMPT INTELLIGENCE
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Make every prompt
            <span className="text-[#ff786b]"> count.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#a6a8ad] sm:text-base">
            Analyze your AI prompts, discover weaknesses, and get practical
            recommendations to improve your results.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <section className="overflow-hidden rounded-xl border border-[#36393f] bg-[#202226]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#36393f] px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-base font-semibold">Your prompt</h2>
                <p className="mt-1 text-xs text-[#858990]">
                  Add the prompt you want to evaluate.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSample}
                disabled={isLoading}
                className="rounded-lg border border-[#45484f] px-3 py-2 text-xs font-medium text-[#e0dedb] transition hover:border-[#ff786b]/60 hover:text-[#ff9185] disabled:opacity-40"
              >
                Try a sample
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="p-5 sm:p-6">
                <label
                  htmlFor="prompt-input"
                  className="mb-3 block text-sm font-medium text-[#e7e4e0]"
                >
                  Enter your AI prompt
                </label>

                <textarea
                  id="prompt-input"
                  value={prompt}
                  onChange={(event) => {
                    setPrompt(event.target.value);
                    setNotice("");
                    setAnalysis(null);
                    setUsage(null);
                    setCopyStatus("");
                  }}
                  maxLength={MAX_CHARACTERS}
                  disabled={isLoading}
                  placeholder="Example: Act as an experienced software engineer. Explain how REST APIs work to a beginner, using a simple real-world example..."
                  rows={11}
                  className="w-full resize-y rounded-xl border border-[#36393f] bg-[#17191c] px-4 py-4 text-sm leading-7 text-[#f5f3f0] outline-none transition placeholder:text-[#696d74] focus:border-[#ff786b]/70 focus:ring-2 focus:ring-[#ff786b]/10 disabled:opacity-60"
                  aria-describedby="prompt-hint prompt-counter"
                  aria-invalid={
                    trimmedPrompt.length > 0 && trimmedPrompt.length < 20
                  }
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <p id="prompt-hint" className="text-xs text-[#858990]">
                    Minimum 20 characters · Maximum 6,000 characters
                  </p>

                  <div
                    id="prompt-counter"
                    className="flex items-center gap-3 text-xs tabular-nums text-[#858990]"
                  >
                    <span>{wordCount} words</span>
                    <span className="h-3 w-px bg-[#45484f]" />
                    <span
                      className={
                        characterCount >= MAX_CHARACTERS
                          ? "text-[#ff786b]"
                          : ""
                      }
                    >
                      {characterCount.toLocaleString()} / 6,000
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#36393f] bg-[#1d1f23] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={!prompt || isLoading}
                  className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#a6a8ad] transition hover:bg-[#292c31] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Clear prompt
                </button>

                <button
                  type="submit"
                  disabled={!canAnalyze}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff786b] px-5 py-3 text-sm font-semibold text-[#17191c] transition hover:bg-[#ff9185] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isLoading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#17191c]/30 border-t-[#17191c]" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      Analyze Prompt
                      <span aria-hidden="true">→</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {notice && (
              <div
                role="alert"
                className="border-t border-[#ff6b6b]/20 bg-[#ff6b6b]/5 px-5 py-4 text-sm leading-6 text-[#ff9185] sm:px-6"
              >
                {notice}
              </div>
            )}

            {isLoading && (
              <div
                role="status"
                aria-live="polite"
                className="border-t border-[#36393f] bg-[#272a2f] px-5 py-5 sm:px-6"
              >
                <div className="flex items-center gap-3">
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#ff786b]/30 border-t-[#ff786b]" />
                  <div>
                    <p className="text-sm font-medium">
                      Analyzing your prompt
                    </p>
                    <p className="mt-1 text-xs text-[#858990]">
                      Evaluating clarity, context, specificity, constraints
                      and token efficiency.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-5">
            <section className="rounded-xl border border-[#36393f] bg-[#202226] p-5">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-sm font-semibold">What you&apos;ll get</h2>
                <span className="rounded-md bg-[#ff786b]/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#ff9185]">
                  Report
                </span>
              </div>

              <div className="space-y-5">
                {DIMENSIONS.slice(0, 3).map((item, index) => (
                  <div key={item.key} className="flex gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ff786b]/10 text-xs text-[#ff9185]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-medium">{item.label}</h3>
                      <p className="mt-1 text-xs leading-5 text-[#858990]">
                        {item.key === "clarity" &&
                          "Understand how clear your instructions are."}
                        {item.key === "specificity" &&
                          "Evaluate how precisely you define the result."}
                        {item.key === "context" &&
                          "Measure the usefulness of your background information."}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ff786b]/10 text-xs text-[#ff9185]">
                    04
                  </span>
                  <div>
                    <h3 className="text-sm font-medium">Optimized prompt</h3>
                    <p className="mt-1 text-xs leading-5 text-[#858990]">
                      Get an improved version that preserves your original
                      intent.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-[#36393f] bg-[#202226] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#54c99a]/10 text-[#54c99a]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 3 5 6v5c0 4.5 2.9 8.1 7 10 4.1-1.9 7-5.5 7-10V6l-7-3Z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="m9 12 2 2 4-4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <h3 className="text-sm font-semibold">
                    Server-side processing
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#858990]">
                    Your prompt is processed securely through the server. Your
                    API credentials stay on the server.
                  </p>
                </div>
              </div>
            </section>

            <p className="px-1 text-center text-[11px] leading-5 text-[#696d74]">
              Better prompts start with better instructions. PromptCheck helps
              you understand the difference.
            </p>
          </aside>
        </div>

        {analysis && (
          <section
            id="analysis-report"
            className="mt-12 scroll-mt-24 space-y-5"
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff9185]">
                  Analysis complete
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">
                  Your prompt report
                </h2>
                <p className="mt-1 text-xs text-[#858990]">
                  An evaluation of your prompt generated by PromptCheck AI.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  document.getElementById("prompt-input")?.focus()
                }
                className="rounded-lg border border-[#45484f] px-4 py-2 text-xs font-medium text-[#e0dedb] transition hover:border-[#ff786b]/60 hover:text-[#ff9185]"
              >
                Edit prompt
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
              <ReportCard className="flex flex-col">
                <p className="text-[11px] text-[#a6a8ad]">Overall score</p>

                <div className="mt-2 flex items-end gap-1.5">
                  <span
                    className="text-[42px] font-bold leading-none tracking-tight"
                    style={{ color: getScoreColor(analysis.overallScore) }}
                  >
                    {analysis.overallScore}
                  </span>
                  <span className="pb-1 text-xs text-[#858990]">/ 100</span>
                </div>

                <span
                  className="mt-3 w-fit rounded-md px-2 py-1 text-[10px] font-semibold"
                  style={{
                    color: getScoreColor(analysis.overallScore),
                    backgroundColor: `${getScoreColor(analysis.overallScore)}15`,
                  }}
                >
                  {getScoreLabel(analysis.overallScore)}
                </span>

                <div className="mt-5 border-t border-[#36393f] pt-4">
                  <h3 className="text-xs font-semibold">Assessment</h3>
                  <p className="mt-2 text-[11px] leading-6 text-[#a6a8ad]">
                    {analysis.summary}
                  </p>
                </div>

                {(usage?.total_tokens !== undefined ||
                  usage?.neurons !== undefined) && (
                  <div className="mt-auto grid grid-cols-2 gap-3 border-t border-[#36393f] pt-4">
                    {usage.total_tokens !== undefined && (
                      <div>
                        <p className="text-[10px] text-[#858990]">
                          Total tokens
                        </p>
                        <p className="mt-1 text-sm font-semibold tabular-nums">
                          {usage.total_tokens.toLocaleString()}
                        </p>
                      </div>
                    )}

                    {usage.neurons !== undefined && (
                      <div>
                        <p className="text-[10px] text-[#858990]">Neurons</p>
                        <p className="mt-1 text-sm font-semibold tabular-nums">
                          {usage.neurons.toFixed(2)}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </ReportCard>

              <ReportCard>
                <SectionTitle
                  number="01"
                  title="Score breakdown"
                  description="See how your prompt performs across five dimensions."
                />

                <div className="space-y-5">
                  {DIMENSIONS.map((item) => {
                    const dimension = analysis.scores[item.key];

                    return (
                      <div key={item.key}>
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold">
                            {item.label}
                          </span>
                          <span
                            className="text-[11px] font-bold tabular-nums"
                            style={{
                              color: getScoreColor(dimension.score),
                            }}
                          >
                            {dimension.score}/100
                          </span>
                        </div>

                        <ScoreBar score={dimension.score} />

                        <p className="mt-2 text-[10px] leading-5 text-[#858990]">
                          {dimension.feedback}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </ReportCard>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <ReportCard>
                <SectionTitle
                  number="02"
                  title="Strengths"
                  description="What your prompt already does well."
                />

                {analysis.strengths.length > 0 ? (
                  <ul className="space-y-3">
                    {analysis.strengths.map((item, index) => (
                      <li
                        key={`${index}-${item}`}
                        className="flex gap-3 text-xs leading-6 text-[#d8d6d2]"
                      >
                        <span className="mt-0.5 text-[#54c99a]">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState>
                    No specific strengths were identified in this analysis.
                  </EmptyState>
                )}
              </ReportCard>

              <ReportCard>
                <SectionTitle
                  number="03"
                  title="Weaknesses"
                  description="Areas that could reduce your results."
                />

                {analysis.weaknesses.length > 0 ? (
                  <ul className="space-y-3">
                    {analysis.weaknesses.map((item, index) => (
                      <li
                        key={`${index}-${item}`}
                        className="flex gap-3 text-xs leading-6 text-[#d8d6d2]"
                      >
                        <span className="mt-0.5 text-[#f3b65e]">!</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState>
                    No meaningful weaknesses found. Your prompt appears
                    well-suited to its intended task.
                  </EmptyState>
                )}
              </ReportCard>
            </div>

            <ReportCard>
              <SectionTitle
                number="04"
                title="Recommendations"
                description="Practical changes to make your prompt more effective."
              />

              {analysis.recommendations.length > 0 ? (
                <div className="grid gap-3 md:grid-cols-2">
                  {analysis.recommendations.map((item, index) => (
                    <div
                      key={`${index}-${item.title}`}
                      className="rounded-lg border border-[#36393f] bg-[#17191c] p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#ff786b]/10 text-[10px] font-bold text-[#ff9185]">
                          {index + 1}
                        </span>
                        <h4 className="text-xs font-semibold">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-3 text-[11px] leading-6 text-[#a6a8ad]">
                        {item.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState>
                  No additional recommendations are necessary. The prompt
                  already contains the information needed for its task.
                </EmptyState>
              )}
            </ReportCard>

            <section className="overflow-hidden rounded-xl border border-[#ff786b]/30 bg-[#202226]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#36393f] px-4 py-3 sm:px-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#ff9185]">
                    Improved version
                  </p>
                  <h3 className="mt-1 text-sm font-semibold">
                    Your optimized prompt
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(analysis.optimizedPrompt)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#ff786b] px-3 py-2 text-[11px] font-semibold text-[#17191c] transition hover:bg-[#ff9185]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <rect x="8" y="8" width="12" height="12" rx="2" />
                    <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                  </svg>
                  Copy prompt
                </button>
              </div>

              <div className="p-4 sm:p-5">
                <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-7 text-[#e7e4e0]">
                  {analysis.optimizedPrompt}
                </pre>

                {copyStatus && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-3 text-[11px] text-[#54c99a]"
                  >
                    {copyStatus}
                  </p>
                )}
              </div>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#36393f] bg-[#202226] px-4 py-3">
              <p className="text-[10px] leading-5 text-[#858990]">
                Scores are AI-generated assessments, not guaranteed measures
                of prompt quality.
              </p>

              <button
                type="button"
                onClick={() => {
                  resetAnalysis();
                  document.getElementById("prompt-input")?.focus();
                }}
                className="text-xs font-semibold text-[#ff9185] transition hover:text-[#ff786b]"
              >
                Analyze another prompt →
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

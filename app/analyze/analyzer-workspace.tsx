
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
  success: boolean;
  analysis: Analysis;
  usage: Usage | null;
  promptStats: {
    characters: number;
    words: number;
  };
  error?: string;
};

const DIMENSIONS = [
  { key: "clarity", label: "Clarity", description: "How clear and understandable your instructions are." },
  { key: "specificity", label: "Specificity", description: "How precisely you define the expected result." },
  { key: "context", label: "Context", description: "How much useful background information you provide." },
  { key: "constraints", label: "Constraints", description: "How well you define requirements and limitations." },
  { key: "tokenEfficiency", label: "Token efficiency", description: "How effectively you use words without unnecessary repetition." },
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
    <div className="h-2 overflow-hidden rounded-full bg-[#36393f]">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{
          width: `${score}%`,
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
  description?: string;
}) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ff786b]/10 text-xs font-bold text-[#ff9185]">
        {number}
      </span>
      <div>
        <h3 className="text-sm font-semibold text-[#f5f3f0]">{title}</h3>
        {description && (
          <p className="mt-1 text-xs leading-5 text-[#858990]">{description}</p>
        )}
      </div>
    </div>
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
  const canAnalyze = trimmedPrompt.length >= 20 && !isLoading;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (trimmedPrompt.length < 20) {
      setNotice("Your prompt needs at least 20 characters.");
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
        body: JSON.stringify({
          prompt: trimmedPrompt,
        }),
      });

      const data = (await response.json()) as AnalyzeResponse;

      if (!response.ok || !data.success || !data.analysis) {
        throw new Error(data.error || "Something went wrong during analysis.");
      }

      setAnalysis(data.analysis);
      setUsage(data.usage);
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Could not analyze your prompt. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleClear() {
    setPrompt("");
    setNotice("");
    setAnalysis(null);
    setUsage(null);
    setCopyStatus("");
  }

  function handleSample() {
    setPrompt(SAMPLE_PROMPT);
    setNotice("");
    setAnalysis(null);
    setUsage(null);
    setCopyStatus("");
  }

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("Copied to clipboard!");
    } catch {
      setCopyStatus("Could not copy. Please select and copy the text manually.");
    }
  }

  return (
    <main className="min-h-screen bg-[#17191c] text-[#f5f3f0]">
      <header className="sticky top-0 z-20 border-b border-[#36393f] bg-[#17191c]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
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
            <span className="rounded-full border border-[#ff786b]/25 bg-[#ff786b]/10 px-3 py-1.5 text-xs font-medium text-[#ff9185]">
              Analyzer
            </span>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <div className="mb-10 max-w-3xl">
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

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="overflow-hidden rounded-2xl border border-[#36393f] bg-[#202226]">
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
                  rows={13}
                  className="w-full resize-y rounded-xl border border-[#36393f] bg-[#17191c] px-4 py-4 text-sm leading-7 text-[#f5f3f0] outline-none transition placeholder:text-[#696d74] focus:border-[#ff786b]/70 focus:ring-2 focus:ring-[#ff786b]/10 disabled:opacity-60"
                  aria-describedby="prompt-hint prompt-counter"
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
                      {characterCount.toLocaleString()} / {MAX_CHARACTERS.toLocaleString()}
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
                className="border-t border-[#36393f] bg-[#272a2f] px-5 py-5 sm:px-6"
              >
                <div className="flex items-center gap-3">
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#ff786b]/30 border-t-[#ff786b]" />
                  <div>
                    <p className="text-sm font-medium">Analyzing your prompt</p>
                    <p className="mt-1 text-xs text-[#858990]">
                      Evaluating clarity, context, specificity, constraints and token efficiency.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-5">
            <section className="rounded-2xl border border-[#36393f] bg-[#202226] p-5">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-sm font-semibold">What you&apos;ll get</h2>
                <span className="rounded-md bg-[#ff786b]/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#ff9185]">
                  Report
                </span>
              </div>

              <div className="space-y-5">
                {DIMENSIONS.slice(0, 3).map((item, index) => (
                  <div key={item.key} className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff786b]/10 text-sm text-[#ff9185]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-medium">{item.label}</h3>
                      <p className="mt-1 text-xs leading-5 text-[#858990]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff786b]/10 text-sm text-[#ff9185]">
                    04
                  </span>
                  <div>
                    <h3 className="text-sm font-medium">Optimized prompt</h3>
                    <p className="mt-1 text-xs leading-5 text-[#858990]">
                      Get an improved version that preserves your original intent.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[#36393f] bg-[#202226] p-5">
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
                  <h3 className="text-sm font-semibold">Server-side processing</h3>
                  <p className="mt-1 text-xs leading-5 text-[#858990]">
                    Your prompt is sent securely from the server to Cloudflare AI for analysis. Your API credentials stay on the server.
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
            className="mt-8 space-y-6"
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#ff9185]">
                  Analysis complete
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  Your prompt report
                </h2>
                <p className="mt-2 text-sm text-[#858990]">
                  An evaluation of your prompt generated by PromptCheck AI.
                </p>
              </div>

              <button
                type="button"
                onClick={() => document.getElementById("prompt-input")?.focus()}
                className="rounded-lg border border-[#45484f] px-4 py-2.5 text-sm font-medium text-[#e0dedb] transition hover:border-[#ff786b]/60 hover:text-[#ff9185]"
              >
                Edit prompt
              </button>
            </div>

            <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
              <section className="rounded-2xl border border-[#36393f] bg-[#202226] p-6">
                <div className="text-sm font-medium text-[#a6a8ad]">
                  Overall score
                </div>

                <div className="mt-5 flex items-end gap-2">
                  <span
                    className="text-6xl font-bold tracking-tight"
                    style={{ color: getScoreColor(analysis.overallScore) }}
                  >
                    {analysis.overallScore}
                  </span>
                  <span className="pb-2 text-lg text-[#858990]">/ 100</span>
                </div>

                <div
                  className="mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold"
                  style={{
                    color: getScoreColor(analysis.overallScore),
                    backgroundColor: `${getScoreColor(analysis.overallScore)}15`,
                  }}
                >
                  {getScoreLabel(analysis.overallScore)}
                </div>

                <div className="mt-6 border-t border-[#36393f] pt-5">
                  <h3 className="text-sm font-semibold">Assessment</h3>
                  <p className="mt-2 text-sm leading-7 text-[#a6a8ad]">
                    {analysis.summary}
                  </p>
                </div>

                {usage?.total_tokens !== undefined && (
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#36393f] pt-5">
                    <div>
                      <p className="text-xs text-[#858990]">Total tokens</p>
                      <p className="mt-1 text-lg font-semibold tabular-nums">
                        {usage.total_tokens.toLocaleString()}
                      </p>
                    </div>
                    {usage.neurons !== undefined && (
                      <div>
                        <p className="text-xs text-[#858990]">Neurons</p>
                        <p className="mt-1 text-lg font-semibold tabular-nums">
                          {usage.neurons.toFixed(2)}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </section>

              <section className="rounded-2xl border border-[#36393f] bg-[#202226] p-5 sm:p-6">
                <SectionTitle
                  number="01"
                  title="Score breakdown"
                  description="See how your prompt performs across five dimensions."
                />

                <div className="space-y-6">
                  {DIMENSIONS.map((item) => {
                    const dimension = analysis.scores[item.key];

                    return (
                      <div key={item.key}>
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <span className="text-sm font-medium">
                            {item.label}
                          </span>
                          <span
                            className="text-sm font-bold tabular-nums"
                            style={{ color: getScoreColor(dimension.score) }}
                          >
                            {dimension.score}/100
                          </span>
                        </div>

                        <ScoreBar score={dimension.score} />

                        <p className="mt-2 text-xs leading-6 text-[#858990]">
                          {dimension.feedback}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <section className="rounded-2xl border border-[#36393f] bg-[#202226] p-5 sm:p-6">
                <SectionTitle
                  number="02"
                  title="Strengths"
                  description="What your prompt already does well."
                />

                <ul className="space-y-3">
                  {analysis.strengths.map((item, index) => (
                    <li key={index} className="flex gap-3 text-sm leading-6 text-[#d8d6d2]">
                      <span className="mt-0.5 text-[#54c99a]">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-[#36393f] bg-[#202226] p-5 sm:p-6">
                <SectionTitle
                  number="03"
                  title="Weaknesses"
                  description="Areas that could reduce your results."
                />

                <ul className="space-y-3">
                  {analysis.weaknesses.map((item, index) => (
                    <li key={index} className="flex gap-3 text-sm leading-6 text-[#d8d6d2]">
                      <span className="mt-0.5 text-[#f3b65e]">!</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="rounded-2xl border border-[#36393f] bg-[#202226] p-5 sm:p-6">
              <SectionTitle
                number="04"
                title="Recommendations"
                description="Practical changes to make your prompt more effective."
              />

              <div className="grid gap-4 md:grid-cols-2">
                {analysis.recommendations.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-[#36393f] bg-[#17191c] p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#ff786b]/10 text-[11px] font-bold text-[#ff9185]">
                        {index + 1}
                      </span>
                      <h4 className="text-sm font-semibold">{item.title}</h4>
                    </div>
                    <p className="mt-3 text-xs leading-6 text-[#a6a8ad]">
                      {item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-[#ff786b]/30 bg-[#202226]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#36393f] px-5 py-4 sm:px-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#ff9185]">
                    Improved version
                  </div>
                  <h3 className="mt-1 text-base font-semibold">
                    Your optimized prompt
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(analysis.optimizedPrompt)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#ff786b] px-4 py-2.5 text-xs font-semibold text-[#17191c] transition hover:bg-[#ff9185]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <rect x="8" y="8" width="12" height="12" rx="2" />
                    <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                  </svg>
                  Copy prompt
                </button>
              </div>

              <div className="p-5 sm:p-6">
                <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-7 text-[#e7e4e0]">
                  {analysis.optimizedPrompt}
                </pre>

                {copyStatus && (
                  <p role="status" className="mt-4 text-xs text-[#54c99a]">
                    {copyStatus}
                  </p>
                )}
              </div>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#36393f] bg-[#202226] px-5 py-4">
              <p className="text-xs leading-5 text-[#858990]">
                Scores are AI-generated assessments, not guaranteed measures of prompt quality.
              </p>
              <button
                type="button"
                onClick={() => {
                  setAnalysis(null);
                  setUsage(null);
                  setNotice("");
                  setCopyStatus("");
                  document.getElementById("prompt-input")?.focus();
                }}
                className="text-sm font-semibold text-[#ff9185] transition hover:text-[#ff786b]"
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

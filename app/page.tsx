
import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Clarity",
    description:
      "Find vague instructions and confusing language. Make your intentions clear to any AI model.",
    icon: "◉",
  },
  {
    number: "02",
    title: "Specificity",
    description:
      "Discover missing context, constraints, and output requirements that make prompts more precise.",
    icon: "⌗",
  },
  {
    number: "03",
    title: "Token efficiency",
    description:
      "Identify unnecessary words and repetition. Keep your prompts concise without losing meaning.",
    icon: "⌁",
  },
  {
    number: "04",
    title: "Optimization",
    description:
      "Get an improved prompt that preserves your original intent and makes your instructions clearer.",
    icon: "✳",
  },
];

const steps = [
  {
    number: "01",
    title: "Drop your prompt",
    description:
      "Paste any prompt you use with ChatGPT, Claude, Gemini, or another AI assistant.",
  },
  {
    number: "02",
    title: "Understand its quality",
    description:
      "Get an evaluation of clarity, specificity, and token efficiency with useful explanations.",
  },
  {
    number: "03",
    title: "Make it better",
    description:
      "Apply actionable recommendations and copy an optimized version of your prompt.",
  },
];

const faqs = [
  {
    question: "What exactly does PromptCheck do?",
    answer:
      "PromptCheck evaluates the quality of your AI prompts, explains their weaknesses, and helps you create clearer and more effective instructions.",
  },
  {
    question: "Does it work with ChatGPT, Claude, and Gemini?",
    answer:
      "Yes. PromptCheck is designed to analyze prompts independently of the AI assistant you intend to use.",
  },
  {
    question: "Does PromptCheck execute my prompt?",
    answer:
      "No. It analyzes and improves the prompt itself. You can then copy the optimized version into your preferred AI assistant.",
  },
  {
    question: "Is it free?",
    answer:
      "PromptCheck offers free access. Fair-use limits may apply as we keep the service sustainable.",
  },
  {
    question: "Do I need an account?",
    answer:
      "You can start an analysis without an account. Creating an account will let you save reports and access your history.",
  },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff786b] text-lg font-black text-[#17191c]">
        P
      </span>
      <span className="text-[17px] font-bold tracking-tight text-[#f5f3f0]">
        promptcheck<span className="text-[#ff786b]">.</span>
      </span>
    </Link>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="M4 10h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="m4 10 4 4 8-8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff786b]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#f5f3f0] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-[#a6a8ad] sm:text-base">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#17191c] text-[#f5f3f0]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#17191c]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo />

          <nav className="hidden items-center gap-9 md:flex">
            <a
              href="#features"
              className="text-sm text-[#a6a8ad] transition hover:text-white"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-[#a6a8ad] transition hover:text-white"
            >
              How it works
            </a>
            <a
              href="#faq"
              className="text-sm text-[#a6a8ad] transition hover:text-white"
            >
              FAQ
            </a>
          </nav>

          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 rounded-lg bg-[#ff786b] px-4 py-2.5 text-sm font-bold text-[#17191c] transition hover:-translate-y-0.5 hover:bg-[#ff9185]"
          >
            Get started <ArrowIcon />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-5 pb-24 pt-24 sm:px-8 sm:pb-32 sm:pt-32">
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#ff786b]/[0.06] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ff786b]/20 bg-[#ff786b]/[0.07] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#ff786b]" />
              <span className="text-xs font-semibold tracking-wide text-[#ff958a]">
                YOUR PROMPT INTELLIGENCE TOOL
              </span>
            </div>

            <h1 className="mt-8 text-5xl font-bold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Your AI is only as
              <br />
              good as your{" "}
              <span className="text-[#ff786b]">prompt.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#a6a8ad] sm:text-lg">
              Stop guessing. Understand what makes your prompts work,
              discover what is missing, and turn ordinary instructions into
              better ones.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/analyze"
                className="inline-flex h-12 items-center justify-center gap-3 rounded-lg bg-[#ff786b] px-6 text-sm font-bold text-[#17191c] transition hover:-translate-y-0.5 hover:bg-[#ff9185]"
              >
                Analyze your prompt <ArrowIcon />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#42454a] px-6 text-sm font-semibold text-[#f5f3f0] transition hover:border-[#ff786b]/50 hover:bg-white/[0.03]"
              >
                Discover how it works
              </a>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-[#8f9298]">
              <span className="flex items-center gap-2">
                <CheckIcon /> Free to start
              </span>
              <span className="flex items-center gap-2">
                <CheckIcon /> No account required to start
              </span>
              <span className="flex items-center gap-2">
                <CheckIcon /> Actionable feedback
              </span>
            </div>
          </div>

          {/* Product Preview */}
          <div className="mx-auto mt-20 max-w-5xl">
            <div className="overflow-hidden rounded-2xl border border-[#383b40] bg-[#202226] shadow-2xl shadow-black/20">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#36393f] px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ff786b]/10 text-lg text-[#ff786b]">
                    ✳
                  </div>
                  <div>
                    <p className="text-sm font-bold">Prompt workspace</p>
                    <p className="mt-0.5 text-xs text-[#858990]">
                      Your AI prompt analysis workspace
                    </p>
                  </div>
                </div>

                <span className="rounded-md border border-[#42454a] px-3 py-1.5 text-[10px] font-bold tracking-widest text-[#a6a8ad]">
                  PRODUCT PREVIEW
                </span>
              </div>

              <div className="grid md:grid-cols-[1.3fr_0.7fr]">
                <div className="p-5 sm:p-8">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold">
                      Your prompt
                    </label>
                    <span className="text-xs text-[#858990]">Example</span>
                  </div>

                  <div className="mt-4 min-h-[170px] rounded-xl border border-[#3a3d42] bg-[#191b1f] p-5 text-sm leading-7 text-[#b5b7bc]">
                    Write a blog post about artificial intelligence. Make it
                    interesting and explain everything in a simple way.
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#858990]">
                      Ready to improve your prompts?
                    </span>

                    <Link
                      href="/analyze"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#ff786b] px-4 py-2.5 text-xs font-bold text-[#17191c] transition hover:bg-[#ff9185]"
                    >
                      Try the analyzer <ArrowIcon />
                    </Link>
                  </div>
                </div>

                <div className="border-t border-[#36393f] bg-[#24272b] p-5 sm:p-8 md:border-l md:border-t-0">
                  <p className="text-sm font-bold">
                    What gets evaluated?
                  </p>

                  <div className="mt-7 space-y-6">
                    {[
                      ["Clarity", "Understandable instructions"],
                      ["Specificity", "Context and requirements"],
                      ["Efficiency", "Unnecessary repetition"],
                    ].map(([name, detail]) => (
                      <div key={name}>
                        <p className="text-sm font-semibold text-[#f5f3f0]">
                          {name}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#92969c]">
                          {detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 rounded-xl border border-[#ff786b]/20 bg-[#ff786b]/[0.06] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#ff9185]">
                      The goal
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#c0c1c5]">
                      Understand your prompt. Improve your instructions. Get
                      more from AI.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-[#74777e]">
              A preview of the PromptCheck experience.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="scroll-mt-24 border-t border-white/[0.06] bg-[#1d1f23] px-5 py-24 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Built for better prompts"
            title="Know what makes a prompt good."
            description="A score alone is not enough. PromptCheck focuses on the details that make your instructions clearer, more precise, and more efficient."
          />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="group rounded-xl border border-[#383b40] bg-[#24272b] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#ff786b]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#ff786b]/10 text-xl text-[#ff786b]">
                    {feature.icon}
                  </span>
                  <span className="font-mono text-xs text-[#777b82]">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#a6a8ad]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 px-5 py-24 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The workflow"
            title="Three steps. A better prompt."
            description="No complicated setup or prompt engineering expertise required. Start with what you already have."
          />

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="border-t border-[#3a3d42] pt-6"
              >
                <span className="font-mono text-sm font-semibold text-[#ff786b]">
                  / {step.number}
                </span>

                <h3 className="mt-6 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-[#a6a8ad]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Report */}
      <section className="border-y border-white/[0.06] bg-[#202226] px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Beyond the score"
              title="Feedback you can actually use."
              description="Understand why your prompt needs improvement. Get clear recommendations instead of meaningless numbers."
            />

            <ul className="mt-9 space-y-4">
              {[
                "Evidence-backed strengths and weaknesses",
                "Actionable improvement recommendations",
                "An optimized prompt that preserves your intent",
                "A clear before-and-after comparison",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#c4c5c8]"
                >
                  <span className="mt-0.5 text-[#ff786b]">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#3b3e43] bg-[#191b1f] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#36393f] pb-5">
              <div>
                <p className="text-sm font-bold">Analysis report</p>
                <p className="mt-1 text-xs text-[#858990]">
                  Illustrative example
                </p>
              </div>

              <span className="rounded-md bg-[#ff786b]/10 px-3 py-1.5 text-xs font-semibold text-[#ff958a]">
                Preview
              </span>
            </div>

            <div className="flex items-center gap-6 py-8">
              <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-[5px] border-[#ff786b]">
                <span className="text-3xl font-bold">78</span>
                <span className="text-[9px] tracking-widest text-[#92969c]">
                  / 100
                </span>
              </div>

              <div>
                <p className="font-bold">Room to improve</p>
                <p className="mt-2 text-xs leading-6 text-[#a6a8ad]">
                  Example scores only. Real analysis will be generated from
                  your prompt.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {[
                ["Clarity", "85%"],
                ["Specificity", "65%"],
                ["Efficiency", "80%"],
              ].map(([name, score]) => (
                <div key={name}>
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="font-medium text-[#d7d7d9]">
                      {name}
                    </span>
                    <span className="text-[#a6a8ad]">{score}</span>
                  </div>

                  <div className="h-1.5 overflow-hidden rounded-full bg-[#383b40]">
                    <div
                      className="h-full rounded-full bg-[#ff786b]"
                      style={{ width: score }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-[#ff786b]/20 bg-[#ff786b]/[0.06] p-4">
              <p className="text-xs font-bold text-[#ff958a]">
                SUGGESTED IMPROVEMENT
              </p>
              <p className="mt-2 text-sm leading-6 text-[#c4c5c8]">
                Define your target audience, desired length, and output
                structure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 px-5 py-24 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff786b]">
              FAQ
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Questions, answered.
            </h2>

            <p className="mt-4 text-sm text-[#a6a8ad]">
              A few things you might want to know.
            </p>
          </div>

          <div className="mt-12 divide-y divide-[#383b40] border-y border-[#383b40]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-sm font-semibold text-[#f5f3f0]">
                  {faq.question}

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#45484d] text-lg font-normal text-[#ff786b] transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="max-w-2xl pt-4 text-sm leading-7 text-[#a6a8ad]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-7xl rounded-2xl border border-[#ff786b]/20 bg-[#24272b] px-6 py-16 text-center sm:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff786b]">
            Make every word count
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
            Better prompts start with better understanding.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#a6a8ad]">
            Understand, refine, and optimize the way you communicate with AI.
          </p>

          <Link
            href="/analyze"
            className="mt-8 inline-flex h-12 items-center gap-3 rounded-lg bg-[#ff786b] px-6 text-sm font-bold text-[#17191c] transition hover:-translate-y-0.5 hover:bg-[#ff9185]"
          >
            Explore PromptCheck <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] px-5 py-9 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <div>
            <Logo />
            <p className="mt-2 text-xs text-[#858990]">
              Write better prompts. Get better AI results.
            </p>
          </div>

          <div className="flex gap-6 text-xs text-[#a6a8ad]">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="transition hover:text-white">
              How it works
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </div>

          <p className="text-xs text-[#777b82]">
            © 2026 PromptCheck. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

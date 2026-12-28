
import type { Metadata } from "next";
import AnalyzerWorkspace from "./analyzer-workspace";

export const metadata: Metadata = {
  title: "Prompt Analyzer",
  description:
    "Analyze your AI prompts, discover weaknesses, and prepare them for optimization.",
};

export default function AnalyzePage() {
  return <AnalyzerWorkspace />;
}

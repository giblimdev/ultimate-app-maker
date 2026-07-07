// components/common/CodeBlock.tsx (ou là où vous l'avez défini)

"use client";

import { useEffect, useState } from "react";
import { codeToHtml } from "shiki";

type CodeBlockProps = {
  code: string;
  lang?: string;
};

export function CodeBlock({ code, lang = "tsx" }: CodeBlockProps) {
  const [html, setHtml] = useState("");

  useEffect(() => {
    async function highlight() {
      const result = await codeToHtml(code, {
        lang,
        theme: "github-dark",
      });
      setHtml(result);
    }
    highlight();
  }, [code, lang]);

  if (!html) {
    return (
      <div className="overflow-x-auto rounded-2xl border border-white/10 text-sm p-4 text-gray-400">
        Chargement...
      </div>
    );
  }

  return (
    <div
      className="overflow-x-auto rounded-2xl border border-white/10 text-sm"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

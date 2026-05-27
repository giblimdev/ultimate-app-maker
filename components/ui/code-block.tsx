import { codeToHtml } from "shiki";

type CodeBlockProps = {
  code: string;
  lang?: string;
};

export async function CodeBlock({ code, lang = "tsx" }: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang,
    theme: "github-dark",
  });

  return (
    <div
      className="
        overflow-x-auto
        rounded-2xl
        border
        border-white/10
        text-sm
      "
      dangerouslySetInnerHTML={{
        __html: html,
      }}
    />
  );
}

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import "highlight.js/styles/github-dark.css";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  className = "",
}) => {
  return (
    <div
      className={`prose max-w-none prose-a:decoration-1 hover:prose-a:decoration-2 prose-code:bg-sheet prose-code:px-1 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.85em] prose-pre:p-0 prose-img:w-full prose-th:text-left ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize, rehypeHighlight]}
        components={{
          // Custom link component for external links
          a: ({ node, href, children, ...props }) => {
            const isExternal = href?.startsWith("http");
            return (
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                {...props}
              >
                {children}
              </a>
            );
          },
          // Custom code block component
          pre: ({ node, children, ...props }) => (
            <div className="relative group">
              <pre {...props} className="overflow-x-auto">
                {children}
              </pre>
              <button
                onClick={() => {
                  const code = node?.children?.[0];
                  if (
                    code &&
                    "children" in code &&
                    code.children?.[0] &&
                    "value" in code.children[0]
                  ) {
                    navigator.clipboard.writeText(
                      code.children[0].value as string,
                    );
                  }
                }}
                className="absolute right-2 top-2 bg-newsprint/15 px-2 py-1 font-label text-folio text-newsprint opacity-0 transition-opacity hover:bg-newsprint/25 focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                title="Copy code"
              >
                Copy
              </button>
            </div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;

import React, { useState, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { Eye, Edit, FileText, HelpCircle } from "lucide-react";
import "highlight.js/styles/github.css";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  className?: string;
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value,
  onChange,
  error,
  placeholder = "Start writing your story",
  className = "",
}) => {
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const [showGuide, setShowGuide] = useState(false);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value);
    },
    [onChange],
  );

  const markdownGuide = `
# Markdown Guide

## Headers
# H1 Header
## H2 Header
### H3 Header

## Text Formatting
**Bold text**
*Italic text*
~~Strikethrough~~
\`Inline code\`

## Lists
- Bullet point 1
- Bullet point 2

1. Numbered item 1
2. Numbered item 2

## Links and Images
[Link text](https://example.com)
![Alt text](image-url.jpg)

## Code Blocks
\`\`\`javascript
function hello() {
  console.log("Hello, world!");
}
\`\`\`

## Tables
| Column 1 | Column 2 |
|----------|----------|
| Cell 1   | Cell 2   |

## Blockquotes
> This is a blockquote
> It can span multiple lines

## Horizontal Rule
---
  `;

  return (
    <div className={`${className}`}>
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex space-x-1">
            <button
              type="button"
              onClick={() => setActiveTab("edit")}
              className={`px-3 py-2 text-sm font-medium  border-b-2 transition-colors ${
                activeTab === "edit"
                  ? "text-press-fg border-press-fg bg-press/10"
                  : "text-ink-3 border-transparent hover:text-ink-2 hover:border-rule-soft"
              }`}
            >
              <Edit size={16} className="inline mr-1" />
              Write
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`px-3 py-2 text-sm font-medium  border-b-2 transition-colors ${
                activeTab === "preview"
                  ? "text-press-fg border-press-fg bg-press/10"
                  : "text-ink-3 border-transparent hover:text-ink-2 hover:border-rule-soft"
              }`}
            >
              <Eye size={16} className="inline mr-1" />
              Preview
            </button>
          </div>
          <button
            type="button"
            onClick={() => setShowGuide(!showGuide)}
            className="text-ink-3 hover:text-ink-2 p-1"
            aria-label={showGuide ? "Hide Markdown help" : "Show Markdown help"}
            aria-expanded={showGuide}
            title="Markdown help"
          >
            <HelpCircle size={16} />
          </button>
        </div>

        <div
          className={`border  overflow-hidden ${
            error ? "border-danger" : "border-rule-soft"
          }`}
        >
          {activeTab === "edit" ? (
            <textarea
              value={value}
              onChange={handleInputChange}
              placeholder={placeholder}
              className={`w-full h-80 px-4 py-3 text-ink  bg-sheet  border-none resize-none focus:outline-none font-mono text-sm leading-relaxed ${
                error ? "border-danger" : ""
              }`}
              style={{ fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace' }}
            />
          ) : (
            <div className="h-80 overflow-y-auto px-4 py-3 bg-sheet">
              {value ? (
                <div className="prose prose-sm max-w-none prose-code:text-press-fg">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeRaw, rehypeSanitize, rehypeHighlight]}
                  >
                    {value}
                  </ReactMarkdown>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-ink-3">
                  <div className="text-center">
                    <FileText size={48} className="mx-auto mb-2 opacity-50" />
                    <p>Nothing to preview yet</p>
                    <p className="text-meta">
                      Write something in the Write tab and it will show here.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {error && <p className="mt-1 text-sm text-danger">{error}</p>}
      </div>

      {showGuide && (
        <div className="bg-sheet border border-rule-soft p-4 mb-4">
          <h3 className="text-lg font-semibold text-ink mb-3">Markdown help</h3>
          <div className="prose prose-sm max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
            >
              {markdownGuide}
            </ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarkdownEditor;

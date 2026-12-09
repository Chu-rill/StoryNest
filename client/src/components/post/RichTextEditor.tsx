import React, { useMemo } from "react";
import ReactQuill from "react-quill";
import { AlertCircle } from "lucide-react";
import "react-quill/dist/quill.snow.css";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
}

// Quill's own chrome is restyled from the theme tokens in index.css
// (.rich-editor), so it follows light and dark like every other field.
const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  error,
  placeholder = "Start writing your story",
}) => {
  const modules = useMemo(
    () => ({
      toolbar: [
        [{ header: [1, 2, 3, 4, 5, 6, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ indent: "-1" }, { indent: "+1" }],
        [{ align: [] }],
        ["link", "image"],
        ["clean"],
      ],
    }),
    [],
  );

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "indent",
    "align",
    "link",
    "image",
  ];

  return (
    <div className="mb-6">
      <div
        className={`rich-editor border bg-sheet focus-within:ring-2 ${
          error
            ? "border-danger focus-within:ring-danger/30"
            : "border-ink-3 focus-within:border-press-fg focus-within:ring-press-fg/40"
        }`}
      >
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
        />
      </div>
      {error && (
        <p
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 text-sm text-danger"
        >
          <AlertCircle
            size={15}
            className="mt-0.5 flex-shrink-0"
            aria-hidden="true"
          />
          {error}
        </p>
      )}
    </div>
  );
};

export default RichTextEditor;

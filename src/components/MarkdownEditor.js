import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";

function MarkdownEditor() {

  const [markdown, setMarkdown] = useState("");
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setPreview(markdown);
      setLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [markdown]);

  return (
    <div style={{ display: "flex", height: "100vh" }}>

      <textarea
        className="textarea"
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
        placeholder="Write Markdown here..."
        style={{ width: "50%", padding: "10px" }}
      />

      <div
        className="preview"
        style={{ width: "50%", padding: "10px", borderLeft: "1px solid #ccc" }}
      >
        {loading ? (
          <p className="loading">Loading...</p>
        ) : (
          <ReactMarkdown>{preview}</ReactMarkdown>
        )}
      </div>

    </div>
  );
}

export default MarkdownEditor;
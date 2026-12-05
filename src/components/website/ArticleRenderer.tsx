import React from "react";

interface TiptapMark {
  type: string;
  attrs?: Record<string, unknown>;
}

interface TiptapNode {
  type: string;
  attrs?: Record<string, unknown>;
  content?: TiptapNode[];
  marks?: TiptapMark[];
  text?: string;
}

function renderTextWithMarks(text: string, marks?: TiptapMark[], key?: number) {
  if (!marks || marks.length === 0) return text;
  return marks.reduce<React.ReactNode>((acc, mark, idx) => {
    switch (mark.type) {
      case "bold":
      case "strong":
        return <strong key={`${key}-${idx}`}>{acc}</strong>;
      case "italic":
      case "em":
        return <em key={`${key}-${idx}`}>{acc}</em>;
      case "underline":
        return <u key={`${key}-${idx}`}>{acc}</u>;
      case "code":
        return (
          <code
            key={`${key}-${idx}`}
            className="px-1.5 py-0.5 bg-[#f3f1ec] rounded text-[0.9em] font-mono"
          >
            {acc}
          </code>
        );
      case "link": {
        const href = String(mark.attrs?.href || "#");
        const isExternal = href.startsWith("http");
        return (
          <a
            key={`${key}-${idx}`}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
          >
            {acc}
          </a>
        );
      }
      default:
        return acc;
    }
  }, text);
}

function renderNode(node: TiptapNode, index: number): React.ReactNode {
  const children = node.content?.map((child, idx) => renderNode(child, idx));

  switch (node.type) {
    case "doc":
      return <>{children}</>;
    case "paragraph":
      return <p key={index}>{children && children.length > 0 ? children : <br />}</p>;
    case "heading": {
      const level = Number(node.attrs?.level || 2);
      const id = node.content
        ?.map((c) => c.text || "")
        .join("")
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
      if (level === 1) return <h1 key={index} id={id}>{children}</h1>;
      if (level === 2) return <h2 key={index} id={id}>{children}</h2>;
      if (level === 3) return <h3 key={index} id={id}>{children}</h3>;
      return <h4 key={index} id={id}>{children}</h4>;
    }
    case "text":
      return (
        <React.Fragment key={index}>
          {renderTextWithMarks(node.text || "", node.marks, index)}
        </React.Fragment>
      );
    case "hardBreak":
      return <br key={index} />;
    case "blockquote":
      return <blockquote key={index}>{children}</blockquote>;
    case "bulletList":
      return <ul key={index}>{children}</ul>;
    case "orderedList":
      return <ol key={index}>{children}</ol>;
    case "listItem":
      return <li key={index}>{children}</li>;
    case "codeBlock":
      return (
        <pre key={index}>
          <code>{node.content?.map((c) => c.text || "").join("")}</code>
        </pre>
      );
    case "horizontalRule":
      return <hr key={index} className="my-8 border-[#E8E5DF]" />;
    case "image": {
      const src = String(node.attrs?.src || "");
      const alt = String(node.attrs?.alt || "");
      const title = node.attrs?.title ? String(node.attrs.title) : null;
      if (!src) return null;
      return (
        <figure key={index} className="my-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="w-full rounded-sm" loading="lazy" />
          {(title || alt) && (
            <figcaption className="mt-2 text-center text-sm text-[#777777] font-sans">
              {title || alt}
            </figcaption>
          )}
        </figure>
      );
    }
    case "youtube": {
      const src = String(node.attrs?.src || "");
      const match = src.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
      const videoId = match ? match[1] : null;
      if (!videoId) return null;
      return (
        <div key={index} className="my-8 aspect-video w-full overflow-hidden rounded-sm border border-[#E8E5DF]">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            title="Embedded video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      );
    }
    case "table":
      return (
        <div key={index} className="overflow-x-auto my-6">
          <table>
            <tbody>{children}</tbody>
          </table>
        </div>
      );
    case "tableRow":
      return <tr key={index}>{children}</tr>;
    case "tableHeader":
      return <th key={index}>{children}</th>;
    case "tableCell":
      return <td key={index}>{children}</td>;
    default:
      return children ? <React.Fragment key={index}>{children}</React.Fragment> : null;
  }
}

export function ArticleRenderer({
  content,
  lang = "en",
}: {
  content: Record<string, unknown> | string;
  lang?: "en" | "hi";
}) {
  if (typeof content === "string") {
    // Plain text / paragraph fallback
    const paragraphs = content
      .replace(/\r\n/g, "\n")
      .split(/\n{2,}/)
      .filter(Boolean);
    return (
      <div className="editorial-prose" lang={lang}>
        {paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    );
  }

  return (
    <div className="editorial-prose" lang={lang}>
      {renderNode(content as unknown as TiptapNode, 0)}
    </div>
  );
}

import React from "react";
import { ElementType, parseDocument } from "htmlparser2";

export interface BlogHeading {
  id: string;
  number: number;
  title: string;
}

type ParsedNode = ReturnType<typeof parseDocument>["children"][number];
type ParsedElement = Extract<ParsedNode, { attribs: Record<string, string> }>;

export interface ParsedBlogContent {
  isHtml: boolean;
  headings: BlogHeading[];
  rendered: React.ReactNode;
}

const allowedTags = new Set([
  "a",
  "article",
  "b",
  "blockquote",
  "br",
  "code",
  "del",
  "div",
  "em",
  "figure",
  "figcaption",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "i",
  "img",
  "ins",
  "li",
  "ol",
  "p",
  "pre",
  "s",
  "section",
  "span",
  "strong",
  "sub",
  "sup",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "tr",
  "u",
  "ul",
]);

const droppedContentTags = new Set([
  "embed",
  "iframe",
  "math",
  "noscript",
  "object",
  "script",
  "style",
  "svg",
  "template",
]);

function isElement(node: ParsedNode): node is ParsedElement {
  return "attribs" in node;
}

function safeUrl(value: string, allowMailLinks = false): string | null {
  try {
    const url = new URL(value, "https://www.brandmindz.com");
    const allowedProtocols = allowMailLinks
      ? ["http:", "https:", "mailto:", "tel:"]
      : ["http:", "https:"];
    return allowedProtocols.includes(url.protocol) ? value : null;
  } catch {
    return null;
  }
}

function textContent(node: ParsedNode): string {
  if (node.type === ElementType.Text) return node.data;
  if (!isElement(node) || droppedContentTags.has(node.name)) return "";

  const separator = node.name === "br" ? " " : "";
  return node.children.map(textContent).join(separator);
}

function collectHeadings(
  nodes: ParsedNode[],
  headings: BlogHeading[],
  headingElements: Map<ParsedElement, BlogHeading>,
) {
  for (const node of nodes) {
    if (!isElement(node) || droppedContentTags.has(node.name)) continue;

    if (node.name === "h2" && headings.length < 12) {
      const title = textContent(node).replace(/\s+/g, " ").trim();
      if (title) {
        const heading = {
          id: `section-${headings.length + 1}`,
          number: headings.length + 1,
          title,
        };
        headings.push(heading);
        headingElements.set(node, heading);
      }
    }

    collectHeadings(node.children, headings, headingElements);
  }
}

function renderSanitizedNode(
  node: ParsedNode,
  key: string,
  headingElements: Map<ParsedElement, BlogHeading>,
): React.ReactNode {
  if (node.type === ElementType.Text) return node.data;
  if (!isElement(node) || droppedContentTags.has(node.name)) return null;

  const children = node.children.map((child, index) =>
    renderSanitizedNode(child, `${key}-${index}`, headingElements),
  );
  const tag = node.name;

  if (!allowedTags.has(tag)) return children;

  if (tag === "a") {
    const href = node.attribs.href
      ? safeUrl(node.attribs.href, true)
      : null;
    if (!href) return children;

    const target =
      node.attribs.target === "_blank" || node.attribs.target === "_self"
        ? node.attribs.target
        : undefined;
    return React.createElement(
      "a",
      {
        key,
        href,
        target,
        rel: target === "_blank" ? "noopener noreferrer" : undefined,
        title: node.attribs.title,
      },
      children,
    );
  }

  if (tag === "img") {
    const src = node.attribs.src ? safeUrl(node.attribs.src) : null;
    if (!src) return null;

    return React.createElement("img", {
      key,
      src,
      alt: node.attribs.alt || "",
      title: node.attribs.title,
      loading: "lazy",
    });
  }

  if (tag === "hr" || tag === "br") {
    return React.createElement(tag, { key });
  }

  const props: { key: string; id?: string; className?: string } = { key };
  if (tag === "h2") {
    const heading = headingElements.get(node);
    if (heading) props.id = heading.id;
    props.className = "bm-section-h2";
  } else if (tag === "h3") {
    props.className = "bm-section-h3";
  }

  return React.createElement(tag, props, children);
}

export function parseBlogContent(content: string): ParsedBlogContent {
  if (!/<\/?[a-z][^>]*>/i.test(content)) {
    return { isHtml: false, headings: [], rendered: null };
  }

  const document = parseDocument(content);
  const headings: BlogHeading[] = [];
  const headingElements = new Map<ParsedElement, BlogHeading>();
  collectHeadings(document.children, headings, headingElements);

  return {
    isHtml: true,
    headings,
    rendered: document.children.map((node, index) =>
      renderSanitizedNode(node, String(index), headingElements),
    ),
  };
}

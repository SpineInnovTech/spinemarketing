import type { PortableTextBlock, PortableTextMarkDefinition, PortableTextSpan } from "@portabletext/types"

let key = 0
function blockKey() {
  return `k${key++}`
}

const LINK_PATTERN = /^\[([^\]]+)\]\(([^)\s]+)\)/

/**
 * Inline markdown → Portable Text spans. Handles the inline patterns the legacy
 * posts use: **bold** (the `strong` decorator) and [text](url) (a `link` mark
 * with its markDef). The two can nest. Anything else stays literal text.
 */
function inlineSpans(text: string, markDefs: PortableTextMarkDefinition[], marks: string[] = []): PortableTextSpan[] {
  const spans: PortableTextSpan[] = []
  let buffer = ""
  const flush = () => {
    if (!buffer) return
    spans.push({ _type: "span", _key: blockKey(), text: buffer, marks: [...marks] })
    buffer = ""
  }

  let i = 0
  while (i < text.length) {
    if (text.startsWith("**", i)) {
      const end = text.indexOf("**", i + 2)
      if (end > i + 2) {
        flush()
        spans.push(...inlineSpans(text.slice(i + 2, end), markDefs, [...marks, "strong"]))
        i = end + 2
        continue
      }
    }
    if (text[i] === "[") {
      const link = LINK_PATTERN.exec(text.slice(i))
      if (link) {
        flush()
        const linkKey = blockKey()
        markDefs.push({ _type: "link", _key: linkKey, href: link[2] })
        spans.push(...inlineSpans(link[1], markDefs, [...marks, linkKey]))
        i += link[0].length
        continue
      }
    }
    buffer += text[i]
    i += 1
  }
  flush()
  return spans.length ? spans : [{ _type: "span", _key: blockKey(), text: "", marks: [...marks] }]
}

function textBlock(text: string, fields: Partial<PortableTextBlock> = {}): PortableTextBlock {
  const markDefs: PortableTextMarkDefinition[] = []
  const _key = blockKey()
  const children = inlineSpans(text, markDefs)
  return { _type: "block", _key, style: "normal", ...fields, markDefs, children } as PortableTextBlock
}

/** Converts legacy markdown-ish blog bodies to Portable Text blocks for rendering. */
export function markdownToPortableText(body: string): PortableTextBlock[] {
  key = 0
  const blocks: PortableTextBlock[] = []
  const lines = body.split("\n")
  let listBuffer: string[] | null = null

  const flushList = () => {
    if (!listBuffer?.length) {
      listBuffer = null
      return
    }
    for (const item of listBuffer) {
      blocks.push(textBlock(item, { listItem: "bullet", level: 1 }))
    }
    listBuffer = null
  }

  for (const line of lines) {
    if (line.startsWith("## ")) {
      flushList()
      blocks.push(textBlock(line.slice(3), { style: "h2" }))
    } else if (line.startsWith("### ")) {
      flushList()
      blocks.push(textBlock(line.slice(4), { style: "h3" }))
    } else if (line.startsWith("- ")) {
      if (!listBuffer) listBuffer = []
      listBuffer.push(line.slice(2))
    } else if (line.trim() === "") {
      flushList()
    } else {
      flushList()
      blocks.push(textBlock(line))
    }
  }
  flushList()
  return blocks
}

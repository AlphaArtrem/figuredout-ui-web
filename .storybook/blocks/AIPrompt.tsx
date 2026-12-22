import { useEffect, useRef, useState } from "react"
import { Button } from "../../src/primitives/button"

/* A copy-paste prompt for a coding agent: a title, the prompt text, and a
 * button that copies it and says so. */
export function AIPrompt({ title, prompt }: { title: string; prompt: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Could not copy the prompt to the clipboard", error)
    }
  }

  return (
    <figure className="my-6 rounded-lg bg-surface p-4 shadow-raised ring-1 ring-inset ring-edge">
      <figcaption className="mb-3 flex items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-wide text-fg-muted">{title}</span>
        <Button
          size="sm"
          variant="secondary"
          onClick={copy}
          aria-label={`Copy prompt: ${title}`}
        >
          {copied ? "Copied" : "Copy"}
        </Button>
      </figcaption>
      <pre className="m-0 overflow-x-auto whitespace-pre-wrap rounded-md bg-surface-sunken p-3 text-sm text-fg">
        {prompt}
      </pre>
      <span role="status" className="sr-only">
        {copied ? "Prompt copied to clipboard" : ""}
      </span>
    </figure>
  )
}

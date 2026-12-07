'use client'

import { useMemo, useState } from 'react'
import type { Config, Data } from '@puckeditor/core'
import VisualEditorShell from '@/visual-editor/VisualEditorShell'

type Input = { source: string; selector: string; original: string }
type Fields = { headline: string }
const csp = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\' https:; img-src https: data:; font-src https: data:; media-src https:; script-src \'none\'; connect-src \'none\'; form-action \'none\'; base-uri \'none\'; frame-src \'none\'">'

function selected(doc: Document, selector: string): HTMLElement {
  const nodes = doc.querySelectorAll<HTMLElement>(selector)
  if (nodes.length !== 1 || nodes[0].childNodes.length !== 1 ||
      nodes[0].firstChild?.nodeType !== Node.TEXT_NODE) {
    throw new Error('Expected exactly one plain text leaf; no ambiguous mutation')
  }
  return nodes[0]
}
function renderSource(input: Input, value: string) {
  if (value === input.original) return input.source
  const doc = new DOMParser().parseFromString(input.source, 'text/html')
  const leaf = selected(doc, input.selector)
  if (leaf.textContent !== input.original) throw new Error('Stale source')
  leaf.textContent = value
  return '<!doctype html>' + doc.documentElement.outerHTML
}
function staticPreview(source: string) {
  return source.replace(/<head\b[^>]*>/i, match => match + csp)
}

function Editor({ input }: { input: Input }) {
  const [result, setResult] = useState('')
  const config = useMemo<Config<{ ImportedRegion: Fields }>>(() => ({
    components: {
      ImportedRegion: {
        label: 'Imported region',
        fields: { headline: { type: 'text', label: 'Imported headline' } },
        defaultProps: { headline: input.original },
        render: ({ headline }) => (
          <iframe title="Imported source" sandbox="" referrerPolicy="no-referrer"
            srcDoc={staticPreview(renderSource(input, headline))}
            style={{ width: '100%', height: 820, border: 0 }} />
        ),
      },
    },
  }), [input])
  const data = useMemo<Data>(() => ({
    root: { props: {} },
    content: [{ type: 'ImportedRegion', props: { id: 'imported-region-1', headline: input.original } }],
  }), [input])
  return <>
    <p>CI-only static source-region pilot. No script execution, live save, or publication.</p>
    <VisualEditorShell config={config} initialData={data} title="Imported source — CI only"
      iframe={{ enabled: false }} ui={{ itemSelector: { index: 0, zone: 'root:default-zone' } }}
      initialStatus="CI fixture only: save captures state in memory, not durable storage."
      onSaveDraft={async next => {
        setResult(JSON.stringify(next))
        return { ok: true, message: 'Test data captured (not persisted).' }
      }} />
    <pre data-testid="emitted-puck-data">{result}</pre>
  </>
}

export default function EditorImportPilot() {
  const [source, setSource] = useState('')
  const [selector, setSelector] = useState('')
  const [input, setInput] = useState<Input | null>(null)
  const [error, setError] = useState('')
  if (input) return <Editor input={input} />
  return <main>
    <label>Source HTML<textarea aria-label="Source HTML" value={source} onChange={e => setSource(e.target.value)} /></label>
    <label>Text leaf selector<input aria-label="Text leaf selector" value={selector} onChange={e => setSelector(e.target.value)} /></label>
    <button onClick={() => {
      try {
        if (!/<head\b[^>]*>/i.test(source)) throw new Error('Full HTML document required')
        const doc = new DOMParser().parseFromString(source, 'text/html')
        const original = selected(doc, selector).textContent ?? ''
        setInput({ source, selector, original })
      } catch (e) { setError(String(e)) }
    }}>Load source into Puck</button>
    <p role="alert">{error}</p>
  </main>
}

'use client'

import { useMemo, useState } from 'react'
import type { Config, Data } from '@puckeditor/core'
import VisualEditorShell from '@/visual-editor/VisualEditorShell'

type Input = { source: string; selector: string; original: string; site: string; digest: string; saved: Data | null; controlled: boolean }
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

function Editor({ input, onBack }: { input: Input; onBack: () => void }) {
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
  const data = useMemo<Data>(() => input.saved ?? ({
    root: { props: {} },
    content: [{ type: 'ImportedRegion', props: { id: 'imported-region-1', headline: input.original } }],
  }), [input])
  const [controlledData, setControlledData] = useState<Data>(data)
  return <>
    {input.controlled && <><output data-testid="controlled-headline">{controlledData.content[0]?.props.headline}</output>
      <button type="button" onClick={() => setControlledData({
        ...controlledData,
        content: controlledData.content.map(block => ({...block, props: {...block.props, headline: input.original}}))
      })}>Reset external state</button></>}
    <p>CI-only static source-region pilot. Isolated mock GitHub drafts, no live publication.</p>
    <button type="button" onClick={onBack}>Switch site</button>
    <VisualEditorShell config={config} initialData={data}
      data={input.controlled ? controlledData : undefined}
      onChange={input.controlled ? setControlledData : undefined}
      title={input.site + " — CI only"}
      iframe={{ enabled: false }} ui={{ itemSelector: { index: 0, zone: 'root:default-zone' } }}
      initialStatus="CI fixture only: mock GitHub, isolated draft branch."
      onSaveDraft={async next => {
        const response = await fetch('/api/editor-import-pilot/draft', {method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({site: input.site, digest: input.digest, data: next})})
        const result = await response.json()
        if (!response.ok || !result.ok) return {ok: false, message: result.error || 'Draft save failed'}
        setResult(JSON.stringify(next))
        return {ok: true, message: 'Draft saved to isolated mock GitHub.', version: result.version}
      }} />
    <pre data-testid="emitted-puck-data">{result}</pre>
  </>
}

export default function EditorImportPilot() {
  const [site, setSite] = useState('vesper-home')
  const [source, setSource] = useState('')
  const [selector, setSelector] = useState('')
  const [input, setInput] = useState<Input | null>(null)
  const [error, setError] = useState('')
  if (input) return <Editor key={input.site + input.digest} input={input} onBack={() => { setInput(null); setSource(''); setSelector(''); setError('') }} />
  return <main>
    <label>Site<select aria-label="Site" value={site} onChange={e => setSite(e.target.value)}><option value="vesper-home">Vesper Home</option><option value="olga-about">Olga About</option></select></label>
    <label>Source HTML<textarea aria-label="Source HTML" value={source} onChange={e => setSource(e.target.value)} /></label>
    <label>Text leaf selector<input aria-label="Text leaf selector" value={selector} onChange={e => setSelector(e.target.value)} /></label>
    <button onClick={async () => {
      try {
        if (!/<head\b[^>]*>/i.test(source)) throw new Error('Full HTML document required')
        const doc = new DOMParser().parseFromString(source, 'text/html')
        const original = selected(doc, selector).textContent ?? ''
        const bytes = new TextEncoder().encode(source + '\\n' + selector)
        const hash = await crypto.subtle.digest('SHA-256', bytes)
        const digest = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('')
        const params = new URLSearchParams({site, digest})
        const response = await fetch('/api/editor-import-pilot/draft?' + params, {cache:'no-store'})
        const draft = await response.json()
        if (!response.ok || !draft.ok) throw new Error(draft.error || 'Draft load failed')
        setInput({ source, selector, original, site, digest, saved: draft.data, controlled: new URLSearchParams(window.location.search).get('controlled') === '1' })
      } catch (e) { setError(String(e)) }
    }}>Load source into Puck</button>
    <p role="alert">{error}</p>
  </main>
}

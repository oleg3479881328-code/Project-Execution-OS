'use client'

import { Puck, useGetPuck, type Data } from '@puckeditor/core'
import type { ComponentProps } from 'react'
import { useEffect, useRef, useState } from 'react'

import type { VisualEditorSaveResult } from './adapter-types'

type PuckProps = ComponentProps<typeof Puck>

export type VisualEditorShellProps = {
  config: PuckProps['config']
  initialData: Data
  // Existing projects may retain their canonical controlled state and native Puck hooks.
  data?: Data
  onChange?: PuckProps['onChange']
  overrides?: PuckProps['overrides']
  height?: PuckProps['height']
  hideStatusBar?: boolean
  title: string
  publicPath?: string
  durable?: boolean
  initialStatus?: string
  plugins?: PuckProps['plugins']
  viewports?: PuckProps['viewports']
  ui?: PuckProps['ui']
  iframe?: PuckProps['iframe']
  onSaveDraft: (data: Data) => Promise<VisualEditorSaveResult>
  onPublish?: (data: Data) => Promise<VisualEditorSaveResult>
}

const DEFAULT_VIEWPORTS: NonNullable<PuckProps['viewports']> = [
  { label: 'Desktop', width: 1440, height: 900, icon: 'Monitor' },
  { label: 'Tablet', width: 768, height: 1024, icon: 'Tablet' },
  { label: 'Mobile', width: 390, height: 844, icon: 'Smartphone' },
]

function resultMessage(result: VisualEditorSaveResult, fallback: string) {
  if (result.message) return result.message
  if (result.version) return `${fallback} · ${result.version}`
  return fallback
}

// Puck's data prop is initial-only. Use its documented internal API for
// changes from an existing project adapter, without remounting the canvas.
function ExternalDataSync({ data }: { data: Data }) {
  const getPuck = useGetPuck()
  const previous = useRef(data)
  useEffect(() => {
    if (previous.current === data) return
    previous.current = data
    const { appState, dispatch } = getPuck()
    if (appState.data === data || JSON.stringify(appState.data) === JSON.stringify(data)) return
    dispatch({ type: 'setData', data })
  }, [data, getPuck])
  return null
}

export default function VisualEditorShell({
  config,
  initialData,
  data: controlledData,
  onChange,
  overrides,
  height,
  hideStatusBar = false,
  title,
  publicPath = '/',
  durable = true,
  initialStatus,
  plugins,
  viewports = DEFAULT_VIEWPORTS,
  ui,
  iframe,
  onSaveDraft,
  onPublish,
}: VisualEditorShellProps) {
  const [localData, setLocalData] = useState<Data>(initialData)
  const data = controlledData ?? localData
  function changeData(nextData: Data) {
    if (controlledData === undefined) setLocalData(nextData)
    onChange?.(nextData)
  }
  const [status, setStatus] = useState(
    initialStatus ?? (durable ? 'Editor ready.' : 'Durable editor persistence is not configured.'),
  )
  const [busy, setBusy] = useState(false)

  async function saveDraft(nextData = data) {
    setBusy(true)
    try {
      const result = await onSaveDraft(nextData)
      if (!result.ok) throw new Error(result.message || 'Draft save failed.')
      setStatus(resultMessage(result, 'Draft saved.'))
      return true
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Draft save failed.')
      return false
    } finally {
      setBusy(false)
    }
  }

  async function publish(nextData: Data) {
    if (controlledData === undefined) setLocalData(nextData)
    if (!onPublish) {
      await saveDraft(nextData)
      return
    }

    setBusy(true)
    try {
      const result = await onPublish(nextData)
      if (!result.ok) throw new Error(result.message || 'Publish failed.')
      setStatus(resultMessage(result, 'Published.'))
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Publish failed.')
    } finally {
      setBusy(false)
    }
  }

  const canvas = (
      <Puck
        config={config}
        data={data}
        onChange={changeData}
        onPublish={publish}
        plugins={plugins}
        headerTitle={title}
        headerPath={publicPath}
        viewports={viewports}
        ui={ui}
        iframe={iframe}
        overrides={overrides}
        height={height}
      >
        {controlledData !== undefined ? (
          <>
            <ExternalDataSync data={controlledData} />
            <Puck.Layout />
          </>
        ) : undefined}
      </Puck>
  )

  if (hideStatusBar) return canvas

  return (
    <div className="visual-editor-shell">
      <div className="visual-editor-status" role="status" aria-live="polite">
        <span>{status}</span>
        <button type="button" onClick={() => void saveDraft()} disabled={busy || !durable}>
          {busy ? 'Working…' : 'Save draft'}
        </button>
        {onPublish ? (
          <button type="button" onClick={() => void publish(data)} disabled={busy || !durable}>
            Publish
          </button>
        ) : null}
      </div>
      {canvas}
    </div>
  )
}

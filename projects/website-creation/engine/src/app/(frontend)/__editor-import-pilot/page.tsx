import { notFound } from 'next/navigation'
import EditorImportPilot from './pilot'

export const dynamic = 'force-dynamic'

// Test-only; never expose arbitrary imported HTML in the production editor.
export default function Page() {
  if (process.env.CI !== 'true') notFound()
  return <EditorImportPilot />
}

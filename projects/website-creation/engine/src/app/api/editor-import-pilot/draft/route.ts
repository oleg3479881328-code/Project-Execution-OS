import { NextResponse } from 'next/server'
import { CsgGitError, assertImportPilotMock, readImportPilotDraft, saveImportPilotDraft } from '@/csg/github'
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
function failure(error: unknown) {
  return NextResponse.json({ok: false, error: error instanceof Error ? error.message : 'Pilot failure'}, {status: error instanceof CsgGitError ? error.status : 500})
}
export async function GET(request: Request) {
  try {
    assertImportPilotMock()
    const p = new URL(request.url).searchParams
    return NextResponse.json({ok: true, data: await readImportPilotDraft(p.get('site') || '', p.get('digest') || '')})
  } catch (e) { return failure(e) }
}
export async function POST(request: Request) {
  try {
    assertImportPilotMock()
    const body = await request.json()
    const result = await saveImportPilotDraft(body.site, body.digest, body.data)
    return NextResponse.json({ok: true, version: result.sha})
  } catch (e) { return failure(e) }
}

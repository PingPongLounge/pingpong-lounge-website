import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { data, error } = await supabase
    .from('tournaments')
    .insert({ name: body.tournamentName, mode: body.mode, player_type: body.playerType, players: body.players, matches: body.matches, champion: body.champion, status: body.phase })
    .select('id')
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ id: data.id })
}

export async function PUT(req: NextRequest) {
  const body = await req.json()
  const { id, ...rest } = body
  await supabase.from('tournaments').update({ name: rest.tournamentName, mode: rest.mode, player_type: rest.playerType, players: rest.players, matches: rest.matches, champion: rest.champion, status: rest.phase, updated_at: new Date().toISOString() }).eq('id', id)
  return NextResponse.json({ ok: true })
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'No id' }, { status: 400 })
  const { data, error } = await supabase.from('tournaments').select('*').eq('id', id).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json({
    mode: data.mode, playerType: data.player_type, players: data.players,
    matches: data.matches, phase: data.status, champion: data.champion,
    tournamentName: data.name
  })
}

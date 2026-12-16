import { NextResponse } from 'next/server'

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      error:
        'La recuperacion de contrasenas se encuentra temporalmente deshabilitada por mantenimiento.',
    },
    {
      status: 503,
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  )
}
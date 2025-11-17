// app/api/test/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET() {
  try {
    // Test koneksi database
    const transactionCount = await prisma.transaction.count()
    return NextResponse.json({ 
      message: 'Database connected successfully',
      transactionCount 
    })
  } catch (error) {
    return NextResponse.json({ 
      error: 'Database connection failed',
      details: error 
    }, { status: 500 })
  }
}
// app/api/transactions/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET() {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: {
        date: 'desc'
      }
    })
    return NextResponse.json(transactions)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch transactions' },
      { status: 500 }
    )
  }
}

// app/api/transactions/route.ts (tambahkan setelah GET)
export async function POST(request: Request) {
  try {
    const { description, amount, type, category, date, notes } = await request.json()
    
    const transaction = await prisma.transaction.create({
      data: {
        description,
        amount,
        type,
        category,
        date: new Date(date),
        notes
      }
    })
    
    return NextResponse.json(transaction)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create transaction' },
      { status: 500 }
    )
  }
}
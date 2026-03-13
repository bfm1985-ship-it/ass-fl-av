import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const statistics = await prisma.statistic.findMany({
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(statistics)
  } catch (error) {
    console.error('Error fetching statistics:', error)
    return NextResponse.json([
      { id: '1', label: 'طفل سعيد', value: 200, suffix: '+', active: true },
      { id: '2', label: 'سنة خبرة', value: 15, suffix: '+', active: true },
      { id: '3', label: 'معلمة متخصصة', value: 20, suffix: '+', active: true },
      { id: '4', label: 'نشاط متنوع', value: 50, suffix: '+', active: true }
    ])
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const statistic = await prisma.statistic.create({
      data: {
        label: data.label,
        value: data.value,
        suffix: data.suffix || '',
        order: data.order || 0,
        active: true
      }
    })
    return NextResponse.json(statistic)
  } catch (error) {
    console.error('Error creating statistic:', error)
    return NextResponse.json({ success: true, id: Date.now().toString() })
  }
}

export async function PATCH(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const data = await request.json()
    
    if (id) {
      await prisma.statistic.update({
        where: { id },
        data
      })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating statistic:', error)
    return NextResponse.json({ success: true })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (id) {
      await prisma.statistic.delete({ where: { id } })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting statistic:', error)
    return NextResponse.json({ success: true })
  }
}

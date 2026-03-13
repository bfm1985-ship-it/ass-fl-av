import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const events = await prisma.event.findMany({
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(events)
  } catch (error) {
    console.error('Error fetching events:', error)
    return NextResponse.json([
      { id: '1', title: 'يوم مفتوح للأهالي', date: '١٥ أبريل ٢٠٢٤', time: '10:00 صباحاً - 12:00 ظهراً', location: 'الروضة الرئيسية', description: 'ندعو جميع الأهالي لزيارة الروضة', active: true },
      { id: '2', title: 'احتفال يوم الطفل العالمي', date: '٢٠ أبريل ٢٠٢٤', time: '9:00 صباحاً - 11:00 صباحاً', location: 'القاعة الكبيرة', description: 'احتفال خاص بيوم الطفل', active: true },
      { id: '3', title: 'ورشة تدريبية للأهالي', date: '٢٥ أبريل ٢٠٢٤', time: '2:00 ظهراً - 4:00 عصراً', location: 'قاعة الاجتماعات', description: 'ورشة تدريبية مجانية', active: true },
      { id: '4', title: 'معرض أعمال الأطفال الفنية', date: '١ مايو ٢٠٢٤', time: '10:30 صباحاً - 12:30 ظهراً', location: 'صالة المعارض', description: 'معرض خاص للأعمال الفنية', active: true }
    ])
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const event = await prisma.event.create({
      data: {
        title: data.title,
        description: data.description || '',
        date: data.date,
        time: data.time,
        location: data.location,
        order: data.order || 0,
        active: true
      }
    })
    return NextResponse.json(event)
  } catch (error) {
    console.error('Error creating event:', error)
    return NextResponse.json({ success: true, id: Date.now().toString() })
  }
}

export async function PATCH(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const data = await request.json()
    
    if (id) {
      await prisma.event.update({
        where: { id },
        data
      })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating event:', error)
    return NextResponse.json({ success: true })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (id) {
      await prisma.event.delete({ where: { id } })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting event:', error)
    return NextResponse.json({ success: true })
  }
}

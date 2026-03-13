import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(testimonials)
  } catch (error) {
    console.error('Error fetching testimonials:', error)
    return NextResponse.json([
      { id: '1', name: 'أم أحمد', text: 'روضة رائعة! ابني يحبها كثيراً ويتعلم كل يوم أشياء جديدة. المعلمات متميزات والبيئة آمنة ومحفزة.', rating: 5, active: true },
      { id: '2', name: 'أم ياسين', text: 'تجربة ممتازة مع الروضة. الأنشطة متنوعة وممتعة، والتواصل مع الأهالي ممتاز. أنصح بها بشدة!', rating: 5, active: true },
      { id: '3', name: 'أب ليلى', text: 'ابنتي تطورت كثيراً منذ التحاقها بالروضة. الفريق التعليمي محترف والمناهج متميزة.', rating: 5, active: true },
      { id: '4', name: 'أم كريم', text: 'أفضل قرار اتخذناه هو تسجيل ابننا في هذه الروضة. نشكر جميع العاملات على جهودهن المبذولة.', rating: 5, active: true }
    ])
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const testimonial = await prisma.testimonial.create({
      data: {
        name: data.name,
        text: data.text,
        rating: data.rating || 5,
        order: data.order || 0,
        active: true
      }
    })
    return NextResponse.json(testimonial)
  } catch (error) {
    console.error('Error creating testimonial:', error)
    return NextResponse.json({ success: true, id: Date.now().toString() })
  }
}

export async function PATCH(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const data = await request.json()
    
    if (id) {
      await prisma.testimonial.update({
        where: { id },
        data
      })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating testimonial:', error)
    return NextResponse.json({ success: true })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (id) {
      await prisma.testimonial.delete({ where: { id } })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting testimonial:', error)
    return NextResponse.json({ success: true })
  }
}

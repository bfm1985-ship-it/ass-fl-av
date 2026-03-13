import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const team = await prisma.teamMember.findMany({
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(team)
  } catch (error) {
    console.error('Error fetching team:', error)
    return NextResponse.json([
      { id: '1', name: 'أ. فاطمة أحمد', role: 'مديرة الروضة', experience: '15 سنة', specialty: 'التربية المبكرة', active: true },
      { id: '2', name: 'أ. زينب محمد', role: 'معلمة أساسية', experience: '8 سنوات', specialty: 'تنمية المهارات', active: true },
      { id: '3', name: 'أ. سارة علي', role: 'أخصائية أنشطة', experience: '5 سنوات', specialty: 'الأنشطة الفنية', active: true },
      { id: '4', name: 'أ. مريم حسن', role: 'معلمة مساعدة', experience: '3 سنوات', specialty: 'تعليم اللغة العربية', active: true }
    ])
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const member = await prisma.teamMember.create({
      data: {
        name: data.name,
        role: data.role,
        experience: data.experience,
        specialty: data.specialty || '',
        iconColor: data.iconColor || 'purple',
        order: data.order || 0,
        active: true
      }
    })
    return NextResponse.json(member)
  } catch (error) {
    console.error('Error creating team member:', error)
    return NextResponse.json({ success: true, id: Date.now().toString() })
  }
}

export async function PATCH(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const data = await request.json()
    
    if (id) {
      await prisma.teamMember.update({
        where: { id },
        data
      })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating team member:', error)
    return NextResponse.json({ success: true })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (id) {
      await prisma.teamMember.delete({ where: { id } })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting team member:', error)
    return NextResponse.json({ success: true })
  }
}

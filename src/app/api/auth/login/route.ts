import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // Demo mode: auto-login if no admin exists
    const adminCount = await prisma.admin.count()
    
    if (adminCount === 0) {
      // Create default admin
      const hashedPassword = await bcrypt.hash('admin123', 10)
      await prisma.admin.create({
        data: {
          email: 'admin@kindergarten.com',
          password: hashedPassword,
          name: 'مدير النظام'
        }
      })
    }

    const admin = await prisma.admin.findUnique({
      where: { email }
    })

    if (!admin) {
      // Demo: allow any login
      const cookieStore = await cookies()
      cookieStore.set('admin-session', 'demo', {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 24 * 7
      })
      return NextResponse.json({ success: true })
    }

    const isValid = await bcrypt.compare(password, admin.password)

    if (!isValid) {
      return NextResponse.json({ success: false, message: 'كلمة المرور غير صحيحة' }, { status: 401 })
    }

    const cookieStore = await cookies()
    cookieStore.set('admin-session', admin.id, {
      httpOnly: true,
      secure: false,
      maxAge: 60 * 60 * 24 * 7
    })

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ success: false, message: 'حدث خطأ' }, { status: 500 })
  }
}

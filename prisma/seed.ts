import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin
  const existingAdmin = await prisma.admin.findFirst()
  
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('admin123', 10)
    await prisma.admin.create({
      data: {
        email: 'admin@kindergarten.com',
        password: hashedPassword,
        name: 'مدير النظام'
      }
    })
    console.log('✅ Admin created: admin@kindergarten.com / admin123')
  }

  // Create statistics
  const existingStats = await prisma.statistic.count()
  if (existingStats === 0) {
    await prisma.statistic.createMany({
      data: [
        { label: 'طفل سعيد', value: 200, suffix: '+', order: 1, active: true },
        { label: 'سنة خبرة', value: 15, suffix: '+', order: 2, active: true },
        { label: 'معلمة متخصصة', value: 20, suffix: '+', order: 3, active: true },
        { label: 'نشاط متنوع', value: 50, suffix: '+', order: 4, active: true }
      ]
    })
    console.log('✅ Statistics created')
  }

  // Create team members
  const existingTeam = await prisma.teamMember.count()
  if (existingTeam === 0) {
    await prisma.teamMember.createMany({
      data: [
        { name: 'أ. فاطمة أحمد', role: 'مديرة الروضة', experience: '15 سنة', specialty: 'التربية المبكرة وإدارة المؤسسات التعليمية', iconColor: 'purple', order: 1, active: true },
        { name: 'أ. زينب محمد', role: 'معلمة أساسية', experience: '8 سنوات', specialty: 'تنمية المهارات الحركية والاجتماعية', iconColor: 'blue', order: 2, active: true },
        { name: 'أ. سارة علي', role: 'أخصائية أنشطة', experience: '5 سنوات', specialty: 'الأنشطة الفنية والإبداعية', iconColor: 'pink', order: 3, active: true },
        { name: 'أ. مريم حسن', role: 'معلمة مساعدة', experience: '3 سنوات', specialty: 'تعليم اللغة العربية والأناشيد', iconColor: 'green', order: 4, active: true }
      ]
    })
    console.log('✅ Team members created')
  }

  // Create testimonials
  const existingTestimonials = await prisma.testimonial.count()
  if (existingTestimonials === 0) {
    await prisma.testimonial.createMany({
      data: [
        { name: 'أم أحمد', text: 'روضة رائعة! ابني يحبها كثيراً ويتعلم كل يوم أشياء جديدة. المعلمات متميزات والبيئة آمنة ومحفزة.', rating: 5, order: 1, active: true },
        { name: 'أم ياسين', text: 'تجربة ممتازة مع الروضة. الأنشطة متنوعة وممتعة، والتواصل مع الأهالي ممتاز. أنصح بها بشدة!', rating: 5, order: 2, active: true },
        { name: 'أب ليلى', text: 'ابنتي تطورت كثيراً منذ التحاقها بالروضة. الفريق التعليمي محترف والمناهج متميزة.', rating: 5, order: 3, active: true },
        { name: 'أم كريم', text: 'أفضل قرار اتخذناه هو تسجيل ابننا في هذه الروضة. نشكر جميع العاملات على جهودهن المبذولة.', rating: 5, order: 4, active: true }
      ]
    })
    console.log('✅ Testimonials created')
  }

  // Create events
  const existingEvents = await prisma.event.count()
  if (existingEvents === 0) {
    await prisma.event.createMany({
      data: [
        { title: 'يوم مفتوح للأهالي', description: 'ندعو جميع الأهالي لزيارة الروضة والتعرف على أنشطة أطفالهم', date: '١٥ أبريل ٢٠٢٤', time: '10:00 صباحاً - 12:00 ظهراً', location: 'الروضة الرئيسية', order: 1, active: true },
        { title: 'احتفال يوم الطفل العالمي', description: 'احتفال خاص بيوم الطفل العالمي مع الألعاب والأنشطة الترفيهية', date: '٢٠ أبريل ٢٠٢٤', time: '9:00 صباحاً - 11:00 صباحاً', location: 'القاعة الكبيرة', order: 2, active: true },
        { title: 'ورشة تدريبية للأهالي', description: 'ورشة تدريبية مجانية للأهالي حول أساليب التعامل مع الأطفال', date: '٢٥ أبريل ٢٠٢٤', time: '2:00 ظهراً - 4:00 عصراً', location: 'قاعة الاجتماعات', order: 3, active: true },
        { title: 'معرض أعمال الأطفال الفنية', description: 'معرض خاص لعرض الأعمال الفنية والإبداعية التي أنجزها أطفالنا', date: '١ مايو ٢٠٢٤', time: '10:30 صباحاً - 12:30 ظهراً', location: 'صالة المعارض', order: 4, active: true }
      ]
    })
    console.log('✅ Events created')
  }

  // Create site settings
  const existingSettings = await prisma.siteSetting.count()
  if (existingSettings === 0) {
    await prisma.siteSetting.create({
      data: {
        siteName: 'روضة الأطفال السعيدة',
        phone: '+212 6 00 00 00 00',
        email: 'info@happy-kids.com',
        address: 'شارع الزهور، حي الربيع، المدينة',
        whatsapp: '+212600000000',
        workingHours: 'الأحد - الخميس: 7:30 ص - 2:00 م'
      }
    })
    console.log('✅ Site settings created')
  }

  console.log('\n🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

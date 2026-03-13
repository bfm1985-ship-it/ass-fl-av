// Sanity Schemas for Kindergarten Website
// These schemas define the content structure for the CMS

export const schemas = {
  // Team Member Schema
  teamMember: {
    name: 'teamMember',
    title: 'عضو الفريق',
    type: 'document',
    fields: [
      { name: 'name', title: 'الاسم', type: 'string' },
      { name: 'role', title: 'المنصب', type: 'string' },
      { name: 'experience', title: 'سنوات الخبرة', type: 'string' },
      { name: 'specialty', title: 'التخصص', type: 'string' },
      { name: 'image', title: 'الصورة', type: 'image', options: { hotspot: true } },
      { name: 'order', title: 'الترتيب', type: 'number' },
    ]
  },

  // Activity Schema
  activity: {
    name: 'activity',
    title: 'النشاط',
    type: 'document',
    fields: [
      { name: 'title', title: 'العنوان', type: 'string' },
      { name: 'description', title: 'الوصف', type: 'text' },
      { name: 'color', title: 'اللون', type: 'string', 
        options: {
          list: [
            { title: 'وردي', value: 'pink' },
            { title: 'أزرق', value: 'blue' },
            { title: 'أخضر', value: 'green' },
            { title: 'بنفسجي', value: 'purple' },
            { title: 'أصفر', value: 'yellow' },
            { title: 'أحمر', value: 'red' },
          ]
        }
      },
      { name: 'icon', title: 'أيقونة SVG', type: 'text' },
      { name: 'order', title: 'الترتيب', type: 'number' },
    ]
  },

  // Event Schema
  event: {
    name: 'event',
    title: 'الفعالية',
    type: 'document',
    fields: [
      { name: 'title', title: 'العنوان', type: 'string' },
      { name: 'description', title: 'الوصف', type: 'text' },
      { name: 'date', title: 'التاريخ', type: 'string' },
      { name: 'time', title: 'الوقت', type: 'string' },
      { name: 'location', title: 'المكان', type: 'string' },
      { name: 'image', title: 'الصورة', type: 'image', options: { hotspot: true } },
      { name: 'order', title: 'الترتيب', type: 'number' },
    ]
  },

  // Gallery Image Schema
  galleryImage: {
    name: 'galleryImage',
    title: 'صورة المعرض',
    type: 'document',
    fields: [
      { name: 'title', title: 'العنوان', type: 'string' },
      { name: 'image', title: 'الصورة', type: 'image', options: { hotspot: true } },
      { name: 'order', title: 'الترتيب', type: 'number' },
    ]
  },

  // Testimonial Schema
  testimonial: {
    name: 'testimonial',
    title: 'رأي ولي الأمر',
    type: 'document',
    fields: [
      { name: 'name', title: 'اسم ولي الأمر', type: 'string' },
      { name: 'text', title: 'الرأي', type: 'text' },
      { name: 'rating', title: 'التقييم (1-5)', type: 'number', validation: (Rule: any) => Rule.min(1).max(5) },
      { name: 'order', title: 'الترتيب', type: 'number' },
    ]
  },

  // Site Settings Schema
  siteSettings: {
    name: 'siteSettings',
    title: 'إعدادات الموقع',
    type: 'document',
    fields: [
      { name: 'siteName', title: 'اسم الموقع', type: 'string' },
      { name: 'phone', title: 'رقم الهاتف', type: 'string' },
      { name: 'email', title: 'البريد الإلكتروني', type: 'string' },
      { name: 'address', title: 'العنوان', type: 'string' },
      { name: 'whatsapp', title: 'رقم واتساب', type: 'string' },
      { name: 'workingHours', title: 'ساعات العمل', type: 'string' },
      { name: 'facebook', title: 'رابط فيسبوك', type: 'url' },
      { name: 'instagram', title: 'رابط إنستغرام', type: 'url' },
      { name: 'twitter', title: 'رابط تويتر', type: 'url' },
    ]
  }
};

export default schemas;

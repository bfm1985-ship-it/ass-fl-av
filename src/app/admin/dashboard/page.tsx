'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface TeamMember {
  id: string
  name: string
  role: string
  experience: string
  specialty: string
  iconColor: string
  order: number
  active: boolean
}

interface Testimonial {
  id: string
  name: string
  text: string
  rating: number
  order: number
  active: boolean
}

interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  order: number
  active: boolean
}

interface Statistic {
  id: string
  label: string
  value: number
  suffix: string | null
  order: number
  active: boolean
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('team')
  const [team, setTeam] = useState<TeamMember[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [statistics, setStatistics] = useState<Statistic[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [teamRes, testRes, eventsRes, statsRes] = await Promise.all([
        fetch('/api/admin/team'),
        fetch('/api/admin/testimonials'),
        fetch('/api/admin/events'),
        fetch('/api/admin/statistics')
      ])

      if (teamRes.ok) setTeam(await teamRes.json())
      if (testRes.ok) setTestimonials(await testRes.json())
      if (eventsRes.ok) setEvents(await eventsRes.json())
      if (statsRes.ok) setStatistics(await statsRes.json())
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin')
  }

  const toggleActive = async (type: string, id: string, active: boolean) => {
    await fetch(`/api/admin/${type}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !active })
    })
    fetchData()
  }

  const deleteItem = async (type: string, id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا العنصر؟')) {
      await fetch(`/api/admin/${type}/${id}`, { method: 'DELETE' })
      fetchData()
    }
  }

  const tabs = [
    { id: 'team', label: 'الفريق', icon: '👥' },
    { id: 'testimonials', label: 'الآراء', icon: '⭐' },
    { id: 'events', label: 'الفعاليات', icon: '📅' },
    { id: 'statistics', label: 'الإحصائيات', icon: '📊' }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">لوحة تحكم روضة الأطفال السعيدة</h1>
          <div className="flex items-center gap-4">
            <a href="/" target="_blank" className="text-white/80 hover:text-white text-sm">
              عرض الموقع ↗
            </a>
            <button onClick={handleLogout} className="bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30 text-sm">
              تسجيل الخروج
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Team Tab */}
        {activeTab === 'team' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">أعضاء الفريق</h2>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 text-sm">
                + إضافة عضو
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">الاسم</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">المنصب</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">الخبرة</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">الحالة</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {team.map(member => (
                    <tr key={member.id} className={!member.active ? 'opacity-50' : ''}>
                      <td className="px-4 py-3">{member.name}</td>
                      <td className="px-4 py-3">{member.role}</td>
                      <td className="px-4 py-3">{member.experience}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${member.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {member.active ? 'نشط' : 'غير نشط'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => toggleActive('team', member.id, member.active)} className="text-blue-600 hover:text-blue-800 mx-1 text-sm">تفعيل/إلغاء</button>
                        <button onClick={() => deleteItem('team', member.id)} className="text-red-600 hover:text-red-800 mx-1 text-sm">حذف</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {team.length === 0 && (
                <p className="text-center text-gray-500 py-8">لا يوجد أعضاء. أضف أول عضو!</p>
              )}
            </div>
          </div>
        )}

        {/* Testimonials Tab */}
        {activeTab === 'testimonials' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">آراء أولياء الأمور</h2>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 text-sm">
                + إضافة رأي
              </button>
            </div>
            <div className="grid gap-4">
              {testimonials.map(test => (
                <div key={test.id} className={`border rounded-lg p-4 ${!test.active ? 'opacity-50' : ''}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{test.name}</h3>
                      <div className="text-yellow-500 text-sm">{'⭐'.repeat(test.rating)}</div>
                      <p className="text-gray-600 mt-2">{test.text}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => toggleActive('testimonials', test.id, test.active)} className="text-blue-600 text-sm">تفعيل</button>
                      <button onClick={() => deleteItem('testimonials', test.id)} className="text-red-600 text-sm">حذف</button>
                    </div>
                  </div>
                </div>
              ))}
              {testimonials.length === 0 && (
                <p className="text-center text-gray-500 py-8">لا يوجد آراء. أضف أول رأي!</p>
              )}
            </div>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">الفعاليات</h2>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 text-sm">
                + إضافة فعالية
              </button>
            </div>
            <div className="grid gap-4">
              {events.map(event => (
                <div key={event.id} className={`border rounded-lg p-4 ${!event.active ? 'opacity-50' : ''}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{event.title}</h3>
                      <p className="text-gray-500 text-sm">{event.date} | {event.time}</p>
                      <p className="text-gray-600 text-sm">{event.location}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => toggleActive('events', event.id, event.active)} className="text-blue-600 text-sm">تفعيل</button>
                      <button onClick={() => deleteItem('events', event.id)} className="text-red-600 text-sm">حذف</button>
                    </div>
                  </div>
                </div>
              ))}
              {events.length === 0 && (
                <p className="text-center text-gray-500 py-8">لا يوجد فعاليات. أضف أول فعالية!</p>
              )}
            </div>
          </div>
        )}

        {/* Statistics Tab */}
        {activeTab === 'statistics' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">الإحصائيات</h2>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 text-sm">
                + إضافة إحصائية
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {statistics.map(stat => (
                <div key={stat.id} className={`border rounded-lg p-4 text-center ${!stat.active ? 'opacity-50' : ''}`}>
                  <div className="text-3xl font-bold text-purple-600">{stat.value}{stat.suffix || ''}</div>
                  <div className="text-gray-600 mt-1">{stat.label}</div>
                  <div className="flex justify-center gap-2 mt-2">
                    <button onClick={() => toggleActive('statistics', stat.id, stat.active)} className="text-blue-600 text-xs">تفعيل</button>
                    <button onClick={() => deleteItem('statistics', stat.id)} className="text-red-600 text-xs">حذف</button>
                  </div>
                </div>
              ))}
              {statistics.length === 0 && (
                <p className="col-span-full text-center text-gray-500 py-8">لا يوجد إحصائيات. أضف أول إحصائية!</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

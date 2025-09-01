"use client"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function NotificationsPanel() {
  const items = [
    { id: 1, title: 'Service downtime notice', time: 'Today, 11:30 AM' },
    { id: 2, title: 'Policy update on permits', time: 'Yesterday, 5:10 PM' },
    { id: 3, title: 'Tax payment reminder', time: 'Aug 22, 2:00 PM' },
  ]

  return (
    <Card className="bg-white/80 backdrop-blur border-0 shadow-xl">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 text-sm">
          {items.map(n => (
            <li key={n.id} className="flex items-center justify-between p-3 rounded-xl bg-white shadow-sm">
              <span className="font-medium">{n.title}</span>
              <span className="text-gray-500">{n.time}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

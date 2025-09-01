"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

export default function StatusTracker() {
  // Mock status progression
  const steps = ['Submitted', 'Under Review', 'Approved']
  const progress = 66

  return (
    <Card className="bg-white/80 backdrop-blur border-0 shadow-xl">
      <CardHeader>
        <CardTitle>Application Status</CardTitle>
        <CardDescription>Track your progress</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-3 text-sm">
          {steps.map((s, i) => (
            <span key={s} className={`font-medium ${i * 50 < progress ? 'text-government-700' : 'text-gray-400'}`}>{s}</span>
          ))}
        </div>
        <Progress value={progress} />
      </CardContent>
    </Card>
  )
}

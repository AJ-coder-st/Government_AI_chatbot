"use client"
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { mockSubmissions, type Submission } from '@/lib/mock'
import { Button } from '@/components/ui/button'

export default function SubmissionsTable() {
  const [rows, setRows] = useState<Submission[]>(mockSubmissions)

  const updateStatus = (id: string, status: Submission['status']) => {
    setRows(prev => prev.map(r => r.id === id ? { ...r, status } : r))
  }

  return (
    <Card className="bg-white/80 backdrop-blur border-0 shadow-xl">
      <CardHeader>
        <CardTitle>Citizen Submissions</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600">
              <th className="py-3 pr-4">ID</th>
              <th className="py-3 pr-4">Citizen</th>
              <th className="py-3 pr-4">Aadhaar</th>
              <th className="py-3 pr-4">Service</th>
              <th className="py-3 pr-4">Submitted</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 pr-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className="border-t">
                <td className="py-3 pr-4 font-mono">{r.id}</td>
                <td className="py-3 pr-4">{r.citizenName}</td>
                <td className="py-3 pr-4">{r.aadhaar}</td>
                <td className="py-3 pr-4">{r.service}</td>
                <td className="py-3 pr-4 text-gray-500">{r.submittedAt}</td>
                <td className="py-3 pr-4">
                  <span className={`px-2 py-1 rounded-lg text-xs font-medium ${r.status === 'Approved' ? 'bg-green-100 text-green-700' : r.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-800'}`}>
                    {r.status}
                  </span>
                </td>
                <td className="py-3 pr-4 space-x-2">
                  <Button size="sm" className="rounded-lg" variant="outline" onClick={() => updateStatus(r.id, 'Approved')}>Approve</Button>
                  <Button size="sm" className="rounded-lg" variant="destructive" onClick={() => updateStatus(r.id, 'Rejected')}>Reject</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}

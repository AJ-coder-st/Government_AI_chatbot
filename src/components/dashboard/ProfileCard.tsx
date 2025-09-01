"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export default function ProfileCard() {
  return (
    <Card className="bg-white/80 backdrop-blur border-0 shadow-xl">
      <CardHeader>
        <CardTitle>Your Profile</CardTitle>
        <CardDescription>Aadhaar linked details (mock)</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-500">Name</p>
          <p className="font-medium">Ravi Kumar</p>
        </div>
        <div>
          <p className="text-gray-500">Aadhaar</p>
          <p className="font-medium">XXXX-XXXX-1234</p>
        </div>
        <div>
          <p className="text-gray-500">Email</p>
          <p className="font-medium">ravi@example.com</p>
        </div>
        <div>
          <p className="text-gray-500">Phone</p>
          <p className="font-medium">+91 98765 43210</p>
        </div>
        <div>
          <p className="text-gray-500">Verification</p>
          <p className="font-medium text-green-600">Verified</p>
        </div>
      </CardContent>
    </Card>
  )
}

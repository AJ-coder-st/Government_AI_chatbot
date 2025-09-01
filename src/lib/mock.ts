export type Submission = {
  id: string
  citizenName: string
  aadhaar: string
  service: string
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected'
  submittedAt: string
}

export const mockUser = {
  name: 'Ravi Kumar',
  aadhaar: 'XXXX-XXXX-1234',
  email: 'ravi@example.com',
  phone: '+91 98765 43210',
  verified: true,
}

export const mockSubmissions: Submission[] = [
  { id: 'SUB-1001', citizenName: 'Ravi Kumar', aadhaar: 'XXXX-XXXX-1234', service: 'Birth Certificate', status: 'Under Review', submittedAt: '2025-08-20 10:21' },
  { id: 'SUB-1002', citizenName: 'Asha Devi', aadhaar: 'XXXX-XXXX-5678', service: 'Licenses', status: 'Submitted', submittedAt: '2025-08-21 14:55' },
  { id: 'SUB-1003', citizenName: 'Mohit Sharma', aadhaar: 'XXXX-XXXX-2468', service: 'Permits', status: 'Approved', submittedAt: '2025-08-18 09:10' },
  { id: 'SUB-1004', citizenName: 'Priya Singh', aadhaar: 'XXXX-XXXX-1357', service: 'Payments', status: 'Submitted', submittedAt: '2025-08-22 16:42' },
]

export const mockAnalytics = {
  servicesRequested: [
    { name: 'Birth', value: 120 },
    { name: 'Licenses', value: 200 },
    { name: 'Permits', value: 140 },
    { name: 'Payments', value: 260 },
    { name: 'Tracking', value: 300 },
  ],
  approvals: [
    { name: 'Approved', value: 68 },
    { name: 'Rejected', value: 12 },
    { name: 'Pending', value: 20 },
  ],
}

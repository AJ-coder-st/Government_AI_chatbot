export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-government-600 rounded-lg mr-3" />
              <div>
                <h3 className="text-xl font-semibold">GovPortal</h3>
                <p className="text-gray-400">Government Service Platform</p>
              </div>
            </div>
            <p className="text-gray-400 max-w-md">
              Streamlining government services through digital innovation and AI-powered assistance.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/services" className="hover:text-white">Services</a></li>
              <li><a href="/dashboard" className="hover:text-white">Dashboard</a></li>
              <li><a href="/login" className="hover:text-white">Login</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>1-800-GOV-HELP</li>
              <li>support@govportal.gov</li>
              <li>New Delhi, India</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Government Service Portal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

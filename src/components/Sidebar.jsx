import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FileText, 
  Package, 
  FileSpreadsheet, 
  BarChart3,
  Ship
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Get Quotes', href: '/quotes', icon: FileText },
  { name: 'Shipments', href: '/shipments', icon: Package },
  { name: 'Documents', href: '/documents', icon: FileSpreadsheet },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <div className="w-64 bg-navy text-white flex flex-col">
      <div className="p-6 border-b border-navy-light">
        <div className="flex items-center space-x-3">
          <Ship className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-lg font-bold">FreightSync</h1>
            <p className="text-xs text-gray-400">Global Shipping Command</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-navy-light">
        <div className="text-sm">
          <p className="text-gray-400">Demo Company</p>
          <p className="text-primary font-medium">Pro Plan</p>
        </div>
      </div>
    </div>
  )
}
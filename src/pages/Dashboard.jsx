import React from 'react'
import { useApp } from '../context/AppContext'
import WorldMap from '../components/WorldMap'
import StatCard from '../components/StatCard'
import DataTable from '../components/DataTable'
import { Package, TrendingUp, Clock, DollarSign } from 'lucide-react'
import { format } from 'date-fns'

export default function Dashboard() {
  const { state } = useApp()
  const { shipments, quotes } = state

  const recentShipments = shipments.slice(-5)
  const totalShipments = shipments.length
  const activeShipments = shipments.filter(s => s.status === 'In Transit').length
  const avgQuotePrice = quotes.reduce((sum, q) => sum + q.price, 0) / quotes.length

  const shipmentColumns = [
    {
      header: 'Tracking #',
      accessor: 'trackingNumber'
    },
    {
      header: 'Route',
      render: (row) => `${row.originCountry} → ${row.destinationCountry}`
    },
    {
      header: 'Status',
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.status === 'Delivered' ? 'bg-green-100 text-green-800' :
          row.status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {row.status}
        </span>
      )
    },
    {
      header: 'Updated',
      render: (row) => format(new Date(row.updatedAt), 'MMM dd, yyyy')
    }
  ]

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary">Real-time tracking for your worldwide shipments</p>
        </div>
        <div className="text-sm text-text-secondary">
          Last updated: {format(new Date(), 'MMM dd, yyyy HH:mm')}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Shipments"
          value={totalShipments}
          change="+12% this month"
          icon={Package}
          trend="up"
        />
        <StatCard
          title="Active Routes"
          value={activeShipments}
          change="+3 new today"
          icon={TrendingUp}
          trend="up"
        />
        <StatCard
          title="Avg Quote Price"
          value={`$${Math.round(avgQuotePrice).toLocaleString()}`}
          change="-5% vs last month"
          icon={DollarSign}
          trend="down"
        />
        <StatCard
          title="On Time Delivery"
          value="94.2%"
          change="+2.1% improvement"
          icon={Clock}
          trend="up"
        />
      </div>

      {/* World Map */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-text-primary mb-4">
          Real-time tracking for your worldwide shipments
        </h2>
        <WorldMap shipments={shipments} />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-semibold text-text-primary mb-4">Recent Shipments</h2>
          <DataTable
            columns={shipmentColumns}
            data={recentShipments}
            variant="shipments"
          />
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Performance Metrics</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Cost Efficiency</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <span className="text-sm font-medium">85%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Transit Time</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
                <span className="text-sm font-medium">92%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Documentation</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                </div>
                <span className="text-sm font-medium">78%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Customer Satisfaction</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                </div>
                <span className="text-sm font-medium">94%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
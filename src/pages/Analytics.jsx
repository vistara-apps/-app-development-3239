import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, DollarSign, Clock, Globe, Calendar } from 'lucide-react'

export default function Analytics() {
  const { state } = useApp()
  const { shipments, quotes } = state
  const [timeRange, setTimeRange] = useState('month')

  // Mock analytics data
  const shippingVolumeData = [
    { month: 'Jan', shipments: 45, cost: 125000 },
    { month: 'Feb', shipments: 52, cost: 142000 },
    { month: 'Mar', shipments: 38, cost: 98000 },
    { month: 'Apr', shipments: 67, cost: 178000 },
    { month: 'May', shipments: 74, cost: 195000 },
    { month: 'Jun', shipments: 89, cost: 234000 },
  ]

  const routeDistributionData = [
    { name: 'Asia-Pacific', value: 35, color: '#3B82F6' },
    { name: 'Europe', value: 28, color: '#10B981' },
    { name: 'North America', value: 20, color: '#F59E0B' },
    { name: 'South America', value: 12, color: '#EF4444' },
    { name: 'Africa', value: 5, color: '#8B5CF6' },
  ]

  const carrierPerformanceData = [
    { carrier: 'Global Express', onTime: 94, avgCost: 1250, volume: 45 },
    { carrier: 'Ocean Freight Pro', onTime: 89, avgCost: 1180, volume: 38 },
    { carrier: 'Swift Logistics', onTime: 96, avgCost: 1320, volume: 32 },
    { carrier: 'Cargo Masters', onTime: 87, avgCost: 1100, volume: 28 },
    { carrier: 'World Shipping', onTime: 91, avgCost: 1200, volume: 25 },
  ]

  const costSavingsData = [
    { month: 'Jan', potential: 15000, actual: 8000 },
    { month: 'Feb', potential: 18000, actual: 12000 },
    { month: 'Mar', potential: 12000, actual: 7000 },
    { month: 'Apr', potential: 22000, actual: 16000 },
    { month: 'May', potential: 25000, actual: 19000 },
    { month: 'Jun', potential: 28000, actual: 22000 },
  ]

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Analytics</h1>
          <p className="text-text-secondary">AI-powered insights for your shipping operations</p>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-gray-400" />
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-1 border border-border rounded-md text-sm"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Total Shipping Cost</p>
              <p className="text-2xl font-bold text-text-primary">$234,567</p>
              <p className="text-sm text-green-600 mt-1">↗ +12% vs last month</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Cost Savings</p>
              <p className="text-2xl font-bold text-text-primary">$22,000</p>
              <p className="text-sm text-green-600 mt-1">↗ +38% vs last month</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Avg Transit Time</p>
              <p className="text-2xl font-bold text-text-primary">14.2 days</p>
              <p className="text-sm text-green-600 mt-1">↗ -1.2 days improvement</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Active Routes</p>
              <p className="text-2xl font-bold text-text-primary">47</p>
              <p className="text-sm text-blue-600 mt-1">↗ +5 new routes</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <Globe className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Shipping Volume & Cost Trend */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Shipping Volume & Cost Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={shippingVolumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="shipments" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Route Distribution */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Route Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={routeDistributionData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {routeDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Cost Savings Analysis */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Cost Savings Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={costSavingsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="potential" 
                stroke="#F59E0B" 
                strokeWidth={2}
                name="Potential Savings"
                strokeDasharray="5 5"
              />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#10B981" 
                strokeWidth={2}
                name="Actual Savings"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Carrier Performance */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Carrier Performance</h3>
          <div className="space-y-4">
            {carrierPerformanceData.map((carrier, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-text-primary">{carrier.carrier}</p>
                  <p className="text-sm text-text-secondary">
                    ${carrier.avgCost.toLocaleString()} avg • {carrier.volume} shipments
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-text-primary">{carrier.onTime}%</p>
                  <p className="text-xs text-text-secondary">On-time delivery</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">AI-Powered Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-medium text-blue-900 mb-2">Route Optimization</h4>
            <p className="text-sm text-blue-800">
              Consider consolidating Asia-Pacific shipments to reduce costs by an estimated 15%.
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
            <h4 className="font-medium text-green-900 mb-2">Carrier Recommendation</h4>
            <p className="text-sm text-green-800">
              Swift Logistics shows best on-time performance for European routes.
            </p>
          </div>
          <div className="p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
            <h4 className="font-medium text-amber-900 mb-2">Seasonal Trend</h4>
            <p className="text-sm text-amber-800">
              Shipping volume typically increases 23% in Q4. Plan capacity accordingly.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
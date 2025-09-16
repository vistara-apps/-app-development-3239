import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import DataTable from '../components/DataTable'
import { Search, Plus, Filter } from 'lucide-react'

export default function Quotes() {
  const { state, dispatch } = useApp()
  const { quotes } = state
  const [showNewQuoteForm, setShowNewQuoteForm] = useState(false)
  const [newQuote, setNewQuote] = useState({
    originCountry: '',
    destinationCountry: '',
    cargoType: '',
    weight: '',
    dimensions: ''
  })

  const quoteColumns = [
    {
      header: 'Forwarder',
      accessor: 'forwarderName'
    },
    {
      header: 'Price',
      render: (row) => `$${row.price.toLocaleString()}`
    },
    {
      header: 'Transit Time',
      accessor: 'transitTime'
    },
    {
      header: 'Valid Until',
      render: (row) => new Date(row.validUntil).toLocaleDateString()
    },
    {
      header: 'Actions',
      render: (row) => (
        <button className="btn-primary text-xs px-3 py-1">
          Accept Quote
        </button>
      )
    }
  ]

  const handleNewQuoteSubmit = (e) => {
    e.preventDefault()
    
    // Simulate generating quotes from multiple forwarders
    const mockQuotes = [
      {
        quoteId: Date.now() + '1',
        shipmentId: Date.now().toString(),
        forwarderId: '1',
        price: Math.floor(Math.random() * 1000) + 800,
        transitTime: `${Math.floor(Math.random() * 10) + 10} days`,
        validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        forwarderName: 'Global Express'
      },
      {
        quoteId: Date.now() + '2',
        shipmentId: Date.now().toString(),
        forwarderId: '2',
        price: Math.floor(Math.random() * 1000) + 800,
        transitTime: `${Math.floor(Math.random() * 10) + 10} days`,
        validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        forwarderName: 'Ocean Freight Pro'
      },
      {
        quoteId: Date.now() + '3',
        shipmentId: Date.now().toString(),
        forwarderId: '3',
        price: Math.floor(Math.random() * 1000) + 800,
        transitTime: `${Math.floor(Math.random() * 10) + 10} days`,
        validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        forwarderName: 'Swift Logistics'
      }
    ]

    mockQuotes.forEach(quote => {
      dispatch({ type: 'ADD_QUOTE', payload: quote })
    })

    setShowNewQuoteForm(false)
    setNewQuote({
      originCountry: '',
      destinationCountry: '',
      cargoType: '',
      weight: '',
      dimensions: ''
    })
  }

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Freight Quotes</h1>
          <p className="text-text-secondary">Compare quotes from verified freight forwarders</p>
        </div>
        <button
          onClick={() => setShowNewQuoteForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Get New Quote</span>
        </button>
      </div>

      {/* Search and Filter Bar */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search quotes..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <button className="btn-secondary flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* New Quote Form Modal */}
      {showNewQuoteForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-lg font-semibold mb-4">Get New Quote</h2>
            <form onSubmit={handleNewQuoteSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Origin Country
                </label>
                <input
                  type="text"
                  required
                  value={newQuote.originCountry}
                  onChange={(e) => setNewQuote({ ...newQuote, originCountry: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Destination Country
                </label>
                <input
                  type="text"
                  required
                  value={newQuote.destinationCountry}
                  onChange={(e) => setNewQuote({ ...newQuote, destinationCountry: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cargo Type
                </label>
                <select
                  required
                  value={newQuote.cargoType}
                  onChange={(e) => setNewQuote({ ...newQuote, cargoType: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select cargo type</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Textiles">Textiles</option>
                  <option value="Machinery">Machinery</option>
                  <option value="Food & Beverages">Food & Beverages</option>
                  <option value="Chemicals">Chemicals</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    required
                    value={newQuote.weight}
                    onChange={(e) => setNewQuote({ ...newQuote, weight: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Dimensions
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="L x W x H"
                    value={newQuote.dimensions}
                    onChange={(e) => setNewQuote({ ...newQuote, dimensions: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="btn-primary flex-1"
                >
                  Get Quotes
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewQuoteForm(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quotes Table */}
      <div>
        <h2 className="text-lg font-semibold text-text-primary mb-4">Available Quotes</h2>
        <DataTable
          columns={quoteColumns}
          data={quotes}
          variant="quotes"
        />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-4">
          <h3 className="font-medium text-text-primary">Best Price</h3>
          <p className="text-2xl font-bold text-green-600">
            ${Math.min(...quotes.map(q => q.price)).toLocaleString()}
          </p>
          <p className="text-sm text-text-secondary">Ocean Freight Pro</p>
        </div>
        <div className="card p-4">
          <h3 className="font-medium text-text-primary">Fastest Transit</h3>
          <p className="text-2xl font-bold text-blue-600">12 days</p>
          <p className="text-sm text-text-secondary">Swift Logistics</p>
        </div>
        <div className="card p-4">
          <h3 className="font-medium text-text-primary">Average Quote</h3>
          <p className="text-2xl font-bold text-text-primary">
            ${Math.round(quotes.reduce((sum, q) => sum + q.price, 0) / quotes.length).toLocaleString()}
          </p>
          <p className="text-sm text-text-secondary">Across all forwarders</p>
        </div>
      </div>
    </div>
  )
}
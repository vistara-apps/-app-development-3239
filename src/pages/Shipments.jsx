import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import DataTable from '../components/DataTable'
import { Search, Filter, Eye, Package, MapPin, Clock } from 'lucide-react'
import { format } from 'date-fns'

export default function Shipments() {
  const { state } = useApp()
  const { shipments, trackingEvents } = state
  const [selectedShipment, setSelectedShipment] = useState(null)

  const shipmentColumns = [
    {
      header: 'Tracking Number',
      accessor: 'trackingNumber',
      render: (row) => (
        <div className="font-medium text-primary">{row.trackingNumber}</div>
      )
    },
    {
      header: 'Route',
      render: (row) => (
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4 text-gray-400" />
          <span>{row.originCountry} → {row.destinationCountry}</span>
        </div>
      )
    },
    {
      header: 'Cargo',
      render: (row) => (
        <div>
          <div className="font-medium">{row.cargoType}</div>
          <div className="text-sm text-text-secondary">{row.weight}kg • {row.dimensions}</div>
        </div>
      )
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
      header: 'Last Updated',
      render: (row) => (
        <div className="flex items-center space-x-2">
          <Clock className="h-4 w-4 text-gray-400" />
          <span>{format(new Date(row.updatedAt), 'MMM dd, yyyy')}</span>
        </div>
      )
    },
    {
      header: 'Actions',
      render: (row) => (
        <button
          onClick={() => setSelectedShipment(row)}
          className="flex items-center space-x-1 text-primary hover:text-primary/80"
        >
          <Eye className="h-4 w-4" />
          <span className="text-sm">View</span>
        </button>
      )
    }
  ]

  const getShipmentEvents = (shipmentId) => {
    return trackingEvents.filter(event => event.shipmentId === shipmentId)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  }

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Shipments</h1>
          <p className="text-text-secondary">Track and manage all your shipments</p>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by tracking number, route, or cargo type..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <button className="btn-secondary flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Status Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total</p>
              <p className="text-xl font-bold">{shipments.length}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Pending</p>
              <p className="text-xl font-bold">
                {shipments.filter(s => s.status === 'Pending').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <MapPin className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">In Transit</p>
              <p className="text-xl font-bold">
                {shipments.filter(s => s.status === 'In Transit').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Package className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Delivered</p>
              <p className="text-xl font-bold">
                {shipments.filter(s => s.status === 'Delivered').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Shipments Table */}
      <div>
        <DataTable
          columns={shipmentColumns}
          data={shipments}
          variant="shipments"
        />
      </div>

      {/* Shipment Detail Modal */}
      {selectedShipment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-semibold">Shipment Details</h2>
                  <p className="text-text-secondary">{selectedShipment.trackingNumber}</p>
                </div>
                <button
                  onClick={() => setSelectedShipment(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Shipment Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium text-text-primary mb-2">Route</h3>
                  <p className="text-text-secondary">
                    {selectedShipment.originCountry} → {selectedShipment.destinationCountry}
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-text-primary mb-2">Status</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    selectedShipment.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                    selectedShipment.status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {selectedShipment.status}
                  </span>
                </div>
                <div>
                  <h3 className="font-medium text-text-primary mb-2">Cargo Type</h3>
                  <p className="text-text-secondary">{selectedShipment.cargoType}</p>
                </div>
                <div>
                  <h3 className="font-medium text-text-primary mb-2">Weight & Dimensions</h3>
                  <p className="text-text-secondary">
                    {selectedShipment.weight}kg • {selectedShipment.dimensions}
                  </p>
                </div>
              </div>

              {/* Tracking Timeline */}
              <div>
                <h3 className="font-medium text-text-primary mb-4">Tracking Timeline</h3>
                <div className="space-y-4">
                  {getShipmentEvents(selectedShipment.shipmentId).map((event, index) => (
                    <div key={event.eventId} className="flex items-start space-x-3">
                      <div className={`w-3 h-3 rounded-full mt-1 ${
                        index === 0 ? 'bg-primary' : 'bg-gray-300'
                      }`}></div>
                      <div className="flex-1">
                        <p className="font-medium text-text-primary">{event.description}</p>
                        <p className="text-sm text-text-secondary">{event.location}</p>
                        <p className="text-xs text-text-secondary">
                          {format(new Date(event.timestamp), 'MMM dd, yyyy HH:mm')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
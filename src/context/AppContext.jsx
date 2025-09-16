import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: '1',
    email: 'demo@freightsync.com',
    companyName: 'Demo Company',
    subscriptionTier: 'Pro'
  },
  shipments: [
    {
      shipmentId: '1',
      userId: '1',
      originCountry: 'USA',
      destinationCountry: 'Germany',
      cargoType: 'Electronics',
      weight: 500,
      dimensions: '2x1x1m',
      status: 'In Transit',
      trackingNumber: 'FS-2024-001',
      createdAt: '2024-01-15',
      updatedAt: '2024-01-20'
    },
    {
      shipmentId: '2',
      userId: '1',
      originCountry: 'China',
      destinationCountry: 'USA',
      cargoType: 'Textiles',
      weight: 1200,
      dimensions: '3x2x1.5m',
      status: 'Delivered',
      trackingNumber: 'FS-2024-002',
      createdAt: '2024-01-10',
      updatedAt: '2024-01-18'
    },
    {
      shipmentId: '3',
      userId: '1',
      originCountry: 'UK',
      destinationCountry: 'Japan',
      cargoType: 'Machinery',
      weight: 2500,
      dimensions: '4x3x2m',
      status: 'Pending',
      trackingNumber: 'FS-2024-003',
      createdAt: '2024-01-22',
      updatedAt: '2024-01-22'
    }
  ],
  quotes: [
    {
      quoteId: '1',
      shipmentId: '1',
      forwarderId: '1',
      price: 1250,
      transitTime: '15 days',
      validUntil: '2024-02-15',
      forwarderName: 'Global Express'
    },
    {
      quoteId: '2',
      shipmentId: '1',
      forwarderId: '2',
      price: 1180,
      transitTime: '18 days',
      validUntil: '2024-02-15',
      forwarderName: 'Ocean Freight Pro'
    },
    {
      quoteId: '3',
      shipmentId: '1',
      forwarderId: '3',
      price: 1320,
      transitTime: '12 days',
      validUntil: '2024-02-15',
      forwarderName: 'Swift Logistics'
    }
  ],
  trackingEvents: [
    {
      eventId: '1',
      shipmentId: '1',
      timestamp: '2024-01-20T10:30:00Z',
      location: 'Hamburg, Germany',
      description: 'Package arrived at destination port'
    },
    {
      eventId: '2',
      shipmentId: '1',
      timestamp: '2024-01-18T14:15:00Z',
      location: 'Atlantic Ocean',
      description: 'In transit to destination'
    },
    {
      eventId: '3',
      shipmentId: '1',
      timestamp: '2024-01-15T09:00:00Z',
      location: 'New York, USA',
      description: 'Package departed origin port'
    }
  ],
  documents: [
    {
      documentId: '1',
      shipmentId: '1',
      documentType: 'Bill of Lading',
      fileName: 'BOL_FS-2024-001.pdf',
      storageUrl: '#'
    },
    {
      documentId: '2',
      shipmentId: '1',
      documentType: 'Commercial Invoice',
      fileName: 'Invoice_FS-2024-001.pdf',
      storageUrl: '#'
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_SHIPMENT':
      return {
        ...state,
        shipments: [...state.shipments, action.payload]
      }
    case 'UPDATE_SHIPMENT':
      return {
        ...state,
        shipments: state.shipments.map(shipment =>
          shipment.shipmentId === action.payload.shipmentId
            ? { ...shipment, ...action.payload }
            : shipment
        )
      }
    case 'ADD_QUOTE':
      return {
        ...state,
        quotes: [...state.quotes, action.payload]
      }
    case 'ADD_DOCUMENT':
      return {
        ...state,
        documents: [...state.documents, action.payload]
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
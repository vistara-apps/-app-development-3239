import React from 'react'

export default function WorldMap({ shipments = [] }) {
  return (
    <div className="relative w-full h-96 bg-gradient-to-b from-blue-950 to-blue-900 rounded-lg overflow-hidden">
      {/* World Map SVG */}
      <svg
        viewBox="0 0 1000 500"
        className="absolute inset-0 w-full h-full"
        style={{ filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.3))' }}
      >
        {/* Simplified world map paths */}
        <g fill="rgba(59, 130, 246, 0.6)" stroke="rgba(59, 130, 246, 0.8)" strokeWidth="1">
          {/* North America */}
          <path d="M 100 150 L 250 120 L 280 180 L 220 220 L 180 200 L 120 180 Z" />
          {/* South America */}
          <path d="M 200 250 L 240 240 L 260 300 L 240 380 L 210 350 L 190 300 Z" />
          {/* Europe */}
          <path d="M 450 120 L 520 110 L 540 150 L 500 160 L 470 140 Z" />
          {/* Africa */}
          <path d="M 480 180 L 520 170 L 540 220 L 520 300 L 490 280 L 470 220 Z" />
          {/* Asia */}
          <path d="M 550 100 L 750 80 L 800 140 L 770 180 L 720 160 L 600 150 L 560 130 Z" />
          {/* Australia */}
          <path d="M 700 300 L 780 290 L 790 320 L 760 330 L 720 320 Z" />
        </g>
        
        {/* Shipping routes */}
        <g stroke="rgba(34, 197, 94, 0.8)" strokeWidth="2" fill="none" strokeDasharray="5,5">
          <path d="M 200 160 Q 400 100 600 140" />
          <path d="M 220 180 Q 350 200 500 180" />
          <path d="M 600 150 Q 650 200 750 300" />
        </g>
        
        {/* Active shipment markers */}
        <g>
          <circle cx="200" cy="160" r="6" fill="#22c55e" className="animate-pulse" />
          <circle cx="500" cy="140" r="6" fill="#22c55e" className="animate-pulse" />
          <circle cx="750" cy="300" r="6" fill="#22c55e" className="animate-pulse" />
          <circle cx="600" cy="150" r="6" fill="#f59e0b" className="animate-pulse" />
        </g>
      </svg>
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-black/20 backdrop-blur-sm rounded-lg p-3">
        <div className="flex items-center space-x-4 text-sm text-white">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span>Active Routes</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse"></div>
            <span>Pending</span>
          </div>
        </div>
      </div>
      
      {/* Stats overlay */}
      <div className="absolute top-4 right-4 bg-black/20 backdrop-blur-sm rounded-lg p-4">
        <div className="text-white text-sm">
          <div className="flex justify-between space-x-4">
            <span>Active Shipments:</span>
            <span className="font-bold text-green-400">{shipments.filter(s => s.status === 'In Transit').length}</span>
          </div>
          <div className="flex justify-between space-x-4">
            <span>Total Volume:</span>
            <span className="font-bold text-blue-400">{shipments.reduce((sum, s) => sum + s.weight, 0)}kg</span>
          </div>
        </div>
      </div>
    </div>
  )
}
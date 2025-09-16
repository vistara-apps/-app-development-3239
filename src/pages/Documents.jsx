import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { FileText, Upload, Download, Eye, Plus } from 'lucide-react'
import { format } from 'date-fns'

export default function Documents() {
  const { state, dispatch } = useApp()
  const { documents, shipments } = state
  const [selectedShipment, setSelectedShipment] = useState('')
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [newDocument, setNewDocument] = useState({
    documentType: '',
    fileName: '',
    shipmentId: ''
  })

  const documentTypes = [
    'Bill of Lading',
    'Commercial Invoice',
    'Packing List',
    'Certificate of Origin',
    'Insurance Certificate',
    'Customs Declaration',
    'Export License',
    'Import Permit'
  ]

  const handleUploadDocument = (e) => {
    e.preventDefault()
    
    const document = {
      documentId: Date.now().toString(),
      shipmentId: newDocument.shipmentId,
      documentType: newDocument.documentType,
      fileName: newDocument.fileName,
      storageUrl: '#',
      uploadedAt: new Date().toISOString()
    }

    dispatch({ type: 'ADD_DOCUMENT', payload: document })
    setShowUploadModal(false)
    setNewDocument({ documentType: '', fileName: '', shipmentId: '' })
  }

  const filteredDocuments = selectedShipment
    ? documents.filter(doc => doc.shipmentId === selectedShipment)
    : documents

  const getShipmentInfo = (shipmentId) => {
    return shipments.find(s => s.shipmentId === shipmentId)
  }

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Documents</h1>
          <p className="text-text-secondary">Manage all shipping documentation</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Filter by Shipment */}
      <div className="card p-4">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-text-primary">Filter by Shipment:</label>
          <select
            value={selectedShipment}
            onChange={(e) => setSelectedShipment(e.target.value)}
            className="px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">All Shipments</option>
            {shipments.map(shipment => (
              <option key={shipment.shipmentId} value={shipment.shipmentId}>
                {shipment.trackingNumber} - {shipment.originCountry} → {shipment.destinationCountry}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Document Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total Documents</p>
              <p className="text-xl font-bold">{filteredDocuments.length}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <FileText className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Bills of Lading</p>
              <p className="text-xl font-bold">
                {filteredDocuments.filter(d => d.documentType === 'Bill of Lading').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <FileText className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Invoices</p>
              <p className="text-xl font-bold">
                {filteredDocuments.filter(d => d.documentType === 'Commercial Invoice').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <FileText className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Certificates</p>
              <p className="text-xl font-bold">
                {filteredDocuments.filter(d => d.documentType.includes('Certificate')).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Documents List */}
      <div className="card">
        <div className="p-4 border-b border-border">
          <h2 className="font-semibold text-text-primary">Document Library</h2>
        </div>
        <div className="divide-y divide-border">
          {filteredDocuments.map((document) => {
            const shipment = getShipmentInfo(document.shipmentId)
            return (
              <div key={document.documentId} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <FileText className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-text-primary">{document.documentType}</h3>
                      <p className="text-sm text-text-secondary">{document.fileName}</p>
                      {shipment && (
                        <p className="text-xs text-text-secondary">
                          {shipment.trackingNumber} • {shipment.originCountry} → {shipment.destinationCountry}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-primary">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-primary">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Upload Document Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-lg font-semibold mb-4">Upload Document</h2>
            <form onSubmit={handleUploadDocument} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Shipment
                </label>
                <select
                  required
                  value={newDocument.shipmentId}
                  onChange={(e) => setNewDocument({ ...newDocument, shipmentId: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select shipment</option>
                  {shipments.map(shipment => (
                    <option key={shipment.shipmentId} value={shipment.shipmentId}>
                      {shipment.trackingNumber} - {shipment.originCountry} → {shipment.destinationCountry}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Document Type
                </label>
                <select
                  required
                  value={newDocument.documentType}
                  onChange={(e) => setNewDocument({ ...newDocument, documentType: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select document type</option>
                  {documentTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  File Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter file name"
                  value={newDocument.fileName}
                  onChange={(e) => setNewDocument({ ...newDocument, fileName: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Upload File
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-400">PDF, DOC, DOCX up to 10MB</p>
                </div>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="btn-primary flex-1"
                >
                  Upload Document
                </button>
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
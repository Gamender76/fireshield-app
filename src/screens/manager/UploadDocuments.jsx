import { useState } from 'react'
import { facilityDocuments } from '../../data/mockData'

export default function UploadDocuments({ onClose }) {
  const [docs, setDocs] = useState(facilityDocuments.map(d => ({ ...d, uploading: false, uploaded: !!d.uploadDate })))
  const [preview, setPreview] = useState(null)

  const handleUpload = (id) => {
    setDocs(ds => ds.map(d => d.id === id ? { ...d, uploading: true } : d))
    setTimeout(() => {
      setDocs(ds => ds.map(d => d.id === id ? { ...d, uploading: false, uploaded: true, uploadDate: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }), size:'1.2 MB', uploadedBy:'Rajesh Kumar' } : d))
    }, 2000)
  }

  const statusColor = { VALID:'text-green-600 bg-green-50', EXPIRED:'text-red-600 bg-red-50', MISSING:'text-gray-500 bg-gray-100', PENDING:'text-amber-600 bg-amber-50' }

  return (
    <div className="fixed inset-0 z-[300] flex flex-col bg-bg" style={{ maxWidth:393, margin:'0 auto' }}>
      <div className="bg-blue-700 px-5 pt-14 pb-5 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg btn-touch">‹</button>
          <div>
            <p className="text-white font-black text-base">Document Repository</p>
            <p className="text-blue-200 text-[10px]">Phoenix Mall, Bengaluru</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3 text-[10px]">
          <span className="text-green-300 font-bold">✓ {docs.filter(d => d.uploaded).length} Uploaded</span>
          <span className="text-red-300 font-bold">✗ {docs.filter(d => !d.uploaded).length} Missing</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-6 flex flex-col gap-3 screen-enter">
        {docs.map(doc => (
          <div key={doc.id} className="bg-white rounded-2xl p-4 shadow-card border border-border">
            <div className="flex items-start gap-3">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${doc.uploaded ? 'bg-blue-50' : 'bg-gray-100'}`}>
                {doc.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-gray-900 leading-tight">{doc.name}</p>
                  {doc.required && <span className="text-[8px] text-red-500 font-bold flex-shrink-0">Required</span>}
                </div>
                <p className="text-[10px] text-muted mt-0.5">{doc.description}</p>
                {doc.uploaded && (
                  <div className="mt-1.5 flex items-center gap-2 flex-wrap">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${statusColor[doc.status]}`}>{doc.status}</span>
                    <span className="text-[9px] text-muted">{doc.uploadDate}</span>
                    {doc.expiryDate && <span className="text-[9px] text-muted">Exp: {doc.expiryDate}</span>}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3">
              {doc.uploaded ? (
                <>
                  <button onClick={() => setPreview(doc)}
                    className="flex-1 h-8 bg-blue-50 text-blue-600 text-[11px] font-bold rounded-xl btn-touch">
                    👁 Preview
                  </button>
                  <button className="flex-1 h-8 bg-gray-50 text-gray-600 text-[11px] font-bold rounded-xl btn-touch">
                    ↓ Download
                  </button>
                  <button onClick={() => handleUpload(doc.id)}
                    className="h-8 px-3 bg-amber-50 text-amber-600 text-[11px] font-bold rounded-xl btn-touch">
                    ↺ Replace
                  </button>
                </>
              ) : (
                <button onClick={() => handleUpload(doc.id)} disabled={doc.uploading}
                  className="flex-1 h-9 bg-blue-600 text-white text-[11px] font-bold rounded-xl btn-touch disabled:opacity-60 flex items-center justify-center gap-2">
                  {doc.uploading ? (
                    <>
                      <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Uploading...
                    </>
                  ) : '↑ Upload Document'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {preview && (
        <div className="fixed inset-0 z-[400] bg-black/80 flex flex-col" style={{ maxWidth:393, margin:'0 auto' }}>
          <div className="bg-gray-900 px-4 py-3 flex items-center gap-3 flex-shrink-0">
            <button onClick={() => setPreview(null)} className="text-white btn-touch">✕</button>
            <p className="text-white font-bold text-sm flex-1 truncate">{preview.name}</p>
            <button className="text-blue-400 text-xs font-bold btn-touch">↓ Download</button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
            <div className="w-24 h-24 bg-red-100 rounded-2xl flex items-center justify-center">
              <span className="text-4xl">{preview.icon}</span>
            </div>
            <div className="text-center">
              <p className="text-white font-bold text-base">{preview.name}</p>
              <p className="text-gray-400 text-sm mt-1">{preview.uploadDate} · {preview.size}</p>
              <p className="text-gray-400 text-xs mt-0.5">Uploaded by: {preview.uploadedBy}</p>
            </div>
            <div className="w-full bg-white/10 rounded-2xl p-4">
              <div className="flex items-center justify-between text-sm mb-3">
                <span className="text-gray-300 font-medium">Document Status</span>
                <span className={`font-bold text-xs px-2 py-0.5 rounded-full ${statusColor[preview.status]}`}>{preview.status}</span>
              </div>
              {preview.expiryDate && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Expiry Date</span>
                  <span className="text-white font-bold">{preview.expiryDate}</span>
                </div>
              )}
            </div>
            <div className="bg-gray-800 rounded-2xl w-full p-4 flex-1 flex items-center justify-center min-h-[200px]">
              <p className="text-gray-400 text-sm text-center">PDF preview would display here<br/>in production environment</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

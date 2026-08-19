import { useState } from 'react'
import { exportToPng } from '../utils/imageExport'

export default function ShareButton({ targetRef, disabled }) {
  const [exporting, setExporting] = useState(false)

  const handleShare = async () => {
    if (!targetRef?.current) return
    setExporting(true)
    try {
      await exportToPng(targetRef.current)
    } catch (err) {
      console.error('Export failed:', err)
    } finally {
      setExporting(false)
    }
  }

  return (
    <button
      onClick={handleShare}
      disabled={disabled || exporting}
      className="btn-secondary flex items-center gap-2 px-6 py-3 text-white text-sm font-semibold rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 10v3a1 1 0 001 1h10a1 1 0 001-1v-3" />
        <path d="M8 2v8" />
        <path d="M5 5l3-3 3 3" />
      </svg>
      {exporting ? 'Exporting...' : 'Save as PNG'}
    </button>
  )
}

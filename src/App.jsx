import { useState, useEffect } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import './App.css'

function App() {
  // Load values from URL parameters or use defaults
  const [url, setUrl] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('url') || ''
  })
  const [qrSize, setQrSize] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return Number(params.get('size')) || 256
  })
  const [bgColor, setBgColor] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('bg') ? `#${params.get('bg')}` : '#ffffff'
  })
  const [fgColor, setFgColor] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('fg') ? `#${params.get('fg')}` : '#000000'
  })

  // Update URL parameters whenever values change
  useEffect(() => {
    const params = new URLSearchParams()

    if (url) params.set('url', url)
    if (qrSize !== 256) params.set('size', qrSize.toString())
    if (bgColor !== '#ffffff') params.set('bg', bgColor.substring(1))
    if (fgColor !== '#000000') params.set('fg', fgColor.substring(1))

    const newUrl = params.toString() ? `?${params.toString()}` : window.location.pathname
    window.history.replaceState({}, '', newUrl)
  }, [url, qrSize, bgColor, fgColor])

  const downloadQRCode = () => {
    const canvas = document.getElementById('qr-code-canvas')
    if (canvas) {
      const pngUrl = canvas
        .toDataURL('image/png')
        .replace('image/png', 'image/octet-stream')
      const downloadLink = document.createElement('a')
      downloadLink.href = pngUrl
      downloadLink.download = 'qrcode.png'
      document.body.appendChild(downloadLink)
      downloadLink.click()
      document.body.removeChild(downloadLink)
    }
  }

  const copyShareLink = async () => {
    const shareUrl = window.location.href
    try {
      await navigator.clipboard.writeText(shareUrl)
      alert('Shareable link copied to clipboard!')
    } catch (err) {
      console.error('Failed to copy link:', err)
      alert('Failed to copy link')
    }
  }

  return (
    <div className="app">
      <div className="container">
        <h1>QR Code Generator</h1>
        <p className="subtitle">Create QR codes from any link instantly</p>

        <div className="input-section">
          <label htmlFor="url-input">Enter URL or Text</label>
          <input
            id="url-input"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="url-input"
          />
        </div>

        {url && (
          <div className="qr-section">
            <div className="qr-display">
              <QRCodeCanvas
                id="qr-code-canvas"
                value={url}
                size={qrSize}
                bgColor={bgColor}
                fgColor={fgColor}
                level="H"
                includeMargin={true}
              />
            </div>

            <div className="controls">
              <div className="control-group">
                <label htmlFor="size-input">Size: {qrSize}px</label>
                <input
                  id="size-input"
                  type="range"
                  min="128"
                  max="512"
                  value={qrSize}
                  onChange={(e) => setQrSize(Number(e.target.value))}
                  className="slider"
                />
              </div>

              <div className="color-controls">
                <div className="control-group">
                  <label htmlFor="bg-color">Background Color</label>
                  <input
                    id="bg-color"
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="color-input"
                  />
                </div>

                <div className="control-group">
                  <label htmlFor="fg-color">Foreground Color</label>
                  <input
                    id="fg-color"
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="color-input"
                  />
                </div>
              </div>

              <div className="button-group">
                <button onClick={downloadQRCode} className="download-btn">
                  Download QR Code
                </button>
                <button onClick={copyShareLink} className="share-btn">
                  Copy Share Link
                </button>
              </div>
            </div>
          </div>
        )}

        {!url && (
          <div className="placeholder">
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="120" height="120" rx="8" fill="#f0f0f0" />
              <rect x="20" y="20" width="30" height="30" rx="4" fill="#666" />
              <rect x="70" y="20" width="30" height="30" rx="4" fill="#666" />
              <rect x="20" y="70" width="30" height="30" rx="4" fill="#666" />
              <rect x="60" y="60" width="10" height="10" fill="#666" />
              <rect x="80" y="60" width="10" height="10" fill="#666" />
              <rect x="60" y="80" width="10" height="10" fill="#666" />
              <rect x="80" y="80" width="10" height="10" fill="#666" />
            </svg>
            <p>Enter a URL to generate QR code</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App

import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Delete } from 'lucide-react'

export function PinLock() {
  const [pin, setPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [isSetup, setIsSetup] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState('')
  const [shaking, setShaking] = useState(false)
  const { login, pinExists } = useAuth()

  useEffect(() => {
    setIsSetup(!pinExists)
  }, [pinExists])

  const handleDigitPress = (digit: string) => {
    if (showConfirm && !isSetup) return

    const target = showConfirm ? confirmPin : pin
    const setter = showConfirm ? setConfirmPin : setPin

    if (target.length < 4) {
      setter(target + digit)
    }
  }

  const handleBackspace = () => {
    if (showConfirm) {
      setConfirmPin(confirmPin.slice(0, -1))
    } else {
      setPin(pin.slice(0, -1))
    }
  }

  // --- HARDWARE KEYBOARD LISTENER ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // If the user presses a number key (0-9)
      if (/^[0-9]$/.test(e.key)) {
        handleDigitPress(e.key)
      } 
      // If the user presses the physical Backspace/Delete key
      else if (e.key === 'Backspace') {
        handleBackspace()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [pin, confirmPin, isSetup, showConfirm]) 
  // Re-bind when state changes so the handler uses the latest PIN values

  const handleSubmit = async () => {
    if (isSetup) {
      if (!showConfirm) {
        if (pin.length === 4) setShowConfirm(true)
        return
      } 
      
      if (confirmPin.length === 4) {
        if (pin !== confirmPin) {
          setError('PINs do not match')
          setShaking(true)
          setTimeout(() => setShaking(false), 450)
          setPin('')
          setConfirmPin('')
          setShowConfirm(false)
          return
        }
      } else {
        return
      }
    }

    const activePin = isSetup ? confirmPin : pin
    if (activePin.length !== 4) return

    const success = await login(activePin, isSetup)
    if (!success) {
      setError('Invalid PIN')
      setShaking(true)
      setTimeout(() => setShaking(false), 450)
      handleClear()
    }
  }

  const handleClear = () => {
    setPin('')
    setConfirmPin('')
    setShowConfirm(false)
    setError('')
  }

  useEffect(() => {
    const isFirstStepComplete = isSetup && !showConfirm && pin.length === 4
    const isConfirmStepComplete = isSetup && showConfirm && confirmPin.length === 4
    const isLoginComplete = !isSetup && pin.length === 4

    if (isFirstStepComplete || isConfirmStepComplete || isLoginComplete) {
      const timer = setTimeout(handleSubmit, 200)
      return () => clearTimeout(timer)
    }
  }, [pin, confirmPin, isSetup, showConfirm])

  const displayPin = showConfirm ? confirmPin : pin

  return (
    <div className="fixed inset-0 bg-surface-950 flex flex-col items-center justify-center p-4">
      <div className="flex flex-col items-center max-w-[280px] w-full">
        
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-surface-50 mb-1">FitTrack Pro</h1>
          <p className="text-surface-400 text-sm">
            {isSetup ? (showConfirm ? 'Confirm PIN' : 'Create PIN') : 'Enter PIN'}
          </p>
        </div>

        <div className={`flex justify-center gap-4 mb-8 ${shaking ? 'animate-shake' : ''}`}>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full border-2 transition-colors ${
                i < displayPin.length
                  ? 'bg-brand-cyan border-brand-cyan'
                  : 'bg-transparent border-surface-700'
              }`}
            />
          ))}
        </div>

        {error && (
          <div className="text-center mb-4 text-brand-red text-sm">{error}</div>
        )}

        <div className="grid grid-cols-3 gap-3 w-full">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleDigitPress(String(num))}
              className="h-14 bg-surface-900 rounded-xl text-xl font-semibold text-surface-50 active:bg-surface-700 transition-colors flex items-center justify-center border border-surface-800"
            >
              {num}
            </button>
          ))}

          <div className="col-start-2">
            <button
              onClick={() => handleDigitPress('0')}
              className="h-14 w-full bg-surface-900 rounded-xl text-xl font-semibold text-surface-50 active:bg-surface-700 transition-colors flex items-center justify-center border border-surface-800"
            >
              0
            </button>
          </div>

          <div className="col-start-3">
            <button
              onClick={handleBackspace}
              disabled={displayPin.length === 0}
              className="h-14 w-full bg-surface-900/50 rounded-xl text-surface-400 active:bg-surface-700 active:text-surface-50 disabled:opacity-30 transition-colors flex items-center justify-center"
            >
              <Delete size={24} />
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
import { useState, useRef, useCallback, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import './VoiceRecorder.css'

type RecorderState = 'idle' | 'denied' | 'recording' | 'preview' | 'uploading' | 'complete' | 'error'

interface VoiceRecorderProps {
  onRecordingComplete: (url: string) => void
  maxDuration?: number
}

const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const BAR_COUNT = 32

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

function getSupportedMimeType(): string {
  const types = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
  ]
  for (const type of types) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(type)) {
      return type
    }
  }
  return ''
}

function getFileExtension(mimeType: string): string {
  if (mimeType.includes('mp4')) return 'mp4'
  if (mimeType.includes('ogg')) return 'ogg'
  if (mimeType.includes('wav')) return 'wav'
  return 'webm'
}

export default function VoiceRecorder({
  onRecordingComplete,
  maxDuration = 10,
}: VoiceRecorderProps) {
  const [state, setState] = useState<RecorderState>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [elapsed, setElapsed] = useState(0)
  const [recordedUrl, setRecordedUrl] = useState<string>('')
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadedUrl, setUploadedUrl] = useState<string>('')

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const animationFrameRef = useRef(0)
  const chunksRef = useRef<Blob[]>([])
  const startTimeRef = useRef(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const recordedUrlRef = useRef<string>('')
  const mountedRef = useRef(true)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      stopEverything()
      if (recordedUrlRef.current) {
        URL.revokeObjectURL(recordedUrlRef.current)
      }
    }
  }, [])

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const stopVisualization = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = 0
    }
  }, [])

  const closeAudioContext = useCallback(() => {
    const ctx = audioContextRef.current
    if (ctx && ctx.state !== 'closed') {
      ctx.close()
    }
    audioContextRef.current = null
    analyserRef.current = null
  }, [])

  const stopMediaTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
  }, [])

  const stopEverything = useCallback(() => {
    clearTimer()
    stopVisualization()
    const recorder = mediaRecorderRef.current
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop()
    }
    mediaRecorderRef.current = null
    closeAudioContext()
    stopMediaTracks()
  }, [clearTimer, stopVisualization, closeAudioContext, stopMediaTracks])

  const requestMic = useCallback(async (): Promise<MediaStream | null> => {
    try {
      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices?.getUserMedia
      ) {
        setState('error')
        setErrorMessage('Tu navegador no soporta la grabación de audio.')
        return null
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      return stream
    } catch (err) {
      if (err instanceof DOMException) {
        if (
          err.name === 'NotAllowedError' ||
          err.name === 'PermissionDeniedError'
        ) {
          setState('denied')
          setErrorMessage(
            'Permiso de micrófono denegado. Por favor, habilita el acceso al micrófono en la configuración de tu navegador.'
          )
        } else if (err.name === 'NotFoundError') {
          setState('error')
          setErrorMessage(
            'No se encontró ningún micrófono. Conecta un micrófono e intenta de nuevo.'
          )
        } else {
          setState('error')
          setErrorMessage('Error al acceder al micrófono. Intenta de nuevo.')
        }
      } else {
        setState('error')
        setErrorMessage('Error inesperado al acceder al micrófono.')
      }
      return null
    }
  }, [])

  const drawVisualization = useCallback(() => {
    if (!canvasRef.current || !analyserRef.current || !mountedRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const bufferLength = analyserRef.current.frequencyBinCount
    const dataArray = new Uint8Array(bufferLength)
    analyserRef.current.getByteFrequencyData(dataArray)

    const width = canvas.width
    const height = canvas.height

    ctx.clearRect(0, 0, width, height)

    const step = Math.floor(bufferLength / BAR_COUNT)
    const barWidth = (width / BAR_COUNT) * 0.7
    const gap = (width / BAR_COUNT) * 0.3

    for (let i = 0; i < BAR_COUNT; i++) {
      let sum = 0
      for (let j = 0; j < step; j++) {
        sum += dataArray[i * step + j]
      }
      const avg = sum / step
      const normalized = avg / 255
      const barHeight = Math.max(2, normalized * height * 0.9)

      const x = i * (barWidth + gap) + gap / 2
      const y = height - barHeight

      ctx.fillStyle = i % 2 === 0 ? '#2563EB' : '#60A5FA'
      ctx.fillRect(x, y, barWidth, barHeight)
    }

    animationFrameRef.current = requestAnimationFrame(drawVisualization)
  }, [])

  const startVisualization = useCallback(
    (stream: MediaStream) => {
      try {
        const AudioContextClass =
          window.AudioContext || (window as any).webkitAudioContext
        if (!AudioContextClass) return

        const audioCtx = new AudioContextClass()
        if (audioCtx.state === 'suspended') {
          audioCtx.resume()
        }
        const analyser = audioCtx.createAnalyser()
        analyser.fftSize = 128
        const source = audioCtx.createMediaStreamSource(stream)
        source.connect(analyser)

        audioContextRef.current = audioCtx
        analyserRef.current = analyser

        drawVisualization()
      } catch {
        // Visualization is optional
      }
    },
    [drawVisualization]
  )

  const stopRecording = useCallback(() => {
    clearTimer()
    stopVisualization()
    const recorder = mediaRecorderRef.current
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop()
    }
    mediaRecorderRef.current = null
    closeAudioContext()
    stopMediaTracks()
  }, [clearTimer, stopVisualization, closeAudioContext, stopMediaTracks])

  const startRecording = useCallback(async () => {
    if (mediaRecorderRef.current?.state === 'recording') return

    setErrorMessage('')
    setElapsed(0)

    const stream = await requestMic()
    if (!stream) return

    streamRef.current = stream

    const mimeType = getSupportedMimeType()
    if (!mimeType) {
      setState('error')
      setErrorMessage('Tu navegador no soporta la grabación de audio.')
      stopMediaTracks()
      return
    }

    chunksRef.current = []
    const recorder = new MediaRecorder(stream, { mimeType })

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunksRef.current.push(e.data)
      }
    }

    recorder.onstop = () => {
      if (!mountedRef.current) return

      const blob = new Blob(chunksRef.current, { type: mimeType })
      if (blob.size === 0) {
        setState('error')
        setErrorMessage('No se grabó ningún audio. Intenta de nuevo.')
        return
      }

      const url = URL.createObjectURL(blob)
      recordedUrlRef.current = url
      setRecordedUrl(url)

      const finalDuration = Math.min(
        Math.floor((Date.now() - startTimeRef.current) / 1000),
        maxDuration
      )
      setElapsed(finalDuration)
      setState('preview')
    }

    recorder.onerror = () => {
      if (!mountedRef.current) return
      setState('error')
      setErrorMessage('Error durante la grabación. Intenta de nuevo.')
    }

    mediaRecorderRef.current = recorder
    recorder.start(250)

    startTimeRef.current = Date.now()
    setState('recording')
    setElapsed(0)

    if (canvasRef.current && containerRef.current) {
      const parent = containerRef.current
      canvasRef.current.width = parent.clientWidth
      canvasRef.current.height = 60
    }

    startVisualization(stream)

    clearTimer()
    timerRef.current = setInterval(() => {
      if (!mountedRef.current) return
      const now = Date.now()
      const elapsedSeconds = (now - startTimeRef.current) / 1000

      if (elapsedSeconds >= maxDuration) {
        stopRecording()
        return
      }

      setElapsed(Math.floor(elapsedSeconds))
    }, 200)
  }, [requestMic, startVisualization, stopRecording, clearTimer, maxDuration, stopMediaTracks])

  const handleReRecord = useCallback(() => {
    if (recordedUrlRef.current) {
      URL.revokeObjectURL(recordedUrlRef.current)
      recordedUrlRef.current = ''
    }
    setRecordedUrl('')
    setElapsed(0)
    setErrorMessage('')
    chunksRef.current = []
    setState('idle')
  }, [])

  const uploadAudio = useCallback(async () => {
    const mimeType = getSupportedMimeType()
    const blob = new Blob(chunksRef.current, { type: mimeType })
    if (blob.size === 0) {
      setState('error')
      setErrorMessage('No hay audio para subir.')
      return
    }

    setState('uploading')
    setUploadProgress(10)

    const ext = getFileExtension(mimeType)
    const fileName = `${generateId()}.${ext}`

    try {
      setUploadProgress(30)

      const { error: uploadError } = await supabase.storage
        .from('audio_messages')
        .upload(fileName, blob, {
          contentType: mimeType,
          upsert: false,
        })

      if (uploadError) throw uploadError

      setUploadProgress(70)

      const { data: signedUrlData, error: signedUrlError } = await supabase.storage
        .from('audio_messages')
        .createSignedUrl(fileName, 60 * 60 * 24 * 2)

      if (signedUrlError) throw signedUrlError

      setUploadProgress(100)
      setUploadedUrl(signedUrlData.signedUrl)
      setState('complete')
      onRecordingComplete(signedUrlData.signedUrl)
    } catch (err) {
      console.error('Upload error:', err)
      setState('error')
      setErrorMessage(
        err instanceof Error ? err.message : 'Error al subir el audio. Intenta de nuevo.'
      )
    }
  }, [onRecordingComplete])

  const handleRetry = useCallback(() => {
    setErrorMessage('')
    setState('idle')
  }, [])

  const setCanvasRef = useCallback((canvas: HTMLCanvasElement | null) => {
    canvasRef.current = canvas
  }, [])

  const setContainerRef = useCallback((div: HTMLDivElement | null) => {
    containerRef.current = div
  }, [])

  const progress = state === 'recording' ? elapsed / maxDuration : 0
  const remaining = maxDuration - elapsed
  const dashOffset = CIRCUMFERENCE - progress * CIRCUMFERENCE

  const canRecord =
    typeof navigator !== 'undefined' && typeof MediaRecorder !== 'undefined'

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-sm mx-auto p-6 bg-white rounded-2xl shadow-card">
      <h3 className="font-heading text-lg text-foreground font-semibold">
        Mensaje de audio
      </h3>
      <p className="text-sm text-muted text-center">
        Graba un mensaje de voz para acompañar tu pedido
      </p>

      {state === 'denied' && (
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </div>
          <p className="text-sm text-foreground">{errorMessage}</p>
          <button
            onClick={handleRetry}
            className="px-6 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Reintentar acceso al micrófono"
          >
            Reintentar
          </button>
        </div>
      )}

      {state === 'error' && (
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-sm text-foreground">{errorMessage}</p>
          <button
            onClick={handleRetry}
            className="px-6 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Reintentar"
          >
            Reintentar
          </button>
        </div>
      )}

      {state === 'uploading' && (
        <div className="flex flex-col items-center gap-4 py-4 w-full">
          <div
            className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"
            role="status"
            aria-label="Subiendo audio"
          />
          <p className="text-sm text-muted">Subiendo audio...</p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
              role="progressbar"
              aria-valuenow={uploadProgress}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>
      )}

      {state === 'complete' && (
        <div className="flex flex-col items-center gap-3 py-4 text-center w-full">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <p className="text-sm font-semibold text-green-600">
            Audio subido correctamente
          </p>
          {uploadedUrl && (
            <audio
              src={uploadedUrl}
              controls
              className="w-full h-10 rounded-lg"
              aria-label="Audio subido"
            />
          )}
        </div>
      )}

      {(state === 'idle' || state === 'recording') && (
        <>
          <div ref={setContainerRef} className="w-full">
            <canvas
              ref={setCanvasRef}
              width={300}
              height={60}
              className="w-full h-[60px] rounded-lg bg-gray-50"
              aria-hidden="true"
            />
          </div>

          <div className="relative flex items-center justify-center w-[120px] h-[120px]">
            {state === 'recording' && (
              <svg
                className="absolute inset-0 w-full h-full -rotate-90"
                viewBox="0 0 120 120"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r={RADIUS}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="6"
                />
                <circle
                  cx="60"
                  cy="60"
                  r={RADIUS}
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="6"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  className="transition-all duration-200 ease-linear"
                />
              </svg>
            )}
            <button
              onClick={state === 'idle' ? startRecording : stopRecording}
              disabled={!canRecord}
              className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                state === 'recording'
                  ? 'bg-red-500 recorder-pulse shadow-lg shadow-red-500/40'
                  : 'bg-primary hover:bg-primary-dark focus:ring-primary shadow-card hover:shadow-card-hover'
              } ${!canRecord ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              aria-label={
                state === 'idle'
                  ? 'Iniciar grabación'
                  : 'Detener grabación'
              }
            >
              {state === 'idle' ? (
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect x="6" y="6" width="12" height="12" rx="2" />
                </svg>
              )}
            </button>
          </div>

          <div className="text-center" aria-live="polite">
            {state === 'recording' ? (
              <p className="text-lg font-heading font-semibold text-primary">
                {formatTime(remaining)}
              </p>
            ) : (
              <p className="text-sm text-muted">
                {canRecord
                  ? 'Presiona el micrófono para grabar'
                  : 'Tu navegador no soporta la grabación de audio'}
              </p>
            )}
          </div>

          {state === 'recording' && (
            <p className="text-xs text-muted -mt-2">
              Tiempo máximo: {formatTime(maxDuration)}
            </p>
          )}
        </>
      )}

      {state === 'preview' && (
        <>
          <div className="w-full flex flex-col gap-3">
            <audio
              src={recordedUrl}
              controls
              className="w-full h-10 rounded-lg"
              aria-label="Previsualización del audio grabado"
            />
            <p className="text-sm text-muted text-center">
              Duración: {formatTime(elapsed)}
            </p>
          </div>

          <div className="flex gap-3 w-full">
            <button
              onClick={handleReRecord}
              className="flex-1 px-4 py-2.5 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Regrabar audio"
            >
              Regrabar
            </button>
            <button
              onClick={uploadAudio}
              className="flex-1 px-4 py-2.5 bg-accent text-white font-semibold rounded-lg hover:bg-accent-dark transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label="Confirmar y subir audio"
            >
              Confirmar
            </button>
          </div>
        </>
      )}
    </div>
  )
}

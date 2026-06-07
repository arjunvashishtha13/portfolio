import AmbientGlow from './AmbientGlow'

export default function BackgroundSystem() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <AmbientGlow />
    </div>
  )
}

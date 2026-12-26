import { NetworkBackground } from './network-background'

export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="backdrop-glows absolute inset-0" />
      <NetworkBackground />
    </div>
  )
}

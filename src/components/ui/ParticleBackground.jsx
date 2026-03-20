import { useEffect, useMemo, useState } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

/** Neural network style: moving nodes + connecting lines */
const options = {
  fullScreen: { enable: false },
  background: { color: { value: 'transparent' } },
  fpsLimit: 60,
  particles: {
    number: {
      value: 70,
      density: { enable: true, width: 800, height: 600 },
    },
    color: { value: ['#00D9FF', '#7C3AED', '#00FF88'] },
    opacity: { value: { min: 0.12, max: 0.35 } },
    size: { value: { min: 0.8, max: 2 } },
    move: {
      enable: true,
      speed: 0.4,
      direction: 'none',
      random: true,
      outModes: { default: 'out' },
    },
    links: {
      enable: true,
      distance: 120,
      color: { value: 'rgba(0, 217, 255, 0.35)' },
      opacity: 0.45,
      width: 0.8,
    },
  },
  interactivity: {
    detectsOn: 'canvas',
    events: {
      onHover: { enable: true, mode: 'grab' },
      onClick: { enable: false },
    },
    modes: {
      grab: { distance: 180, links: { opacity: 0.7, color: 'rgba(124, 58, 237, 0.5)' } },
    },
  },
  detectRetina: true,
}

export default function ParticleBackground() {
  const [init, setInit] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => setInit(true))
  }, [])

  const particleOptions = useMemo(() => options, [])

  if (!init) return null

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <Particles
        id="tsparticles-hero"
        options={particleOptions}
        className="w-full h-full"
      />
    </div>
  )
}

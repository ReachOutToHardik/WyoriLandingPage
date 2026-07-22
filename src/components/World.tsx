'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import ThreeGlobe from 'three-globe'

export interface Position {
  order: number;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  arcAlt: number;
  color: string;
}

export interface GlobeConfig {
  pointSize?: number;
  globeColor?: string;
  showAtmosphere?: boolean;
  atmosphereColor?: string;
  atmosphereAltitude?: number;
  emissive?: string;
  emissiveIntensity?: number;
  shininess?: number;
  polygonColor?: string;
  ambientLight?: string;
  directionalLeftLight?: string;
  directionalTopLight?: string;
  pointLight?: string;
  arcTime?: number;
  arcLength?: number;
  rings?: number;
  maxRings?: number;
  initialPosition?: { lat: number; lng: number };
  autoRotate?: boolean;
  autoRotateSpeed?: number;
}

export interface WorldProps {
  globeConfig?: GlobeConfig;
  data: Position[];
}

export function World({ globeConfig = {}, data = [] }: WorldProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const width = container.clientWidth || 400
    const height = container.clientHeight || 400

    // Scene
    const scene = new THREE.Scene()
    
    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 10, 1000)
    camera.position.set(0, 0, 300)

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.enableZoom = false

    // Lighting
    const ambientColor = globeConfig.ambientLight || '#ffffff'
    const ambient = new THREE.AmbientLight(ambientColor, 0.7)
    scene.add(ambient)

    const dirLeftColor = globeConfig.directionalLeftLight || '#ffffff'
    const dirLeft = new THREE.DirectionalLight(dirLeftColor, 0.8)
    dirLeft.position.set(-100, 100, 50)
    scene.add(dirLeft)

    const dirTopColor = globeConfig.directionalTopLight || '#ffffff'
    const dirTop = new THREE.DirectionalLight(dirTopColor, 0.8)
    dirTop.position.set(0, 200, 100)
    scene.add(dirTop)

    const pointLightColor = globeConfig.pointLight || '#ffffff'
    const pointLight = new THREE.PointLight(pointLightColor, 1, 500)
    pointLight.position.set(100, 100, 100)
    scene.add(pointLight)

    // Initialize Globe
    const globe = new ThreeGlobe()
      .globeImageUrl('//unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
      .showAtmosphere(globeConfig.showAtmosphere ?? true)
      .atmosphereColor(globeConfig.atmosphereColor || '#FF5A00')
      .atmosphereAltitude(globeConfig.atmosphereAltitude || 0.15)

    // Apply material properties if available on the child globe mesh
    if (globeConfig.globeColor) {
      const material = globe.globeMaterial() as any
      if (material) {
        material.color = new THREE.Color(globeConfig.globeColor)
      }
    }

    // Load Arcs
    if (data.length > 0) {
      globe
        .arcsData(data)
        .arcStartLat((d: any) => d.startLat)
        .arcStartLng((d: any) => d.startLng)
        .arcEndLat((d: any) => d.endLat)
        .arcEndLng((d: any) => d.endLng)
        .arcColor((d: any) => d.color)
        .arcAltitude((d: any) => d.arcAlt)
        .arcDashLength(globeConfig.arcLength || 0.6)
        .arcDashGap(2)
        .arcDashAnimateTime(globeConfig.arcTime || 1800)
    }

    scene.add(globe)

    // Initial position orientation
    if (globeConfig.initialPosition) {
      globe.rotation.y = (globeConfig.initialPosition.lng * Math.PI) / 180
      globe.rotation.x = (globeConfig.initialPosition.lat * Math.PI) / 180
    }

    // Animation Loop
    let animationFrameId: number
    const autoRotate = globeConfig.autoRotate ?? true
    const autoRotateSpeed = globeConfig.autoRotateSpeed || 0.8

    const clock = new THREE.Clock()

    const animate = () => {
      const delta = clock.getDelta()
      if (autoRotate) {
        globe.rotation.y += autoRotateSpeed * delta * 0.1
      }
      controls.update()
      renderer.render(scene, camera)
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return
      const w = containerRef.current.clientWidth
      const h = containerRef.current.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
      controls.dispose()
    }
  }, [globeConfig, data])

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full min-h-[300px] flex items-center justify-center relative overflow-hidden" 
    />
  )
}

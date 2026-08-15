'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Link2, ArrowLeft, Home, HelpCircle, AlertTriangle, Sparkles } from 'lucide-react'

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#09090b',
      color: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Background Radial Glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(255, 77, 0, 0.15) 0%, rgba(9, 9, 11, 0) 70%)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '520px',
          width: '100%',
          backgroundColor: '#111113',
          border: '1px solid #27272a',
          borderRadius: '24px',
          padding: '40px 32px',
          textAlign: 'center',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)'
        }}
      >
        {/* Glowing Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 14px',
          borderRadius: '9999px',
          backgroundColor: 'rgba(255, 77, 0, 0.12)',
          border: '1px solid rgba(255, 77, 0, 0.3)',
          color: '#ff4d00',
          fontSize: '12px',
          fontWeight: 700,
          marginBottom: '24px'
        }}>
          <AlertTriangle size={14} />
          404 — PAGE NOT FOUND
        </div>

        {/* Big 404 Header */}
        <h1 style={{
          fontSize: '72px',
          fontWeight: 900,
          margin: '0 0 12px 0',
          letterSpacing: '-0.04em',
          background: 'linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1
        }}>
          404
        </h1>

        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', margin: '0 0 12px 0' }}>
          This Page or Short Link Doesn't Exist
        </h2>

        <p style={{ fontSize: '14px', color: '#a1a1aa', margin: '0 0 32px 0', lineHeight: 1.6 }}>
          The page you are looking for was moved, removed, or never existed. Head back home to explore Wyori!
        </p>

        {/* Primary Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <button
              type="button"
              style={{
                width: '100%',
                padding: '13px 20px',
                borderRadius: '12px',
                border: 'none',
                backgroundColor: '#ff4d00',
                color: '#ffffff',
                fontSize: '14px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 16px rgba(255, 77, 0, 0.3)'
              }}
            >
              <Home size={16} /> Back to Homepage
            </button>
          </Link>

          <a href="https://dashboard.wyori.app" style={{ textDecoration: 'none' }}>
            <button
              type="button"
              style={{
                width: '100%',
                padding: '12px 20px',
                borderRadius: '12px',
                border: '1px solid #27272a',
                backgroundColor: '#18181b',
                color: '#fafafa',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Link2 size={15} /> Go to Dashboard
            </button>
          </a>
        </div>

        {/* Helpful Footer Links */}
        <div style={{
          marginTop: '32px',
          paddingTop: '24px',
          borderTop: '1px solid #1f1f23',
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          fontSize: '12px',
          color: '#71717a'
        }}>
          <Link href="/pricing" style={{ color: '#a1a1aa', textDecoration: 'none' }}>
            Pricing &amp; Plans
          </Link>
          <span>•</span>
          <Link href="/features" style={{ color: '#a1a1aa', textDecoration: 'none' }}>
            Features
          </Link>
          <span>•</span>
          <Link href="/contact" style={{ color: '#a1a1aa', textDecoration: 'none' }}>
            Contact Us
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

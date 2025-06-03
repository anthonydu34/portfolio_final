"use client"

import React, { useRef, useEffect, useState, ReactNode, useCallback } from 'react'
import html2canvas from 'html2canvas'
import * as THREE from 'three'

interface FisheyeShaderProps {
  children: ReactNode
  intensity?: number
  radius?: number
}

export default function FisheyeShader({
  children,
  intensity = 0.5,
  radius = 0.5,
}: FisheyeShaderProps) {
  const [error, setError] = useState<string | null>(null)

  if (error) {
    return (
      <div className={`fixed`}>
        <div className="text-red-500 text-sm p-2">
          Fisheye effect error: {error}
        </div>
        {children}
      </div>
    )
  }

  return (
    <div>
      {children}
    </div>
  )
}
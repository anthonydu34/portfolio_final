export { default as FisheyeShader } from './FisheyeShader'
export { default as StarsAnimation } from './StarsAnimation'

export interface FisheyeShaderProps {
  children: React.ReactNode
  intensity?: number
  radius?: number
  className?: string
  style?: React.CSSProperties
}

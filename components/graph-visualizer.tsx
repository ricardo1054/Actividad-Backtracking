'use client'

import { useEffect, useRef, useState } from 'react'
import { generateExampleGraphs } from '@/lib/graph-utils'

interface GraphVisualizerProps {
  graphId: string
  isRunning: boolean
  currentStep: number
  onStepChange: (step: number) => void
  onTotalStepsChange: (total: number) => void
}

interface Node {
  id: number
  x: number
  y: number
  color: number | null
  visited?: boolean
}

interface Edge {
  from: number
  to: number
}

export default function GraphVisualizer({
  graphId,
  isRunning,
  currentStep,
  onStepChange,
  onTotalStepsChange,
}: GraphVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [nodes, setNodes] = useState<Node[]>([])
  const [edges, setEdges] = useState<Edge[]>([])
  const [history, setHistory] = useState<Array<{ [key: number]: number | null }>>([])
  const [loading, setLoading] = useState(false)

  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F']

  useEffect(() => {
    const graphs = generateExampleGraphs()
    const selectedGraph = graphs.find((g) => g.id === graphId)
    if (!selectedGraph) return

    const newNodes: Node[] = selectedGraph.nodes.map((node) => ({
      id: node.id,
      x: node.x,
      y: node.y,
      color: null,
      visited: false,
    }))

    setNodes(newNodes)
    setEdges(selectedGraph.edges)
    
    callBackendAPI(newNodes, selectedGraph.edges)
  }, [graphId])

  const callBackendAPI = async (nodes: Node[], edges: Edge[]) => {
    setLoading(true)
    try {
      const response = await fetch('/api/color-graph', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nodes: nodes.map(n => ({ id: n.id, x: n.x, y: n.y })),
          edges: edges.map(e => ({ from_node: e.from, to_node: e.to }))
        })
      })
      
      if (!response.ok) throw new Error('API request failed')
      const data = await response.json()
      
      setHistory(data.steps)
      onTotalStepsChange(data.steps.length)
    } catch (error) {
      console.error('Error calling API:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!canvasRef.current || nodes.length === 0) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    ctx.fillStyle = '#1a1a1a'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw edges
    ctx.strokeStyle = '#333333'
    ctx.lineWidth = 2
    edges.forEach((edge) => {
      const fromNode = nodes.find((n) => n.id === edge.from)
      const toNode = nodes.find((n) => n.id === edge.to)
      if (fromNode && toNode) {
        ctx.beginPath()
        ctx.moveTo(fromNode.x, fromNode.y)
        ctx.lineTo(toNode.x, toNode.y)
        ctx.stroke()
      }
    })

    // Get colors from current step
    const currentColors = history.length > currentStep ? history[currentStep] : {}

    // Draw nodes
    nodes.forEach((node) => {
      ctx.beginPath()
      ctx.arc(node.x, node.y, 25, 0, Math.PI * 2)

      const color = currentColors[node.id]
      ctx.fillStyle = color !== null && color !== undefined ? colors[color] : '#444444'
      ctx.fill()

      ctx.strokeStyle = '#666666'
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw node label
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 12px sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(node.id.toString(), node.x, node.y)
    })
  }, [nodes, edges, currentStep, history, colors])

  useEffect(() => {
    if (!isRunning || history.length === 0) return

    const interval = setInterval(() => {
      onStepChange((prev: number) => {
        const next = prev + 1
        if (next >= history.length) {
          return history.length - 1
        }
        return next
      })
    }, 200)

    return () => clearInterval(interval)
  }, [isRunning, history.length, onStepChange])

  const downloadAsPNG = () => {
    if (!canvasRef.current) return
    
    const canvas = canvasRef.current
    const link = document.createElement('a')
    link.href = canvas.toDataURL('image/png')
    link.download = `graph-coloring-${new Date().getTime()}.png`
    link.click()
  }

  return (
    <div className="space-y-4">
      <div className="bg-card rounded-lg overflow-hidden border border-border relative">
        <canvas
          ref={canvasRef}
          className="w-full bg-black rounded-lg"
          style={{ height: '500px' }}
        />
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <p className="text-white">Procesando...</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Step: {currentStep} / {history.length - 1}
        </div>
        <button
          onClick={downloadAsPNG}
          className="px-3 py-1 text-sm bg-primary hover:bg-primary/90 text-primary-foreground rounded transition-colors"
        >
          Descargar PNG
        </button>
      </div>
    </div>
  )
}

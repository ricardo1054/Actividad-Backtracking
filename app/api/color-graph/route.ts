import { NextRequest, NextResponse } from 'next/server'

interface Node {
  id: number
  x: number
  y: number
}

interface Edge {
  from_node: number
  to_node: number
}

interface ColorGraphRequest {
  nodes: Node[]
  edges: Edge[]
}

export async function POST(request: NextRequest) {
  try {
    const body: ColorGraphRequest = await request.json()
    const { nodes, edges } = body

    // Build adjacency list
    const adj = new Map<number, number[]>()
    nodes.forEach(node => {
      adj.set(node.id, [])
    })
    edges.forEach(edge => {
      adj.get(edge.from_node)?.push(edge.to_node)
      adj.get(edge.to_node)?.push(edge.from_node)
    })

    // Initialize coloring
    const nodesCopy: { [key: number]: number | null } = {}
    nodes.forEach(node => {
      nodesCopy[node.id] = null
    })

    const history: Array<{ [key: number]: number | null }> = [{ ...nodesCopy }]
    let maxColors = 0

    const canColor = (nodeId: number, color: number): boolean => {
      const neighbors = adj.get(nodeId) || []
      return !neighbors.some(neighbor => nodesCopy[neighbor] === color)
    }

    const backtrack = (nodeIdx: number, nodeIds: number[]): boolean => {
      if (nodeIdx === nodeIds.length) {
        return true
      }

      const nodeId = nodeIds[nodeIdx]

      for (let color = 0; color < 6; color++) {
        history.push({ ...nodesCopy })

        if (canColor(nodeId, color)) {
          nodesCopy[nodeId] = color
          maxColors = Math.max(maxColors, color + 1)
          history.push({ ...nodesCopy })

          if (backtrack(nodeIdx + 1, nodeIds)) {
            return true
          }

          nodesCopy[nodeId] = null
          history.push({ ...nodesCopy })
        }
      }

      return false
    }

    const nodeIds = nodes.map(n => n.id)
    backtrack(0, nodeIds)

    return NextResponse.json({
      steps: history,
      total_colors: maxColors
    })
  } catch (error) {
    console.error('Error in color-graph API:', error)
    return NextResponse.json(
      { error: 'Failed to process graph' },
      { status: 500 }
    )
  }
}

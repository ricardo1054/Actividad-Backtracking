export interface Graph {
  id: string
  name: string
  nodes: { id: number; x: number; y: number }[]
  edges: { from: number; to: number }[]
}

export function generateExampleGraphs(): Graph[] {
  return [
    {
      id: 'planar-4',
      name: 'Mapa Planar - 4 Nodos',
      nodes: [
        { id: 0, x: 150, y: 100 },
        { id: 1, x: 350, y: 100 },
        { id: 2, x: 350, y: 300 },
        { id: 3, x: 150, y: 300 },
      ],
      edges: [
        { from: 0, to: 1 },
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 0 },
        { from: 0, to: 2 },
      ],
    },
    {
      id: 'complex-6',
      name: 'Grafo Completo - 6 Nodos',
      nodes: [
        { id: 0, x: 250, y: 50 },
        { id: 1, x: 400, y: 120 },
        { id: 2, x: 380, y: 280 },
        { id: 3, x: 250, y: 330 },
        { id: 4, x: 120, y: 280 },
        { id: 5, x: 100, y: 120 },
      ],
      edges: [
        { from: 0, to: 1 },
        { from: 0, to: 2 },
        { from: 0, to: 3 },
        { from: 0, to: 4 },
        { from: 0, to: 5 },
        { from: 1, to: 2 },
        { from: 1, to: 3 },
        { from: 1, to: 4 },
        { from: 1, to: 5 },
        { from: 2, to: 3 },
        { from: 2, to: 4 },
        { from: 2, to: 5 },
        { from: 3, to: 4 },
        { from: 3, to: 5 },
        { from: 4, to: 5 },
      ],
    },
    {
      id: 'bipartite-5',
      name: 'Grafo Bipartito - 5 Nodos',
      nodes: [
        { id: 0, x: 100, y: 100 },
        { id: 1, x: 100, y: 200 },
        { id: 2, x: 100, y: 300 },
        { id: 3, x: 400, y: 150 },
        { id: 4, x: 400, y: 250 },
      ],
      edges: [
        { from: 0, to: 3 },
        { from: 0, to: 4 },
        { from: 1, to: 3 },
        { from: 1, to: 4 },
        { from: 2, to: 3 },
        { from: 2, to: 4 },
      ],
    },
  ]
}

'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface Graph {
  id: string
  name: string
  nodes: { id: number; x: number; y: number }[]
  edges: { from: number; to: number }[]
}

interface ControlPanelProps {
  selectedGraphId: string
  graphs: Graph[]
  isRunning: boolean
  currentStep: number
  totalSteps: number
  onSelectGraph: (graphId: string) => void
  onStart: () => void
  onReset: () => void
  onStepChange: (step: number) => void
}

export default function ControlPanel({
  selectedGraphId,
  graphs,
  isRunning,
  currentStep,
  totalSteps,
  onSelectGraph,
  onStart,
  onReset,
  onStepChange,
}: ControlPanelProps) {
  return (
    <div className="space-y-4">
      <Card className="p-4 border-border">
        <h3 className="font-semibold mb-3">Mapas Disponibles</h3>
        <div className="space-y-2">
          {graphs.map((graph) => (
            <button
              key={graph.id}
              onClick={() => onSelectGraph(graph.id)}
              className={`w-full p-2 rounded text-left transition-colors ${
                selectedGraphId === graph.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {graph.name}
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-4 border-border">
        <h3 className="font-semibold mb-3">Controles</h3>
        <div className="space-y-2">
          <Button
            onClick={onStart}
            disabled={isRunning}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isRunning ? 'En Ejecución...' : 'Iniciar'}
          </Button>
          <Button
            onClick={onReset}
            variant="outline"
            className="w-full"
          >
            Reiniciar
          </Button>
        </div>
      </Card>

      <Card className="p-4 border-border">
        <h3 className="font-semibold mb-3">Progreso</h3>
        <input
          type="range"
          min="0"
          max={Math.max(0, totalSteps - 1)}
          value={currentStep}
          onChange={(e) => onStepChange(parseInt(e.target.value))}
          className="w-full"
        />
        <p className="text-sm text-muted-foreground mt-2">
          Paso: {currentStep} / {totalSteps - 1}
        </p>
      </Card>

      <Card className="p-4 bg-card/50 border-border">
        <h3 className="font-semibold mb-2">Información</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          El algoritmo explora todas las combinaciones posibles de colores usando backtracking
          para encontrar una solución óptima de coloreo de mapas.
        </p>
      </Card>
    </div>
  )
}

'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import GraphVisualizer from '@/components/graph-visualizer'
import ControlPanel from '@/components/control-panel'
import { generateExampleGraphs } from '@/lib/graph-utils'

export default function Home() {
  const [selectedGraphId, setSelectedGraphId] = useState<string>('planar-4')
  const [isRunning, setIsRunning] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [totalSteps, setTotalSteps] = useState(0)
  const exampleGraphs = generateExampleGraphs()

  const handleStart = () => {
    setIsRunning(true)
    setCurrentStep(0)
  }

  const handleReset = () => {
    setIsRunning(false)
    setCurrentStep(0)
  }

  const handleSelectGraph = (graphId: string) => {
    setSelectedGraphId(graphId)
    handleReset()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Coloreo de Mapas
          </h1>
          <p className="text-muted-foreground mt-2">
            Visualizador interactivo del algoritmo de coloreo de grafos con backtracking
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6 border-border">
              <GraphVisualizer
                graphId={selectedGraphId}
                isRunning={isRunning}
                currentStep={currentStep}
                onStepChange={setCurrentStep}
                onTotalStepsChange={setTotalSteps}
              />
            </Card>
          </div>

          <aside className="space-y-6">
            <ControlPanel
              selectedGraphId={selectedGraphId}
              graphs={exampleGraphs}
              isRunning={isRunning}
              currentStep={currentStep}
              totalSteps={totalSteps}
              onSelectGraph={handleSelectGraph}
              onStart={handleStart}
              onReset={handleReset}
              onStepChange={setCurrentStep}
            />
          </aside>
        </div>
      </main>
    </div>
  )
}

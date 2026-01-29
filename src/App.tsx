import { useState, useEffect } from 'react'
import { fetchProjectMetrics } from './api'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import './App.css'


// 1. Crear una propiedad/estado para almacenar las métricas de los proyectos.
type Proyecto = {
  nombre: string
  tareasCompletadas: number
  bugsReportados: number
  horasRegistradas: number
}

// Nuevo componente reutilizable para el gráfico de barras
type GraficoDeBarrasProps = {
  titulo: string
  datos: Proyecto[]
}

function GraficoDeBarras({ titulo, datos }: GraficoDeBarrasProps) {
  return (
    <>
      <h2>{titulo}</h2>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={datos} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nombre" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="tareasCompletadas" fill="#8884d8" name="Tareas Completadas" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  )
}

function App() {
  // 1. Crear una propiedad/estado para almacenar las métricas de los proyectos.
  const [metrics, setMetrics] = useState<Proyecto[]>([])
  const [loading, setLoading] = useState(true)

  // 2. Usar un hook de ciclo de vida (useEffect en React) para llamar a fetchProjectMetrics cuando el componente se inicialice.
  useEffect(() => {
    fetchProjectMetrics().then((data) => {
      setMetrics(data)
      setLoading(false)
    })
  }, [])

  return (
    <div style={{ padding: 24 }}>
      {/* 3. Renderizar un título para el dashboard. */}
      <h1>Dashboard de Proyectos</h1>
      {loading ? (
        <p>Cargando métricas...</p>
      ) : (
        <>
          {/* Usar el nuevo componente GraficoDeBarras */}
          <GraficoDeBarras titulo="Tareas Completadas por Proyecto" datos={metrics} />
          {/* 5. Renderizar un componente de gráfico de líneas que muestre los bugs reportados por proyecto. */}
          <h2>Bugs Reportados por Proyecto</h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={metrics} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nombre" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="bugsReportados" stroke="#82ca9d" name="Bugs Reportados" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  )
}

export default App

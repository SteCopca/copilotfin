type Proyecto = {
  nombre: string
  tareasCompletadas: number
  bugsReportados: number
  horasRegistradas: number
}

export async function fetchProjectMetrics(): Promise<Proyecto[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          nombre: 'Proyecto Alpha',
          tareasCompletadas: 42,
          bugsReportados: 5,
          horasRegistradas: 120,
        },
        {
          nombre: 'Proyecto Beta',
          tareasCompletadas: 30,
          bugsReportados: 2,
          horasRegistradas: 80,
        },
        {
          nombre: 'Proyecto Gamma',
          tareasCompletadas: 55,
          bugsReportados: 7,
          horasRegistradas: 200,
        },
      ])
    }, 1000)
  })
}

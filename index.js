import express from "express"

const app = express()
const PORT = 3000

const joyas = [
  { id: 1, nombre: "Anillo de oro", categoria: "anillos", metal: "oro", precio: 250000 },
  { id: 2, nombre: "Collar de plata", categoria: "collares", metal: "plata", precio: 90000 },
  { id: 3, nombre: "Pulsera de oro", categoria: "pulseras", metal: "oro", precio: 150000 },
  { id: 4, nombre: "Aros de plata", categoria: "aros", metal: "plata", precio: 70000 },
  { id: 5, nombre: "Anillo de plata", categoria: "anillos", metal: "plata", precio: 80000 }
]

// GET /joyas con filtros, búsqueda y paginación
app.get("/joyas", (req, res) => {
  const { categoria, search, limits = 10, page = 1 } = req.query

  let resultado = joyas

  if (categoria) {
    resultado = resultado.filter(j => j.categoria === categoria)
  }

  if (search) {
    resultado = resultado.filter(j =>
      j.nombre.toLowerCase().includes(search.toLowerCase())
    )
  }

  const start = (page - 1) * limits
  const end = page * limits

  resultado = resultado.slice(start, end)

  res.json(resultado)
})

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})

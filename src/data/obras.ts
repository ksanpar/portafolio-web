import type { Obra } from '@/router'
const anio = (o: Obra) => Number(o.fecha.match(/\d{4}/)?.[0] ?? 0)


const listaObras: Obra[] = [
  {
    id: 'obra-01', titulo: 'take a bite', categoria: 'pintura', fecha: '2026',
    material: 'Óleo sobre lienzo',
    imagen: '/imagenes/obras/take a bite.jpg',
  },
    {
    id: 'obra-02', titulo: 'sin título', categoria: 'pintura', fecha: '2023',
    material: 'Óleo sobre tabla',
    imagen: '/imagenes/obras/cara y cuerpo.jpg',
  },
      {
    id: 'obra-03', titulo: 'sin título', categoria: 'pintura', fecha: '2023',
    material: 'Óleo sobre tabla',
    imagen: '/imagenes/obras/caras.jpg',
  },
        {
    id: 'obra-04', titulo: 'plague dogs', categoria: 'pintura', fecha: '2026',
    material: 'Óleo sobre lienzo',
    imagen: '/imagenes/obras/dogs.jpg',
  },
          {
    id: 'obra-05', titulo: 'pink haseul', categoria: 'ilustracion', fecha: '2024',
    material: 'Ilustración digital',
    imagen: '/imagenes/obras/Ñamñam.jpg',
  },
            {
    id: 'obra-06', titulo: 'fib', categoria: 'ilustracion', fecha: '2025',
    material: 'Ilustración digital',
    imagen: '/imagenes/obras/Pium.png',
  },
              {
    id: 'obra-07', titulo: 'oc', categoria: 'ilustracion', fecha: '2024',
    material: 'Ilustración digital',
    imagen: '/imagenes/obras/Typeshi.png',
  },
]
export const obras: Obra[] = [...listaObras].sort((a, b) => anio(b) - anio(a))
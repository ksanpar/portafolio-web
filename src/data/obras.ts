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
                {
    id: 'obra-08', titulo: 'deathwish', categoria: 'videoarte', fecha: '2025',
    material: 'Video audioreactivo',
    imagen: '/imagenes/obras/Typeshi.png',
    videoEmbed: 'https://upvedues-my.sharepoint.com/personal/ksanpar_upv_edu_es/_layouts/15/embed.aspx?UniqueId=d535acaf-fe00-4f55-ab87-a2d009c048c7&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create" width="640" height="360" frameborder="0" scrolling="no" allowfullscreen title="test9.mp4',  
    enlace: 'https://upvedues-my.sharepoint.com/personal/ksanpar_upv_edu_es/_layouts/15/stream.aspx?id=%2Fpersonal%2Fksanpar%5Fupv%5Fedu%5Fes%2FDocuments%2Ftest9%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E6c4f3df7%2D4679%2D4e4e%2Dab52%2D7b0eed84d5dd&share=cQqvrDXVAP5VT6uHotAJwEjHEgUDnmS88ar5F5yNX45Q05bmXg', 
  },
]
export const obras: Obra[] = [...listaObras].sort((a, b) => anio(b) - anio(a))
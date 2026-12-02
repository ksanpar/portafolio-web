import type { Obra } from '@/router'
const anio = (o: Obra) => Number(o.fecha.match(/\d{4}/)?.[0] ?? 0)


const listaObras: Obra[] = [
  {
    id: 'obra-01', titulo: 'take a bite', categoria: 'pintura', fecha: '2026',
    material: 'Óleo sobre lienzo, 81 x 65 cm',
    imagen: '/imagenes/obras/take a bite.jpg',
  },
    {
    id: 'obra-02', titulo: 'sin título', categoria: 'pintura', fecha: '2023',
    material: 'Óleo sobre tabla, 21 x 29 cm',
    imagen: '/imagenes/obras/cara y cuerpo.jpg',
  },
      {
    id: 'obra-03', titulo: 'sin título', categoria: 'pintura', fecha: '2023',
    material: 'Óleo sobre tabla, 21 x 29 cm',
    imagen: '/imagenes/obras/caras.jpg',
  },
        {
    id: 'obra-04', titulo: 'plague dogs', categoria: 'pintura', fecha: '2026',
    material: 'Óleo sobre lienzo, 81 x 65 cm',
    imagen: '/imagenes/obras/dogs.jpg',
  },
          {
    id: 'obra-05', titulo: 'pink haseul', categoria: 'ilustracion', fecha: '2024',
    material: 'Ilustración digital',
    imagen: '/imagenes/obras/Ñamñam.jpg',
  },
            {
    id: 'obra-06', titulo: 'sin título', categoria: 'ilustracion', fecha: '2025',
    material: 'Ilustración digital',
    imagen: '/imagenes/obras/Pium.png',
  },
              {
    id: 'obra-07', titulo: 'sin título', categoria: 'ilustracion', fecha: '2024',
    material: 'Ilustración digital',
    imagen: '/imagenes/obras/Typeshi.png',
  },
                {
    id: 'obra-08', titulo: 'deathwish', categoria: 'videoarte', fecha: '2025',
    material: 'Video audioreactivo',
    imagen: '/imagenes/obras/Screenshot_3.png',
    videoEmbed: 'https://upvedues-my.sharepoint.com/personal/ksanpar_upv_edu_es/_layouts/15/embed.aspx?UniqueId=d535acaf-fe00-4f55-ab87-a2d009c048c7&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create" width="640" height="360" frameborder="0" scrolling="no" allowfullscreen title="test9.mp4',  
    enlace: 'https://upvedues-my.sharepoint.com/personal/ksanpar_upv_edu_es/_layouts/15/stream.aspx?id=%2Fpersonal%2Fksanpar%5Fupv%5Fedu%5Fes%2FDocuments%2Ftest9%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E6c4f3df7%2D4679%2D4e4e%2Dab52%2D7b0eed84d5dd&share=cQqvrDXVAP5VT6uHotAJwEjHEgUDnmS88ar5F5yNX45Q05bmXg', 
  },
                  {
    id: 'obra-10', titulo: 'underwater', categoria: 'videoarte', fecha: '2025',
    material: 'Video audioreactivo',
    imagen: '/imagenes/obras/Screenshot_4.png',
    videoEmbed: 'https://upvedues-my.sharepoint.com/personal/ksanpar_upv_edu_es/_layouts/15/embed.aspx?UniqueId=e69c1070-6ad2-4656-9b7f-2c83554e8899&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create" width="640" height="360" frameborder="0" scrolling="no" allowfullscreen title="underwater.mp4',  
    enlace: 'https://upvedues-my.sharepoint.com/personal/ksanpar_upv_edu_es/_layouts/15/stream.aspx?id=%2Fpersonal%2Fksanpar%5Fupv%5Fedu%5Fes%2FDocuments%2Funderwater%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ea3b91104%2D6d3c%2D4655%2D9fae%2Df42352fa88c3&share=cQpwEJzm0mpWRpt%5FLINVToiZEgUDl%5FoShlC7dekGCl4AUAxHMQ', 
  },
                    {
    id: 'obra-09', titulo: 'gothic glitch', categoria: 'videoarte', fecha: '2025',
    material: 'Video audioreactivo',
    imagen: '/imagenes/obras/Screenshot_5.png',
    videoEmbed: 'https://upvedues-my.sharepoint.com/personal/ksanpar_upv_edu_es/_layouts/15/embed.aspx?UniqueId=513d18b6-25f4-4471-8391-6719bf877203&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create" width="640" height="360" frameborder="0" scrolling="no" allowfullscreen title="glitch03.mp4',  
    enlace: 'https://upvedues-my.sharepoint.com/personal/ksanpar_upv_edu_es/_layouts/15/stream.aspx?id=%2Fpersonal%2Fksanpar%5Fupv%5Fedu%5Fes%2FDocuments%2Fglitch03%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ee8e8d960%2De084%2D401a%2D9828%2D8829bfb9e4ec&share=cQq2GD1R9CVxRIORZxm%5Fh3IDEgUDKEHVQp1r0OG7cqdtsDb9%5FQ', 
  },
                    {
    id: 'obra-11', titulo: 'vivica lyrics', categoria: 'videoarte', fecha: '2025',
    material: 'Video lyrics',
    imagen: '/imagenes/obras/Screenshot_6.png',
    videoEmbed: 'https://upvedues.sharepoint.com/sites/PFT_GRA_13123_2025-Vdeoexperimentalymotiongraphics/_layouts/15/embed.aspx?UniqueId=0fb7b53f-7138-4011-8271-6b0056144988&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create" width="640" height="360" frameborder="0" scrolling="no" allowfullscreen title="sanchezk_vivica.mp4',  
    enlace: 'https://upvedues.sharepoint.com/sites/PFT_GRA_13123_2025-Vdeoexperimentalymotiongraphics/_layouts/15/stream.aspx?id=%2Fsites%2FPFT%5FGRA%5F13123%5F2025%2DVdeoexperimentalymotiongraphics%2FDocumentos%20compartidos%2F5%20TITULOS%20DE%20CREDITO%2FEstudiantes%2FKatherina%20S%C3%A1nchez%2DBas%20Parfionava%2Fsanchezk%5Fvivica%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E3b4d4ead%2Dc953%2D4f27%2Da41c%2D975d36724ca1&share=cQo%5FtbcPOHERQIJxawBWFEmIEgUDQ0EMxjXC22DhV6QPSR%5FW%2DA', 
  },
                      {
    id: 'obra-12', titulo: 'Just Dance White Cat', categoria: 'videoarte', fecha: '2025',
    material: 'Video collage',
    imagen: '/imagenes/obras/Screenshot_7.png',
    videoEmbed: 'https://upvedues.sharepoint.com/sites/PFT_GRA_13123_2025-Vdeoexperimentalymotiongraphics/_layouts/15/embed.aspx?UniqueId=d21e4fcb-eaa4-4e53-b729-9b4ce1d9908e&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create" width="640" height="360" frameborder="0" scrolling="no" allowfullscreen title="sanchezbas_katherina_collage.mp4',  
    enlace: 'https://upvedues.sharepoint.com/sites/PFT_GRA_13123_2025-Vdeoexperimentalymotiongraphics/_layouts/15/stream.aspx?id=%2Fsites%2FPFT%5FGRA%5F13123%5F2025%2DVdeoexperimentalymotiongraphics%2FDocumentos%20compartidos%2F6%20POESIA%20VISUAL%20Y%20PROYECTO%2FEstudiantes%20Videocollage%2Fkatherina%20s%C3%A1nchez%2Dbas%20parfionava%2Fsanchezbas%5Fkatherina%5Fcollage%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ee0ad4f70%2Dd4d7%2D47cf%2D8f28%2Dee3fe3bdc791&share=cQrLTx7SpOpTTrcpm0zh2ZCOEgUDpRY8%2DwI0zQzNZz9x2oFvxw', 
  },
                        {
    id: 'obra-13', titulo: 'buttonfind.exe', categoria: 'videoarte', fecha: '2025',
    material: 'Video collage',
    imagen: '/imagenes/obras/Screenshot_8.png',
    videoEmbed: 'https://upvedues.sharepoint.com/sites/PFT_GRA_13123_2025-Vdeoexperimentalymotiongraphics/_layouts/15/embed.aspx?UniqueId=e113c5f4-ad94-49a7-872b-a4e52e761245&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create" width="640" height="360" frameborder="0" scrolling="no" allowfullscreen title="ProyectoFinal.mp4',  
    enlace: 'https://upvedues.sharepoint.com/sites/PFT_GRA_13123_2025-Vdeoexperimentalymotiongraphics/_layouts/15/stream.aspx?id=%2Fsites%2FPFT%5FGRA%5F13123%5F2025%2DVdeoexperimentalymotiongraphics%2FDocumentos%20compartidos%2F6%20POESIA%20VISUAL%20Y%20PROYECTO%2FEstudiantes%20PROYECTO%20PERSONAL%2FOlga%20Kosheleva%20y%20Katherina%20S%C3%A1nchez%2DBas%2FProyectoFinal%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ee0b1b76c%2D0040%2D4955%2D872a%2D88069fcc42e7&share=cQr0xRPhlK2nSYcrpOUudhJFEgUDDE69C8FAfjWRTUOCKDxhjg', 
  },
              {
    id: 'obra-14', titulo: 'ocells', categoria: 'ilustracion', fecha: '2024',
    material: 'Ilustración digital',
    imagen: '/imagenes/obras/Piopio.png',
  },
                {
    id: 'obra-15', titulo: 'Violet', categoria: 'ilustracion', fecha: '2023',
    material: 'Ilustración digital',
    imagen: '/imagenes/obras/Vi.jpg',
  },
      {
    id: 'obra-16', titulo: '1568', categoria: 'pintura', fecha: '2026',
    material: 'Técnica mixta sobre papel, 29 x 42 cm',
    imagen: '/imagenes/obras/ciervo2.png',
  },
        {
    id: 'obra-17', titulo: '32', categoria: 'pintura', fecha: '2026',
    material: 'Técnica mixta sobre papel, 29 x 42 cm',
    imagen: '/imagenes/obras/ciervo3.png',
  },
          {
    id: 'obra-18', titulo: '1056', categoria: 'pintura', fecha: '2026',
    material: 'Técnica mixta sobre papel, 29 x 42 cm',
    imagen: '/imagenes/obras/ciervo.png',
  },
            {
    id: 'obra-19', titulo: 'peixos', categoria: 'pintura', fecha: '2026',
    material: 'Técnica mixta sobre papel, 29 x 42 cm',
    imagen: '/imagenes/obras/peixos.png',
  },
              {
    id: 'obra-20', titulo: 'run', categoria: 'pintura', fecha: '2025',
    material: 'Técnica mixta sobre contrachapado, 100 x 81 cm',
    imagen: '/imagenes/obras/Screenshot_1.png',
  },
                {
    id: 'obra-21', titulo: 'Yeri', categoria: 'ilustracion', fecha: '2024',
    material: 'Ilustración digital',
    imagen: '/imagenes/obras/yeri.png',
  },
                  {
    id: 'obra-22', titulo: 'sin título', categoria: 'ilustracion', fecha: '2023',
    material: 'Ilustración digital',
    imagen: '/imagenes/obras/em.jpg',
  },
]
export const obras: Obra[] = [...listaObras].sort((a, b) => anio(b) - anio(a))
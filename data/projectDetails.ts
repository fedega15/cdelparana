import type { ProjectDetail } from '@/types'

const IMG = 'https://images.adsttc.com/media/images'

const urloAbout = {
  type: 'about' as const,
  title: 'URLO',
  paragraphs: [
    'Estudio de arquitectura y diseño en Rosario. Espacios que priorizan la luz natural, la materialidad honesta y la conexión con el entorno.',
    'Fundado en 2016 por Martín Urlo, trabajamos con proporciones cuidadas y una búsqueda constante de equilibrio entre lo funcional y lo sensible.',
  ],
  image: `${IMG}/69c6/777f/88b5/3c00/0134/1f40/large_jpg/_08A4642-Pano-Edit_copyright_manuel_sa.jpg?1774614427`,
  bgColor: '#C4B9A8',
}

export const projectDetails: ProjectDetail[] = [
  {
    slug: 'casa-holmberg',
    name: 'Casa Holmberg',
    category: 'Residencial',
    heroImage: `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
    sections: [
      {
        type: 'story',
        title: 'Una casa que respira',
        text: 'En un lote arbolado de Fisherton, proyectamos una vivienda que combina claridad formal, eficiencia funcional e integración paisajística. Cada ambiente se abre al jardín a través de patios y galerías.',
        image: `${IMG}/69c6/777f/88b5/3c00/0134/1f40/large_jpg/_08A4642-Pano-Edit_copyright_manuel_sa.jpg?1774614427`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
          `${IMG}/69c6/777f/88b5/3c00/0134/1f40/large_jpg/_08A4642-Pano-Edit_copyright_manuel_sa.jpg?1774614427`,
          `${IMG}/69cb/f5a7/03fa/f12a/6b10/59f9/large_jpg/taliru-house-wright-inspires_21.jpg?1774974403`,
        ],
      },
      {
        type: 'story',
        title: 'El proyecto',
        text: 'Ladrillo visto, hormigón y vidrio configuran una volumetría limpia que se posa sobre el terreno sin imponerse. La galería perimetral funciona como transición entre interior y exterior, regulando la luz y la temperatura.',
        image: `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
        reversed: true,
        bgColor: '#ffffff',
      },
      {
        type: 'parallax',
        images: [
          `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
          `${IMG}/69c6/777f/88b5/3c00/0134/1f40/large_jpg/_08A4642-Pano-Edit_copyright_manuel_sa.jpg?1774614427`,
        ],
        bgColor: '#F5F0EB',
      },
      {
        type: 'feature',
        title: 'Vivir entre patios',
        text: 'Tres patios organizan la planta: uno de acceso, uno social y uno íntimo. Cada uno con su carácter, su vegetación y su relación con el cielo.',
        image: `${IMG}/69cb/f5a7/03fa/f12a/6b10/59f9/large_jpg/taliru-house-wright-inspires_21.jpg?1774974403`,
        bgColor: '#ffffff',
      },
      {
        type: 'triple',
        items: [
          { image: `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`, title: 'Ladrillo visto', text: 'Envolvente cerámica que regula temperatura y envejece con gracia.' },
          { image: `${IMG}/69c6/777f/88b5/3c00/0134/1f40/large_jpg/_08A4642-Pano-Edit_copyright_manuel_sa.jpg?1774614427`, title: 'Luz natural', text: 'Orientación estudiada para maximizar la luz en cada estación.' },
          { image: `${IMG}/69cb/f5a7/03fa/f12a/6b10/59f9/large_jpg/taliru-house-wright-inspires_21.jpg?1774974403`, title: 'Patios', text: 'Tres patios que organizan el programa y conectan con el jardín.' },
        ],
        bgColor: '#F5F0EB',
      },
      {
        type: 'location',
        mapImage: `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
        description: 'En el corazón de Fisherton, rodeada de árboles añosos y a minutos del centro.',
        stats: [
          { value: '600 m²', label: 'de terreno' },
          { value: '280 m²', label: 'cubiertos' },
          { value: '3', label: 'patios' },
        ],
        bgColor: '#2C2820',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
  {
    slug: 'residencia-sumare',
    name: 'Residencia Sumaré',
    category: 'Residencial',
    heroImage: `${IMG}/69c6/777f/88b5/3c00/0134/1f40/large_jpg/_08A4642-Pano-Edit_copyright_manuel_sa.jpg?1774614427`,
    sections: [
      {
        type: 'story',
        title: 'Transformar lo existente',
        text: 'Reforma integral de una casa de los años 50 en el macrocentro. La intervención conserva la estructura original y la abre hacia un patio interno que antes no existía.',
        image: `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69c6/777f/88b5/3c00/0134/1f40/large_jpg/_08A4642-Pano-Edit_copyright_manuel_sa.jpg?1774614427`,
          `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
          `${IMG}/69c5/104c/d139/4600/01de/9225/large_jpg/01_living_room_main.jpg?1774522471`,
        ],
      },
      {
        type: 'feature',
        title: 'Nuevo corazón',
        text: 'El patio central funciona como pulmón de la casa: ilumina, ventila y conecta visualmente todos los ambientes.',
        image: `${IMG}/69c5/104c/d139/4600/01de/9225/large_jpg/01_living_room_main.jpg?1774522471`,
        bgColor: '#ffffff',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
  {
    slug: 'casa-taliru',
    name: 'Casa Taliru',
    category: 'Residencial',
    heroImage: `${IMG}/69cb/f5a7/03fa/f12a/6b10/59f9/large_jpg/taliru-house-wright-inspires_21.jpg?1774974403`,
    sections: [
      {
        type: 'story',
        title: 'Tres generaciones, un techo',
        text: 'Vivienda multigeneracional diseñada para abuelos, padres y un adolescente. Tres niveles conectados por un patio central que articula lo privado y lo compartido.',
        image: `${IMG}/69ce/602a/88b5/3c00/0134/2545/large_jpg/02__6_DJI_20251115085651_0089_6_D_LE.jpg?1775132817`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69cb/f5a7/03fa/f12a/6b10/59f9/large_jpg/taliru-house-wright-inspires_21.jpg?1774974403`,
          `${IMG}/69ce/602a/88b5/3c00/0134/2545/large_jpg/02__6_DJI_20251115085651_0089_6_D_LE.jpg?1775132817`,
          `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
        ],
      },
      {
        type: 'feature',
        title: 'Convivir sin resignar',
        text: 'Cada unidad tiene su acceso independiente, pero comparten un gran espacio de estar y un jardín que los reúne.',
        image: `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
        bgColor: '#ffffff',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
  {
    slug: 'casa-del-rio',
    name: 'Casa del Río',
    category: 'Residencial',
    heroImage: `${IMG}/69ce/580f/ad37/3f01/80b4/f8e9/large_jpg/la-casa-del-tiempo-natura-futura_6.jpg?1775130664`,
    sections: [
      {
        type: 'story',
        title: 'El tiempo del río',
        text: 'Sobre la barranca del Paraná, una vivienda que funciona como reloj biológico. Cada espacio responde a un momento del día: la cocina al este, el estar al norte, los dormitorios al poniente.',
        image: `${IMG}/69ca/906f/8ecf/0f01/7f99/d560/large_jpg/scarlet-pavilion-duha-architects_31.jpg?1774882946`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69ce/580f/ad37/3f01/80b4/f8e9/large_jpg/la-casa-del-tiempo-natura-futura_6.jpg?1775130664`,
          `${IMG}/69ca/906f/8ecf/0f01/7f99/d560/large_jpg/scarlet-pavilion-duha-architects_31.jpg?1774882946`,
          `${IMG}/69cc/5c8a/88b5/3c00/0134/2312/large_jpg/_08A4735-Pano_copyright_manuel_sa.jpg?1775000746`,
        ],
      },
      {
        type: 'feature',
        title: 'Arquitectura y naturaleza',
        text: 'La casa se eleva sobre pilotes para no alterar el terreno natural. Madera, hormigón y vidrio dialogan con la vegetación ribereña.',
        image: `${IMG}/69cc/5c8a/88b5/3c00/0134/2312/large_jpg/_08A4735-Pano_copyright_manuel_sa.jpg?1775000746`,
        bgColor: '#ffffff',
      },
      {
        type: 'location',
        mapImage: `${IMG}/69ce/580f/ad37/3f01/80b4/f8e9/large_jpg/la-casa-del-tiempo-natura-futura_6.jpg?1775130664`,
        description: 'Costa Alta, sobre la barranca del Paraná con vista al río y las islas.',
        stats: [
          { value: '800 m²', label: 'de terreno' },
          { value: '190 m²', label: 'cubiertos' },
          { value: '180°', label: 'de vista al río' },
        ],
        bgColor: '#2C2820',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
  {
    slug: 'departamento-pichincha',
    name: 'Departamento Pichincha',
    category: 'Interiores',
    heroImage: `${IMG}/69c5/104c/d139/4600/01de/9225/large_jpg/01_living_room_main.jpg?1774522471`,
    sections: [
      {
        type: 'story',
        title: 'Luz en 56 metros',
        text: 'Renovación de un departamento en un edificio del siglo XIX en Pichincha. Un espacio concebido como paisaje interior donde la penumbra y la luz conviven.',
        image: `${IMG}/69bd/aa37/2adf/9301/8816/137a/large_jpg/atelie-gio-cozinha-nmdrq_30.jpg?1774037579`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69c5/104c/d139/4600/01de/9225/large_jpg/01_living_room_main.jpg?1774522471`,
          `${IMG}/69bd/aa37/2adf/9301/8816/137a/large_jpg/atelie-gio-cozinha-nmdrq_30.jpg?1774037579`,
          `${IMG}/69c6/777f/88b5/3c00/0134/1f40/large_jpg/_08A4642-Pano-Edit_copyright_manuel_sa.jpg?1774614427`,
        ],
      },
      {
        type: 'feature',
        title: 'Menos es más',
        text: 'Sin tabiques innecesarios, el espacio fluye. Cortinas, desniveles y cambios de material definen cada zona sin cerrarla.',
        image: `${IMG}/69c6/777f/88b5/3c00/0134/1f40/large_jpg/_08A4642-Pano-Edit_copyright_manuel_sa.jpg?1774614427`,
        bgColor: '#ffffff',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
  {
    slug: 'casa-si',
    name: 'Casa SI',
    category: 'Residencial',
    heroImage: `${IMG}/69cc/e761/a301/fc03/ed13/e809/large_jpg/casa-si-iraguen-vinuela-arquitectos_15.jpg?1775036274`,
    sections: [
      {
        type: 'story',
        title: 'Empezar de cero',
        text: 'Primera vivienda para una pareja que se muda a Roldán. Un programa compacto resuelto con muros de hormigón visto y una galería profunda que mira al oeste.',
        image: `${IMG}/69cb/b068/bacd/cd01/89fe/be28/large_jpg/casa-santa-maria-del-oro-mauricio-ceballos-x-architects_16.jpg?1774956680`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69cc/e761/a301/fc03/ed13/e809/large_jpg/casa-si-iraguen-vinuela-arquitectos_15.jpg?1775036274`,
          `${IMG}/69cb/b068/bacd/cd01/89fe/be28/large_jpg/casa-santa-maria-del-oro-mauricio-ceballos-x-architects_16.jpg?1774956680`,
          `${IMG}/69c6/8cc5/88b5/3c00/0134/1fed/large_jpg/1---Portada.jpg?1774619888`,
        ],
      },
      {
        type: 'feature',
        title: 'Hormigón y cielo',
        text: 'Muros de hormigón visto enmarcan vistas al campo. La galería oeste filtra el sol de la tarde y se convierte en el espacio favorito de la casa.',
        image: `${IMG}/69c6/8cc5/88b5/3c00/0134/1fed/large_jpg/1---Portada.jpg?1774619888`,
        bgColor: '#ffffff',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
  {
    slug: 'casa-santa-maria',
    name: 'Casa Santa María',
    category: 'Residencial',
    heroImage: `${IMG}/69cb/b068/bacd/cd01/89fe/be28/large_jpg/casa-santa-maria-del-oro-mauricio-ceballos-x-architects_16.jpg?1774956680`,
    sections: [
      {
        type: 'story',
        title: 'Con lo justo',
        text: 'En Pueblo Esther, con recursos limitados, construimos una vivienda de máxima expresión. Adobe, madera y chapa ondulada componen una arquitectura serena y sin pretensiones.',
        image: `${IMG}/69cc/e761/a301/fc03/ed13/e809/large_jpg/casa-si-iraguen-vinuela-arquitectos_15.jpg?1775036274`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69cb/b068/bacd/cd01/89fe/be28/large_jpg/casa-santa-maria-del-oro-mauricio-ceballos-x-architects_16.jpg?1774956680`,
          `${IMG}/69cc/e761/a301/fc03/ed13/e809/large_jpg/casa-si-iraguen-vinuela-arquitectos_15.jpg?1775036274`,
          `${IMG}/69ce/580f/ad37/3f01/80b4/f8e9/large_jpg/la-casa-del-tiempo-natura-futura_6.jpg?1775130664`,
        ],
      },
      {
        type: 'feature',
        title: 'Materia local',
        text: 'Cada material viene de la zona: adobe de la tierra del lugar, madera de demolición recuperada, chapa galvanizada que envejece con dignidad.',
        image: `${IMG}/69ce/580f/ad37/3f01/80b4/f8e9/large_jpg/la-casa-del-tiempo-natura-futura_6.jpg?1775130664`,
        bgColor: '#ffffff',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
  {
    slug: 'casa-ps',
    name: 'Casa PS',
    category: 'Residencial',
    heroImage: `${IMG}/69c6/8cc5/88b5/3c00/0134/1fed/large_jpg/1---Portada.jpg?1774619888`,
    sections: [
      {
        type: 'story',
        title: 'Lo esencial',
        text: 'En Ibarlucea, una casa que celebra la simplicidad. Volumen puro, materialidad reducida y una relación directa con el horizonte pampeano.',
        image: `${IMG}/69c6/62ee/03fa/f101/8996/923b/large_jpg/light-house-studioninedots_21.jpg?1774609147`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69c6/8cc5/88b5/3c00/0134/1fed/large_jpg/1---Portada.jpg?1774619888`,
          `${IMG}/69c6/62ee/03fa/f101/8996/923b/large_jpg/light-house-studioninedots_21.jpg?1774609147`,
          `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
        ],
      },
      {
        type: 'feature',
        title: 'Horizonte',
        text: 'La planta se estira de este a oeste siguiendo el recorrido del sol. Cada ventana enmarca un fragmento del paisaje rural.',
        image: `${IMG}/69cc/6b82/88b5/3c00/0134/2371/large_jpg/_MLVISIOARQLL_006_Editada.jpg?1775004635`,
        bgColor: '#ffffff',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
  {
    slug: 'casa-de-luz',
    name: 'Casa de Luz',
    category: 'Residencial',
    heroImage: `${IMG}/69c6/62ee/03fa/f101/8996/923b/large_jpg/light-house-studioninedots_21.jpg?1774609147`,
    sections: [
      {
        type: 'story',
        title: 'Un paisaje vertical',
        text: 'Hecha de cajas apiladas, Casa de Luz reimagina el hogar como un paisaje vertical de luz y aire. Una familia con dos hijos, profundamente arraigada en el barrio, quería crecer sin mudarse.',
        image: `${IMG}/69c6/8cc5/88b5/3c00/0134/1fed/large_jpg/1---Portada.jpg?1774619888`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69c6/62ee/03fa/f101/8996/923b/large_jpg/light-house-studioninedots_21.jpg?1774609147`,
          `${IMG}/69c6/8cc5/88b5/3c00/0134/1fed/large_jpg/1---Portada.jpg?1774619888`,
          `${IMG}/69cb/f5a7/03fa/f12a/6b10/59f9/large_jpg/taliru-house-wright-inspires_21.jpg?1774974403`,
        ],
      },
      {
        type: 'feature',
        title: 'Crecer en vertical',
        text: 'Tres niveles conectados por una escalera-patio que lleva luz cenital hasta la planta baja. Cada piso tiene su terraza propia.',
        image: `${IMG}/69cb/f5a7/03fa/f12a/6b10/59f9/large_jpg/taliru-house-wright-inspires_21.jpg?1774974403`,
        bgColor: '#ffffff',
      },
      {
        type: 'location',
        mapImage: `${IMG}/69c6/62ee/03fa/f101/8996/923b/large_jpg/light-house-studioninedots_21.jpg?1774609147`,
        description: 'En pleno centro de Rosario, entre medianeras. La verticalidad como estrategia.',
        stats: [
          { value: '120 m²', label: 'de terreno' },
          { value: '310 m²', label: 'cubiertos' },
          { value: '3', label: 'niveles' },
        ],
        bgColor: '#2C2820',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
  {
    slug: 'pabellon-pellegrini',
    name: 'Pabellón Pellegrini',
    category: 'Comercial',
    heroImage: `${IMG}/69ca/906f/8ecf/0f01/7f99/d560/large_jpg/scarlet-pavilion-duha-architects_31.jpg?1774882946`,
    sections: [
      {
        type: 'story',
        title: 'Ligero y reversible',
        text: 'Un espacio gastronómico sobre la costanera, diseñado para posarse sin huella. Estructura metálica liviana, cerramientos textiles y una cubierta que filtra la luz del río.',
        image: `${IMG}/69ce/580f/ad37/3f01/80b4/f8e9/large_jpg/la-casa-del-tiempo-natura-futura_6.jpg?1775130664`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69ca/906f/8ecf/0f01/7f99/d560/large_jpg/scarlet-pavilion-duha-architects_31.jpg?1774882946`,
          `${IMG}/69ce/580f/ad37/3f01/80b4/f8e9/large_jpg/la-casa-del-tiempo-natura-futura_6.jpg?1775130664`,
          `${IMG}/69cc/ee13/a301/fc01/89d9/e0a7/large_jpg/flipmod-ambit-narrative-design-and_15.jpg?1775038051`,
        ],
      },
      {
        type: 'feature',
        title: 'Gastronomía y paisaje',
        text: 'El pabellón se abre completamente hacia el río. En verano, los límites entre interior y exterior desaparecen.',
        image: `${IMG}/69cc/ee13/a301/fc01/89d9/e0a7/large_jpg/flipmod-ambit-narrative-design-and_15.jpg?1775038051`,
        bgColor: '#ffffff',
      },
      {
        type: 'triple',
        items: [
          { image: `${IMG}/69ca/906f/8ecf/0f01/7f99/d560/large_jpg/scarlet-pavilion-duha-architects_31.jpg?1774882946`, title: 'Estructura reversible', text: 'Se puede desmontar sin dejar huella en el terreno.' },
          { image: `${IMG}/69ce/580f/ad37/3f01/80b4/f8e9/large_jpg/la-casa-del-tiempo-natura-futura_6.jpg?1775130664`, title: 'Costanera', text: 'Ubicado sobre el paseo ribereño con vista directa al Paraná.' },
          { image: `${IMG}/69cc/ee13/a301/fc01/89d9/e0a7/large_jpg/flipmod-ambit-narrative-design-and_15.jpg?1775038051`, title: 'Luz filtrada', text: 'Cubierta perforada que crea patrones de luz cambiantes durante el día.' },
        ],
        bgColor: '#F5F0EB',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
]

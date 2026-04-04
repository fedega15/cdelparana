import type { ProjectDetail } from '@/types'

const IMG = 'https://images.adsttc.com/media/images'

const urloAbout = {
  type: 'about' as const,
  title: 'URLO',
  paragraphs: [
    'Estudio de arquitectura y diseño en Rosario. Espacios que priorizan la luz natural, la materialidad honesta y la conexión con el entorno.',
    'Fundado en 2016 por Martín Urlo, trabajamos con proporciones cuidadas y una búsqueda constante de equilibrio entre lo funcional y lo sensible.',
  ],
  image: `${IMG}/6228/89f3/3e4b/319c/fd00/002e/large_jpg/B0002560-bdp_copy.jpg?1646823915`,
  bgColor: '#C4B9A8',
}

export const projectDetails: ProjectDetail[] = [
  {
    slug: 'casa-holmberg',
    name: 'Casa Holmberg',
    category: 'Residencial',
    heroImage: `${IMG}/684f/3543/1dcf/f36a/c993/22d8/large_jpg/casa-la-deseada-claudia-notari_2.jpg?1750021492`,
    sections: [
      {
        type: 'story',
        title: 'Una casa que respira',
        text: 'En un lote arbolado de Fisherton, proyectamos una vivienda que combina claridad formal, eficiencia funcional e integración paisajística. Cada ambiente se abre al jardín a través de patios y galerías.',
        image: `${IMG}/684f/3543/1089/1b0f/94de/278a/large_jpg/casa-la-deseada-claudia-notari_1.jpg?1750021492`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/684f/3544/1dcf/f36a/c993/22d9/large_jpg/casa-la-deseada-claudia-notari_3.jpg?1750021491`,
          `${IMG}/684f/3542/1089/1b0f/94de/2788/large_jpg/casa-la-deseada-claudia-notari_4.jpg?1750021491`,
          `${IMG}/684f/3542/4bd2/9c01/7e63/272c/large_jpg/casa-la-deseada-claudia-notari_5.jpg?1750021489`,
        ],
      },
      {
        type: 'story',
        title: 'El proyecto',
        text: 'Ladrillo visto, hormigón y vidrio configuran una volumetría limpia que se posa sobre el terreno sin imponerse. La galería perimetral funciona como transición entre interior y exterior, regulando la luz y la temperatura.',
        image: `${IMG}/684f/3543/1dcf/f36a/c993/22d7/large_jpg/casa-la-deseada-claudia-notari_6.jpg?1750021489`,
        reversed: true,
        bgColor: '#ffffff',
      },
      {
        type: 'parallax',
        images: [
          `${IMG}/684f/3544/4bd2/9c01/7e63/272e/large_jpg/casa-la-deseada-claudia-notari_7.jpg?1750021489`,
          `${IMG}/684f/3545/4bd2/9c01/7e63/2730/large_jpg/casa-la-deseada-claudia-notari_8.jpg?1750021517`,
        ],
        bgColor: '#F5F0EB',
      },
      {
        type: 'feature',
        title: 'Vivir entre patios',
        text: 'Tres patios organizan la planta: uno de acceso, uno social y uno íntimo. Cada uno con su carácter, su vegetación y su relación con el cielo.',
        image: `${IMG}/684f/3544/1089/1b0f/94de/278b/large_jpg/casa-la-deseada-claudia-notari_9.jpg?1750021489`,
        bgColor: '#ffffff',
      },
      {
        type: 'triple',
        items: [
          { image: `${IMG}/684f/3543/4bd2/9c01/7e63/272d/large_jpg/casa-la-deseada-claudia-notari_10.jpg?1750021490`, title: 'Ladrillo visto', text: 'Envolvente cerámica que regula temperatura y envejece con gracia.' },
          { image: `${IMG}/684f/3543/1089/1b0f/94de/2789/large_jpg/casa-la-deseada-claudia-notari_11.jpg?1750021484`, title: 'Luz natural', text: 'Orientación estudiada para maximizar la luz en cada estación.' },
          { image: `${IMG}/684f/3544/1089/1b0f/94de/278c/large_jpg/casa-la-deseada-claudia-notari_12.jpg?1750021493`, title: 'Patios', text: 'Tres patios que organizan el programa y conectan con el jardín.' },
        ],
        bgColor: '#F5F0EB',
      },
      {
        type: 'location',
        mapImage: `${IMG}/684f/3545/1089/1b0f/94de/278e/large_jpg/casa-la-deseada-claudia-notari_13.jpg?1750021497`,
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
    heroImage: `${IMG}/5c21/20d1/08a5/e5c8/b900/0b20/large_jpg/048_javier_agustin_rojas_reforma_si_IMG_4794_high.jpg?1545674944`,
    sections: [
      {
        type: 'story',
        title: 'Transformar lo existente',
        text: 'Reforma integral de una casa de los años 50 en el macrocentro. La intervención conserva la estructura original y la abre hacia un patio interno que antes no existía.',
        image: `${IMG}/5c21/2006/08a5/e5c8/b900/0b1b/large_jpg/003_javier_agustin_rojas_reforma_si_IMG_4644_43_high.jpg?1545674739`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/5c21/201b/08a5/e516/a300/163f/large_jpg/008_javier_agustin_rojas_reforma_si_IMG_4677_high.jpg?1545674763`,
          `${IMG}/5c21/203c/08a5/e516/a300/1640/large_jpg/009_javier_agustin_rojas_reforma_si_IMG_4708_high.jpg?1545674795`,
          `${IMG}/5c21/2053/08a5/e5c8/b900/0b1d/large_jpg/018_javier_agustin_rojas_reforma_si_IMG_4712_high.jpg?1545674818`,
        ],
      },
      {
        type: 'feature',
        title: 'Nuevo corazón',
        text: 'El patio central funciona como pulmón de la casa: ilumina, ventila y conecta visualmente todos los ambientes.',
        image: `${IMG}/5c21/2066/08a5/e516/a300/1641/large_jpg/025_javier_agustin_rojas_reforma_si_IMG_4597_high.jpg?1545674838`,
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
    heroImage: `${IMG}/69cb/f1b0/88b5/3c00/0134/22f1/large_jpg/A7403385.jpg?1774973483`,
    sections: [
      {
        type: 'story',
        title: 'Tres generaciones, un techo',
        text: 'Vivienda multigeneracional diseñada para abuelos, padres y un adolescente. Tres niveles conectados por un patio central que articula lo privado y lo compartido.',
        image: `${IMG}/69cb/f1b0/88b5/3c00/0134/22f3/large_jpg/A7403397.jpg?1774973420`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/69cb/f1b0/88b5/3c00/0134/22f4/large_jpg/A7403433.jpg?1774973428`,
          `${IMG}/69cb/f1b0/88b5/3c00/0134/22f5/large_jpg/A7403466.jpg?1774973497`,
          `${IMG}/69cb/f1b0/88b5/3c00/0134/22f6/large_jpg/A7403508.jpg?1774973432`,
        ],
      },
      {
        type: 'feature',
        title: 'Convivir sin resignar',
        text: 'Cada unidad tiene su acceso independiente, pero comparten un gran espacio de estar y un jardín que los reúne.',
        image: `${IMG}/69cb/f1b0/88b5/3c00/0134/22f7/large_jpg/A7403559.jpg?1774973435`,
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
    heroImage: `${IMG}/6840/6ed5/c36d/4c00/019e/5aee/large_jpg/CC.Capco.Obra3.NTM.4.jpg?1749053231`,
    sections: [
      {
        type: 'story',
        title: 'El tiempo del río',
        text: 'Sobre la barranca del Paraná, una vivienda que funciona como reloj biológico. Cada espacio responde a un momento del día: la cocina al este, el estar al norte, los dormitorios al poniente.',
        image: `${IMG}/6840/6ed4/c36d/4c00/019e/5aeb/large_jpg/CC.Capco.Obra3.NTM.1.jpg?1749053180`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/6840/6ed5/c36d/4c00/019e/5aed/large_jpg/CC.Capco.Obra3.NTM.3.jpg?1749053192`,
          `${IMG}/6840/6ed5/c36d/4c00/019e/5aef/large_jpg/CC.Capco.Obra3.NTM.8.jpg?1749053272`,
          `${IMG}/6840/6ed6/c36d/4c00/019e/5af0/large_jpg/CC.Capco.Obra3.NTM.9.jpg?1749053192`,
        ],
      },
      {
        type: 'feature',
        title: 'Arquitectura y naturaleza',
        text: 'La casa se eleva sobre pilotes para no alterar el terreno natural. Madera, hormigón y vidrio dialogan con la vegetación ribereña.',
        image: `${IMG}/6840/6ed7/c36d/4c00/019e/5af1/large_jpg/CC.Capco.Obra3.NTM.10.jpg?1749053228`,
        bgColor: '#ffffff',
      },
      {
        type: 'location',
        mapImage: `${IMG}/6840/6ed7/c36d/4c00/019e/5af2/large_jpg/CC.Capco.Obra3.NTM.12.jpg?1749053192`,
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
    heroImage: `${IMG}/512d/25ed/b3fc/4b11/a700/f1f4/large_jpg/1331309962-1330480062-mainimage-chp-lapa-05-1000x666.jpg?1412162986`,
    sections: [
      {
        type: 'story',
        title: 'Luz en 56 metros',
        text: 'Renovación de un departamento en un edificio del siglo XIX en Pichincha. Un espacio concebido como paisaje interior donde la penumbra y la luz conviven.',
        image: `${IMG}/512d/25c3/b3fc/4b11/a700/f1ec/large_jpg/1331309946-1330481275-chp-lapa-31-1000x682.jpg?1412163100`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/512d/25b9/b3fc/4b11/a700/f1ea/large_jpg/1331309940-1330481239-chp-lapa-29-666x1000.jpg?1412163089`,
          `${IMG}/512d/25be/b3fc/4b11/a700/f1eb/large_jpg/1331309942-1330481257-chp-lapa-30-666x1000.jpg?1412163094`,
          `${IMG}/512d/25c8/b3fc/4b11/a700/f1ed/large_jpg/1331309949-1330481296-chp-lapa-32-1000x666.jpg?1412163106`,
        ],
      },
      {
        type: 'feature',
        title: 'Menos es más',
        text: 'Sin tabiques innecesarios, el espacio fluye. Cortinas, desniveles y cambios de material definen cada zona sin cerrarla.',
        image: `${IMG}/512d/25cd/b3fc/4b11/a700/f1ee/large_jpg/1331309953-1330481314-chp-lapa-33-666x1000.jpg?1412163110`,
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
    heroImage: `${IMG}/68d2/794a/0469/df00/01df/29e9/large_jpg/DSCF4440.jpg?1758624154`,
    sections: [
      {
        type: 'story',
        title: 'Empezar de cero',
        text: 'Primera vivienda para una pareja que se muda a Roldán. Un programa compacto resuelto con muros de hormigón visto y una galería profunda que mira al oeste.',
        image: `${IMG}/68d2/794b/0469/df00/01df/29eb/large_jpg/DSCF3621.jpg?1758624165`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/68d2/794b/0469/df00/01df/29ec/large_jpg/DSCF3660-2.jpg?1758624771`,
          `${IMG}/68d2/794c/0469/df00/01df/29ed/large_jpg/DSCF3672.jpg?1758624171`,
          `${IMG}/68d2/794c/0469/df00/01df/29ee/large_jpg/DSCF3710.jpg?1758624854`,
        ],
      },
      {
        type: 'feature',
        title: 'Hormigón y cielo',
        text: 'Muros de hormigón visto enmarcan vistas al campo. La galería oeste filtra el sol de la tarde y se convierte en el espacio favorito de la casa.',
        image: `${IMG}/68d2/794d/0469/df00/01df/29ef/large_jpg/DSCF3827.jpg?1758624252`,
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
    heroImage: `${IMG}/5972/244c/b22e/38c1/b800/019d/large_jpg/MuseoTaller001.jpg?1500652617`,
    sections: [
      {
        type: 'story',
        title: 'Con lo justo',
        text: 'En Pueblo Esther, con recursos limitados, construimos una vivienda de máxima expresión. Adobe, madera y chapa ondulada componen una arquitectura serena y sin pretensiones.',
        image: `${IMG}/5972/2452/b22e/38d0/7f00/00f1/large_jpg/MuseoTaller002.jpg?1500652622`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/5972/245a/b22e/38c1/b800/019e/large_jpg/MuseoTaller004.jpg?1500652631`,
          `${IMG}/5972/2497/b22e/38c1/b800/019f/large_jpg/MuseoTaller013.jpg?1500652692`,
          `${IMG}/5972/24a1/b22e/38c1/b800/01a0/large_jpg/MuseoTaller014.jpg?1500652702`,
        ],
      },
      {
        type: 'feature',
        title: 'Materia local',
        text: 'Cada material viene de la zona: adobe de la tierra del lugar, madera de demolición recuperada, chapa galvanizada que envejece con dignidad.',
        image: `${IMG}/5972/24aa/b22e/38c1/b800/01a1/large_jpg/MuseoTaller015.jpg?1500652711`,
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
    heroImage: `${IMG}/611d/0da1/f671/2401/654f/3a2b/large_jpg/mg-9708-ok.jpg?1629294014`,
    sections: [
      {
        type: 'story',
        title: 'Lo esencial',
        text: 'En Ibarlucea, una casa que celebra la simplicidad. Volumen puro, materialidad reducida y una relación directa con el horizonte pampeano.',
        image: `${IMG}/611d/0da2/f671/2401/654f/3a2d/large_jpg/mg-9264untitled-panorama8a-ok.jpg?1629294009`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/611d/0da2/f671/2401/654f/3a2e/large_jpg/mg-9429-ok.jpg?1629294014`,
          `${IMG}/611d/0da3/f7b5/4e01/6591/b9bd/large_jpg/mg-9385-ok.jpg?1629294014`,
          `${IMG}/611d/0da5/f671/2401/654f/3a2f/large_jpg/mg-9624-ok.jpg?1629294031`,
        ],
      },
      {
        type: 'feature',
        title: 'Horizonte',
        text: 'La planta se estira de este a oeste siguiendo el recorrido del sol. Cada ventana enmarca un fragmento del paisaje rural.',
        image: `${IMG}/611d/0da5/f7b5/4e01/6591/b9be/large_jpg/mg-9422-ok.jpg?1629294016`,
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
    heroImage: `${IMG}/5f4e/5576/b357/651a/0300/032e/large_jpg/02_-_Estudio_Galera_-_Jacaranda_-_PH._Diego_Medina.jpg?1598969191`,
    sections: [
      {
        type: 'story',
        title: 'Un paisaje vertical',
        text: 'Hecha de cajas apiladas, Casa de Luz reimagina el hogar como un paisaje vertical de luz y aire. Una familia con dos hijos, profundamente arraigada en el barrio, quería crecer sin mudarse.',
        image: `${IMG}/5f4e/558b/b357/651a/0300/0330/large_jpg/01_-_Estudio_Galera_-_Jacaranda_-_PH._Diego_Medina.jpg?1598969213`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/5f4e/5525/b357/651a/0300/032d/large_jpg/01.jpg?1598969107`,
          `${IMG}/5f4e/553a/b357/65f7/b000/029d/large_jpg/02.jpg?1598969127`,
          `${IMG}/5f4e/5658/b357/65f7/b000/02a3/large_jpg/03.jpg?1598969396`,
        ],
      },
      {
        type: 'feature',
        title: 'Crecer en vertical',
        text: 'Tres niveles conectados por una escalera-patio que lleva luz cenital hasta la planta baja. Cada piso tiene su terraza propia.',
        image: `${IMG}/5f4e/5681/b357/65f7/b000/02a4/large_jpg/04.jpg?1598969438`,
        bgColor: '#ffffff',
      },
      {
        type: 'location',
        mapImage: `${IMG}/68e3/c743/0e2f/1401/8bcc/f41f/large_jpg/casa-fp-estudio-cacau_6.jpg?1759758157`,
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
    heroImage: `${IMG}/5458/5a96/e58e/ce3e/f600/029e/large_jpg/01_Pabellon_Temporal_-_Ph.Federico_Cairoli_(low).jpg?1415076479`,
    sections: [
      {
        type: 'story',
        title: 'Ligero y reversible',
        text: 'Un espacio gastronómico sobre la costanera, diseñado para posarse sin huella. Estructura metálica liviana, cerramientos textiles y una cubierta que filtra la luz del río.',
        image: `${IMG}/5458/5aa8/e58e/ce4c/0800/0285/large_jpg/03_Pabellon_Temporal_-_Ph.Federico_Cairoli_(low).jpg?1415076499`,
        bgColor: '#F5F0EB',
      },
      {
        type: 'gallery',
        images: [
          `${IMG}/5458/5abe/e58e/ce4c/0800/0286/large_jpg/04_Pabellon_Temporal_-_Ph.Federico_Cairoli_(low).jpg?1415076521`,
          `${IMG}/5458/5ace/e58e/ce3e/f600/02a0/large_jpg/05_Pabellon_Temporal_-_Ph.Federico_Cairoli_(low).jpg?1415076542`,
          `${IMG}/5458/5ae2/e58e/ce4c/0800/0287/large_jpg/06_Pabellon_Temporal_-_Ph.Federico_Cairoli_(low).jpg?1415076563`,
        ],
      },
      {
        type: 'feature',
        title: 'Gastronomía y paisaje',
        text: 'El pabellón se abre completamente hacia el río. En verano, los límites entre interior y exterior desaparecen.',
        image: `${IMG}/5458/5aed/e58e/ce64/0100/0291/large_jpg/07_Pabellon_Temporal_-_Ph.Federico_Cairoli_(low).jpg?1415076574`,
        bgColor: '#ffffff',
      },
      {
        type: 'triple',
        items: [
          { image: `${IMG}/5458/5b01/e58e/ce64/0100/0292/large_jpg/08_Pabellon_Temporal_-_Ph.Federico_Cairoli_(low).jpg?1415076590`, title: 'Estructura reversible', text: 'Se puede desmontar sin dejar huella en el terreno.' },
          { image: `${IMG}/69cb/8c40/88b5/3c00/0134/2299/large_jpg/Nave_en_Golbardo-Hector_Navarro_-_William_Mulvihill_-11.jpg?1774947409`, title: 'Costanera', text: 'Ubicado sobre el paseo ribereño con vista directa al Paraná.' },
          { image: `${IMG}/69cb/8c41/88b5/3c00/0134/229b/large_jpg/Nave_en_Golbardo-Hector_Navarro_-_William_Mulvihill_-10.jpg?1774947421`, title: 'Luz filtrada', text: 'Cubierta perforada que crea patrones de luz cambiantes durante el día.' },
        ],
        bgColor: '#F5F0EB',
      },
      urloAbout,
      { type: 'contact' },
    ],
  },
]

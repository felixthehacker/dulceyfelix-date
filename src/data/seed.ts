import type { Memory } from '@/types/journal'

const now = new Date()

const PRIMERA_CITA_MEDIA = './media/primera-cita/'
const CASCADA_MEDIA = './media/cascada/'
const PICNIC_MEDIA = './media/picnic/'
const ARROZ_MEDIA = './media/arroz-chino/'
const CAFE_MEDIA = './media/cafe/'
const CAFE_BONITAS_MEDIA = './media/cafe-bonitas/'
const CAFE_ESPEJO_MEDIA = './media/cafe-espejo/'
const CAFE_ELLA_MEDIA = './media/cafe-ella/'
const CAFE_JUEGOS_MEDIA = './media/cafe-juegos/'
const CAFE_SALIENDO_MEDIA = './media/cafe-saliendo/'
const MEDIA_CACHE = '?v=2'

const primeraSalidaFotos = [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

const primeraSalidaMedia = [
  ...primeraSalidaFotos.map((numero, index) => ({
    kind: 'image' as const,
    src: `${PRIMERA_CITA_MEDIA}foto-${String(numero).padStart(2, '0')}.webp${MEDIA_CACHE}`,
    alt: `Fotografía ${index + 1} de nuestra primera salida, en el bus de vuelta`,
  })),
  { kind: 'video' as const, src: `${PRIMERA_CITA_MEDIA}video-01.mp4?v=3`, alt: 'Video que grabamos juntos en el bus, de vuelta' },
  { kind: 'video' as const, src: `${PRIMERA_CITA_MEDIA}video-02.mp4?v=3`, alt: 'Otro video de ese viaje de vuelta en el bus' },
]

export const seedMemories: Memory[] = [
  {
    id: 'primera-salida-2026-10-31',
    title: 'Nuestra primera salida',
    date: '2026-10-31',
    category: 'Cita',
    location: 'Fiorpan, Maturín',
    story: `Era la primera vez que nos íbamos a ver y los dos estábamos muy nerviosos. Yo trataba de que no fuera tan incómodo y fui lo más transparente posible. Ese día nos íbamos a ver a las diez; llegué un poco tarde porque vivo en otra ciudad, a una hora de Maturín.

Recuerdo que nos vimos en Fiorpan y, como siempre, Dulce estaba muy hermosa. Me viste llegar y conversamos sobre muchas cosas; la razón de salir era que yo iba a darte un regalo y una carta escrita a mano.

Nos tomamos una malta, comimos pizza y te compré unos Doritos más grandes que tu cabeza, jsjsjsjs. Salimos y fuimos a Mango Bajito, aprovechando que estaba cerca. Abrí mi sombrilla y la puse sobre ti para que el sol no te pegara tanto. Vimos muchas cosas bonitas y nos fuimos conociendo un poco más, aunque yo todavía estaba nervioso.

Cuando salimos, antes de que te fueras, pasamos por la feria del libro. Vimos varios libros bonitos y, al ver que uno te llamó la atención, quise comprártelo. Ese día fue el inicio de una historia que ahora espero que nunca acabe.

Después subimos al bus: yo iba al terminal y tú a tu casa. Ahí nos tomamos estas fotos y grabamos estos videos, querida.`,
    image: `${PRIMERA_CITA_MEDIA}foto-13.webp${MEDIA_CACHE}`,
    media: primeraSalidaMedia,
    createdAt: now.toISOString(),
  },
  {
    id: 'cascada-2026-11-17',
    title: 'Cita en La Cascada',
    date: '2026-11-17',
    category: 'Cita',
    location: 'Centro Comercial La Cascada, Maturín',
    story: `Esta fue nuestra segunda cita. Recuerdo que no me afeité el bigote porque me dijiste que se me veía bien (a la semana me dijiste que no, jsjsjss, y me lo quité). Ese día llegué un poco tarde, otra vez; todavía estoy aprendiendo a moverme por Maturín. Llegué a La Cascada y entré rápido, sabía que iba tarde y quería verte. Me viste entrar sosteniendo un ramo de rosas en la mano, y te lo di. Te veías tan hermosa ese día, y te lo dije; no paraba de ver lo hermosa que eras. Lamento si te incomodé, jsjs.

Recuerdo que comimos pizza; sabrosa que estaba. Increíble que entre los dos nos comimos una pizza grande, ya no me entraba más en el estómago, jsjsjs.

Me diste un llavero de Kirby, una mascarilla para las ojeras y una mascarilla negra para la cara — bueno, tú dijiste que era para la cara, pero ahí decía “para la nariz”, jjsjsj. La verdad estaba nervioso, pero no tanto como la primera vez. Jugamos ajedrez un rato; la verdad soy muy malo explicando, perdón. También te hice un truco con las cartas — te juro que no era magia negra, aunque sí soy negrito y te hice magia.

Fuimos a un arcade, bueno, si es que eso se puede llamar un arcade, jsjsjs. La verdad la pasé bien contigo; eres increíble. Paseamos por varias tiendas viendo cosas bonitas.`,
    image: `${CASCADA_MEDIA}foto-06.webp`,
    media: [
      ...[1, 2, 3, 4, 5, 6, 7].map((numero, index) => ({
        kind: 'image' as const,
        src: `${CASCADA_MEDIA}foto-${String(numero).padStart(2, '0')}.webp`,
        alt: `Fotografía ${index + 1} de nuestra cita en La Cascada`,
      })),
    ],
    createdAt: now.toISOString(),
  },
  {
    id: 'picnic-guaricha-2026-12-04',
    title: 'El pseudopicnic de La Guaricha',
    date: '2026-12-04',
    category: 'Cita',
    location: 'Parque de La Guaricha, Maturín',
    story: `Esta fue nuestra tercera cita. La intención era que hiciéramos un picnic y, la verdad, es lo que menos hicimos, jsjs. Vine con regalos para ti porque me encantas demasiado, y con un ramo de flores. Te vi, y estabas hermosa como siempre; cada día me enamoras más, cariño.

Llegamos al parque de La Guaricha y fuimos a pasear, a ver los animales. Nos sentamos a ver los regalos que te traje, y ver tu cara de emoción mientras los abrías era oro para mí.`,
    image: `${PICNIC_MEDIA}foto-09.webp`,
    media: [
      ...Array.from({ length: 16 }, (_, index) => ({
        kind: 'image' as const,
        src: `${PICNIC_MEDIA}foto-${String(index + 1).padStart(2, '0')}.webp`,
        alt: `Fotografía ${index + 1} de nuestro pseudopicnic en La Guaricha`,
      })),
    ],
    createdAt: now.toISOString(),
  },
  {
    id: 'arroz-chino-2026-12-04',
    title: 'Arroz chino (o eso decía la carta)',
    date: '2026-12-04',
    category: 'Cita',
    location: 'Un restaurante chino, Maturín',
    story: `De La Guaricha fuimos a un restaurante chino. Nos sentamos uno al lado del otro y pedimos arroz chino (aunque en la carta decía “arroz frito especial”; eso era arroz chino, sjdjsad). Mientras no tomamos fotos hablamos de nosotros. Estabas tan hermosa; eres tan hermosa. Estar contigo fue una de las mejores cosas que me pasaron este año :3`,
    image: `${ARROZ_MEDIA}foto-20.webp`,
    media: [
      ...Array.from({ length: 35 }, (_, index) => ({
        kind: 'image' as const,
        src: `${ARROZ_MEDIA}foto-${String(index + 1).padStart(2, '0')}.webp`,
        alt: `Fotografía ${index + 1} de nuestro arroz chino`,
      })),
    ],
    createdAt: now.toISOString(),
  },
  {
    id: 'cafe-dentro-2026-12-15',
    title: 'Dentro del café',
    date: '2026-12-15',
    category: 'Cita',
    location: 'Una cafetería cerca de la Plaza del Estudiante, Maturín',
    story: `Esta fue nuestra cuarta cita. Ese día no llegué tarde (menos mal). Te esperé en la Plaza del Estudiante, y cuando te vi te abracé fuerte. Estabas tan hermosa como siempre. Te di flores y fuimos a la cafetería para que vieras los regalos que te traje; me encanta tu cara de felicidad cuando te doy cositas, jjj.

Adentro pedimos dos mocachinos y un brownie. Nos tomamos fotos bonitas: me mordiste la oreja en una foto, y me besaste la mejilla. Amé cada momento contigo; tan bonito, tan íntimo, tan especial.`,
    image: `${CAFE_MEDIA}foto-40.webp`,
    media: [
      ...Array.from({ length: 46 }, (_, index) => ({
        kind: 'image' as const,
        src: `${CAFE_MEDIA}foto-${String(index + 1).padStart(2, '0')}.webp`,
        alt: `Fotografía ${index + 1} dentro del café`,
      })),
    ],
    createdAt: now.toISOString(),
  },
  {
    id: 'cafe-bonitas-2026-12-15',
    title: 'Fotos bonitas del café',
    date: '2026-12-15',
    category: 'Momento cotidiano',
    location: 'Una cafetería cerca de la Plaza del Estudiante, Maturín',
    story: `El café ese día estaba precioso: decoración navideña por todas partes, luces, flores y hasta un árbol de Navidad. En una pizarra escribieron “DOMA CAFÉ, MERRY Christmas”, y en un espejo quedó reflejado el ramo de flores que te traje. Hasta el café nos quiso bonito ese día, jjj.`,
    image: `${CAFE_BONITAS_MEDIA}foto-08.webp`,
    media: [
      ...Array.from({ length: 16 }, (_, index) => ({
        kind: 'image' as const,
        src: `${CAFE_BONITAS_MEDIA}foto-${String(index + 1).padStart(2, '0')}.webp`,
        alt: `Fotografía bonita ${index + 1} del café`,
      })),
    ],
    createdAt: now.toISOString(),
  },
  {
    id: 'cafe-espejo-2026-12-15',
    title: 'Espejo, espejito',
    date: '2026-12-15',
    category: 'Cita',
    location: 'Una cafetería cerca de la Plaza del Estudiante, Maturín',
    story: `Afuera de la cafetería había un espejo (alguien que lo limpie, por favor) y nos tomamos varias fotitos en él. Tan wapos que nos veíamos; somos el uno para el otro, cariño.`,
    image: `${CAFE_ESPEJO_MEDIA}foto-06.webp`,
    media: [
      ...Array.from({ length: 14 }, (_, index) => ({
        kind: 'image' as const,
        src: `${CAFE_ESPEJO_MEDIA}foto-${String(index + 1).padStart(2, '0')}.webp`,
        alt: `Fotografía ${index + 1} en el espejo del café`,
      })),
    ],
    createdAt: now.toISOString(),
  },
  {
    id: 'cafe-ella-2026-12-15',
    title: 'Fotos que te tomé',
    date: '2026-12-15',
    category: 'Momento cotidiano',
    location: 'Una cafetería cerca de la Plaza del Estudiante, Maturín',
    story: `Te tomé varias fotos donde salías hermosa, donde salías bonita; siempre eres tan hermosa, me encantas demasiado, corazón, jjj.`,
    image: `${CAFE_ELLA_MEDIA}foto-01.webp`,
    media: [
      ...Array.from({ length: 6 }, (_, index) => ({
        kind: 'image' as const,
        src: `${CAFE_ELLA_MEDIA}foto-${String(index + 1).padStart(2, '0')}.webp`,
        alt: `Fotografía ${index + 1} que le tomé a Dulce`,
      })),
    ],
    createdAt: now.toISOString(),
  },
  {
    id: 'cafe-juegos-2026-12-15',
    title: 'UNO, ajedrez y brownies',
    date: '2026-12-15',
    category: 'Cita',
    location: 'Una cafetería cerca de la Plaza del Estudiante, Maturín',
    story: `Nos sentamos afuera, jugamos UNO y ajedrez, y comimos brownies. Ese día me ganaste; ya estás aprendiendo más de ajedrez, corazón, jjj. Me encanta pasar tiempo contigo; eres tan hermosa, tan linda, tan amable. Cada día me enamoro más de ti.`,
    image: `${CAFE_JUEGOS_MEDIA}foto-06.webp`,
    media: [
      ...Array.from({ length: 11 }, (_, index) => ({
        kind: 'image' as const,
        src: `${CAFE_JUEGOS_MEDIA}foto-${String(index + 1).padStart(2, '0')}.webp`,
        alt: `Fotografía ${index + 1} jugando UNO y ajedrez`,
      })),
    ],
    createdAt: now.toISOString(),
  },
  {
    id: 'cafe-saliendo-2026-12-15',
    title: 'Saliendo del café',
    date: '2026-12-15',
    category: 'Cita',
    location: 'Una cafetería cerca de la Plaza del Estudiante, Maturín',
    story: `Saliendo del café nos tomamos unas cuantas fotitos también. Me encanta que contigo todo es tan íntimo, tan bonito. Tú eres Dulce y yo Félix; creo que juntos hacemos nuestra dulce felicidad. Te amo.`,
    image: `${CAFE_SALIENDO_MEDIA}foto-04.webp`,
    media: [
      ...Array.from({ length: 9 }, (_, index) => ({
        kind: 'image' as const,
        src: `${CAFE_SALIENDO_MEDIA}foto-${String(index + 1).padStart(2, '0')}.webp`,
        alt: `Fotografía ${index + 1} saliendo del café`,
      })),
    ],
    createdAt: now.toISOString(),
  },
]

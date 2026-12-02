import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Estudios Sociales (EGB Superior) · Los seres humanos en el espacio (ficha 4.2.1, págs. 7 y 8).
// Cada cálculo se revisó dos veces.

export const LECCIONES_ESPACIO: Record<string, TemaAbierto> = {
  'soc-geografia': {
    abierto: true,
    minutos: {1: 9, 2: 9, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La Tierra se formó hace unos 4 600 millones de años. Su superficie ha cambiado mucho: los continentes se mueven lentamente sobre placas tectónicas y hace unos 300 millones de años estaban unidos en un solo supercontinente, Pangea.'},
        {
          tipo: 'puntos',
          titulo: 'Las eras geológicas, en orden',
          puntos: [
            'Precámbrico: se forman la corteza, los océanos y la primera vida.',
            'Paleozoica: aparecen los peces, las plantas terrestres y los anfibios.',
            'Mesozoica: la era de los dinosaurios; Pangea se divide.',
            'Cenozoica: los mamíferos se extienden y aparece el ser humano.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Pangea y los continentes actuales',
          columnas: ['Pangea', 'Continentes actuales'],
          filas: [
            {aspecto: 'Época', a: 'Hace unos 300 millones de años.', b: 'Hoy.'},
            {aspecto: 'Tierras', a: 'Un solo supercontinente.', b: 'Varios continentes separados.'},
            {aspecto: 'Océanos', a: 'Un océano global, Pantalasa.', b: 'Varios océanos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las piezas que encajan',
          situacion: 'En un mapa, la costa de Sudamérica parece encajar con la de África. ¿Es casualidad?',
          explicacion: 'Teoría: Alfred Wegener propuso en 1912 la deriva continental. Pruebas: hay fósiles y rocas iguales en las dos costas. Explicación actual: la tectónica de placas muestra que los continentes se separaron al dividirse Pangea.',
        },
        {tipo: 'clave', texto: 'La Tierra tiene unos 4 600 millones de años. Pangea se dividió por el movimiento de las placas tectónicas (deriva continental, Wegener). Eras: Precámbrico, Paleozoica, Mesozoica (dinosaurios) y Cenozoica (mamíferos y ser humano).'},
      ],
      2: [
        {tipo: 'texto', texto: 'Cada continente tiene un relieve, unos ríos y unos climas propios, que influyen en la vida de su población. La latitud, la altitud y las corrientes marinas explican gran parte de esas diferencias.'},
        {
          tipo: 'puntos',
          titulo: 'Rasgos de cada continente',
          puntos: [
            'América: la cordillera de los Andes, el río Amazonas y todos los climas.',
            'África: el desierto del Sahara, el río Nilo y el monte Kilimanjaro.',
            'Europa: los Alpes, el río Danubio y climas templados.',
            'Asia: el Himalaya con el monte Everest, el río Yangtsé y los monzones.',
            'Oceanía: la Gran Barrera de Coral, el desierto australiano y miles de islas.',
            'Antártida: cubierta de hielo, con el clima más frío del planeta.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Clima tropical y clima polar',
          columnas: ['Tropical', 'Polar'],
          filas: [
            {aspecto: 'Temperatura', a: 'Cálida todo el año.', b: 'Muy fría todo el año.'},
            {aspecto: 'Ubicación', a: 'Cerca de la línea ecuatorial.', b: 'Cerca de los polos.'},
            {aspecto: 'Vegetación', a: 'Selvas y bosques.', b: 'Casi no hay: hielo y tundra.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Quito en la línea ecuatorial',
          situacion: 'Quito está casi sobre la línea ecuatorial, pero su clima es templado y no caluroso. ¿Por qué?',
          explicacion: 'Latitud: la cercanía al ecuador da muchas horas de sol todo el año. Altitud: Quito está a unos 2 800 metros y la temperatura baja con la altura. Conclusión: en Ecuador, la altitud cambia el clima tanto como la latitud.',
        },
        {tipo: 'clave', texto: 'América (Andes, Amazonas), África (Sahara, Nilo), Europa (Alpes, Danubio), Asia (Himalaya, Yangtsé, monzones), Oceanía (Gran Barrera de Coral) y Antártida (hielo). El clima depende de la latitud, la altitud y las corrientes.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Un mapa representa la superficie terrestre en un plano y a escala. Según lo que muestra hay distintos tipos, y todos se leen con unos elementos básicos: título, escala, leyenda, orientación y coordenadas.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos de mapas',
          puntos: [
            'Político: países, provincias, límites y capitales.',
            'Físico: relieve, montañas, llanuras y costas.',
            'Hidrográfico: ríos, lagos y cuencas.',
            'Demográfico: cómo se distribuye la población.',
            'Económico: actividades productivas y recursos.',
            'Topográfico: el relieve con detalle, mediante curvas de nivel.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Mapa político y mapa físico',
          columnas: ['Mapa político', 'Mapa físico'],
          filas: [
            {aspecto: 'Qué muestra', a: 'Divisiones creadas por las personas.', b: 'Formas naturales del terreno.'},
            {aspecto: 'Para qué sirve', a: 'Ubicar provincias y capitales.', b: 'Ubicar volcanes y cordilleras.'},
            {aspecto: 'Colores', a: 'Uno distinto para cada país o provincia.', b: 'Verdes y cafés según la altura.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Leer una escala',
          situacion: 'Un mapa tiene una escala de 1:100 000. Dos ciudades están a 5 cm en el mapa. ¿Qué distancia real las separa?',
          explicacion: 'Escala: 1 cm del mapa equivale a 100 000 cm reales, es decir, a 1 km. Cálculo: 5 × 1 km = 5 km. Lección: la escala permite medir distancias reales en el mapa.',
        },
        {tipo: 'clave', texto: 'Mapas: político (límites y capitales), físico (relieve), hidrográfico (aguas), demográfico (población), económico (actividades) y topográfico (curvas de nivel). Elementos: título, escala, leyenda, orientación y coordenadas.'},
      ],
    },
  },

  'soc-economia': {
    abierto: true,
    minutos: {1: 9, 2: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La economía se divide en sectores según el tipo de actividad. El sector primario obtiene recursos de la naturaleza; el secundario los transforma en productos elaborados. En Ecuador, el sector primario sigue siendo clave para las exportaciones.'},
        {
          tipo: 'comparacion',
          titulo: 'Sector primario y sector secundario',
          columnas: ['Sector primario', 'Sector secundario'],
          filas: [
            {aspecto: 'Qué hace', a: 'Obtiene recursos de la naturaleza.', b: 'Transforma esos recursos.'},
            {aspecto: 'Actividades', a: 'Agricultura, ganadería, pesca, minería y petróleo.', b: 'Industria, manufactura y construcción.'},
            {aspecto: 'En Ecuador', a: 'Banano, cacao, camarón, flores y petróleo.', b: 'Alimentos procesados, refinación y textiles.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Productos clave del Ecuador',
          puntos: [
            'Petróleo: la principal fuente de divisas durante décadas.',
            'Banano: Ecuador es uno de los mayores exportadores del mundo.',
            'Camarón: hoy es uno de los principales productos de exportación.',
            'Cacao fino de aroma: muy apreciado en el mundo.',
            'Flores: rosas de altura que se venden a muchos países.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Del cacao al chocolate',
          situacion: 'Un agricultor de Los Ríos cosecha cacao y una empresa de Guayaquil lo convierte en chocolate. ¿A qué sector pertenece cada uno?',
          explicacion: 'Agricultor: sector primario, porque obtiene el recurso de la naturaleza. Empresa de chocolate: sector secundario, porque transforma el cacao. Valor agregado: el chocolate vale mucho más que el cacao en grano.',
        },
        {tipo: 'clave', texto: 'Sector primario: obtiene recursos (agricultura, pesca, minería, petróleo). Secundario: los transforma (industria y construcción). Ecuador exporta sobre todo productos primarios: petróleo, banano, camarón, cacao y flores.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El sector terciario no produce bienes, sino servicios: comercio, transporte, turismo, educación, salud y finanzas. Hoy es el que más empleo da en Ecuador. El sector financiero y el Estado tienen papeles centrales en la economía.'},
        {
          tipo: 'puntos',
          titulo: 'Su papel en la economía',
          puntos: [
            'Sector financiero: bancos y cooperativas captan ahorros y dan créditos.',
            'Comercio y turismo: generan empleo y traen divisas.',
            'Estado: regula, recauda impuestos e invierte en obras y servicios públicos.',
            'Presupuesto General del Estado: el plan de ingresos y gastos públicos de cada año.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Bancos y cooperativas',
          columnas: ['Bancos', 'Cooperativas de ahorro y crédito'],
          filas: [
            {aspecto: 'Propiedad', a: 'De sus accionistas.', b: 'De sus socios.'},
            {aspecto: 'Control', a: 'La Superintendencia de Bancos.', b: 'La Superintendencia de Economía Popular y Solidaria.'},
            {aspecto: 'Enfoque', a: 'Clientes de todo tipo.', b: 'Sus socios y comunidades.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El Estado en la economía',
          situacion: 'El Estado cobra impuestos y con ese dinero construye una carretera que une a los productores de una provincia con el puerto. ¿Qué papel cumple?',
          explicacion: 'Recauda: obtiene ingresos con los impuestos. Invierte: construye infraestructura que la empresa privada no haría sola. Efecto: los productores llegan más rápido al puerto y venden más.',
        },
        {tipo: 'clave', texto: 'Sector terciario: servicios (comercio, turismo, transporte, educación, salud y finanzas); es el que más empleo da. Sector financiero: ahorro y crédito. Estado: regula, recauda e invierte.'},
      ],
    },
  },

  'soc-poblacion': {
    abierto: true,
    minutos: {1: 10, 2: 9, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los indicadores demográficos describen a una población: cuántas personas nacen, mueren, enferman o se mueven, y cómo están distribuidas. Sirven para planificar escuelas, hospitales y otros servicios.'},
        {
          tipo: 'puntos',
          titulo: 'Los indicadores',
          puntos: [
            'Natalidad: nacimientos por cada 1 000 habitantes en un año.',
            'Mortalidad: defunciones por cada 1 000 habitantes en un año.',
            'Morbilidad: la proporción de personas que enferman en una población.',
            'Fecundidad: el promedio de hijos por mujer.',
            'Densidad: habitantes por kilómetro cuadrado.',
            'Crecimiento natural: la natalidad menos la mortalidad.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Crecimiento natural y crecimiento total',
          columnas: ['Crecimiento natural', 'Crecimiento total'],
          filas: [
            {aspecto: 'Cómo se calcula', a: 'Nacimientos menos defunciones.', b: 'El natural más el saldo migratorio.'},
            {aspecto: 'Incluye la migración', a: 'No.', b: 'Sí.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Calcular la densidad',
          situacion: 'Una provincia tiene 500 000 habitantes y 10 000 km². ¿Cuál es su densidad de población?',
          explicacion: 'Fórmula: densidad = habitantes ÷ superficie. Cálculo: 500 000 ÷ 10 000 = 50 habitantes por km². Lectura: en promedio, viven 50 personas en cada kilómetro cuadrado.',
        },
        {tipo: 'clave', texto: 'Natalidad y mortalidad (por cada 1 000 habitantes al año), morbilidad (enfermos), fecundidad (hijos por mujer), densidad (habitantes ÷ km²) y crecimiento natural (natalidad − mortalidad).'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los indicadores socioeconómicos muestran cómo vive la población y cómo marcha la economía. Los más usados son el PIB, el Índice de Desarrollo Humano y los de precios y empleo.'},
        {
          tipo: 'puntos',
          titulo: 'Los indicadores',
          puntos: [
            'PIB: el valor de los bienes y servicios finales producidos en un año.',
            'IDH: mide la salud, la educación y los ingresos; va de 0 a 1.',
            'Inflación: el aumento general de los precios.',
            'Deflación: la baja general de los precios.',
            'Desempleo: las personas que buscan trabajo y no lo encuentran.',
            'Subempleo: las personas que trabajan menos horas o ganan menos de lo que necesitan.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'PIB e IDH',
          columnas: ['PIB', 'IDH'],
          filas: [
            {aspecto: 'Qué mide', a: 'La producción de la economía.', b: 'La calidad de vida de las personas.'},
            {aspecto: 'Incluye', a: 'Bienes y servicios.', b: 'Salud, educación e ingresos.'},
            {aspecto: 'Quién lo calcula', a: 'El banco central de cada país.', b: 'El PNUD, de Naciones Unidas.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Más riqueza no siempre es más bienestar',
          situacion: 'Un país tiene un PIB alto gracias a su petróleo, pero un IDH bajo. ¿Cómo puede ser?',
          explicacion: 'PIB alto: el país produce mucha riqueza. IDH bajo: esa riqueza no llega a la salud y la educación de la mayoría. Lección: el crecimiento económico no garantiza por sí solo el desarrollo humano.',
        },
        {tipo: 'clave', texto: 'PIB: producción del país. IDH (PNUD): salud, educación e ingresos, de 0 a 1. Inflación y deflación: los precios. Empleo, desempleo y subempleo: el trabajo.'},
      ],
      3: [
        {tipo: 'texto', texto: 'La migración es el movimiento de personas de un lugar a otro para vivir. En América Latina, durante los siglos XX y XXI hubo grandes migraciones: del campo a la ciudad y hacia otros países, sobre todo Estados Unidos y Europa.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos de migración',
          puntos: [
            'Migración interna: dentro del mismo país, como del campo a la ciudad.',
            'Migración externa: hacia otro país.',
            'Emigración: salir del propio país.',
            'Inmigración: llegar a vivir a otro país.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Causas y consecuencias',
          columnas: ['Causas', 'Consecuencias'],
          filas: [
            {aspecto: 'Económicas', a: 'La falta de empleo y la pobreza.', b: 'Las remesas que reciben las familias.'},
            {aspecto: 'Sociales', a: 'La violencia y la inseguridad.', b: 'Familias separadas.'},
            {aspecto: 'Culturales', a: 'El deseo de estudiar o de reunirse con familiares.', b: 'La mezcla de costumbres e idiomas.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las remesas',
          situacion: 'Una familia de Cañar recibe cada mes dinero de un hijo que trabaja en Estados Unidos. ¿Qué efectos tiene?',
          explicacion: 'Familia: mejora sus ingresos, construye su casa y educa a los hijos. País: las remesas son una fuente importante de divisas. Costo: la separación familiar y la salida de jóvenes del campo.',
        },
        {tipo: 'clave', texto: 'Migración interna o externa; emigración e inmigración. Causas: económicas, sociales y culturales. Consecuencias: remesas, familias separadas, salida de talentos e intercambio cultural.'},
      ],
    },
  },

  'soc-mundo': {
    abierto: true,
    minutos: {1: 9, 2: 9, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'América Latina es una de las regiones más desiguales del mundo. La pobreza no es solo falta de dinero: también es no tener acceso a salud, educación, vivienda digna o servicios básicos.'},
        {
          tipo: 'puntos',
          titulo: 'Formas de medir la pobreza',
          puntos: [
            'Pobreza por ingresos: el ingreso no alcanza para la canasta básica.',
            'Pobreza extrema: el ingreso no alcanza ni para la alimentación.',
            'Necesidades básicas insatisfechas: falta de vivienda, agua, educación o salud.',
            'Desigualdad: la riqueza se concentra en pocas manos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Causas y consecuencias',
          columnas: ['Causas', 'Consecuencias'],
          filas: [
            {aspecto: 'Económicas', a: 'El desempleo y los salarios bajos.', b: 'El trabajo informal.'},
            {aspecto: 'Sociales', a: 'La poca educación y la desigualdad.', b: 'La desnutrición y la deserción escolar.'},
            {aspecto: 'Políticas', a: 'La corrupción y los servicios públicos débiles.', b: 'La migración y los conflictos sociales.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El círculo de la pobreza',
          situacion: 'Una niña de una familia pobre deja la escuela para trabajar y ayudar en casa. ¿Por qué se habla de un círculo?',
          explicacion: 'Causa: la pobreza la obliga a dejar de estudiar. Efecto: sin estudios, de adulta tendrá empleos peor pagados. Círculo: sus hijos podrían repetir la historia. Salida: la educación y los programas sociales ayudan a romperlo.',
        },
        {tipo: 'clave', texto: 'Pobreza: por ingresos, extrema o por necesidades básicas insatisfechas. Causas: desempleo, desigualdad, poca educación y corrupción. Consecuencias: desnutrición, deserción escolar, informalidad y migración.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La globalización es la creciente conexión entre los países del mundo en la economía, la cultura, la política y la comunicación. Internet, el transporte y el comercio internacional la aceleraron desde fines del siglo XX.'},
        {
          tipo: 'puntos',
          titulo: 'Dimensiones de la globalización',
          puntos: [
            'Económica: comercio mundial, empresas transnacionales e inversión.',
            'Cultural: música, series, modas y costumbres que se difunden por el mundo.',
            'Tecnológica: internet y redes sociales que conectan al planeta.',
            'Política: organismos internacionales y acuerdos entre países.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Ventajas y desventajas',
          columnas: ['Ventajas', 'Desventajas'],
          filas: [
            {aspecto: 'Economía', a: 'Más comercio e inversión extranjera.', b: 'Competencia desigual para los pequeños productores.'},
            {aspecto: 'Cultura', a: 'Acceso a otras culturas y saberes.', b: 'Riesgo de perder la identidad propia.'},
            {aspecto: 'Tecnología', a: 'Información y comunicación inmediatas.', b: 'Brecha digital entre quienes tienen acceso y quienes no.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Un celular globalizado',
          situacion: 'Un celular se diseña en Estados Unidos, usa minerales de África, se arma en China y se vende en Ecuador. ¿Qué muestra este ejemplo?',
          explicacion: 'Producción global: cada parte se hace donde resulta más barato o conveniente. Comercio: el producto cruza muchas fronteras antes de llegar al usuario. Dependencia: un problema en un país afecta a todos los demás.',
        },
        {tipo: 'clave', texto: 'Globalización: conexión mundial en economía, cultura, tecnología y política. Ventajas: comercio y acceso a información. Desventajas: desigualdad, pérdida de identidad y brecha digital.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Para crecer juntos y negociar mejor con el resto del mundo, los países forman bloques de integración. Pueden ser económicos, como las zonas de libre comercio, o también políticos.'},
        {
          tipo: 'puntos',
          titulo: 'Bloques de integración',
          puntos: [
            'CAN: la Comunidad Andina, con Bolivia, Colombia, Ecuador y Perú.',
            'Mercosur: Argentina, Brasil, Paraguay y Uruguay, entre otros.',
            'Unión Europea: la integración más profunda, con una moneda común, el euro.',
            'ASEAN: la Asociación de Naciones del Sudeste Asiático.',
            'CELAC: reúne a los países de América Latina y el Caribe.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Comunidad Andina y Unión Europea',
          columnas: ['Comunidad Andina', 'Unión Europea'],
          filas: [
            {aspecto: 'Región', a: 'América del Sur.', b: 'El continente europeo.'},
            {aspecto: 'Moneda común', a: 'No tiene.', b: 'El euro, en la mayoría de sus miembros.'},
            {aspecto: 'Nivel de integración', a: 'Comercio y algunas normas comunes.', b: 'Mercado único, parlamento y leyes comunes.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Viajar con la cédula',
          situacion: 'Una ecuatoriana viaja a Colombia y al Perú mostrando solo su cédula, sin pasaporte. ¿Por qué puede hacerlo?',
          explicacion: 'Bloque: los cuatro países forman la Comunidad Andina. Acuerdo: la CAN permite viajar entre sus miembros con el documento de identidad. Beneficio: facilita el turismo, el comercio y el trabajo en la región.',
        },
        {tipo: 'clave', texto: 'Integración: CAN (Bolivia, Colombia, Ecuador y Perú), Mercosur y CELAC; Unión Europea (euro y mercado único); ASEAN en Asia. Buscan comercio, cooperación y más fuerza para negociar.'},
      ],
    },
  },

  'soc-geopolitica': {
    abierto: true,
    minutos: {1: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La geopolítica estudia cómo el territorio, los recursos y el poder influyen en las relaciones entre países. Hoy el mundo es multipolar: varias potencias compiten por influencia y forman grupos para defender sus intereses.'},
        {
          tipo: 'puntos',
          titulo: 'Grupos de países',
          puntos: [
            'G7: Alemania, Canadá, Estados Unidos, Francia, Italia, Japón y el Reino Unido.',
            'G20: las mayores economías del mundo, desarrolladas y emergentes.',
            'BRICS: Brasil, Rusia, India, China y Sudáfrica, al que se han sumado otros países.',
            'G5: economías emergentes (Brasil, China, India, México y Sudáfrica) que dialogaban con el G8.',
            'Tigres asiáticos: Corea del Sur, Taiwán, Hong Kong y Singapur, de crecimiento acelerado.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'G7 y BRICS',
          columnas: ['G7', 'BRICS'],
          filas: [
            {aspecto: 'Tipo de economías', a: 'Industrializadas.', b: 'Emergentes.'},
            {aspecto: 'Ejemplos', a: 'Estados Unidos, Japón y Alemania.', b: 'Brasil, China e India.'},
            {aspecto: 'Objetivo', a: 'Coordinar la economía de los países ricos.', b: 'Ganar peso frente a las potencias tradicionales.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Conflictos geopolíticos actuales',
          puntos: [
            'Rusia y Ucrania: conflicto armado iniciado con la invasión rusa de 2022.',
            'Israel y Palestina: un conflicto histórico por la tierra en Medio Oriente.',
            'Estados Unidos y China: competencia económica y tecnológica.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los Tigres asiáticos',
          situacion: 'En los años sesenta, Corea del Sur era más pobre que muchos países de América Latina; hoy es una potencia tecnológica. ¿Cómo lo logró?',
          explicacion: 'Educación: invirtió mucho en formar a su población. Industria: produjo para exportar, primero textiles y luego tecnología. Estado: guio el desarrollo junto con grandes empresas. Lección: por eso es uno de los Tigres asiáticos.',
        },
        {tipo: 'clave', texto: 'Geopolítica: territorio, recursos y poder. Grupos: G7 (industrializados), G20 (mayores economías), BRICS y G5 (emergentes) y Tigres asiáticos (Corea del Sur, Taiwán, Hong Kong y Singapur). Mundo multipolar.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const GE = 'soc-geografia';
const EC = 'soc-economia';
const PO = 'soc-poblacion';
const MU = 'soc-mundo';
const GP = 'soc-geopolitica';

export const PREGUNTAS_ESPACIO: Pregunta[] = [
  // ── Formación de la Tierra
  q('soc-ge-01', `${GE}-1`, D, 1, 'El supercontinente que reunía todas las tierras hace unos 300 millones de años se llamaba ____.', ['Pangea', 'Gondwana', 'Laurasia', 'Atlántida'], 0, [
    'Correcto: luego se dividió.',
    'Gondwana fue una de las partes en que se dividió Pangea.',
    'Laurasia fue la otra parte, al norte.',
    'La Atlántida es un mito.',
  ], {formato: 'completamiento'}),
  q('soc-ge-02', `${GE}-1`, PP, 2, 'Ordena las eras geológicas de la más antigua a la más reciente.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: Precámbrico, Paleozoica, Mesozoica y Cenozoica.',
    'El Precámbrico es el más antiguo.',
    'La Paleozoica va antes que la Mesozoica.',
    'La Cenozoica es la actual.',
  ], {formato: 'ordenamiento', elementos: ['Mesozoica', 'Precámbrico', 'Cenozoica', 'Paleozoica'], solucion: [1, 3, 0, 2]}),
  q('soc-ge-03', `${GE}-1`, PP, 1, 'La era de los dinosaurios fue la ____.', ['Mesozoica', 'Cenozoica', 'Paleozoica', 'Precámbrica'], 0, [
    'Correcto: terminó hace unos 66 millones de años.',
    'En la Cenozoica dominan los mamíferos.',
    'En la Paleozoica aún no había dinosaurios.',
    'En el Precámbrico solo había vida simple.',
  ], {formato: 'completamiento'}),
  q('soc-ge-04', `${GE}-1`, PP, 1, 'La teoría de la deriva continental fue propuesta por ____.', ['Alfred Wegener', 'Charles Darwin', 'Isaac Newton', 'Galileo Galilei'], 0, [
    'Correcto: en 1912.',
    'Darwin propuso la evolución por selección natural.',
    'Newton estudió la gravedad.',
    'Galileo fue astrónomo.',
  ], {formato: 'completamiento'}),

  // ── Relieve, hidrografía y clima
  q('soc-ge-05', `${GE}-2`, D, 1, 'El gran río de Sudamérica que atraviesa la Amazonía es el ____.', ['Amazonas', 'Nilo', 'Danubio', 'Yangtsé'], 0, [
    'Correcto: es el más caudaloso del mundo.',
    'El Nilo está en África.',
    'El Danubio está en Europa.',
    'El Yangtsé está en Asia.',
  ], {formato: 'completamiento'}),
  q('soc-ge-06', `${GE}-2`, PP, 2, 'Une cada continente con sus rasgos.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: Asia-Himalaya y monzones, África-Sahara y Nilo, Europa-Alpes y Danubio.',
    'El Sahara y el Nilo no están en Asia.',
    'Los Alpes están en Europa.',
    'El Himalaya está en Asia.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Asia', 'África', 'Europa'], derecha: ['Los Alpes y el Danubio', 'El Himalaya y los monzones', 'El Sahara y el Nilo']}, solucion: [1, 2, 0]}),
  q('soc-ge-07', `${GE}-2`, PP, 2, 'Quito, casi sobre la línea ecuatorial, tiene un clima templado sobre todo por ____.', ['su altitud', 'su cercanía al mar', 'la corriente de Humboldt', 'una latitud polar'], 0, [
    'Correcto: está a unos 2 800 metros.',
    'Quito está lejos del mar.',
    'La corriente influye en la Costa.',
    'Está casi en la latitud 0.',
  ], {formato: 'completamiento'}),
  q('soc-ge-08', `${GE}-2`, PP, 1, 'El continente cubierto de hielo, con el clima más frío del planeta, es ____.', ['la Antártida', 'Oceanía', 'Europa', 'Asia'], 0, [
    'Correcto: casi no tiene población permanente.',
    'Oceanía tiene climas variados, muchos cálidos.',
    'Europa es sobre todo templada.',
    'Asia tiene todos los climas.',
  ], {formato: 'completamiento'}),

  // ── Mapas
  q('soc-ge-09', `${GE}-3`, D, 1, 'El mapa que muestra países, límites y capitales es el ____.', ['político', 'físico', 'hidrográfico', 'topográfico'], 0, [
    'Correcto: muestra divisiones humanas.',
    'El físico muestra el relieve.',
    'El hidrográfico muestra las aguas.',
    'El topográfico muestra el relieve con curvas de nivel.',
  ], {formato: 'completamiento'}),
  q('soc-ge-10', `${GE}-3`, PP, 1, 'El mapa que representa el relieve con curvas de nivel es el ____.', ['topográfico', 'político', 'demográfico', 'económico'], 0, [
    'Correcto: muy útil para obras y excursiones.',
    'El político muestra límites.',
    'El demográfico muestra la población.',
    'El económico muestra actividades productivas.',
  ], {formato: 'completamiento'}),
  q('soc-ge-11', `${GE}-3`, PP, 2, 'En un mapa a escala 1:100 000, 5 cm equivalen en la realidad a ____.', ['5 km', '500 m', '50 km', '100 km'], 0, [
    'Correcto: cada centímetro equivale a 1 km.',
    'Serían 5 cm a escala 1:10 000.',
    'Serían 5 cm a escala 1:1 000 000.',
    'Es la cifra de la escala, no el resultado.',
  ], {formato: 'completamiento'}),
  q('soc-ge-12', `${GE}-3`, PP, 1, 'El elemento del mapa que explica el significado de los colores y símbolos es ____.', ['la leyenda', 'la escala', 'la orientación', 'el título'], 0, [
    'Correcto: sin ella el mapa no se entiende.',
    'La escala relaciona distancias.',
    'La orientación indica el norte.',
    'El título dice de qué trata el mapa.',
  ], {formato: 'completamiento'}),

  // ── Sectores primario y secundario
  q('soc-ec-01', `${EC}-1`, D, 1, 'La agricultura, la pesca y la extracción de petróleo pertenecen al sector ____.', ['primario', 'secundario', 'terciario', 'financiero'], 0, [
    'Correcto: obtienen recursos de la naturaleza.',
    'El secundario transforma los recursos.',
    'El terciario ofrece servicios.',
    'El financiero es parte de los servicios.',
  ], {formato: 'completamiento'}),
  q('soc-ec-02', `${EC}-1`, D, 1, 'Transformar el cacao en chocolate es una actividad del sector ____.', ['secundario', 'primario', 'terciario', 'público'], 0, [
    'Correcto: es industria.',
    'Cosechar el cacao sería primario.',
    'Vender el chocolate sería terciario.',
    'No es un sector productivo.',
  ], {formato: 'completamiento'}),
  q('soc-ec-03', `${EC}-1`, PP, 1, '¿Cuáles son productos primarios que exporta Ecuador?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: banano, camarón y flores.',
    'Los automóviles no son productos primarios.',
    'Los automóviles no son productos primarios.',
    'Los automóviles no son productos primarios.',
  ], {formato: 'seleccion', elementos: ['Banano', 'Camarón', 'Automóviles', 'Flores'], solucion: [0, 1, 3]}),
  q('soc-ec-04', `${EC}-1`, PP, 1, 'Durante décadas, la principal fuente de divisas del Ecuador ha sido ____.', ['el petróleo', 'el turismo', 'la industria automotriz', 'la tecnología'], 0, [
    'Correcto: se exporta desde 1972.',
    'El turismo aporta, pero menos.',
    'No es una actividad central.',
    'No es la principal.',
  ], {formato: 'completamiento'}),
  q('soc-ec-05', `${EC}-1`, PP, 2, 'El valor agregado es ____.', ['el valor que gana un producto al transformarse', 'el impuesto a las ventas', 'el precio de la materia prima', 'la deuda del país'], 0, [
    'Correcto: por eso conviene industrializar.',
    'Ese es el IVA.',
    'Es solo el punto de partida.',
    'No tiene relación.',
  ], {formato: 'completamiento'}),

  // ── Servicios, finanzas y Estado
  q('soc-ec-06', `${EC}-2`, D, 1, 'El comercio, el turismo y la educación pertenecen al sector ____.', ['terciario', 'primario', 'secundario', 'minero'], 0, [
    'Correcto: son servicios.',
    'El primario extrae recursos.',
    'El secundario transforma.',
    'La minería es primaria.',
  ], {formato: 'completamiento'}),
  q('soc-ec-07', `${EC}-2`, PP, 2, 'Las cooperativas de ahorro y crédito son controladas por la ____.', ['Superintendencia de Economía Popular y Solidaria', 'Superintendencia de Compañías', 'Contraloría General del Estado', 'Fiscalía General del Estado'], 0, [
    'Correcto: controla el sector popular y solidario.',
    'Esa controla a las compañías.',
    'La Contraloría controla los recursos públicos.',
    'La Fiscalía investiga delitos.',
  ], {formato: 'completamiento'}),
  q('soc-ec-08', `${EC}-2`, PP, 1, 'El plan anual de ingresos y gastos públicos se llama ____.', ['Presupuesto General del Estado', 'balanza de pagos', 'PIB', 'Código Tributario'], 0, [
    'Correcto: lo aprueba la Asamblea Nacional.',
    'Registra las transacciones con el exterior.',
    'Mide la producción.',
    'Es una ley sobre impuestos.',
  ], {formato: 'completamiento'}),
  q('soc-ec-09', `${EC}-2`, PP, 1, 'Cuando el Estado construye una carretera con los impuestos, cumple la función de ____.', ['invertir en obras públicas', 'producir petróleo', 'dar créditos', 'fijar los precios del mercado'], 0, [
    'Correcto: crea infraestructura para todos.',
    'No es esa función.',
    'Eso lo hace el sector financiero.',
    'No es esa función.',
  ], {formato: 'completamiento'}),
  q('soc-ec-10', `${EC}-2`, PP, 1, 'El sector que más empleo da hoy en Ecuador es el ____.', ['terciario o de servicios', 'primario', 'secundario', 'minero'], 0, [
    'Correcto: comercio y servicios ocupan a la mayoría.',
    'Es importante, pero emplea a menos personas.',
    'Emplea a menos personas.',
    'Emplea a pocas personas.',
  ], {formato: 'completamiento'}),

  // ── Indicadores demográficos
  q('soc-po-01', `${PO}-1`, D, 1, 'La densidad de población se calcula ____.', ['dividiendo los habitantes para la superficie en km²', 'restando los nacimientos y las defunciones', 'multiplicando la población por el PIB', 'sumando los inmigrantes'], 0, [
    'Correcto: habitantes por km².',
    'Eso es el crecimiento natural.',
    'No es un indicador demográfico.',
    'Eso es parte del saldo migratorio.',
  ], {formato: 'completamiento'}),
  q('soc-po-02', `${PO}-1`, PP, 2, 'Una provincia con 500 000 habitantes y 10 000 km² tiene una densidad de ____.', ['50 habitantes por km²', '5 000 habitantes por km²', '20 habitantes por km²', '510 000 habitantes por km²'], 0, [
    'Correcto: 500 000 ÷ 10 000 = 50.',
    'Sería dividir para 100.',
    'Sería dividir la superficie para la población por 1 000.',
    'Sería sumar en lugar de dividir.',
  ], {formato: 'completamiento'}),
  q('soc-po-03', `${PO}-1`, PP, 1, 'El promedio de hijos por mujer en una población se llama ____.', ['fecundidad', 'natalidad', 'morbilidad', 'mortalidad'], 0, [
    'Correcto: también se llama tasa global de fecundidad.',
    'La natalidad cuenta nacimientos por cada 1 000 habitantes.',
    'La morbilidad cuenta a los enfermos.',
    'La mortalidad cuenta las defunciones.',
  ], {formato: 'completamiento'}),
  q('soc-po-04', `${PO}-1`, PP, 2, 'Une cada indicador con lo que mide.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: natalidad-nacimientos, mortalidad-defunciones, morbilidad-enfermos.',
    'La natalidad no cuenta defunciones.',
    'La natalidad no cuenta enfermos.',
    'La mortalidad no cuenta enfermos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Natalidad', 'Mortalidad', 'Morbilidad'], derecha: ['Personas que enferman', 'Nacimientos por cada 1 000 habitantes', 'Defunciones por cada 1 000 habitantes']}, solucion: [1, 2, 0]}),

  // ── Indicadores socioeconómicos
  q('soc-po-05', `${PO}-2`, D, 1, 'El índice que mide salud, educación e ingresos, de 0 a 1, es el ____.', ['IDH', 'PIB', 'IPC', 'RUC'], 0, [
    'Correcto: lo calcula el PNUD.',
    'El PIB mide la producción.',
    'El IPC mide los precios.',
    'El RUC es un registro tributario.',
  ], {formato: 'completamiento'}),
  q('soc-po-06', `${PO}-2`, PP, 1, 'Una persona que trabaja menos horas de las que quisiera, o gana menos de lo que necesita, está en ____.', ['subempleo', 'desempleo', 'pleno empleo', 'jubilación'], 0, [
    'Correcto: tiene trabajo, pero insuficiente.',
    'El desempleado no tiene trabajo.',
    'El pleno empleo es un trabajo adecuado.',
    'La jubilación es el retiro.',
  ], {formato: 'completamiento'}),
  q('soc-po-07', `${PO}-2`, PP, 1, 'La baja general de los precios se llama ____.', ['deflación', 'inflación', 'devaluación', 'recesión'], 0, [
    'Correcto: es lo contrario de la inflación.',
    'La inflación es la subida de precios.',
    'La devaluación es la pérdida de valor de una moneda.',
    'La recesión es la caída de la producción.',
  ], {formato: 'completamiento'}),
  q('soc-po-08', `${PO}-2`, PP, 2, 'Un país con PIB alto pero IDH bajo muestra que ____.', ['la riqueza no llega a la salud y la educación de la mayoría', 'su población vive muy bien', 'no produce nada', 'no tiene habitantes'], 0, [
    'Correcto: crecer no basta para desarrollarse.',
    'El IDH bajo dice lo contrario.',
    'El PIB alto indica que produce.',
    'No tiene sentido.',
  ], {formato: 'completamiento'}),

  // ── Migración
  q('soc-po-09', `${PO}-3`, D, 1, 'Salir del propio país para vivir en otro se llama ____.', ['emigración', 'inmigración', 'migración interna', 'natalidad'], 0, [
    'Correcto: se emigra del país de origen.',
    'La inmigración es llegar a otro país.',
    'La migración interna es dentro del país.',
    'La natalidad son los nacimientos.',
  ], {formato: 'completamiento'}),
  q('soc-po-10', `${PO}-3`, PP, 1, 'Las remesas son ____.', ['el dinero que los migrantes envían a sus familias', 'los impuestos de los migrantes', 'los préstamos del FMI', 'las exportaciones de petróleo'], 0, [
    'Correcto: son una fuente importante de divisas.',
    'No son impuestos.',
    'No son préstamos.',
    'No son exportaciones.',
  ], {formato: 'completamiento'}),
  q('soc-po-11', `${PO}-3`, PP, 2, '¿Cuáles son causas de la migración?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: falta de empleo, violencia y reunificación familiar.',
    'Tener muchas oportunidades en el país propio no empuja a migrar.',
    'Tener muchas oportunidades en el país propio no empuja a migrar.',
    'Tener muchas oportunidades no es una causa.',
  ], {formato: 'seleccion', elementos: ['La falta de empleo', 'La violencia', 'Las muchas oportunidades en el país de origen', 'La reunificación familiar'], solucion: [0, 1, 3]}),
  q('soc-po-12', `${PO}-3`, PP, 1, 'El paso de las personas del campo a la ciudad dentro de un país es una migración ____.', ['interna', 'externa', 'internacional', 'transcontinental'], 0, [
    'Correcto: no cruza fronteras.',
    'La externa va a otro país.',
    'La internacional cruza fronteras.',
    'No cruza continentes.',
  ], {formato: 'completamiento'}),

  // ── Pobreza
  q('soc-mu-01', `${MU}-1`, D, 1, 'Cuando el ingreso de una familia no alcanza ni para la alimentación, se habla de ____.', ['pobreza extrema', 'pobreza relativa', 'clase media', 'riqueza'], 0, [
    'Correcto: es la forma más grave de pobreza.',
    'No es la más grave.',
    'No corresponde.',
    'No corresponde.',
  ], {formato: 'completamiento'}),
  q('soc-mu-02', `${MU}-1`, PP, 2, 'La pobreza por necesidades básicas insatisfechas mide ____.', ['la falta de vivienda, agua, educación o salud', 'solo el ingreso mensual', 'el PIB del país', 'la inflación'], 0, [
    'Correcto: mira las condiciones de vida.',
    'Esa es la pobreza por ingresos.',
    'No mide la pobreza.',
    'No mide la pobreza.',
  ], {formato: 'completamiento'}),
  q('soc-mu-03', `${MU}-1`, PP, 1, 'Una consecuencia de la pobreza es ____.', ['la deserción escolar', 'el aumento de las exportaciones', 'la baja inflación', 'el crecimiento del PIB'], 0, [
    'Correcto: muchos niños dejan la escuela para trabajar.',
    'No es una consecuencia de la pobreza.',
    'No es una consecuencia de la pobreza.',
    'No es una consecuencia de la pobreza.',
  ], {formato: 'completamiento'}),
  q('soc-mu-04', `${MU}-1`, PP, 1, 'América Latina es una de las regiones del mundo más ____.', ['desiguales', 'ricas', 'industrializadas', 'despobladas'], 0, [
    'Correcto: la riqueza está muy concentrada.',
    'No está entre las más ricas.',
    'No está entre las más industrializadas.',
    'No está entre las más despobladas.',
  ], {formato: 'completamiento'}),

  // ── Globalización
  q('soc-mu-05', `${MU}-2`, D, 1, 'La globalización es ____.', ['la creciente conexión entre los países en economía, cultura y comunicación', 'el aislamiento de los países', 'el regreso al feudalismo', 'la independencia de las colonias'], 0, [
    'Correcto: se aceleró con internet.',
    'Es lo contrario.',
    'No tiene relación.',
    'Es otro proceso histórico.',
  ], {formato: 'completamiento'}),
  q('soc-mu-06', `${MU}-2`, PP, 1, 'Una desventaja de la globalización es ____.', ['la brecha digital y la pérdida de identidad cultural', 'el acceso a la información', 'el aumento del comercio', 'la comunicación inmediata'], 0, [
    'Correcto: no todos se benefician por igual.',
    'Es una ventaja.',
    'Es una ventaja.',
    'Es una ventaja.',
  ], {formato: 'completamiento'}),
  q('soc-mu-07', `${MU}-2`, PP, 1, 'Las empresas que operan en muchos países a la vez se llaman ____.', ['transnacionales', 'cooperativas', 'artesanales', 'familiares'], 0, [
    'Correcto: son actores clave de la globalización.',
    'Son organizaciones de socios.',
    'Son de producción manual.',
    'Son de una familia.',
  ], {formato: 'completamiento'}),
  q('soc-mu-08', `${MU}-2`, PP, 2, 'Une cada dimensión de la globalización con su ejemplo.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: económica-comercio, cultural-música y series, tecnológica-internet.',
    'La económica no es la difusión de series.',
    'La económica no es internet.',
    'La cultural no es internet.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Dimensión económica', 'Dimensión cultural', 'Dimensión tecnológica'], derecha: ['Internet y redes sociales', 'Comercio mundial e inversión', 'Difusión de música, series y modas']}, solucion: [1, 2, 0]}),

  // ── Integración
  q('soc-mu-09', `${MU}-3`, D, 1, 'Ecuador forma parte de la Comunidad Andina junto con ____.', ['Bolivia, Colombia y Perú', 'Argentina, Brasil y Uruguay', 'Chile, Venezuela y Paraguay', 'México, Cuba y Panamá'], 0, [
    'Correcto: son los cuatro miembros actuales.',
    'Son miembros del Mercosur.',
    'No forman hoy la CAN.',
    'No son países andinos.',
  ], {formato: 'completamiento'}),
  q('soc-mu-10', `${MU}-3`, PP, 1, 'El bloque de integración que tiene una moneda común, el euro, es ____.', ['la Unión Europea', 'el Mercosur', 'la CAN', 'la ASEAN'], 0, [
    'Correcto: la mayoría de sus miembros usa el euro.',
    'No tiene moneda común.',
    'No tiene moneda común.',
    'No tiene moneda común.',
  ], {formato: 'completamiento'}),
  q('soc-mu-11', `${MU}-3`, PP, 2, 'Une cada bloque con sus miembros.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: ASEAN-sudeste asiático, Mercosur-Argentina y Brasil, CELAC-América Latina y el Caribe.',
    'La ASEAN no es el Mercosur.',
    'La ASEAN no reúne a América Latina.',
    'El Mercosur no es asiático.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['ASEAN', 'Mercosur', 'CELAC'], derecha: ['Países de América Latina y el Caribe', 'Sudeste asiático', 'Argentina, Brasil, Paraguay y Uruguay, entre otros']}, solucion: [1, 2, 0]}),
  q('soc-mu-12', `${MU}-3`, PP, 1, 'Los ciudadanos de la Comunidad Andina pueden viajar entre sus países ____.', ['con su documento de identidad, sin pasaporte', 'solo con visa', 'solo en avión', 'solo por trabajo'], 0, [
    'Correcto: facilita el turismo y el comercio.',
    'No necesitan visa para turismo.',
    'Pueden viajar por tierra también.',
    'También pueden viajar por turismo.',
  ], {formato: 'completamiento'}),

  // ── Geopolítica
  q('soc-gp-01', `${GP}-1`, D, 1, 'El grupo de economías emergentes formado por Brasil, Rusia, India, China y Sudáfrica se llama ____.', ['BRICS', 'G7', 'Mercosur', 'ASEAN'], 0, [
    'Correcto: su nombre son las iniciales de sus miembros.',
    'El G7 reúne a economías industrializadas.',
    'El Mercosur es sudamericano.',
    'La ASEAN es del sudeste asiático.',
  ], {formato: 'completamiento'}),
  q('soc-gp-02', `${GP}-1`, D, 1, 'Los Tigres asiáticos son ____.', ['Corea del Sur, Taiwán, Hong Kong y Singapur', 'China, Japón, India y Rusia', 'Brasil, México, Chile y Perú', 'Alemania, Francia, Italia y España'], 0, [
    'Correcto: crecieron muy rápido desde los años sesenta.',
    'No son los Tigres asiáticos.',
    'No son asiáticos.',
    'No son asiáticos.',
  ], {formato: 'completamiento'}),
  q('soc-gp-03', `${GP}-1`, D, 2, 'La geopolítica estudia ____.', ['cómo el territorio, los recursos y el poder influyen en las relaciones entre países', 'solo los mapas físicos', 'la historia antigua', 'el clima de los continentes'], 0, [
    'Correcto: une geografía y política.',
    'Es mucho más que los mapas.',
    'No se limita a la historia.',
    'Eso es climatología.',
  ], {formato: 'completamiento'}),
  q('soc-gp-04', `${GP}-1`, PP, 1, '¿Cuáles países forman el G7?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: Japón, Alemania y Canadá.',
    'Brasil no forma parte del G7.',
    'Brasil no forma parte del G7.',
    'Brasil no forma parte del G7.',
  ], {formato: 'seleccion', elementos: ['Japón', 'Brasil', 'Alemania', 'Canadá'], solucion: [0, 2, 3]}),
  q('soc-gp-05', `${GP}-1`, PP, 1, 'El G20 reúne a ____.', ['las mayores economías del mundo, desarrolladas y emergentes', 'solo a los países de América Latina', 'a los países más pobres', 'solo a los países europeos'], 0, [
    'Correcto: suman la mayor parte de la economía mundial.',
    'Reúne a países de todos los continentes.',
    'Reúne a las mayores economías.',
    'Reúne a países de todos los continentes.',
  ], {formato: 'completamiento'}),
  q('soc-gp-06', `${GP}-1`, PP, 2, 'El G5 agrupaba a economías emergentes como ____.', ['Brasil, China, India, México y Sudáfrica', 'Estados Unidos, Japón y Alemania', 'Ecuador, Perú y Bolivia', 'Francia, Italia y España'], 0, [
    'Correcto: dialogaban con el G8.',
    'Son economías industrializadas.',
    'No formaban el G5.',
    'Son economías industrializadas.',
  ], {formato: 'completamiento'}),
  q('soc-gp-07', `${GP}-1`, PP, 2, 'Une cada grupo con su descripción.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: G7-industrializadas, BRICS-emergentes, Tigres asiáticos-crecimiento acelerado.',
    'El G7 no es un grupo de economías emergentes.',
    'Los BRICS no son los Tigres asiáticos.',
    'El G7 no es asiático.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['G7', 'BRICS', 'Tigres asiáticos'], derecha: ['Economías emergentes que buscan más peso mundial', 'Economías asiáticas de crecimiento acelerado', 'Economías industrializadas']}, solucion: [2, 0, 1]}),
  q('soc-gp-08', `${GP}-1`, PP, 1, 'Que varias potencias compitan por la influencia mundial significa que el mundo es ____.', ['multipolar', 'unipolar', 'feudal', 'aislado'], 0, [
    'Correcto: hay varios polos de poder.',
    'Unipolar sería una sola potencia dominante.',
    'No tiene relación.',
    'Los países están muy conectados.',
  ], {formato: 'completamiento'}),
  q('soc-gp-09', `${GP}-1`, PP, 1, 'Corea del Sur logró su desarrollo sobre todo invirtiendo en ____.', ['educación e industria exportadora', 'minería de oro', 'agricultura de subsistencia', 'turismo de playa'], 0, [
    'Correcto: pasó de textiles a tecnología.',
    'No fue su base.',
    'No fue su base.',
    'No fue su base.',
  ], {formato: 'completamiento'}),
  q('soc-gp-10', `${GP}-1`, PP, 1, 'La competencia económica y tecnológica más importante de hoy se da entre ____.', ['Estados Unidos y China', 'Ecuador y Perú', 'Francia e Italia', 'Brasil y Argentina'], 0, [
    'Correcto: son las dos mayores economías.',
    'No es la principal competencia mundial.',
    'No es la principal competencia mundial.',
    'No es la principal competencia mundial.',
  ], {formato: 'completamiento'}),
];

import {tema as temaBase} from '../estructura-helpers';
import type {TemaAbierto} from '../preguntas-helpers';
import type {Bloque, Especialidad, Tema} from '../tipos';
import {LECCIONES_ANTIGUA} from './antigua';
import {LECCIONES_AMERICA} from './america';
import {LECCIONES_MODERNA} from './moderna';
import {LECCIONES_CONTEMPORANEA} from './contemporanea';
import {LECCIONES_ESPACIO} from './espacio';
import {LECCIONES_CONVIVENCIA} from './convivencia';

const ABIERTOS: Record<string, TemaAbierto> = {
  ...LECCIONES_ANTIGUA,
  ...LECCIONES_AMERICA,
  ...LECCIONES_MODERNA,
  ...LECCIONES_CONTEMPORANEA,
  ...LECCIONES_ESPACIO,
  ...LECCIONES_CONVIVENCIA,
};

/** Un tema de la ficha; si ya tiene lecciones escritas, se abre con su contenido. */
const tema = (id: string, nombre: string, lecciones: [titulo: string, objetivo: string][]): Tema => temaBase(id, nombre, lecciones, ABIERTOS[id]);

// Ficha técnica Ineval 2026, especialidad Ciencias Sociales (EGB Superior), sección 4.2.1: Conocimientos
// disciplinares (págs. 6 a 8). Una prueba de 60 preguntas en 120 minutos; los generales son los mismos de los otros
// cursos. Cada unidad es un tema grande de la ficha, cada tema uno de sus grupos y cada lección uno o dos subtemas,
// en el mismo orden. El PDF está en fuentes/Ficha Ciencias Sociales EGB Superior.pdf. Los ids llevan «soc-».

export const SOCIALES: Especialidad = {
  id: 'estudios-sociales-egb-superior',
  nombre: 'Estudios Sociales',
  nivel: 'EGB Superior (8.º a 10.º)',
  // Activa desde el 1 dic: los 17 temas escritos, con su diagnóstico.
  estado: 'activa',
  orden: 3,
  bloques: ['generales', 'soc-disciplinares'],
};

export const SOC_DISCIPLINARES: Bloque = {
  id: 'soc-disciplinares',
  nombre: 'Conocimientos de Estudios Sociales',
  descripcion: 'Conocimientos disciplinares de la especialidad.',
  compartido: false,
  preguntasExamen: 60,
  minutosExamen: 120,
  unidades: [
    {
      id: 'soc-historia',
      nombre: 'Historia e identidad',
      temas: [
        tema('soc-antigua', 'Origen de la humanidad y Edad Antigua', [
          ['El proceso de hominización', 'Reconocer las características de los homínidos en el proceso de hominización.'],
          ['La agricultura y la escritura', 'Explicar los cambios que trajeron la agricultura y la escritura.'],
          ['Las civilizaciones de Oriente', 'Reconocer las características de Mesopotamia, Egipto, India y China.'],
          ['Grecia y Roma', 'Reconocer las características de las civilizaciones del Mediterráneo.'],
        ]),
        tema('soc-medieval', 'Edad Media', [
          ['El islam', 'Explicar el surgimiento y la expansión del islam en la Edad Media.'],
          ['El cristianismo medieval', 'Explicar el surgimiento y la expansión del cristianismo en la Edad Media.'],
          ['El feudalismo', 'Reconocer las características sociales, políticas, económicas y culturales del feudalismo.'],
          ['Las cruzadas', 'Explicar las causas y consecuencias de las cruzadas.'],
          ['Humanismo y Renacimiento', 'Reconocer las características del humanismo y el Renacimiento.'],
        ]),
        tema('soc-aborigen', 'Época aborigen en América', [
          ['El poblamiento de América', 'Distinguir las teorías del poblamiento de América.'],
          ['Cazadores-recolectores y agrícolas incipientes', 'Reconocer las características de los primeros pobladores de América como cazadores-recolectores y sociedades agrícolas incipientes.'],
          ['Sociedades agrícolas superiores y supracomunales', 'Reconocer las características de las sociedades agrícolas superiores y supracomunales.'],
          ['Las culturas de Mesoamérica', 'Reconocer las características de mayas, aztecas, olmecas y zapotecas.'],
          ['Las culturas andinas antes de los incas', 'Reconocer las características de Tiahuanaco, Mochica, Nazca y Chavín.'],
          ['El origen y la expansión inca', 'Explicar el origen mítico e histórico del Imperio inca, sus métodos de conquista y sus principales incas.'],
          ['La organización del Imperio inca', 'Reconocer la religión, la arquitectura, la economía y la organización política y social del Imperio inca.'],
        ]),
        tema('soc-conquista', 'Conquista y colonización', [
          ['La llegada de los españoles', 'Explicar las causas y consecuencias de la llegada de los españoles a América.'],
          ['Las colonizaciones europeas', 'Distinguir los procesos de colonización española, anglosajona, portuguesa y francesa.'],
          ['La extracción de riqueza', 'Reconocer los mecanismos de extracción de riqueza del Imperio español.'],
          ['La sociedad colonial', 'Reconocer las características políticas, económicas, sociales y culturales de la sociedad colonial.'],
        ]),
        tema('soc-cambios', 'Cambios en el mundo', [
          ['Las revoluciones industriales', 'Explicar los cambios generados por la primera y la segunda Revolución Industrial.'],
          ['La Revolución francesa', 'Explicar el desarrollo, las causas y las consecuencias de la Revolución francesa.'],
          ['La Ilustración', 'Reconocer los postulados de los representantes de la Ilustración.'],
          ['La independencia de Estados Unidos', 'Explicar las causas y consecuencias de la independencia de Estados Unidos.'],
          ['Capitalismo y comunismo', 'Distinguir las características de los modos de producción capitalista y comunista.'],
        ]),
        tema('soc-independencia', 'Procesos independentistas latinoamericanos', [
          ['Los antecedentes de la independencia', 'Reconocer los antecedentes de los procesos independentistas latinoamericanos.'],
          ['Los procesos de independencia', 'Distinguir los procesos de Nueva Granada, Quito, Venezuela, Río de la Plata, Perú y México.'],
          ['Mestizos, indígenas y afrodescendientes', 'Reconocer el papel de mestizos, indígenas y afrodescendientes en la independencia.'],
          ['La Gran Colombia', 'Explicar la formación y la disolución de la Gran Colombia.'],
        ]),
        tema('soc-republica', 'Ecuador republicano', [
          ['El Estado oligárquico terrateniente (1830-1895)', 'Reconocer los aspectos sociales, políticos y económicos del Estado oligárquico terrateniente.'],
          ['El Estado liberal (1896-1960)', 'Reconocer los aspectos sociales, políticos y económicos del Estado liberal.'],
          ['Ecuador de 1979 a 2021', 'Explicar los cambios sociales y culturales del Ecuador entre 1979 y 2021.'],
        ]),
        tema('soc-siglo-xx', 'El mundo en el siglo XX', [
          ['El imperialismo', 'Reconocer las características del imperialismo.'],
          ['Las guerras mundiales', 'Explicar las causas y consecuencias de la Primera y la Segunda Guerra Mundial.'],
        ]),
        tema('soc-latam', 'América Latina en los siglos XX y XXI', [
          ['La Revolución rusa y América Latina', 'Explicar la influencia de la Revolución rusa en América Latina.'],
          ['El desarrollismo', 'Reconocer las características del desarrollismo en América Latina.'],
          ['Las dictaduras militares', 'Explicar las causas y los efectos de las dictaduras militares en América Latina.'],
          ['La Revolución cubana', 'Explicar las consecuencias de la Revolución cubana en América Latina.'],
          ['El neoliberalismo', 'Reconocer las características del neoliberalismo en América Latina.'],
        ]),
      ],
    },
    {
      id: 'soc-espacio',
      nombre: 'Los seres humanos en el espacio',
      temas: [
        tema('soc-geografia', 'Geografía física', [
          ['La formación de la Tierra', 'Explicar el proceso formativo de la Tierra, la gestación de los continentes y las eras geológicas.'],
          ['Relieve, hidrografía y clima', 'Reconocer el relieve, la hidrografía y el clima de los continentes.'],
          ['Los mapas', 'Distinguir los usos de los mapas políticos, físicos, hidrográficos, demográficos, económicos y topográficos.'],
        ]),
        tema('soc-economia', 'Economía y desarrollo', [
          ['Los sectores primario y secundario', 'Reconocer las actividades de los sectores primario y secundario de Ecuador.'],
          ['Servicios, finanzas y Estado', 'Explicar el rol del sector financiero, los servicios y el Estado en la economía del país.'],
        ]),
        tema('soc-poblacion', 'Población y movilidad', [
          ['Indicadores demográficos', 'Calcular e interpretar los indicadores demográficos.'],
          ['Indicadores socioeconómicos', 'Interpretar el PIB, el IDH, la inflación, el empleo, el desempleo y el subempleo.'],
          ['La migración en América Latina', 'Explicar las causas y consecuencias de la migración en los siglos XX y XXI.'],
        ]),
        tema('soc-mundo', 'América Latina y el mundo', [
          ['La pobreza en América Latina', 'Explicar las causas y consecuencias de la pobreza en América Latina.'],
          ['La globalización', 'Explicar el impacto de la globalización en América Latina.'],
          ['La integración regional', 'Distinguir los procesos de integración de América, Europa y Asia.'],
        ]),
        tema('soc-geopolitica', 'Geopolítica', [['Regiones y grupos geopolíticos', 'Reconocer los conflictos geopolíticos, la influencia de las potencias y los grupos económicos (BRICS, G5, G7, G20 y Tigres asiáticos).']]),
      ],
    },
    {
      id: 'soc-convivencia',
      nombre: 'Convivencia',
      temas: [
        tema('soc-diversidad', 'Diversidad e interculturalidad', [
          ['Los grupos étnicos de Ecuador', 'Reconocer las características de los grupos étnicos de Ecuador.'],
          ['Pueblos y nacionalidades indígenas', 'Reconocer las características de los pueblos y nacionalidades indígenas de Ecuador.'],
          ['La interculturalidad', 'Reconocer las características de la interculturalidad.'],
        ]),
        tema('soc-democracia', 'Democracia, deberes y derechos', [
          ['La democracia', 'Explicar el origen, los principios y las características de la democracia.'],
          ['Derechos y deberes ciudadanos', 'Reconocer los derechos y deberes de la Constitución de 2008.'],
          ['Los derechos colectivos', 'Reconocer los derechos colectivos de los pueblos y nacionalidades.'],
        ]),
        tema('soc-estado', 'El Estado', [
          ['Las cinco funciones del Estado', 'Reconocer las funciones Ejecutiva, Legislativa, Judicial, Electoral y de Transparencia y Control Social.'],
          ['Instituciones de control y seguridad', 'Reconocer las funciones de las Fuerzas Armadas, la Policía, la Fiscalía, las superintendencias, la Procuraduría y la Contraloría.'],
        ]),
      ],
    },
  ],
};

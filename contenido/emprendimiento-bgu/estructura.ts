import {tema as temaBase} from '../estructura-helpers';
import type {TemaAbierto} from '../preguntas-helpers';
import type {Bloque, Especialidad, Tema} from '../tipos';
import {LECCIONES_FINANZAS} from './finanzas';
import {LECCIONES_LEGAL} from './legal';
import {LECCIONES_MERCADO} from './mercado';
import {LECCIONES_ECONOMIA} from './economia';
import {LECCIONES_FORMULACION} from './formulacion';
import {LECCIONES_EVALUACION} from './evaluacion';

const ABIERTOS: Record<string, TemaAbierto> = {
  ...LECCIONES_FINANZAS,
  ...LECCIONES_LEGAL,
  ...LECCIONES_MERCADO,
  ...LECCIONES_ECONOMIA,
  ...LECCIONES_FORMULACION,
  ...LECCIONES_EVALUACION,
};

/** Un tema de la ficha; si ya tiene lecciones escritas, se abre con su contenido. */
const tema = (id: string, nombre: string, lecciones: [titulo: string, objetivo: string][]): Tema => temaBase(id, nombre, lecciones, ABIERTOS[id]);

// Ficha técnica Ineval 2026, especialidad Emprendimiento y Gestión (Bachillerato), sección 4.2.1: Conocimientos
// disciplinares (págs. 6 a 8). Una prueba de 60 preguntas en 120 minutos; los generales son los mismos de los otros
// cursos. Cada unidad es un tema grande de la ficha y cada lección, uno de sus subtemas, en el mismo orden.
// El PDF está en fuentes/Ficha Emprendimiento y Gestion Bachillerato.pdf. Los ids llevan «emp-». Receta: docs/plan-biologia.md.

export const EMPRENDIMIENTO: Especialidad = {
  id: 'emprendimiento-bgu',
  nombre: 'Emprendimiento y Gestión',
  nivel: 'Bachillerato',
  // Activa desde el 1 dic: los 15 temas escritos, con su diagnóstico.
  estado: 'activa',
  orden: 7,
  bloques: ['generales', 'emp-disciplinares'],
};

export const EMP_DISCIPLINARES: Bloque = {
  id: 'emp-disciplinares',
  nombre: 'Conocimientos de Emprendimiento y Gestión',
  descripcion: 'Conocimientos disciplinares de la especialidad.',
  compartido: false,
  preguntasExamen: 60,
  minutosExamen: 120,
  unidades: [
    {
      id: 'emp-finanzas',
      nombre: 'Planificación y control financiero',
      temas: [
        tema('emp-generalidades', 'Generalidades sobre emprendimiento', [
          ['El ecosistema emprendedor', 'Reconocer las características y los tipos de actores del ecosistema emprendedor.'],
          ['Conceptos financieros básicos', 'Distinguir capital, ingresos, egresos, utilidad neta o pérdida y proyecciones.'],
          ['Tipos de costos', 'Clasificar los costos de un emprendimiento en fijos, variables, directos e indirectos.'],
          ['Tipos de gastos', 'Clasificar los gastos de un emprendimiento en fijos, variables, operacionales y no operacionales.'],
          ['Costo hundido y costo de oportunidad', 'Usar los costos hundidos y el costo de oportunidad para decidir.'],
        ]),
        tema('emp-contabilidad', 'Fundamentos de contabilidad', [
          ['Activo, pasivo y patrimonio', 'Reconocer los componentes básicos de la contabilidad y la ecuación contable.'],
          ['Cuentas contables', 'Clasificar las cuentas contables de un emprendimiento.'],
          ['Estados financieros', 'Distinguir el balance general, el estado de resultados, el flujo de efectivo y el estado de cambios en el patrimonio.'],
        ]),
      ],
    },
    {
      id: 'emp-legal',
      nombre: 'Responsabilidad legal y social',
      temas: [
        tema('emp-constitucion', 'Requisitos para constituir un emprendimiento', [
          ['El RUC', 'Reconocer los requisitos para obtener el RUC de personas naturales y jurídicas.'],
          ['Comprobantes de venta', 'Distinguir los comprobantes de venta y cuándo se emiten.'],
        ]),
        tema('emp-tributos', 'Contribuciones tributarias', [['Principios tributarios', 'Reconocer los principios del régimen tributario ecuatoriano.']]),
        tema('emp-responsabilidad', 'Beneficios tributarios y responsabilidad social', [['Responsabilidad social del emprendedor', 'Reconocer acciones de responsabilidad social de un emprendimiento.']]),
      ],
    },
    {
      id: 'emp-mercado',
      nombre: 'Investigación de mercado y estadística',
      temas: [
        tema('emp-investigacion', 'Investigación de mercado', [
          ['Necesidades de los clientes', 'Identificar las necesidades de los clientes o usuarios.'],
          ['La investigación de campo', 'Distinguir los tipos, las características y los usos de una investigación de campo.'],
          ['Técnicas e instrumentos', 'Elegir técnicas e instrumentos para recolectar datos.'],
          ['Fuentes de información', 'Distinguir las fuentes de información primarias y secundarias.'],
        ]),
        tema('emp-estadistica', 'Análisis estadístico', [
          ['Población, muestra y variables', 'Reconocer los fundamentos de la estadística descriptiva.'],
          ['Tabulación y agrupación de datos', 'Organizar datos en tablas de frecuencias.'],
          ['Medidas estadísticas', 'Calcular e interpretar la media, la mediana, la moda y el rango.'],
          ['Gráficos estadísticos', 'Elegir e interpretar diagramas de barras, histogramas, polígonos de frecuencias y gráficos circulares.'],
        ]),
      ],
    },
    {
      id: 'emp-economia',
      nombre: 'Economía para la toma de decisiones',
      temas: [
        tema('emp-administracion', 'Administración en un emprendimiento', [
          ['Elementos de la administración', 'Reconocer los elementos de la administración.'],
          ['El proceso administrativo', 'Ordenar las etapas del proceso administrativo de un emprendimiento.'],
          ['El control', 'Reconocer los objetivos, elementos, requisitos, características y tipos de control.'],
          ['Eficacia y eficiencia', 'Aplicar los criterios de eficacia y eficiencia a la productividad.'],
        ]),
        tema('emp-micro', 'Microeconomía básica', [
          ['Oferta, demanda y mercado', 'Reconocer los conceptos de oferta, demanda, mercado, bienes, escasez y excedente.'],
          ['Los agentes microeconómicos', 'Explicar el impacto de los agentes microeconómicos en el emprendimiento.'],
          ['Análisis marginal', 'Calcular e interpretar el ingreso y el costo marginal.'],
        ]),
        tema('emp-macro', 'Macroeconomía básica', [
          ['Conceptos de macroeconomía', 'Reconocer la inflación, el PIB, las tasas de interés, los tipos de cambio y la balanza de pagos.'],
          ['Emprendedores y desarrollo', 'Explicar la influencia de los emprendedores en el desarrollo económico.'],
          ['Indicadores y emprendimiento', 'Explicar el impacto de los indicadores macroeconómicos en un emprendimiento.'],
        ]),
      ],
    },
    {
      id: 'emp-formulacion',
      nombre: 'Formulación del proyecto',
      temas: [
        tema('emp-idea', 'Generación de la idea', [
          ['Design thinking', 'Ordenar las etapas del design thinking y reconocer sus herramientas.'],
          ['Tipos de emprendimiento', 'Distinguir los tipos de emprendimiento.'],
        ]),
        tema('emp-organizacion', 'Organización estructural y operacional', [
          ['El lienzo de modelo de negocio', 'Reconocer los elementos del business model canvas y su orden.'],
          ['Organigrama y funciones', 'Interpretar un organigrama estructural y las funciones de cada departamento.'],
          ['El proceso productivo', 'Ordenar las etapas del proceso productivo de un emprendimiento.'],
        ]),
        tema('emp-inversion', 'Análisis para la inversión', [
          ['Capital de trabajo inicial', 'Calcular el capital de trabajo inicial de un emprendimiento.'],
          ['Punto de equilibrio', 'Calcular e interpretar el punto de equilibrio.'],
          ['Fuentes de financiamiento', 'Distinguir las fuentes de apalancamiento públicas y privadas.'],
          ['Interés simple y compuesto', 'Calcular el interés simple y el compuesto.'],
        ]),
        tema('emp-marketing', 'Marketing y comercio electrónico', [
          ['Segmentación del mercado', 'Segmentar el mercado de un emprendimiento.'],
          ['Marketing mix: 4P y 4C', 'Distinguir los elementos de las 4P y las 4C.'],
          ['Fijación de precios', 'Distinguir los métodos y las estrategias para fijar precios.'],
          ['El plan de marketing', 'Ordenar las etapas y los componentes de un plan de marketing.'],
          ['Comercio electrónico', 'Distinguir los tipos de comercio electrónico según su público o modelo de negocio.'],
          ['El embudo de conversión', 'Ordenar las etapas del embudo de ventas.'],
        ]),
      ],
    },
    {
      id: 'emp-evaluacion',
      nombre: 'Evaluación del proyecto',
      temas: [
        tema('emp-viabilidad', 'Viabilidad de un proyecto de emprendimiento', [
          ['Evaluación financiera: VAN y TIR', 'Aplicar la metodología para evaluar un proyecto de inversión.'],
          ['Pronóstico de ventas', 'Elaborar un pronóstico de ventas.'],
          ['Flujo de caja', 'Elaborar e interpretar el flujo de caja de un emprendimiento.'],
          ['Margen de contribución', 'Calcular el margen de contribución de un producto o servicio.'],
          ['Riesgos de un proyecto', 'Evaluar los riesgos de un proyecto de forma cualitativa y cuantitativa.'],
        ]),
      ],
    },
  ],
};

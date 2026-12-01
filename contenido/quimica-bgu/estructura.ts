import {tema as temaBase} from '../estructura-helpers';
import type {TemaAbierto} from '../preguntas-helpers';
import type {Bloque, Especialidad, Tema} from '../tipos';
import {LECCIONES_ATOMOS} from './atomos';
import {LECCIONES_DISOLUCIONES} from './disoluciones';
import {LECCIONES_ESTEQUIOMETRIA} from './estequiometria';
import {LECCIONES_GASES} from './gases';
import {LECCIONES_INORGANICA} from './inorganica';
import {LECCIONES_ORGANICA} from './organica';

const ABIERTOS: Record<string, TemaAbierto> = {
  ...LECCIONES_ATOMOS,
  ...LECCIONES_DISOLUCIONES,
  ...LECCIONES_ESTEQUIOMETRIA,
  ...LECCIONES_GASES,
  ...LECCIONES_INORGANICA,
  ...LECCIONES_ORGANICA,
};

/** Un tema de la ficha; si ya tiene lecciones escritas, se abre con su contenido. */
const tema = (id: string, nombre: string, lecciones: [titulo: string, objetivo: string][]): Tema => temaBase(id, nombre, lecciones, ABIERTOS[id]);

// Ficha técnica Ineval 2026, especialidad Química (Bachillerato), sección 4.2.1: Conocimientos disciplinares
// (págs. 6 a 8). Una prueba de 60 preguntas en 120 minutos; los generales son los mismos de los otros cursos.
// Cada lección es un subtema de la ficha, en el mismo orden. El PDF está en fuentes/Ficha Quimica Bachillerato.pdf.
// Los ids llevan «qui-» para no chocar con los de otros cursos. Receta: docs/plan-biologia.md.

export const QUIMICA: Especialidad = {
  id: 'quimica-bgu',
  nombre: 'Química',
  nivel: 'Bachillerato',
  // Activa desde el 1 dic: los 14 temas escritos, con su diagnóstico.
  estado: 'activa',
  orden: 5,
  bloques: ['generales', 'qui-disciplinares'],
};

export const QUI_DISCIPLINARES: Bloque = {
  id: 'qui-disciplinares',
  nombre: 'Conocimientos de Química',
  descripcion: 'Conocimientos disciplinares de la especialidad.',
  compartido: false,
  preguntasExamen: 60,
  minutosExamen: 120,
  unidades: [
    {
      id: 'qui-general',
      nombre: 'Química general',
      temas: [
        tema('qui-atomos', 'Los átomos y la tabla periódica', [
          ['Modelos atómicos', 'Distinguir los modelos atómicos de Dalton, Thomson, Rutherford y Bohr.'],
          ['Números cuánticos', 'Reconocer las características de los números cuánticos principal, secundario, magnético y de espín.'],
          ['La tabla periódica, el octeto y la valencia', 'Relacionar la posición de un elemento en la tabla periódica con sus propiedades, la regla del octeto y sus electrones de valencia.'],
          ['Configuración electrónica', 'Escribir la configuración electrónica con la regla de las diagonales y con la del gas noble.'],
          ['Propiedades periódicas', 'Explicar cómo varían el radio atómico, la electronegatividad, la afinidad electrónica y la energía de ionización.'],
          ['Metales y no metales', 'Comparar las propiedades físicas de los metales y los no metales.'],
        ]),
        tema('qui-enlaces', 'Enlaces químicos', [
          ['Enlace iónico, covalente y metálico', 'Distinguir los tipos de enlace químico.'],
          ['Fuerzas intermoleculares', 'Distinguir las fuerzas dipolo-dipolo, los puentes de hidrógeno y las fuerzas de dispersión de London.'],
        ]),
        tema('qui-reacciones', 'Reacciones químicas', [['Tipos de reacciones químicas', 'Clasificar las reacciones químicas: síntesis, descomposición, desplazamiento, redox, combustión, neutralización, reversibles e irreversibles.']]),
        tema('qui-dispersos', 'Química de sistemas dispersos', [
          ['Suspensiones, coloides y soluciones', 'Clasificar los sistemas dispersos.'],
          ['Concentración física', 'Calcular la concentración en masa-masa, masa-volumen, volumen-volumen y partes por millón.'],
          ['Concentración química', 'Calcular la molaridad, la molalidad, la normalidad y la fracción molar.'],
        ]),
        tema('qui-acido-base', 'Reacciones ácido-base', [
          ['Ácidos, bases y pares conjugados', 'Identificar la disociación iónica y los pares conjugados ácido-base.'],
          ['pH y pOH', 'Calcular el pH y el pOH de una solución.'],
        ]),
        tema('qui-estequiometria', 'Estequiometría', [
          ['Masa molecular', 'Calcular la masa molecular de un compuesto.'],
          ['Composición porcentual', 'Calcular la composición porcentual de los elementos de un compuesto.'],
          ['Cálculos estequiométricos', 'Resolver relaciones mol-mol, gramo-mol, gramo-gramo, volumen-volumen y mol-volumen en ecuaciones igualadas.'],
          ['Igualación de ecuaciones', 'Igualar ecuaciones químicas aplicando la ley de conservación de la materia.'],
        ]),
        tema('qui-conservacion', 'Leyes de conservación de la materia y energía', [['Reacciones endotérmicas y exotérmicas', 'Aplicar la conservación de la energía a las reacciones endotérmicas y exotérmicas.']]),
        tema('qui-cinetica', 'Cinética y equilibrio químico', [
          ['Reactivo limitante y en exceso', 'Determinar el reactivo limitante y el reactivo en exceso en una ecuación igualada.'],
          ['Rendimiento de una reacción', 'Calcular el rendimiento de una reacción en una ecuación igualada.'],
        ]),
        tema('qui-gases', 'Gases', [
          ['Propiedades de los gases', 'Reconocer la compresibilidad, la difusión, la resistencia y la expansibilidad de los gases.'],
          ['Leyes de Boyle, Charles y Gay-Lussac', 'Resolver ejercicios con las leyes de Boyle-Mariotte, Charles, Gay-Lussac y la ley combinada.'],
          ['Ley de los gases ideales', 'Resolver ejercicios con la ecuación de los gases ideales.'],
          ['Ley de Avogadro', 'Resolver ejercicios con la ley de Avogadro.'],
          ['Ley de Dalton', 'Resolver ejercicios con la ley de Dalton de las presiones parciales.'],
          ['Ley de Graham', 'Resolver ejercicios con la ley de Graham de la difusión.'],
        ]),
      ],
    },
    {
      id: 'qui-inorganica',
      nombre: 'Química inorgánica',
      temas: [
        tema('qui-inorganicos', 'Compuestos inorgánicos', [
          ['Compuestos binarios', 'Escribir la fórmula, el nombre y la reacción de formación de óxidos, hidruros, sales binarias y peróxidos.'],
          ['Compuestos ternarios', 'Escribir la fórmula, el nombre y la reacción de formación de hidróxidos, oxácidos y oxisales.'],
          ['Compuestos cuaternarios', 'Escribir la fórmula y el nombre de las oxisales ácidas, las sales básicas y las sales dobles.'],
        ]),
      ],
    },
    {
      id: 'qui-organica',
      nombre: 'Química orgánica',
      temas: [
        tema('qui-carbono', 'Compuestos de carbono', [
          ['Hibridación del carbono', 'Distinguir la hibridación sp³, sp² y sp del carbono.'],
          ['Hidrocarburos de cadena abierta', 'Escribir la fórmula y el nombre de alcanos, alquenos y alquinos.'],
          ['Hidrocarburos de cadena cerrada', 'Escribir la fórmula y el nombre de cicloalcanos, cicloalquenos y cicloalquinos.'],
          ['Hidrocarburos aromáticos', 'Escribir la fórmula y el nombre de los hidrocarburos aromáticos o bencénicos.'],
          ['Aplicaciones de los hidrocarburos', 'Relacionar los usos de alcanos, alquenos y alquinos con sus propiedades.'],
        ]),
        tema('qui-oxigenados', 'Compuestos oxigenados', [
          ['Alcoholes y éteres', 'Escribir la fórmula y el nombre de alcoholes y éteres.'],
          ['Aldehídos, cetonas, ácidos y ésteres', 'Escribir la fórmula y el nombre de aldehídos, cetonas, ácidos carboxílicos y ésteres.'],
          ['Aplicaciones de los oxigenados', 'Relacionar los usos de los compuestos oxigenados con sus propiedades.'],
        ]),
        tema('qui-nitrogenados', 'Compuestos nitrogenados', [
          ['Aminas, amidas y nitrilos', 'Escribir la fórmula y el nombre de aminas, amidas y nitrilos.'],
          ['Aplicaciones de los nitrogenados', 'Relacionar los usos de los compuestos nitrogenados con sus propiedades.'],
        ]),
        tema('qui-isomeros', 'Isómeros', [['Clases de isomería', 'Distinguir la isomería estructural (de cadena, posición y función) y la estereoisomería (geométrica y óptica).']]),
      ],
    },
  ],
};

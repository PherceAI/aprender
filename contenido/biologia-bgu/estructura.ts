import {tema as temaBase} from '../estructura-helpers';
import type {TemaAbierto} from '../preguntas-helpers';
import type {Bloque, Especialidad, Tema} from '../tipos';
import {LECCIONES_EVOLUCION} from './evolucion';
import {LECCIONES_DIVERSIDAD} from './diversidad';
import {LECCIONES_GENETICA} from './genetica';
import {LECCIONES_CELULAR} from './celular';
import {LECCIONES_ANIMAL_VEGETAL} from './animal-vegetal';
import {LECCIONES_CUERPO_HUMANO} from './cuerpo-humano';
import {LECCIONES_SALUD} from './salud';
import {LECCIONES_ACCION} from './accion';

const ABIERTOS: Record<string, TemaAbierto> = {...LECCIONES_EVOLUCION, ...LECCIONES_DIVERSIDAD, ...LECCIONES_GENETICA, ...LECCIONES_CELULAR, ...LECCIONES_ANIMAL_VEGETAL, ...LECCIONES_CUERPO_HUMANO, ...LECCIONES_SALUD, ...LECCIONES_ACCION};

/** Un tema de la ficha; si ya tiene lecciones escritas, se abre con su contenido. */
const tema = (id: string, nombre: string, lecciones: [titulo: string, objetivo: string][]): Tema => temaBase(id, nombre, lecciones, ABIERTOS[id]);

// Ficha técnica Ineval 2026, especialidad Biología (Bachillerato), sección 4.2.1: Conocimientos disciplinares
// (págs. 6 a 8). Una prueba de 60 preguntas en 120 minutos; los generales son los mismos de los otros cursos.
// Cada lección es un subtema de la ficha, en el mismo orden. El PDF está en fuentes/Ficha Biologia Bachillerato.pdf.
// Plan y avance: docs/plan-biologia.md. Los ids llevan «bio-» porque Ciencias Naturales ya usa nombres parecidos.

export const BIOLOGIA: Especialidad = {
  id: 'biologia-bgu',
  nombre: 'Biología',
  nivel: 'Bachillerato',
  // Activa desde el 1 dic: los 22 temas escritos, con su diagnóstico (docs/plan-biologia.md).
  estado: 'activa',
  orden: 4,
  bloques: ['generales', 'bio-disciplinares'],
};

export const BIO_DISCIPLINARES: Bloque = {
  id: 'bio-disciplinares',
  nombre: 'Conocimientos de Biología',
  descripcion: 'Conocimientos disciplinares de la especialidad.',
  compartido: false,
  preguntasExamen: 60,
  minutosExamen: 120,
  unidades: [
    {
      id: 'bio-evolucion',
      nombre: 'Evolución de los seres vivos',
      temas: [
        tema('bio-origen-vida', 'Origen de la vida', [['Teorías del origen de la vida', 'Distinguir las teorías sobre el origen de la vida y las pruebas de cada una.']]),
        tema('bio-biomoleculas', 'Biomoléculas', [
          ['Carbohidratos', 'Reconocer los tipos de carbohidratos y su función.'],
          ['Lípidos', 'Reconocer los tipos de lípidos y su función.'],
          ['Proteínas', 'Reconocer los tipos de proteínas, su estructura y su función.'],
          ['Vitaminas', 'Reconocer los tipos de vitaminas y lo que causa su falta.'],
        ]),
        tema('bio-proceso-evolutivo', 'Proceso evolutivo', [
          ['Teorías de la evolución', 'Comparar las teorías de la evolución biológica y sus pruebas.'],
          ['Especiación simpátrica y alopátrica', 'Explicar cómo se forman nuevas especies con y sin barrera geográfica.'],
        ]),
        tema('bio-taxonomia', 'Clasificación taxonómica', [
          ['Bacterias', 'Relacionar las características de las bacterias con su clasificación taxonómica.'],
          ['Protistas', 'Relacionar las características de los protistas con su clasificación taxonómica.'],
          ['Hongos', 'Relacionar las características de los hongos con su clasificación taxonómica.'],
          ['Plantas', 'Relacionar las características de las plantas con su clasificación taxonómica.'],
          ['Animales', 'Relacionar las características de los animales con su clasificación taxonómica.'],
        ]),
        tema('bio-adn', 'Procesos del ADN', [['Replicación, transcripción y traducción', 'Explicar cómo se copia el ADN y cómo su información se convierte en proteínas.']]),
        tema('bio-ciclo-celular', 'Ciclo celular', [
          ['Fases de la mitosis', 'Reconocer qué ocurre en cada fase de la mitosis.'],
          ['Gametogénesis', 'Explicar cómo se forman los óvulos y los espermatozoides.'],
        ]),
        tema('bio-herencia', 'Herencia y sus leyes', [
          ['Leyes de Mendel', 'Resolver ejercicios con las leyes de Mendel.'],
          ['Herencia no mendeliana', 'Resolver ejercicios con los principios no mendelianos.'],
        ]),
        tema('bio-mutaciones', 'Mutaciones y cambios del ADN', [
          ['Alteraciones génicas', 'Reconocer los tipos de alteraciones génicas.'],
          ['Alteraciones cromosómicas', 'Reconocer los tipos de alteraciones cromosómicas.'],
          ['Alteraciones genómicas', 'Reconocer los tipos de alteraciones genómicas.'],
        ]),
        tema('bio-biomas', 'Biomas y conservación de la biodiversidad', [
          ['Los biomas', 'Caracterizar tundras, taigas, bosques, estepas, praderas, sabanas, pastizales, chaparrales y desiertos.'],
          ['Conservación in situ y ex situ', 'Distinguir las estrategias de conservación in situ y ex situ de la biodiversidad.'],
        ]),
      ],
    },
    {
      id: 'bio-celular',
      nombre: 'Biología celular',
      temas: [
        tema('bio-organelos', 'Organelos celulares', [
          ['Funciones de los organelos', 'Relacionar cada organelo celular con su función.'],
          ['Transporte celular', 'Distinguir los tipos de transporte a través de la membrana.'],
        ]),
        tema('bio-metabolismo', 'Procesos metabólicos celulares', [['Tipos de metabolismo celular', 'Distinguir los tipos de metabolismo celular.']]),
      ],
    },
    {
      id: 'bio-animal-vegetal',
      nombre: 'Biología animal y vegetal',
      temas: [
        tema('bio-fisiologia-animal', 'Fisiología animal', [
          ['Tejidos animales', 'Reconocer las características de los tejidos animales.'],
          ['Digestión en animales', 'Distinguir los tipos de digestión en los animales.'],
          ['Respiración en animales', 'Explicar el proceso de respiración en los animales.'],
          ['Circulación en animales', 'Distinguir los tipos de circulación en los animales.'],
        ]),
        tema('bio-fisiologia-vegetal', 'Fisiología vegetal', [
          ['Tejidos vegetales', 'Reconocer las características de los tejidos vegetales.'],
          ['Estructuras vegetales', 'Reconocer las características de las estructuras de las plantas.'],
          ['Fotosíntesis', 'Explicar el proceso de fotosíntesis en las plantas.'],
          ['Transporte en las plantas', 'Explicar el transporte activo y pasivo de sustancias en las plantas.'],
          ['Reproducción de las plantas', 'Distinguir la reproducción asexual y sexual de las plantas.'],
          ['Hormonas vegetales', 'Relacionar cada hormona vegetal con su función.'],
        ]),
      ],
    },
    {
      id: 'bio-cuerpo-humano',
      nombre: 'Cuerpo humano y salud',
      temas: [
        tema('bio-aparatos', 'Aparato digestivo, excretor, circulatorio y respiratorio', [
          ['Aparato digestivo', 'Relacionar las estructuras del aparato digestivo con la digestión extracelular, intracelular y mixta.'],
          ['Aparato excretor', 'Relacionar las estructuras del aparato excretor con su función.'],
          ['Aparato circulatorio', 'Relacionar las estructuras del aparato circulatorio con su función.'],
          ['Aparato respiratorio', 'Relacionar las estructuras del aparato respiratorio con su función.'],
        ]),
        tema('bio-osteoartromuscular', 'Sistema osteoartromuscular', [
          ['Sistema óseo', 'Reconocer la estructura del sistema óseo.'],
          ['Sistema muscular', 'Reconocer la estructura del sistema muscular.'],
        ]),
        tema('bio-nervioso', 'Sistema nervioso', [
          ['Sistema nervioso central', 'Reconocer la estructura del sistema nervioso central.'],
          ['Sistema nervioso periférico', 'Reconocer la estructura del sistema nervioso periférico.'],
        ]),
        tema('bio-endocrino-inmune', 'Sistema endocrino e inmune', [
          ['Glándulas endocrinas', 'Relacionar cada glándula endocrina con su función.'],
          ['Sistema inmune', 'Reconocer la estructura del sistema inmune.'],
        ]),
        tema('bio-reproductor', 'Sistema reproductor, fecundación y desarrollo embrionario', [
          ['Aparato reproductor femenino', 'Reconocer la estructura del aparato reproductor femenino.'],
          ['Aparato reproductor masculino', 'Reconocer la estructura del aparato reproductor masculino.'],
          ['Desarrollo embrionario', 'Ordenar las etapas del desarrollo embrionario.'],
          ['Gestación humana', 'Ordenar las etapas de la gestación humana.'],
        ]),
        tema('bio-anticonceptivos-ets', 'Métodos anticonceptivos y enfermedades de transmisión sexual', [
          ['Métodos anticonceptivos', 'Reconocer las características de los métodos anticonceptivos.'],
          ['Enfermedades de transmisión sexual', 'Reconocer las características de las enfermedades de transmisión sexual.'],
        ]),
        tema('bio-enfermedades-alimentacion', 'Enfermedades relacionadas a la alimentación', [['Enfermedades por mala alimentación', 'Reconocer las enfermedades que produce una mala alimentación.']]),
      ],
    },
    {
      id: 'bio-accion',
      nombre: 'Biología en acción',
      temas: [
        tema('bio-biotecnologia', 'Aplicación de biotecnología', [['Ingeniería genética', 'Reconocer las características de las técnicas de ingeniería genética.']]),
        tema('bio-crecimiento-poblacional', 'Crecimiento poblacional', [['Modelos de crecimiento poblacional', 'Distinguir las características de los modelos de crecimiento poblacional.']]),
      ],
    },
  ],
};

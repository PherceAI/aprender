import {tema as temaBase} from '../estructura-helpers';
import type {TemaAbierto} from '../preguntas-helpers';
import type {Bloque, Especialidad, Tema} from '../tipos';
import {LECCIONES_ANTIGUA} from './antigua';
import {LECCIONES_MODERNA} from './moderna';
import {LECCIONES_CONTEMPORANEA} from './contemporanea';
import {LECCIONES_LOGICA} from './logica';
import {LECCIONES_CONOCIMIENTO} from './conocimiento';

const ABIERTOS: Record<string, TemaAbierto> = {
  ...LECCIONES_ANTIGUA,
  ...LECCIONES_MODERNA,
  ...LECCIONES_CONTEMPORANEA,
  ...LECCIONES_LOGICA,
  ...LECCIONES_CONOCIMIENTO,
};

/** Un tema de la ficha; si ya tiene lecciones escritas, se abre con su contenido. */
const tema = (id: string, nombre: string, lecciones: [titulo: string, objetivo: string][]): Tema => temaBase(id, nombre, lecciones, ABIERTOS[id]);

// Ficha técnica Ineval 2026, especialidad Filosofía (Bachillerato), sección 4.2.1: Conocimientos disciplinares
// (págs. 5 a 8). Una prueba de 60 preguntas en 120 minutos; los generales son los mismos de los otros cursos.
// Cada unidad es un tema grande de la ficha y cada lección, uno de sus subtemas, en el mismo orden.
// El PDF está en fuentes/Ficha Filosofia Bachillerato.pdf. Los ids llevan «fil-». Receta: docs/plan-biologia.md.

export const FILOSOFIA: Especialidad = {
  id: 'filosofia-bgu',
  nombre: 'Filosofía',
  nivel: 'Bachillerato',
  // Activa desde el 1 dic: los 18 temas escritos, con su diagnóstico.
  estado: 'activa',
  orden: 6,
  bloques: ['generales', 'fil-disciplinares'],
};

export const FIL_DISCIPLINARES: Bloque = {
  id: 'fil-disciplinares',
  nombre: 'Conocimientos de Filosofía',
  descripcion: 'Conocimientos disciplinares de la especialidad.',
  compartido: false,
  preguntasExamen: 60,
  minutosExamen: 120,
  unidades: [
    {
      id: 'fil-antigua',
      nombre: 'Filosofía antigua y medieval',
      temas: [
        tema('fil-origen', 'Origen de la racionalidad y la filosofía', [['Del mito al logos', 'Explicar el origen de la racionalidad y de la filosofía en Grecia.']]),
        tema('fil-presocraticos', 'Filosofía presocrática', [
          ['La escuela jónica', 'Reconocer las características y los postulados de la escuela jónica.'],
          ['Los filósofos monistas', 'Reconocer los postulados de Heráclito, Parménides y los demás monistas.'],
          ['Los filósofos pluralistas', 'Reconocer los postulados de Empédocles, Anaxágoras y los atomistas.'],
        ]),
        tema('fil-clasica', 'Sofistas, Sócrates, Platón y Aristóteles', [
          ['Los sofistas', 'Reconocer las características y los postulados de los sofistas.'],
          ['Sócrates', 'Explicar el método socrático, su ética y sus aportes.'],
          ['Platón', 'Explicar el mito de la caverna, la teoría de las ideas, la antropología, el conocimiento, la ética y la política de Platón.'],
          ['Aristóteles', 'Explicar la lógica, la ciencia, la metafísica, las causas, la ética y la política de Aristóteles.'],
        ]),
        tema('fil-helenistica', 'Filosofía helenística y romana', [
          ['Epicureísmo, estoicismo y escepticismo', 'Distinguir los postulados de las escuelas helenísticas.'],
          ['La filosofía romana', 'Reconocer las características de la filosofía romana y los postulados de Séneca, Epicteto, Marco Aurelio y Cicerón.'],
          ['El neoplatonismo', 'Reconocer los postulados del neoplatonismo.'],
        ]),
        tema('fil-medieval', 'Filosofía medieval', [
          ['La patrística', 'Reconocer las características y los postulados de la filosofía patrística.'],
          ['La escolástica', 'Reconocer las características y los postulados de la filosofía escolástica.'],
        ]),
      ],
    },
    {
      id: 'fil-moderna',
      nombre: 'Filosofía moderna',
      temas: [
        tema('fil-modernas', 'Corrientes modernas', [
          ['La filosofía renacentista', 'Reconocer las características y los postulados de la filosofía del Renacimiento.'],
          ['El racionalismo', 'Reconocer los postulados de Descartes, Spinoza y Leibniz.'],
          ['El empirismo', 'Reconocer los postulados de Locke, Berkeley y Hume.'],
        ]),
        tema('fil-ilustracion', 'Segundo período clásico', [
          ['La Ilustración', 'Reconocer las características y los postulados de la filosofía de la Ilustración.'],
          ['El criticismo de Kant', 'Explicar los postulados de Kant y su respuesta al problema del conocimiento.'],
          ['El idealismo de Hegel', 'Explicar el Absoluto, su devenir y el método dialéctico de Hegel.'],
        ]),
        tema('fil-siglo-xix', 'Últimas corrientes modernas', [
          ['Schopenhauer y Kierkegaard', 'Reconocer la reacción de Schopenhauer y Kierkegaard al criticismo y al idealismo.'],
          ['El materialismo naturalista', 'Reconocer las características y los postulados del materialismo naturalista.'],
          ['El positivismo', 'Reconocer las características y los postulados del positivismo.'],
          ['El utilitarismo', 'Reconocer las características y los postulados del utilitarismo.'],
          ['El irracionalismo vitalista', 'Reconocer los postulados del irracionalismo vitalista de Nietzsche.'],
        ]),
      ],
    },
    {
      id: 'fil-contemporanea',
      nombre: 'Filosofía contemporánea',
      temas: [
        tema('fil-cientificismo', 'Materialismo dialéctico y cientificismo', [
          ['El materialismo dialéctico', 'Reconocer las características y los postulados del materialismo dialéctico.'],
          ['El neorrealismo', 'Reconocer las características y los postulados del neorrealismo.'],
          ['El neopositivismo', 'Reconocer las características y los postulados del neopositivismo.'],
        ]),
        tema('fil-reaccion', 'Reacción al cientificismo', [
          ['El vitalismo', 'Reconocer los postulados del vitalismo de Bergson y Ortega y Gasset.'],
          ['El pragmatismo', 'Reconocer los postulados del pragmatismo.'],
          ['La fenomenología', 'Reconocer los postulados de la fenomenología.'],
          ['El existencialismo', 'Reconocer los postulados del existencialismo.'],
          ['La Escuela de Frankfurt', 'Reconocer los postulados de la Escuela de Frankfurt.'],
          ['Los posmodernos', 'Reconocer los postulados de la filosofía posmoderna.'],
          ['El estructuralismo', 'Reconocer los postulados del estructuralismo.'],
        ]),
      ],
    },
    {
      id: 'fil-latinoamerica',
      nombre: 'Filosofía latinoamericana',
      temas: [
        tema('fil-latinoamericana', 'Filosofía y pensamiento latinoamericano', [['La filosofía latinoamericana', 'Reconocer la categoría del «nosotros», la independencia teórica, la filosofía de la liberación, la descolonización y la emancipación.']]),
        tema('fil-ensayo', 'El ensayo latinoamericano', [['Tratado europeo y ensayo latinoamericano', 'Distinguir el tratado filosófico europeo del ensayo filosófico latinoamericano.']]),
      ],
    },
    {
      id: 'fil-logica-etica',
      nombre: 'Lógica y ética',
      temas: [
        tema('fil-logica', 'Lógica aristotélica', [
          ['Principios de la lógica y ciencias formales', 'Reconocer los principios de la lógica y distinguir las ciencias formales de las fácticas.'],
          ['El concepto', 'Definir y clasificar el concepto.'],
          ['El juicio y las proposiciones', 'Distinguir los tipos de juicio y la relación entre proposiciones universales y particulares, afirmativas y negativas.'],
          ['Inferencia, verdad y validez', 'Distinguir las formas de inferencia y las reglas de verdad y validez.'],
          ['Las figuras del silogismo', 'Estructurar las figuras del silogismo.'],
          ['Clases de silogismos', 'Clasificar los silogismos según su forma: categóricos, hipotéticos e irregulares.'],
        ]),
        tema('fil-falacias', 'Falacias, paradojas, sofismas y contradicciones', [
          ['Falacias formales e informales', 'Reconocer los tipos de falacias formales e informales.'],
          ['Paradojas, sofismas y contradicciones', 'Distinguir las paradojas, los sofismas y las contradicciones lógicas.'],
        ]),
        tema('fil-simbolica', 'Lógica simbólica y matemática', [
          ['Operaciones fundamentales', 'Reconocer las operaciones fundamentales de la lógica proposicional.'],
          ['Tablas de verdad', 'Resolver tablas de verdad.'],
          ['Tautologías, contradicciones y contingencias', 'Identificar tautologías, contradicciones y contingencias.'],
        ]),
        tema('fil-etica', 'Ética, moral y valores', [
          ['Clases de ética', 'Distinguir la ética autónoma, heterónoma, empírica y racional.'],
          ['El acto moral', 'Reconocer los elementos del acto moral, las fuentes de la moralidad, el eudemonismo y el determinismo.'],
          ['Teorías de los valores', 'Distinguir las teorías objetivistas y subjetivistas de los valores.'],
        ]),
      ],
    },
    {
      id: 'fil-conocimiento-verdad',
      nombre: 'El conocimiento y la verdad',
      temas: [
        tema('fil-conocimiento', 'El conocimiento', [
          ['Formas y tipos de conocimiento', 'Distinguir las formas y los tipos de conocimiento.'],
          ['La posibilidad del conocimiento', 'Distinguir escepticismo, dogmatismo, relativismo, subjetivismo, pragmatismo y criticismo.'],
          ['El origen del conocimiento', 'Distinguir empirismo, racionalismo, intelectualismo y apriorismo.'],
          ['La esencia del conocimiento', 'Explicar la relación entre sujeto y objeto, y la existencia y composición de la realidad.'],
        ]),
        tema('fil-verdad', 'La verdad', [['Concepciones de la verdad', 'Distinguir la verdad como correspondencia, interpretación, perspectiva y juego de poder.']]),
      ],
    },
  ],
};

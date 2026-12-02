import {CCNN, CCNN_DISCIPLINARES} from './ccnn-egb-superior/estructura';
import {EGB, EGB_DISCIPLINARES} from './egb-elemental-media/estructura';
import {DIAGNOSTICO_EGB} from './egb-elemental-media/diagnostico';
import {PREGUNTAS_MATEMATICA} from './egb-elemental-media/matematica';
import {PREGUNTAS_LENGUA} from './egb-elemental-media/lengua';
import {PREGUNTAS_NATURALES} from './egb-elemental-media/naturales';
import {PREGUNTAS_SOCIALES} from './egb-elemental-media/sociales';
import {PREGUNTAS_CCNN} from './ccnn-egb-superior/preguntas';
import {BIOLOGIA, BIO_DISCIPLINARES} from './biologia-bgu/estructura';
import {PREGUNTAS_EVOLUCION} from './biologia-bgu/evolucion';
import {PREGUNTAS_DIVERSIDAD} from './biologia-bgu/diversidad';
import {PREGUNTAS_GENETICA} from './biologia-bgu/genetica';
import {PREGUNTAS_CELULAR} from './biologia-bgu/celular';
import {PREGUNTAS_ANIMAL_VEGETAL} from './biologia-bgu/animal-vegetal';
import {PREGUNTAS_CUERPO_HUMANO} from './biologia-bgu/cuerpo-humano';
import {PREGUNTAS_SALUD} from './biologia-bgu/salud';
import {PREGUNTAS_ACCION} from './biologia-bgu/accion';
import {DIAGNOSTICO_BIOLOGIA} from './biologia-bgu/diagnostico';
import {QUIMICA, QUI_DISCIPLINARES} from './quimica-bgu/estructura';
import {PREGUNTAS_ATOMOS} from './quimica-bgu/atomos';
import {PREGUNTAS_DISOLUCIONES} from './quimica-bgu/disoluciones';
import {PREGUNTAS_ESTEQUIOMETRIA} from './quimica-bgu/estequiometria';
import {PREGUNTAS_GASES} from './quimica-bgu/gases';
import {PREGUNTAS_INORGANICA} from './quimica-bgu/inorganica';
import {PREGUNTAS_ORGANICA} from './quimica-bgu/organica';
import {DIAGNOSTICO_QUIMICA} from './quimica-bgu/diagnostico';
import {FILOSOFIA, FIL_DISCIPLINARES} from './filosofia-bgu/estructura';
import {PREGUNTAS_ANTIGUA} from './filosofia-bgu/antigua';
import {PREGUNTAS_MODERNA} from './filosofia-bgu/moderna';
import {PREGUNTAS_CONTEMPORANEA} from './filosofia-bgu/contemporanea';
import {PREGUNTAS_LOGICA} from './filosofia-bgu/logica';
import {PREGUNTAS_CONOCIMIENTO} from './filosofia-bgu/conocimiento';
import {DIAGNOSTICO_FILOSOFIA} from './filosofia-bgu/diagnostico';
import {EMPRENDIMIENTO, EMP_DISCIPLINARES} from './emprendimiento-bgu/estructura';
import {PREGUNTAS_FINANZAS} from './emprendimiento-bgu/finanzas';
import {PREGUNTAS_LEGAL} from './emprendimiento-bgu/legal';
import {PREGUNTAS_MERCADO} from './emprendimiento-bgu/mercado';
import {PREGUNTAS_ECONOMIA} from './emprendimiento-bgu/economia';
import {PREGUNTAS_FORMULACION} from './emprendimiento-bgu/formulacion';
import {PREGUNTAS_EVALUACION} from './emprendimiento-bgu/evaluacion';
import {DIAGNOSTICO_EMPRENDIMIENTO} from './emprendimiento-bgu/diagnostico';
import {SOCIALES, SOC_DISCIPLINARES} from './estudios-sociales-egb-superior/estructura';
import {PREGUNTAS_ANTIGUA as SOC_ANTIGUA} from './estudios-sociales-egb-superior/antigua';
import {PREGUNTAS_AMERICA as SOC_AMERICA} from './estudios-sociales-egb-superior/america';
import {PREGUNTAS_MODERNA as SOC_MODERNA} from './estudios-sociales-egb-superior/moderna';
import {PREGUNTAS_CONTEMPORANEA as SOC_CONTEMPORANEA} from './estudios-sociales-egb-superior/contemporanea';
import {PREGUNTAS_ESPACIO as SOC_ESPACIO} from './estudios-sociales-egb-superior/espacio';
import {PREGUNTAS_CONVIVENCIA as SOC_CONVIVENCIA} from './estudios-sociales-egb-superior/convivencia';
import {DIAGNOSTICO_SOCIALES} from './estudios-sociales-egb-superior/diagnostico';
import {GENERALES} from './generales/estructura';
import {PREGUNTAS_GENERALES} from './generales/preguntas';
import {PREGUNTAS_DIGITALES} from './generales/digitales';
import {PREGUNTAS_PEDAGOGICAS} from './generales/pedagogicos';
import {DIAGNOSTICO_CCNN, DIAGNOSTICO_GENERALES} from './diagnostico-ampliado';
import {ordenarOpciones} from './ordenar-opciones';
import type {Contenido, Especialidad} from './tipos';

// Todo el contenido de la plataforma. Para agregar una especialidad: su carpeta + una línea aquí.

// Un curso = una especialidad del Ineval: cada docente rinde solo la de su nombramiento (docs/investigacion-ineval.md).
// Orden: las de la Fase 1, cuyas fichas tenemos en fuentes/, y luego las grandes de la Fase 2.
// Los ids viejos se conservan (la siembra actualiza por id); solo se corrigieron nombres y niveles.
const proxima = (id: string, nombre: string, nivel: string, orden: number): Especialidad => ({id, nombre, nivel, estado: 'proximamente', orden, bloques: ['generales']});

/** Especialidades que se muestran como «próximamente» (aún sin contenido). */
const PROXIMAMENTE: Especialidad[] = [
  proxima('matematica-egb-superior', 'Matemática', '8.º EGB a 3.º BGU', 8),
  proxima('lengua-egb-superior', 'Lengua y Literatura', '8.º EGB a 3.º BGU', 9),
];

export const CONTENIDO: Contenido = {
  especialidades: [CCNN, EGB, BIOLOGIA, QUIMICA, FILOSOFIA, EMPRENDIMIENTO, SOCIALES, ...PROXIMAMENTE],
  bloques: [GENERALES, CCNN_DISCIPLINARES, EGB_DISCIPLINARES, BIO_DISCIPLINARES, QUI_DISCIPLINARES, FIL_DISCIPLINARES, EMP_DISCIPLINARES, SOC_DISCIPLINARES],
  // La correcta repartida entre A, B, C y D (ver ordenar-opciones.ts).
  preguntas: [...PREGUNTAS_GENERALES, ...PREGUNTAS_DIGITALES, ...PREGUNTAS_PEDAGOGICAS, ...DIAGNOSTICO_GENERALES, ...PREGUNTAS_CCNN, ...DIAGNOSTICO_CCNN, ...DIAGNOSTICO_EGB, ...PREGUNTAS_MATEMATICA, ...PREGUNTAS_LENGUA, ...PREGUNTAS_NATURALES, ...PREGUNTAS_SOCIALES, ...PREGUNTAS_EVOLUCION, ...PREGUNTAS_DIVERSIDAD, ...PREGUNTAS_GENETICA, ...PREGUNTAS_CELULAR, ...PREGUNTAS_ANIMAL_VEGETAL, ...PREGUNTAS_CUERPO_HUMANO, ...PREGUNTAS_SALUD, ...PREGUNTAS_ACCION, ...DIAGNOSTICO_BIOLOGIA, ...PREGUNTAS_ATOMOS, ...PREGUNTAS_DISOLUCIONES, ...PREGUNTAS_ESTEQUIOMETRIA, ...PREGUNTAS_GASES, ...PREGUNTAS_INORGANICA, ...PREGUNTAS_ORGANICA, ...DIAGNOSTICO_QUIMICA, ...PREGUNTAS_ANTIGUA, ...PREGUNTAS_MODERNA, ...PREGUNTAS_CONTEMPORANEA, ...PREGUNTAS_LOGICA, ...PREGUNTAS_CONOCIMIENTO, ...DIAGNOSTICO_FILOSOFIA, ...PREGUNTAS_FINANZAS, ...PREGUNTAS_LEGAL, ...PREGUNTAS_MERCADO, ...PREGUNTAS_ECONOMIA, ...PREGUNTAS_FORMULACION, ...PREGUNTAS_EVALUACION, ...DIAGNOSTICO_EMPRENDIMIENTO, ...SOC_ANTIGUA, ...SOC_AMERICA, ...SOC_MODERNA, ...SOC_CONTEMPORANEA, ...SOC_ESPACIO, ...SOC_CONVIVENCIA, ...DIAGNOSTICO_SOCIALES].map(ordenarOpciones),
};

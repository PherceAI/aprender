import type {Cuatro, Formato, Pregunta} from '../tipos';

// Diagnóstico de entrada de Química (Bachillerato): una pregunta por cada uno de los 14 temas disciplinares
// de la ficha (págs. 6 a 8), en los cinco formatos del Ineval. Se suma a las de Conocimientos generales.
// Contenido escrito a partir de los subtemas de la ficha: lo revisa el docente experto.

type Extra = {formato?: Formato; elementos?: Pregunta['elementos']; solucion?: number[]; dificultad?: 1 | 2 | 3};

/** Pregunta del diagnóstico: sirve también para practicar la lección. */
const d = (
  n: number,
  leccionId: string,
  enunciado: string,
  opciones: Cuatro<string>,
  correcta: 0 | 1 | 2 | 3,
  explicaciones: Cuatro<string>,
  extra: Extra = {}
): Pregunta => ({
  id: `diag-qui-${String(n).padStart(2, '0')}`,
  temaId: leccionId.replace(/-\d+$/, ''),
  leccionId,
  formato: extra.formato ?? 'simple',
  dificultad: extra.dificultad ?? 1,
  usos: ['diagnostico', 'practica'],
  enunciado,
  opciones,
  correcta,
  explicaciones,
  ...(extra.elementos ? {elementos: extra.elementos} : {}),
  ...(extra.solucion ? {solucion: extra.solucion} : {}),
});

export const DIAGNOSTICO_QUIMICA: Pregunta[] = [
  // ───────────── Química general ─────────────
  d(1, 'qui-atomos-1', 'Ordena los modelos atómicos del más antiguo al más reciente.', ['2, 4, 1, 3', '2, 1, 4, 3', '4, 2, 1, 3', '2, 4, 3, 1'], 0, [
    'Correcto: Dalton (1808), Thomson (1904), Rutherford (1911) y Bohr (1913).',
    'Thomson propuso su modelo antes que Rutherford, cuyo experimento lo corrigió.',
    'Dalton fue el primero: Thomson descubrió el electrón casi un siglo después.',
    'Bohr corrigió el modelo de Rutherford: llegó después.',
  ], {formato: 'ordenamiento', elementos: ['Rutherford', 'Dalton', 'Bohr', 'Thomson'], solucion: [1, 3, 0, 2]}),
  d(2, 'qui-enlaces-1', 'El NaCl se forma por un enlace ____.', ['iónico', 'covalente apolar', 'metálico', 'por puente de hidrógeno'], 0, [
    'Correcto: el sodio cede un electrón al cloro y se atraen como iones.',
    'El covalente se da entre no metales que comparten electrones.',
    'El metálico une átomos de metales entre sí.',
    'El puente de hidrógeno es una fuerza entre moléculas, no un enlace que forme sales.',
  ], {formato: 'completamiento'}),
  d(3, 'qui-reacciones-1', 'Une cada reacción con su tipo.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: dos sustancias forman una (síntesis), una se separa en dos (descomposición) y el zinc desplaza al hidrógeno.',
    'En la primera dos sustancias forman una sola: es síntesis.',
    'En la segunda una sustancia se separa: es descomposición.',
    'En la primera no se desplaza ningún elemento: es síntesis.',
  ], {
    formato: 'emparejamiento',
    dificultad: 2,
    elementos: {izquierda: ['2H₂ + O₂ → 2H₂O', 'CaCO₃ → CaO + CO₂', 'Zn + 2HCl → ZnCl₂ + H₂'], derecha: ['Descomposición', 'Desplazamiento simple', 'Síntesis']},
    solucion: [2, 0, 1],
  }),
  d(4, 'qui-dispersos-2', '¿Cuál es el porcentaje en masa (% m/m) de una solución con 20 g de sal disueltos en 80 g de agua?', ['20 %', '25 %', '80 %', '16 %'], 0, [
    'Correcto: 20 g ÷ (20 + 80) g × 100 = 20 %.',
    'Sería dividir entre el agua sola; se divide entre la masa de toda la solución.',
    '80 % es la parte de agua.',
    'No hay una operación correcta que dé 16 %.',
  ], {dificultad: 2}),
  d(5, 'qui-acido-base-2', 'Una solución con [H⁺] = 1 × 10⁻³ mol/L tiene un pH de ____.', ['3', '11', '−3', '7'], 0, [
    'Correcto: pH = −log(10⁻³) = 3, una solución ácida.',
    '11 es el pOH de esa solución.',
    'El signo menos del logaritmo hace que el pH sea positivo.',
    'pH 7 es neutro: aquí hay más H⁺.',
  ], {formato: 'completamiento', dificultad: 2}),
  d(6, 'qui-estequiometria-1', 'La masa molar del CO₂ es ____. (C = 12, O = 16)', ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], 0, [
    'Correcto: 12 + 2 × 16 = 44 g/mol.',
    'Sería contar un solo oxígeno.',
    'Faltan los 12 g del carbono.',
    'Sería contar tres oxígenos.',
  ], {formato: 'completamiento'}),
  d(7, 'qui-conservacion-1', '¿Cuáles son procesos exotérmicos?', ['1 y 3', '1 y 2', '2 y 4', '1, 3 y 4'], 0, [
    'Correcto: la combustión y la respiración liberan energía.',
    'La fotosíntesis absorbe la energía de la luz.',
    'La fotosíntesis y la evaporación absorben energía.',
    'Evaporar agua absorbe calor.',
  ], {formato: 'seleccion', elementos: ['La combustión de la leña', 'La fotosíntesis', 'La respiración celular', 'La evaporación del agua'], solucion: [0, 2]}),
  d(8, 'qui-cinetica-1', 'Para 2H₂ + O₂ → 2H₂O se mezclan 4 mol de H₂ y 1 mol de O₂. El reactivo limitante es ____.', ['el O₂', 'el H₂', 'el H₂O', 'ninguno'], 0, [
    'Correcto: 4 mol de H₂ necesitarían 2 mol de O₂ y solo hay 1.',
    'El H₂ sobra: con 1 mol de O₂ solo se gastan 2 mol de H₂.',
    'El agua es el producto.',
    'No están en la proporción 2 a 1 de la ecuación.',
  ], {formato: 'completamiento', dificultad: 2}),
  d(9, 'qui-gases-2', 'Un gas ocupa 4 L a 2 atm. A temperatura constante, ¿qué volumen ocupa a 1 atm?', ['8 L', '2 L', '4 L', '0,5 L'], 0, [
    'Correcto: P₁V₁ = P₂V₂ → 2 × 4 = 1 × V₂ → V₂ = 8 L.',
    'Si la presión baja, el volumen sube, no baja.',
    'Al cambiar la presión, el volumen también cambia.',
    'Sería dividir 2 entre 4.',
  ], {dificultad: 2}),

  // ───────────── Química inorgánica ─────────────
  d(10, 'qui-inorganicos-2', 'El Ca(OH)₂ es ____.', ['un hidróxido', 'un oxácido', 'una oxisal', 'un óxido básico'], 0, [
    'Correcto: un metal con grupos OH⁻.',
    'Un oxácido tiene hidrógeno, un no metal y oxígeno.',
    'Una oxisal tiene un metal, un no metal y oxígeno.',
    'El óxido básico es el CaO, sin hidrógeno.',
  ], {formato: 'completamiento'}),

  // ───────────── Química orgánica ─────────────
  d(11, 'qui-carbono-2', 'El propeno (C₃H₆) es un ____.', ['alqueno', 'alcano', 'alquino', 'hidrocarburo aromático'], 0, [
    'Correcto: el sufijo -eno indica un enlace doble.',
    'Un alcano de 3 carbonos sería C₃H₈, el propano.',
    'Un alquino tendría triple enlace, sufijo -ino.',
    'Los aromáticos tienen un anillo de benceno.',
  ], {formato: 'completamiento'}),
  d(12, 'qui-oxigenados-2', 'El metanal, conocido como formol, es ____.', ['un aldehído', 'una cetona', 'un alcohol', 'un éter'], 0, [
    'Correcto: el sufijo -al indica el grupo –CHO.',
    'Las cetonas terminan en -ona.',
    'Los alcoholes terminan en -ol.',
    'Los éteres tienen un oxígeno entre dos cadenas.',
  ], {formato: 'completamiento'}),
  d(13, 'qui-nitrogenados-1', '¿Qué grupo funcional tienen las amidas?', ['–CO–NH₂', '–NH₂', '–C≡N', '–COOH'], 0, [
    'Correcto: un carbonilo unido a un nitrógeno.',
    'El –NH₂ solo es el grupo de las aminas.',
    'El –C≡N es el grupo de los nitrilos.',
    'El –COOH es el grupo de los ácidos carboxílicos.',
  ]),
  d(14, 'qui-isomeros-1', '¿Qué tienen en común dos isómeros?', ['La misma fórmula molecular', 'La misma estructura', 'Las mismas propiedades físicas', 'El mismo punto de ebullición'], 0, [
    'Correcto: tienen los mismos átomos, ordenados de otra forma.',
    'Si tuvieran la misma estructura, serían el mismo compuesto.',
    'Al cambiar la estructura cambian sus propiedades.',
    'Suelen hervir a temperaturas distintas.',
  ]),
];

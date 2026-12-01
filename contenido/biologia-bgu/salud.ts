import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Biología (Bachillerato) · Unidad «Cuerpo humano y salud»: sistema reproductor, fecundación y desarrollo
// embrionario; métodos anticonceptivos e infecciones de transmisión sexual; enfermedades relacionadas con la
// alimentación (ficha 4.2.1, págs. 7 y 8). Lo revisa el docente experto.

export const LECCIONES_SALUD: Record<string, TemaAbierto> = {
  'bio-reproductor': {
    abierto: true,
    minutos: {1: 10, 2: 9, 3: 10, 4: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El aparato reproductor femenino produce los óvulos y las hormonas sexuales femeninas, y aloja al embrión durante el embarazo. Desde la pubertad funciona en ciclos de unos 28 días, que preparan al útero para un posible embarazo.'},
        {
          tipo: 'puntos',
          titulo: 'Los órganos y su función',
          puntos: [
            'Ovarios: producen los óvulos y las hormonas estrógenos y progesterona.',
            'Trompas de Falopio: llevan el óvulo al útero; en ellas ocurre la fecundación.',
            'Útero: aloja y nutre al embrión; su capa interna es el endometrio.',
            'Cuello uterino: comunica el útero con la vagina.',
            'Vagina: conducto que recibe el pene y es el canal del parto.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las fases del ciclo menstrual, en orden',
          puntos: [
            'Menstruación: se desprende el endometrio, más o menos del día 1 al 5.',
            'Fase folicular: madura un folículo en el ovario y el endometrio se engrosa.',
            'Ovulación: el ovario libera un óvulo, hacia el día 14 en un ciclo de 28 días.',
            'Fase lútea: el cuerpo lúteo produce progesterona, que prepara el útero.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Estrógenos y progesterona',
          columnas: ['Estrógenos', 'Progesterona'],
          filas: [
            {aspecto: 'Quién la produce', a: 'El folículo del ovario.', b: 'El cuerpo lúteo del ovario.'},
            {aspecto: 'Qué hace', a: 'Engrosa el endometrio y da los caracteres sexuales femeninos.', b: 'Mantiene el endometrio listo para el embarazo.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los días fértiles',
          situacion: 'Una mujer tiene ciclos regulares de 28 días. ¿En qué días es más probable un embarazo y por qué?',
          explicacion: 'La ovulación ocurre hacia el día 14. El óvulo vive cerca de un día y los espermatozoides pueden sobrevivir varios días en el aparato femenino. Por eso los días más fértiles van desde unos días antes hasta un día después de la ovulación. Como los ciclos varían, este cálculo no es un método seguro para evitar un embarazo.',
        },
        {tipo: 'clave', texto: 'Ovarios: óvulos y hormonas. Trompas: fecundación. Útero: implantación (endometrio). Ciclo: menstruación, fase folicular, ovulación (día 14 en un ciclo de 28) y fase lútea.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El aparato reproductor masculino produce los espermatozoides y la testosterona, y los lleva al exterior en el semen. A diferencia de la ovogénesis, la producción de espermatozoides es continua desde la pubertad.'},
        {
          tipo: 'puntos',
          titulo: 'El camino de los espermatozoides, en orden',
          puntos: [
            'Testículos: se producen en los túbulos seminíferos.',
            'Epidídimo: maduran y se guardan.',
            'Conducto deferente: los lleva hacia la uretra.',
            'Uretra: los conduce al exterior con el semen.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las glándulas que forman el semen',
          puntos: [
            'Vesículas seminales: aportan un líquido con fructosa, la energía de los espermatozoides.',
            'Próstata: aporta un líquido alcalino que los protege de la acidez.',
            'Glándulas bulbouretrales: lubrican y limpian la uretra antes de la eyaculación.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Aparato femenino y masculino',
          columnas: ['Femenino', 'Masculino'],
          filas: [
            {aspecto: 'Gónadas', a: 'Ovarios.', b: 'Testículos.'},
            {aspecto: 'Gameto', a: 'Óvulo.', b: 'Espermatozoide.'},
            {aspecto: 'Hormonas principales', a: 'Estrógenos y progesterona.', b: 'Testosterona.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los testículos fuera del cuerpo',
          situacion: '¿Por qué los testículos están en el escroto, fuera de la cavidad abdominal?',
          explicacion: 'Los espermatozoides se producen mejor a una temperatura unos dos o tres grados menor que la del cuerpo. El escroto mantiene a los testículos más frescos. Si un testículo no baja al escroto en la infancia, puede afectarse la fertilidad.',
        },
        {tipo: 'clave', texto: 'Testículo → epidídimo → conducto deferente → uretra. Vesículas seminales (fructosa) y próstata (líquido alcalino) forman el semen. La testosterona se produce en los testículos.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El desarrollo embrionario empieza con la fecundación, cuando un espermatozoide y un óvulo forman el cigoto. Esa célula se divide una y otra vez, se implanta en el útero y forma tres capas de células que darán origen a todos los órganos.'},
        {
          tipo: 'puntos',
          titulo: 'Las etapas del desarrollo embrionario, en orden',
          puntos: [
            'Fecundación: el espermatozoide y el óvulo forman el cigoto.',
            'Segmentación: el cigoto se divide y forma la mórula.',
            'Blastulación: se forma el blastocisto, que se implanta en el útero.',
            'Gastrulación: se forman las tres capas germinales.',
            'Organogénesis: las capas forman los órganos, empezando por el tubo neural.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Qué forma cada capa germinal',
          puntos: [
            'Ectodermo: la piel y el sistema nervioso.',
            'Mesodermo: los músculos, los huesos, la sangre y el corazón.',
            'Endodermo: el revestimiento del tubo digestivo y de los pulmones.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Gemelos y mellizos',
          columnas: ['Gemelos idénticos', 'Mellizos'],
          filas: [
            {aspecto: 'Origen', a: 'Un cigoto que se divide en dos.', b: 'Dos óvulos fecundados por dos espermatozoides.'},
            {aspecto: 'Genes', a: 'Iguales.', b: 'Distintos, como cualquier par de hermanos.'},
            {aspecto: 'Sexo', a: 'Siempre el mismo.', b: 'Puede ser igual o distinto.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El ácido fólico',
          situacion: 'A las mujeres que planean un embarazo se les recomienda tomar ácido fólico desde antes de concebir. ¿Por qué desde antes?',
          explicacion: 'El tubo neural, que forma el cerebro y la médula espinal, se cierra en las primeras cuatro semanas del embarazo. Muchas mujeres todavía no saben que están embarazadas en ese momento. El ácido fólico reduce el riesgo de defectos del tubo neural, como la espina bífida, y debe estar disponible desde el inicio.',
        },
        {tipo: 'clave', texto: 'Fecundación, segmentación (mórula), blastulación (implantación), gastrulación (tres capas) y organogénesis. Ectodermo: piel y nervios. Mesodermo: músculos, huesos y sangre. Endodermo: tubo digestivo.'},
      ],
      4: [
        {tipo: 'texto', texto: 'La gestación humana dura unas 40 semanas contadas desde la última menstruación. Hasta la semana 8 el ser en formación se llama embrión; desde la semana 9, feto. Lo sostienen los anexos embrionarios, que lo protegen y le permiten intercambiar sustancias con la madre.'},
        {
          tipo: 'puntos',
          titulo: 'Las etapas de la gestación, en orden',
          puntos: [
            'Primer trimestre: se forman todos los órganos; es la etapa más delicada.',
            'Segundo trimestre: el feto crece, se mueve y la madre empieza a sentirlo.',
            'Tercer trimestre: el feto gana peso y maduran sus pulmones.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los anexos embrionarios',
          puntos: [
            'Placenta: intercambia oxígeno, nutrientes y desechos entre la madre y el feto.',
            'Cordón umbilical: une al feto con la placenta.',
            'Saco amniótico: bolsa con líquido que protege al feto de los golpes.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Periodo embrionario y fetal',
          columnas: ['Embrionario', 'Fetal'],
          filas: [
            {aspecto: 'Cuándo', a: 'De la fecundación a la semana 8.', b: 'De la semana 9 al nacimiento.'},
            {aspecto: 'Qué pasa', a: 'Se forman los órganos.', b: 'Los órganos crecen y maduran.'},
            {aspecto: 'Riesgo de malformaciones', a: 'Muy alto ante alcohol, drogas e infecciones.', b: 'Menor, aunque el daño sigue siendo posible.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El alcohol y la placenta',
          situacion: 'Una adolescente embarazada pregunta si una cerveza de vez en cuando hace daño, si la placenta protege al bebé. ¿Qué le dirías?',
          explicacion: 'La placenta deja pasar el alcohol: llega a la sangre del feto casi en la misma concentración que en la madre. El feto no puede eliminarlo bien y daña su cerebro en formación. No hay una cantidad segura de alcohol durante el embarazo: puede causar el síndrome alcohólico fetal.',
        },
        {tipo: 'clave', texto: 'Unas 40 semanas. Embrión hasta la semana 8, feto desde la 9. La placenta intercambia sustancias con la madre, pero deja pasar el alcohol y muchas drogas.'},
      ],
    },
  },

  'bio-anticonceptivos-ets': {
    abierto: true,
    minutos: {1: 9, 2: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los métodos anticonceptivos evitan el embarazo actuando en distintos puntos: impiden que los espermatozoides lleguen al óvulo, evitan la ovulación o impiden la implantación. Ninguno es perfecto y solo uno protege también de las infecciones de transmisión sexual: el condón.'},
        {
          tipo: 'puntos',
          titulo: 'Los tipos de métodos',
          puntos: [
            'De barrera: impiden que los espermatozoides lleguen al óvulo, como el condón.',
            'Hormonales: impiden la ovulación, como la píldora, la inyección y el implante.',
            'Intrauterinos: el DIU, que se coloca dentro del útero.',
            'Naturales: evitan las relaciones en los días fértiles; son los menos eficaces.',
            'Definitivos: la vasectomía y la ligadura de trompas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Condón y píldora',
          columnas: ['Condón', 'Píldora'],
          filas: [
            {aspecto: 'Cómo actúa', a: 'Barrera que impide el paso del semen.', b: 'Hormonas que impiden la ovulación.'},
            {aspecto: 'Protección frente a infecciones', a: 'Sí, si se usa bien en cada relación.', b: 'No protege.'},
            {aspecto: 'Cómo se usa', a: 'En cada relación sexual.', b: 'Todos los días, a la misma hora.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La doble protección',
          situacion: 'Una pareja joven usa la píldora y cree que ya no necesita condón. ¿Qué le falta considerar?',
          explicacion: 'La píldora previene el embarazo, pero no protege de las infecciones de transmisión sexual. Solo el condón, bien usado y en todas las relaciones, reduce ese riesgo. Por eso se recomienda la doble protección: un método eficaz contra el embarazo más el condón.',
        },
        {tipo: 'clave', texto: 'Barrera (condón), hormonales (impiden la ovulación), DIU, naturales (los menos eficaces) y definitivos. Solo el condón protege también de las infecciones de transmisión sexual.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Las infecciones de transmisión sexual (ITS) se contagian sobre todo por relaciones sexuales sin protección. Pueden deberse a bacterias, virus o parásitos. Muchas no dan síntomas al principio, así que una persona puede transmitirlas sin saberlo.'},
        {
          tipo: 'comparacion',
          titulo: 'ITS bacterianas y virales',
          columnas: ['Bacterianas', 'Virales'],
          filas: [
            {aspecto: 'Ejemplos', a: 'Sífilis, gonorrea y clamidia.', b: 'VIH, VPH, herpes genital y hepatitis B.'},
            {aspecto: 'Tratamiento', a: 'Se curan con antibióticos.', b: 'Los antibióticos no sirven; hay tratamientos que las controlan.'},
            {aspecto: 'Vacuna', a: 'No existe.', b: 'Existe contra el VPH y la hepatitis B.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las infecciones más frecuentes',
          puntos: [
            'VIH: ataca a los linfocitos T y, sin tratamiento, causa el sida.',
            'VPH: causa verrugas genitales y puede causar cáncer de cuello uterino.',
            'Sífilis: empieza con una llaga que no duele, llamada chancro.',
            'Gonorrea: causa secreción y ardor al orinar.',
            'Clamidia: muchas veces no da síntomas y puede causar infertilidad.',
            'Tricomoniasis: la causa un protozoo.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La vacuna contra el VPH',
          situacion: 'En Ecuador se vacuna contra el VPH a niñas en edad escolar. Un padre pregunta por qué tan pronto, si su hija no tiene pareja. ¿Qué le explicas?',
          explicacion: 'El VPH se transmite por contacto sexual y algunas de sus variantes causan cáncer de cuello uterino. La vacuna protege mejor si se pone antes de cualquier contacto con el virus. Por eso se aplica en la niñez, cuando además el cuerpo responde mejor.',
        },
        {tipo: 'clave', texto: 'Bacterianas (sífilis, gonorrea, clamidia): se curan con antibióticos. Virales (VIH, VPH, herpes, hepatitis B): se controlan; hay vacuna contra el VPH y la hepatitis B. El condón reduce el contagio.'},
      ],
    },
  },

  'bio-enfermedades-alimentacion': {
    abierto: true,
    minutos: {1: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Una alimentación mala puede enfermar por falta de nutrientes, por exceso o por las dos cosas a la vez. En Ecuador conviven la desnutrición crónica infantil y el aumento del sobrepeso y la obesidad: es lo que se llama la doble carga de la malnutrición.'},
        {
          tipo: 'puntos',
          titulo: 'Enfermedades por falta de nutrientes',
          puntos: [
            'Marasmo: falta de energía; el niño queda muy delgado, «piel y huesos».',
            'Kwashiorkor: falta de proteínas; hinchazón, vientre abultado y cambios en el pelo.',
            'Anemia ferropénica: falta de hierro; cansancio y palidez.',
            'Bocio: falta de yodo; crece la tiroides.',
            'Desnutrición crónica infantil: falta prolongada de nutrientes; talla baja para la edad.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Enfermedades por exceso',
          puntos: [
            'Obesidad: exceso de grasa corporal por comer más energía de la que se gasta.',
            'Diabetes tipo 2: el cuerpo no responde bien a la insulina; se asocia a la obesidad y el sedentarismo.',
            'Hipertensión: presión alta, favorecida por el exceso de sal.',
            'Caries: el azúcar alimenta a bacterias que dañan el esmalte de los dientes.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Marasmo y kwashiorkor',
          columnas: ['Marasmo', 'Kwashiorkor'],
          filas: [
            {aspecto: 'Qué falta', a: 'Energía en general.', b: 'Sobre todo proteínas.'},
            {aspecto: 'Aspecto', a: 'Muy delgado, sin grasa ni músculo.', b: 'Hinchado, con el vientre abultado.'},
            {aspecto: 'Edema (hinchazón)', a: 'No.', b: 'Sí.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La lonchera escolar',
          situacion: 'En un aula, varios niños llevan gaseosa y snacks en su lonchera todos los días. Algunos tienen sobrepeso y otros están pálidos y cansados. ¿Cómo puede una misma mala alimentación causar las dos cosas?',
          explicacion: 'Las gaseosas y los snacks dan mucha energía pero casi no tienen hierro, proteínas ni vitaminas. El exceso de energía se guarda como grasa: sobrepeso. La falta de hierro causa anemia: palidez y cansancio. Se puede tener exceso de calorías y falta de nutrientes a la vez.',
        },
        {tipo: 'clave', texto: 'Por falta: marasmo (energía), kwashiorkor (proteínas), anemia (hierro), bocio (yodo). Por exceso: obesidad, diabetes tipo 2, hipertensión y caries.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const RE = 'bio-reproductor';
const AC = 'bio-anticonceptivos-ets';
const EA = 'bio-enfermedades-alimentacion';

export const PREGUNTAS_SALUD: Pregunta[] = [
  // ── Aparato reproductor femenino
  q('bio-re-01', `${RE}-1`, D, 1, '¿Dónde ocurre normalmente la fecundación?', ['En la trompa de Falopio', 'En el útero', 'En el ovario', 'En la vagina'], 0, [
    'Correcto: en el tercio externo de la trompa.',
    'Al útero llega después el embrión, a implantarse.',
    'En el ovario madura el óvulo, pero no se fecunda ahí.',
    'Los espermatozoides deben subir hasta la trompa.',
  ]),
  q('bio-re-02', `${RE}-1`, PP, 2, 'Ordena las fases del ciclo menstrual.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: menstruación, fase folicular, ovulación y fase lútea.',
    'El ciclo empieza con la menstruación.',
    'La fase folicular va antes de la ovulación.',
    'La fase lútea es la última.',
  ], {formato: 'ordenamiento', elementos: ['Ovulación', 'Menstruación', 'Fase lútea', 'Fase folicular'], solucion: [1, 3, 0, 2]}),
  q('bio-re-03', `${RE}-1`, PP, 1, 'La capa interna del útero, que se desprende en la menstruación, es el ____.', ['endometrio', 'miometrio', 'cuello uterino', 'ovario'], 0, [
    'Correcto: se engrosa en cada ciclo para recibir al embrión.',
    'El miometrio es la capa muscular, la de las contracciones del parto.',
    'El cuello uterino comunica el útero con la vagina.',
    'El ovario es otro órgano.',
  ], {formato: 'completamiento'}),
  q('bio-re-04', `${RE}-1`, PP, 1, 'Relaciona cada órgano con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: ovario-óvulos y hormonas, trompa-fecundación, útero-aloja al embrión, vagina-canal del parto.',
    'El ovario produce óvulos; en la trompa ocurre la fecundación.',
    'El útero aloja al embrión; la vagina es el canal del parto.',
    'La trompa no es el canal del parto.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Ovario', 'Trompa de Falopio', 'Útero', 'Vagina'], derecha: ['Lugar de la fecundación', 'Canal del parto', 'Produce óvulos y hormonas', 'Aloja y nutre al embrión']}, solucion: [2, 0, 3, 1]}),

  // ── Aparato reproductor masculino
  q('bio-re-05', `${RE}-2`, D, 2, 'Los espermatozoides maduran y se guardan en el ____.', ['epidídimo', 'conducto deferente', 'próstata', 'escroto'], 0, [
    'Correcto: es un tubo enrollado sobre cada testículo.',
    'El conducto deferente los transporta.',
    'La próstata aporta líquido al semen.',
    'El escroto es la bolsa que contiene a los testículos.',
  ], {formato: 'completamiento'}),
  q('bio-re-06', `${RE}-2`, PP, 2, 'Ordena el camino de los espermatozoides.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: testículos, epidídimo, conducto deferente y uretra.',
    'Se producen en los testículos.',
    'Maduran en el epidídimo antes de recorrer el conducto deferente.',
    'La uretra es el último tramo.',
  ], {formato: 'ordenamiento', elementos: ['Conducto deferente', 'Testículos', 'Uretra', 'Epidídimo'], solucion: [1, 3, 0, 2]}),
  q('bio-re-07', `${RE}-2`, PP, 2, 'Las glándulas que aportan al semen un líquido con fructosa, fuente de energía de los espermatozoides, son ____.', ['las vesículas seminales', 'la próstata', 'los testículos', 'las glándulas bulbouretrales'], 0, [
    'Correcto: aportan buena parte del volumen del semen.',
    'La próstata aporta un líquido alcalino.',
    'Los testículos producen los espermatozoides.',
    'Las bulbouretrales lubrican la uretra.',
  ], {formato: 'completamiento'}),
  q('bio-re-08', `${RE}-2`, PP, 1, 'La principal hormona sexual masculina, producida en los testículos, es la ____.', ['testosterona', 'progesterona', 'insulina', 'adrenalina'], 0, [
    'Correcto: desarrolla los caracteres sexuales masculinos.',
    'La progesterona es femenina.',
    'La insulina regula la glucosa.',
    'La adrenalina actúa en la alerta.',
  ], {formato: 'completamiento'}),

  // ── Desarrollo embrionario
  q('bio-re-09', `${RE}-3`, D, 2, 'Ordena las etapas del desarrollo embrionario.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: fecundación, segmentación, gastrulación y organogénesis.',
    'Todo empieza con la fecundación.',
    'La segmentación va antes de la gastrulación.',
    'La organogénesis es la última.',
  ], {formato: 'ordenamiento', elementos: ['Gastrulación', 'Fecundación', 'Organogénesis', 'Segmentación'], solucion: [1, 3, 0, 2]}),
  q('bio-re-10', `${RE}-3`, PP, 2, 'El sistema nervioso se forma a partir del ____.', ['ectodermo', 'mesodermo', 'endodermo', 'endometrio'], 0, [
    'Correcto: el ectodermo forma la piel y el sistema nervioso.',
    'El mesodermo forma músculos, huesos y sangre.',
    'El endodermo forma el revestimiento del tubo digestivo.',
    'El endometrio es una capa del útero, no del embrión.',
  ], {formato: 'completamiento'}),
  q('bio-re-11', `${RE}-3`, PP, 2, 'Los gemelos idénticos se forman cuando ____.', ['un solo cigoto se divide en dos', 'dos óvulos son fecundados a la vez', 'un óvulo es fecundado por dos espermatozoides', 'se implantan dos blastocistos de padres distintos'], 0, [
    'Correcto: por eso tienen los mismos genes y el mismo sexo.',
    'Así se forman los mellizos.',
    'Eso no forma dos embriones viables.',
    'Eso no describe a los gemelos idénticos.',
  ], {formato: 'completamiento'}),
  q('bio-re-12', `${RE}-3`, PP, 2, 'Relaciona cada capa germinal con lo que forma.', ['1c, 2a, 3b', '1a, 2c, 3b', '1b, 2a, 3c', '1c, 2b, 3a'], 0, [
    'Correcto: ectodermo-piel y nervios, mesodermo-músculos y huesos, endodermo-tubo digestivo.',
    'El ectodermo forma la piel y el sistema nervioso.',
    'El endodermo forma el revestimiento digestivo.',
    'El mesodermo forma músculos y huesos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Ectodermo', 'Mesodermo', 'Endodermo'], derecha: ['Músculos, huesos y sangre', 'Revestimiento del tubo digestivo', 'Piel y sistema nervioso']}, solucion: [2, 0, 1]}),

  // ── Gestación
  q('bio-re-13', `${RE}-4`, PP, 1, 'La estructura que intercambia oxígeno y nutrientes entre la madre y el feto es la ____.', ['placenta', 'bolsa amniótica', 'trompa de Falopio', 'vejiga'], 0, [
    'Correcto: el cordón umbilical la une al feto.',
    'La bolsa amniótica protege al feto de los golpes.',
    'La trompa es donde ocurre la fecundación.',
    'La vejiga guarda la orina.',
  ], {formato: 'completamiento'}),
  q('bio-re-14', `${RE}-4`, PP, 2, 'Los órganos del bebé se forman durante ____.', ['el primer trimestre', 'el segundo trimestre', 'el tercer trimestre', 'el parto'], 0, [
    'Correcto: es el periodo embrionario, el más sensible al alcohol y las drogas.',
    'En el segundo trimestre el feto crece.',
    'En el tercer trimestre gana peso y maduran los pulmones.',
    'En el parto el bebé ya está formado.',
  ], {formato: 'completamiento'}),
  q('bio-re-15', `${RE}-4`, PP, 2, 'Ordena las fases del parto.', ['2, 1, 3', '1, 2, 3', '2, 3, 1', '3, 1, 2'], 0, [
    'Correcto: dilatación, expulsión y alumbramiento.',
    'Primero se dilata el cuello uterino.',
    'El alumbramiento, la salida de la placenta, es el final.',
    'La dilatación va antes de la expulsión.',
  ], {formato: 'ordenamiento', elementos: ['Expulsión del bebé', 'Dilatación del cuello uterino', 'Alumbramiento: salida de la placenta'], solucion: [1, 0, 2]}),

  // ── Métodos anticonceptivos
  q('bio-ac-01', `${AC}-1`, D, 1, '¿Qué método anticonceptivo protege también de las infecciones de transmisión sexual?', ['El condón', 'La píldora', 'El DIU', 'El método del calendario'], 0, [
    'Correcto: es una barrera que impide el contacto con las secreciones.',
    'La píldora previene el embarazo, pero no las infecciones.',
    'El DIU no protege de las infecciones.',
    'El calendario no protege de las infecciones y es poco eficaz.',
  ]),
  q('bio-ac-02', `${AC}-1`, D, 2, 'Relaciona cada método con su tipo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: píldora-hormonal, condón-barrera, DIU-intrauterino, vasectomía-definitivo.',
    'La píldora es hormonal; el condón, de barrera.',
    'El DIU es intrauterino; la vasectomía, definitiva.',
    'El condón no es definitivo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Píldora', 'Condón', 'DIU de cobre', 'Vasectomía'], derecha: ['De barrera', 'Definitivo', 'Hormonal', 'Intrauterino']}, solucion: [2, 0, 3, 1]}),
  q('bio-ac-03', `${AC}-1`, PP, 2, 'Los métodos anticonceptivos hormonales actúan principalmente ____.', ['impidiendo la ovulación', 'formando una barrera física', 'matando a los espermatozoides en la vagina', 'cerrando las trompas'], 0, [
    'Correcto: sin óvulo liberado no puede haber fecundación.',
    'Eso hacen los métodos de barrera.',
    'Eso hacen los espermicidas, que no son hormonales.',
    'Eso hace la ligadura de trompas, un método definitivo.',
  ], {formato: 'completamiento'}),
  q('bio-ac-04', `${AC}-1`, PP, 1, '¿Cuál de estos métodos es el menos eficaz?', ['El método del calendario', 'El implante subdérmico', 'El DIU', 'La vasectomía'], 0, [
    'Correcto: los ciclos varían y es fácil calcular mal los días fértiles.',
    'El implante es uno de los métodos más eficaces.',
    'El DIU es muy eficaz.',
    'La vasectomía es casi totalmente eficaz.',
  ]),
  q('bio-ac-05', `${AC}-1`, PP, 2, 'La vasectomía consiste en ____.', ['cortar y ligar los conductos deferentes', 'extirpar los testículos', 'ligar las trompas de Falopio', 'colocar un dispositivo en el útero'], 0, [
    'Correcto: el semen ya no lleva espermatozoides.',
    'Los testículos se conservan y siguen produciendo hormonas.',
    'Eso es la ligadura de trompas, en la mujer.',
    'Eso es el DIU.',
  ], {formato: 'completamiento'}),
  q('bio-ac-06', `${AC}-1`, PP, 2, '¿Cuáles son métodos hormonales?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 5', '1, 4 y 5'], 0, [
    'Correcto: píldora, implante e inyección.',
    'El condón es de barrera.',
    'El condón es de barrera y el DIU de cobre no tiene hormonas.',
    'El DIU de cobre no es hormonal.',
  ], {formato: 'seleccion', elementos: ['Píldora', 'Implante subdérmico', 'Condón', 'Inyección anticonceptiva', 'DIU de cobre'], solucion: [0, 1, 3]}),

  // ── Infecciones de transmisión sexual
  q('bio-ac-07', `${AC}-2`, D, 1, '¿Qué infección de transmisión sexual puede causar cáncer de cuello uterino?', ['El VPH', 'La gonorrea', 'La tricomoniasis', 'La sífilis'], 0, [
    'Correcto: por eso existe una vacuna que se aplica en la niñez.',
    'La gonorrea causa secreción y ardor.',
    'La tricomoniasis la causa un protozoo.',
    'La sífilis empieza con un chancro.',
  ]),
  q('bio-ac-08', `${AC}-2`, PP, 2, 'Las ITS causadas por bacterias, como la sífilis y la gonorrea, ____.', ['se curan con antibióticos', 'no tienen tratamiento', 'se previenen con una vacuna', 'solo afectan a las mujeres'], 0, [
    'Correcto: un diagnóstico a tiempo evita complicaciones.',
    'Sí tienen tratamiento: los antibióticos.',
    'No hay vacuna contra la sífilis ni la gonorrea.',
    'Afectan a hombres y mujeres.',
  ], {formato: 'completamiento'}),
  q('bio-ac-09', `${AC}-2`, PP, 2, 'Relaciona cada ITS con su característica.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: sífilis-chancro, VIH-ataca linfocitos T, tricomoniasis-protozoo, clamidia-sin síntomas e infertilidad.',
    'La sífilis empieza con un chancro; el VIH ataca a los linfocitos T.',
    'La tricomoniasis la causa un protozoo; la clamidia suele no dar síntomas.',
    'El VIH ataca a los linfocitos; no lo causa un protozoo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Sífilis', 'VIH', 'Tricomoniasis', 'Clamidia'], derecha: ['La causa un protozoo', 'Empieza con una llaga que no duele', 'Suele no dar síntomas y puede causar infertilidad', 'Ataca a los linfocitos T']}, solucion: [1, 3, 0, 2]}),
  q('bio-ac-10', `${AC}-2`, PP, 2, 'El VIH debilita al sistema inmune porque ataca a ____.', ['los linfocitos T', 'los glóbulos rojos', 'las plaquetas', 'las neuronas'], 0, [
    'Correcto: sin esos linfocitos el cuerpo no coordina sus defensas.',
    'Los glóbulos rojos llevan oxígeno.',
    'Las plaquetas participan en la coagulación.',
    'El VIH ataca al sistema inmune, no a las neuronas.',
  ], {formato: 'completamiento'}),

  // ── Enfermedades por la alimentación
  q('bio-ea-01', `${EA}-1`, D, 2, 'Un niño con hinchazón y vientre abultado por falta de proteínas tiene ____.', ['kwashiorkor', 'marasmo', 'obesidad', 'bocio'], 0, [
    'Correcto: la falta de proteínas causa edema.',
    'El marasmo causa delgadez extrema, sin edema.',
    'La obesidad es exceso de grasa.',
    'El bocio es por falta de yodo.',
  ], {formato: 'completamiento'}),
  q('bio-ea-02', `${EA}-1`, D, 1, 'La anemia ferropénica se debe a la falta de ____.', ['hierro', 'calcio', 'yodo', 'vitamina C'], 0, [
    'Correcto: sin hierro no se forma bien la hemoglobina.',
    'La falta de calcio afecta a los huesos.',
    'La falta de yodo causa bocio.',
    'La falta de vitamina C causa escorbuto.',
  ], {formato: 'completamiento'}),
  q('bio-ea-03', `${EA}-1`, D, 2, 'Relaciona cada enfermedad con el nutriente que falta.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: bocio-yodo, escorbuto-vitamina C, raquitismo-vitamina D, anemia-hierro.',
    'El bocio es por yodo; el escorbuto, por vitamina C.',
    'El raquitismo es por vitamina D; la anemia, por hierro.',
    'El escorbuto no es por falta de hierro.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Bocio', 'Escorbuto', 'Raquitismo', 'Anemia ferropénica'], derecha: ['Vitamina C', 'Hierro', 'Yodo', 'Vitamina D']}, solucion: [2, 0, 3, 1]}),
  q('bio-ea-04', `${EA}-1`, PP, 1, 'La obesidad se produce cuando ____.', ['se consume más energía de la que se gasta', 'faltan proteínas en la dieta', 'falta hierro', 'se toma poca agua'], 0, [
    'Correcto: el exceso de energía se guarda como grasa.',
    'La falta de proteínas causa kwashiorkor.',
    'La falta de hierro causa anemia.',
    'Tomar poca agua no causa obesidad.',
  ], {formato: 'completamiento'}),
  q('bio-ea-05', `${EA}-1`, PP, 2, '¿Cuáles se relacionan con el exceso en la alimentación?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: obesidad, diabetes tipo 2 e hipertensión por exceso de sal.',
    'El marasmo es por falta de energía.',
    'El marasmo no es por exceso.',
    'El marasmo es por falta y faltan la diabetes y la hipertensión.',
  ], {formato: 'seleccion', elementos: ['Obesidad', 'Marasmo', 'Diabetes tipo 2', 'Hipertensión por exceso de sal'], solucion: [0, 2, 3]}),
  q('bio-ea-06', `${EA}-1`, PP, 2, 'La desnutrición crónica infantil se reconoce sobre todo por ____.', ['la talla baja para la edad', 'el exceso de peso', 'la piel amarilla', 'la caída de los dientes'], 0, [
    'Correcto: la falta prolongada de nutrientes frena el crecimiento.',
    'El exceso de peso es sobrepeso u obesidad.',
    'La piel amarilla sugiere problemas del hígado.',
    'No es el signo que la caracteriza.',
  ], {formato: 'completamiento'}),
  q('bio-ea-07', `${EA}-1`, PP, 2, 'El marasmo se debe a ____.', ['la falta de energía en general', 'el exceso de azúcar', 'la falta de yodo', 'el exceso de proteínas'], 0, [
    'Correcto: el cuerpo consume su grasa y su músculo.',
    'El exceso de azúcar se relaciona con la obesidad y la caries.',
    'La falta de yodo causa bocio.',
    'No se debe a un exceso.',
  ], {formato: 'completamiento'}),
  q('bio-ea-08', `${EA}-1`, PP, 3, 'Un niño que toma muchas gaseosas puede tener a la vez sobrepeso y anemia porque ____.', ['recibe energía de sobra, pero pocos nutrientes como el hierro', 'las gaseosas tienen exceso de hierro', 'el azúcar destruye los glóbulos rojos', 'la anemia siempre causa sobrepeso'], 0, [
    'Correcto: es la doble carga de la malnutrición en una misma persona.',
    'Las gaseosas casi no tienen hierro.',
    'El azúcar no destruye los glóbulos rojos.',
    'La anemia no causa sobrepeso.',
  ], {formato: 'completamiento'}),
  q('bio-ea-09', `${EA}-1`, PP, 2, 'La diabetes tipo 2 ____.', ['se asocia a la obesidad y al sedentarismo', 'se debe a la falta de yodo', 'se cura con antibióticos', 'solo aparece en niños desnutridos'], 0, [
    'Correcto: las células dejan de responder bien a la insulina.',
    'La falta de yodo causa bocio.',
    'No es una infección.',
    'Es más frecuente en adultos con sobrepeso.',
  ], {formato: 'completamiento'}),
  q('bio-ea-10', `${EA}-1`, PP, 1, 'La caries se favorece por ____.', ['el azúcar, que alimenta a bacterias que dañan el esmalte', 'la falta de proteínas', 'el exceso de agua', 'la falta de sol'], 0, [
    'Correcto: las bacterias producen ácidos que desgastan los dientes.',
    'La falta de proteínas causa otras enfermedades.',
    'El agua no causa caries.',
    'La falta de sol se relaciona con la vitamina D.',
  ], {formato: 'completamiento'}),
];

import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Emprendimiento y Gestión (Bachillerato) · Unidad «Formulación del proyecto de emprendimiento» (ficha 4.2.1,
// pág. 7). Cada cálculo se revisó dos veces.

export const LECCIONES_FORMULACION: Record<string, TemaAbierto> = {
  'emp-idea': {
    abierto: true,
    minutos: {1: 10, 2: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El design thinking o pensamiento de diseño es una metodología para crear soluciones centradas en las personas. Avanza por etapas, probando y aprendiendo rápido, y permite volver a una etapa anterior cuando hace falta.'},
        {
          tipo: 'puntos',
          titulo: 'Las etapas del design thinking, en orden',
          puntos: [
            'Empatizar: comprender a fondo a los usuarios y sus problemas.',
            'Definir: formular con claridad el problema que se va a resolver.',
            'Idear: generar muchas soluciones posibles.',
            'Prototipar: construir una versión sencilla de la solución.',
            'Evaluar: probar el prototipo con usuarios y mejorarlo.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Herramientas',
          puntos: [
            'Mapa de empatía: lo que el usuario piensa, siente, dice y hace.',
            'Entrevista a usuarios: escuchar sus experiencias reales.',
            'Lluvia de ideas: generar muchas ideas sin juzgarlas.',
            'Prototipo: una maqueta, un dibujo o una versión básica para probar.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Mochilas más livianas',
          situacion: 'Un grupo de estudiantes nota que sus compañeros sufren por las mochilas pesadas. ¿Cómo aplicarían el design thinking?',
          explicacion: 'Empatizar: entrevistan a sus compañeros y pesan sus mochilas. Definir: «los estudiantes cargan más de lo que necesitan cada día». Idear: casilleros, horarios por días o mochilas con ruedas. Prototipar: un casillero de cartón. Evaluar: lo prueban una semana y lo mejoran.',
        },
        {tipo: 'clave', texto: 'Design thinking: empatizar, definir, idear, prototipar y evaluar. Herramientas: mapa de empatía, entrevistas, lluvia de ideas y prototipos. Es iterativo: se puede volver a etapas anteriores.'},
      ],
      2: [
        {tipo: 'texto', texto: 'No todos los emprendimientos son iguales: cambian según su propósito, su tamaño, su forma de innovar y quiénes lo forman.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos de emprendimiento',
          puntos: [
            'Por necesidad: nace porque no hay otra fuente de ingresos.',
            'Por oportunidad: nace al detectar un hueco en el mercado.',
            'Social: busca resolver un problema social o ambiental, además de ganar.',
            'Innovador: ofrece algo nuevo, como un producto o un proceso distinto.',
            'Escalable: puede crecer mucho y rápido, como una plataforma digital.',
            'Asociativo: lo forman varias personas, como una cooperativa o una asociación.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Emprendimiento tradicional y escalable',
          columnas: ['Tradicional', 'Escalable'],
          filas: [
            {aspecto: 'Crecimiento', a: 'Lento y local.', b: 'Rápido, hacia muchos mercados.'},
            {aspecto: 'Ejemplo', a: 'Una tienda de barrio.', b: 'Una aplicación de pedidos.'},
            {aspecto: 'Financiamiento', a: 'Recursos propios o crédito.', b: 'Suele buscar inversionistas.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Tejedoras de Otavalo',
          situacion: 'Una asociación de mujeres de Otavalo teje y vende artesanías en línea a otros países, y destina parte de las ganancias a becas. ¿Qué tipos de emprendimiento reúne?',
          explicacion: 'Asociativo: lo forman varias socias. Social: financia becas para la comunidad. Con potencial escalable: vende en línea a otros países. Lección: un emprendimiento puede tener varios rasgos a la vez.',
        },
        {tipo: 'clave', texto: 'Tipos: por necesidad u oportunidad, social, innovador, escalable y asociativo (como las cooperativas). Un mismo emprendimiento puede reunir varios.'},
      ],
    },
  },

  'emp-organizacion': {
    abierto: true,
    minutos: {1: 11, 2: 9, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El lienzo de modelo de negocio (business model canvas), de Alexander Osterwalder, describe en una sola hoja cómo un negocio crea, entrega y captura valor. Tiene nueve bloques y se suele llenar empezando por los clientes y la propuesta de valor.'},
        {
          tipo: 'puntos',
          titulo: 'Los nueve bloques del lienzo',
          puntos: [
            'Segmentos de clientes: a quiénes se dirige el negocio.',
            'Propuesta de valor: qué problema resuelve o qué beneficio ofrece.',
            'Canales: cómo llega el producto al cliente.',
            'Relación con clientes: cómo se los atiende y fideliza.',
            'Fuentes de ingresos: cómo y cuánto pagan los clientes.',
            'Recursos clave: lo indispensable para funcionar.',
            'Actividades clave: lo que hay que hacer muy bien.',
            'Socios clave: los aliados y proveedores importantes.',
            'Estructura de costos: los principales costos del modelo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Los dos lados del lienzo',
          columnas: ['Lado derecho', 'Lado izquierdo'],
          filas: [
            {aspecto: 'Se enfoca en', a: 'El cliente y el mercado.', b: 'La operación y la eficiencia.'},
            {aspecto: 'Bloques', a: 'Clientes, canales, relación e ingresos.', b: 'Recursos, actividades, socios y costos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El lienzo de una lavandería',
          situacion: 'Una lavandería a domicilio para estudiantes universitarios llena su lienzo. ¿Qué va en los primeros bloques?',
          explicacion: 'Segmento de clientes: estudiantes que viven solos cerca de la universidad. Propuesta de valor: recoger y entregar la ropa limpia en 24 horas. Canales: pedidos por WhatsApp y entrega en bicicleta. Fuentes de ingresos: pago por kilo de ropa o una suscripción mensual.',
        },
        {tipo: 'clave', texto: 'Canvas: 9 bloques. Primero segmentos de clientes y propuesta de valor; luego canales, relación con clientes, fuentes de ingresos, recursos, actividades y socios clave, y estructura de costos.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El organigrama es el dibujo de la estructura de una organización: muestra los departamentos, los cargos, quién depende de quién y las líneas de autoridad.'},
        {
          tipo: 'puntos',
          titulo: 'Departamentos y sus funciones',
          puntos: [
            'Gerencia: dirige el negocio y toma las decisiones principales.',
            'Producción u operaciones: elabora el bien o presta el servicio.',
            'Comercialización o ventas: promociona y vende.',
            'Finanzas y contabilidad: maneja el dinero, los registros y los impuestos.',
            'Talento humano: selecciona, capacita y cuida al personal.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Autoridad y asesoría',
          columnas: ['Línea de autoridad', 'Asesoría (staff)'],
          filas: [
            {aspecto: 'Qué hace', a: 'Da órdenes y toma decisiones.', b: 'Aconseja sin mandar.'},
            {aspecto: 'Cómo se dibuja', a: 'Con una línea continua hacia abajo.', b: 'Con una línea lateral o punteada.'},
            {aspecto: 'Ejemplo', a: 'Del gerente al jefe de ventas.', b: 'Un contador o un abogado externo.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El organigrama de una panadería',
          situacion: 'Una panadería tiene un gerente, un jefe de producción con tres panaderos, una vendedora y un contador externo que asesora. ¿Cómo se ve su organigrama?',
          explicacion: 'Arriba: la gerencia. Debajo: producción (el jefe y los panaderos) y ventas (la vendedora), unidos por líneas de autoridad. Al lado: el contador, con una línea de asesoría, porque aconseja pero no manda.',
        },
        {tipo: 'clave', texto: 'Organigrama: muestra departamentos, cargos y líneas de autoridad. Departamentos típicos: gerencia, producción, ventas, finanzas y talento humano. La asesoría (staff) aconseja sin mandar.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El proceso productivo es la serie de pasos que transforma los insumos en un producto o un servicio listo para el cliente. Organizarlo bien reduce costos, tiempos y errores.'},
        {
          tipo: 'puntos',
          titulo: 'Las etapas del proceso productivo, en orden',
          puntos: [
            'Planificación: decidir qué, cuánto y cuándo producir.',
            'Abastecimiento: conseguir los insumos y materiales.',
            'Transformación: convertir los insumos en el producto.',
            'Control de calidad: revisar que cumpla lo esperado.',
            'Distribución: llevar el producto al cliente.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Producción artesanal e industrial',
          columnas: ['Artesanal', 'Industrial'],
          filas: [
            {aspecto: 'Volumen', a: 'Pequeño.', b: 'Grande.'},
            {aspecto: 'Trabajo', a: 'Sobre todo manual.', b: 'Con máquinas y en serie.'},
            {aspecto: 'Producto', a: 'Único o con detalles propios.', b: 'Igual en cada unidad.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Mermelada de mora',
          situacion: 'Un emprendimiento hace mermelada de mora. ¿Cómo es su proceso desde la compra de la fruta hasta la tienda?',
          explicacion: 'Planificación: decide hacer 200 frascos esta semana. Abastecimiento: compra mora, azúcar y frascos. Transformación: lava, cocina y envasa. Control de calidad: revisa el sabor, el sellado y la etiqueta. Distribución: entrega los frascos a las tiendas.',
        },
        {tipo: 'clave', texto: 'Proceso productivo: planificación, abastecimiento, transformación, control de calidad y distribución. Puede ser artesanal o industrial.'},
      ],
    },
  },

  'emp-inversion': {
    abierto: true,
    minutos: {1: 10, 2: 11, 3: 9, 4: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Además de comprar máquinas y equipos, un emprendimiento necesita dinero para funcionar mientras empieza a vender: es el capital de trabajo. Si falta, el negocio puede cerrar aunque su idea sea buena.'},
        {
          tipo: 'puntos',
          titulo: 'La inversión inicial',
          puntos: [
            'Activos fijos: máquinas, equipos, muebles y vehículos.',
            'Activos diferidos: gastos de constitución, permisos y diseño de la marca.',
            'Capital de trabajo: dinero para insumos, sueldos y gastos de los primeros meses.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Activo fijo y capital de trabajo',
          columnas: ['Activo fijo', 'Capital de trabajo'],
          filas: [
            {aspecto: 'Qué financia', a: 'Bienes que duran varios años.', b: 'El funcionamiento diario.'},
            {aspecto: 'Ejemplo', a: 'Un horno industrial.', b: 'La harina y los sueldos del primer mes.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El capital de una cafetería',
          situacion: 'Una cafetería tendrá cada mes $1 200 de insumos, $1 500 de sueldos y $500 de arriendo y servicios. Calcula que tardará 3 meses en cubrir sus gastos con las ventas. ¿Cuánto capital de trabajo necesita?',
          explicacion: 'Gasto mensual: 1 200 + 1 500 + 500 = $3 200. Meses por cubrir: 3. Capital de trabajo: 3 200 × 3 = $9 600. Sentido: es el colchón para pagar todo mientras las ventas crecen.',
        },
        {tipo: 'clave', texto: 'Inversión inicial: activos fijos, activos diferidos y capital de trabajo. Capital de trabajo = gastos de un mes × meses que tarda el negocio en cubrirlos con sus ventas.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El punto de equilibrio es la cantidad de ventas en la que el negocio no gana ni pierde: los ingresos cubren justo los costos. Por debajo hay pérdida; por encima, utilidad.'},
        {
          tipo: 'puntos',
          titulo: 'La fórmula',
          puntos: [
            'Margen de contribución unitario: precio de venta menos costo variable por unidad.',
            'Equilibrio en unidades: costos fijos divididos para el margen de contribución unitario.',
            'Equilibrio en dólares: unidades de equilibrio multiplicadas por el precio.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Antes y después del equilibrio',
          columnas: ['Por debajo del equilibrio', 'Por encima del equilibrio'],
          filas: [
            {aspecto: 'Ingresos y costos', a: 'Los ingresos no cubren los costos.', b: 'Los ingresos superan los costos.'},
            {aspecto: 'Resultado', a: 'Pérdida.', b: 'Utilidad.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las empanadas de Rosa',
          situacion: 'Rosa vende empanadas a $1,50. Cada una le cuesta $0,50 en ingredientes y paga $600 al mes de costos fijos. ¿Cuántas empanadas debe vender al mes para no perder?',
          explicacion: 'Margen de contribución: 1,50 − 0,50 = $1 por empanada. Punto de equilibrio: 600 ÷ 1 = 600 empanadas. En dólares: 600 × 1,50 = $900. Lectura: desde la empanada 601, cada una le deja $1 de utilidad.',
        },
        {tipo: 'clave', texto: 'Punto de equilibrio = costos fijos ÷ (precio − costo variable unitario). En dólares: unidades × precio. Por debajo hay pérdida; por encima, utilidad.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Apalancarse es usar dinero de terceros para financiar el emprendimiento. Ese dinero puede venir de fuentes públicas o privadas, y cada una tiene costos y condiciones distintas.'},
        {
          tipo: 'puntos',
          titulo: 'Fuentes de financiamiento',
          puntos: [
            'Recursos propios: los ahorros del emprendedor; no generan intereses.',
            'Banca privada: créditos de bancos, con tasas de interés y garantías.',
            'Cooperativas de ahorro y crédito: préstamos cercanos a la comunidad.',
            'Banca pública: créditos del Estado, como los de BanEcuador para pequeños productores.',
            'Inversionistas: aportan capital a cambio de una parte del negocio.',
            'Fondos concursables: dinero que se gana presentando un buen proyecto.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Crédito e inversionistas',
          columnas: ['Crédito (deuda)', 'Capital de inversionistas'],
          filas: [
            {aspecto: 'Qué se da a cambio', a: 'Intereses y la devolución del préstamo.', b: 'Una parte de la propiedad del negocio.'},
            {aspecto: 'Si al negocio le va mal', a: 'Igual hay que pagar.', b: 'El inversionista comparte la pérdida.'},
            {aspecto: 'Control del negocio', a: 'Lo conserva el dueño.', b: 'Se comparte con el inversionista.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Elegir cómo financiarse',
          situacion: 'Un emprendedor rural necesita $5 000 para comprar ganado y no quiere ceder parte de su negocio. ¿Qué fuentes le convienen?',
          explicacion: 'Descarta: los inversionistas, porque pedirían una parte del negocio. Opciones: un crédito de la banca pública para pequeños productores, como BanEcuador, o de una cooperativa. Criterio: comparar la tasa de interés, el plazo y las garantías antes de elegir.',
        },
        {tipo: 'clave', texto: 'Apalancamiento: financiarse con dinero de terceros. Fuentes privadas (bancos, cooperativas, inversionistas) y públicas (banca pública, fondos concursables). La deuda se paga con intereses; al inversionista se le cede una parte del negocio.'},
      ],
      4: [
        {tipo: 'texto', texto: 'El interés es el precio del dinero en el tiempo. En el interés simple se calcula siempre sobre el capital inicial; en el compuesto, los intereses se suman al capital y también generan intereses.'},
        {
          tipo: 'puntos',
          titulo: 'Las fórmulas',
          puntos: [
            'Interés simple: I = C × i × t (capital por tasa por tiempo).',
            'Monto con interés simple: M = C + I.',
            'Monto con interés compuesto: M = C × (1 + i)ⁿ.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Interés simple y compuesto',
          columnas: ['Interés simple', 'Interés compuesto'],
          filas: [
            {aspecto: 'Sobre qué se calcula', a: 'Solo el capital inicial.', b: 'El capital más los intereses acumulados.'},
            {aspecto: 'Crecimiento', a: 'Igual en cada período.', b: 'Cada vez mayor.'},
            {aspecto: '$1 000 al 10 % en 2 años', a: '$1 200.', b: '$1 210.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Un préstamo de $2 000',
          situacion: 'Un emprendedor pide $2 000 al 12 % anual por 3 años. ¿Cuánto paga de interés simple?',
          explicacion: 'Datos: C = 2 000, i = 0,12 y t = 3. Interés: 2 000 × 0,12 × 3 = $720. Monto: 2 000 + 720 = $2 720. Si fuera compuesto: 2 000 × 1,12³ ≈ $2 809,86.',
        },
        {tipo: 'clave', texto: 'Interés simple: I = C × i × t, sobre el capital inicial. Interés compuesto: M = C × (1 + i)ⁿ; los intereses también ganan intereses. A más tiempo, mayor la diferencia.'},
      ],
    },
  },

  'emp-marketing': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 10, 4: 10, 5: 9, 6: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Segmentar es dividir el mercado en grupos de clientes con características y necesidades parecidas, para elegir a cuál dirigirse y hablarle de la forma adecuada. Nadie le vende bien a «todo el mundo».'},
        {
          tipo: 'puntos',
          titulo: 'Criterios de segmentación',
          puntos: [
            'Geográfico: dónde vive el cliente, como la ciudad o la región.',
            'Demográfico: la edad, el sexo, los ingresos o el nivel de estudios.',
            'Psicográfico: el estilo de vida, los valores y los intereses.',
            'Conductual: cómo compra y usa el producto, como la frecuencia o la lealtad.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Mercado masivo y nicho',
          columnas: ['Mercado masivo', 'Nicho de mercado'],
          filas: [
            {aspecto: 'Tamaño', a: 'Muy grande.', b: 'Pequeño y específico.'},
            {aspecto: 'Competencia', a: 'Alta.', b: 'Menor.'},
            {aspecto: 'Ejemplo', a: 'Agua embotellada para todos.', b: 'Comida sin gluten para celíacos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Un gimnasio en Riobamba',
          situacion: 'Un gimnasio en Riobamba decide atender a mujeres de 30 a 50 años que trabajan y buscan una vida sana. ¿Qué criterios de segmentación usó?',
          explicacion: 'Geográfico: Riobamba. Demográfico: mujeres de 30 a 50 años que trabajan. Psicográfico: el interés por una vida sana. Resultado: puede ofrecer horarios temprano y en la noche, y clases en grupo.',
        },
        {tipo: 'clave', texto: 'Segmentar: dividir el mercado en grupos parecidos. Criterios: geográfico, demográfico, psicográfico y conductual. Un nicho es un segmento pequeño y específico.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El marketing mix reúne las decisiones que un negocio toma para llegar a su cliente. Las 4P, de McCarthy, miran desde la empresa; las 4C, de Lauterborn, miran lo mismo desde el cliente.'},
        {
          tipo: 'puntos',
          titulo: 'Las 4P',
          puntos: [
            'Producto: el bien o servicio, con su calidad, diseño, marca y empaque.',
            'Precio: lo que se cobra y cómo se fija.',
            'Plaza: los canales para que el producto llegue al cliente.',
            'Promoción: la publicidad, las ofertas y las redes sociales.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las 4C',
          puntos: [
            'Cliente: sus necesidades y deseos.',
            'Costo: todo lo que el cliente gasta en tiempo, dinero y esfuerzo.',
            'Conveniencia: lo fácil que le resulta comprar.',
            'Comunicación: un diálogo de ida y vuelta con el cliente.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Cada P con su C',
          columnas: ['4P: mira la empresa', '4C: mira el cliente'],
          filas: [
            {aspecto: 'Lo que se ofrece', a: 'Producto.', b: 'Cliente y sus necesidades.'},
            {aspecto: 'El dinero', a: 'Precio.', b: 'Costo para el cliente.'},
            {aspecto: 'El lugar', a: 'Plaza.', b: 'Conveniencia.'},
            {aspecto: 'El mensaje', a: 'Promoción.', b: 'Comunicación.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las 4P de un café',
          situacion: 'Una cafetería ofrece café de altura de Loja a $2, vende en su local y por delivery, y publica promociones en Instagram. ¿Cuáles son sus 4P?',
          explicacion: 'Producto: café de altura de Loja. Precio: $2 por taza. Plaza: el local y el delivery. Promoción: las publicaciones y ofertas en Instagram.',
        },
        {tipo: 'clave', texto: '4P (la empresa): producto, precio, plaza y promoción. 4C (el cliente): cliente, costo, conveniencia y comunicación. Cada P se corresponde con una C.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El precio debe cubrir los costos, ser aceptado por el cliente y competir en el mercado. Por eso hay métodos para calcularlo y estrategias para usarlo.'},
        {
          tipo: 'puntos',
          titulo: 'Métodos para fijar el precio',
          puntos: [
            'Basado en costos: el costo unitario más un porcentaje de ganancia.',
            'Basado en la competencia: tomar como referencia los precios de los competidores.',
            'Basado en el valor: según lo que el cliente está dispuesto a pagar.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Estrategias de precio',
          puntos: [
            'Penetración: precio bajo al inicio para ganar clientes rápido.',
            'Descremado: precio alto al lanzar algo novedoso, que luego baja.',
            'Precio psicológico: terminar en ,99 para que parezca menor.',
            'Precio de paquete: varios productos juntos a menos que por separado.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Penetración y descremado',
          columnas: ['Penetración', 'Descremado'],
          filas: [
            {aspecto: 'Precio al inicio', a: 'Bajo.', b: 'Alto.'},
            {aspecto: 'Objetivo', a: 'Ganar clientes y mercado rápido.', b: 'Ganar más con los primeros compradores.'},
            {aspecto: 'Ejemplo', a: 'Un plan de internet nuevo y barato.', b: 'Un celular de última generación.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El precio de un bolso',
          situacion: 'Una artesana gasta $8 en materiales y mano de obra por cada bolso y quiere ganar el 50 % sobre el costo. ¿A qué precio vende?',
          explicacion: 'Margen: el 50 % de 8 = $4. Precio: 8 + 4 = $12. Revisión: lo compara con la competencia y con lo que pagan sus clientes antes de decidir.',
        },
        {tipo: 'clave', texto: 'Métodos: basado en costos (costo + margen), en la competencia o en el valor para el cliente. Estrategias: penetración, descremado, precio psicológico y precio de paquete.'},
      ],
      4: [
        {tipo: 'texto', texto: 'El plan de marketing es el documento que organiza cómo un emprendimiento va a vender: dónde está, a dónde quiere llegar, cómo lo hará y cómo medirá los resultados.'},
        {
          tipo: 'puntos',
          titulo: 'Las etapas del plan de marketing, en orden',
          puntos: [
            'Análisis de la situación: el mercado, la competencia y el FODA.',
            'Objetivos: metas claras y medibles, como vender un 20 % más.',
            'Estrategias: el mercado meta y el marketing mix.',
            'Plan de acción: actividades, responsables, fechas y presupuesto.',
            'Control: indicadores para medir y corregir.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'El análisis FODA',
          columnas: ['Factores internos', 'Factores externos'],
          filas: [
            {aspecto: 'Positivos', a: 'Fortalezas.', b: 'Oportunidades.'},
            {aspecto: 'Negativos', a: 'Debilidades.', b: 'Amenazas.'},
            {aspecto: 'Quién los controla', a: 'El propio negocio.', b: 'Nadie: vienen del entorno.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Un objetivo medible',
          situacion: '¿Cuál de estos objetivos sirve para un plan de marketing: «vender más» o «aumentar las ventas en un 15 % hasta junio»?',
          explicacion: 'Vender más: es vago; no se puede medir ni saber cuándo se cumple. Aumentar las ventas en un 15 % hasta junio: es específico, medible y tiene plazo. Conclusión: el segundo permite controlar el avance.',
        },
        {tipo: 'clave', texto: 'Plan de marketing: análisis de la situación (FODA), objetivos medibles, estrategias, plan de acción y control. FODA: fortalezas y debilidades (internas); oportunidades y amenazas (externas).'},
      ],
      5: [
        {tipo: 'texto', texto: 'El comercio electrónico es la compra y venta de bienes y servicios por internet. Se clasifica según quién vende y quién compra, y abre a los emprendimientos mercados a los que antes no llegaban.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos según el público',
          puntos: [
            'B2C: de empresa a consumidor, como una tienda en línea de ropa.',
            'B2B: de empresa a empresa, como un proveedor que vende insumos a restaurantes.',
            'C2C: de consumidor a consumidor, como un mercado de artículos usados.',
            'C2B: de consumidor a empresa, como un fotógrafo que vende sus fotos a una marca.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Modelos de negocio',
          puntos: [
            'Tienda en línea propia: el negocio vende en su propia página.',
            'Marketplace: vende dentro de una plataforma con muchos vendedores.',
            'Suscripción: el cliente paga cada mes por recibir algo.',
            'Venta por redes sociales: pedidos por mensajes y catálogos en las redes.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'B2C y B2B',
          columnas: ['B2C', 'B2B'],
          filas: [
            {aspecto: 'Quién compra', a: 'Una persona.', b: 'Otra empresa.'},
            {aspecto: 'Volumen', a: 'Pocas unidades.', b: 'Grandes cantidades.'},
            {aspecto: 'Ejemplo', a: 'Comprar zapatos en una tienda en línea.', b: 'Un restaurante que compra harina por internet.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Cuadernos ecológicos',
          situacion: 'Un emprendimiento de cuadernos ecológicos vende a estudiantes por Instagram y, al por mayor, a librerías por su página web. ¿Qué tipos de comercio electrónico usa?',
          explicacion: 'A estudiantes: B2C, de empresa a consumidor, por redes sociales. A librerías: B2B, de empresa a empresa, por su tienda en línea. Ventaja: llega a dos públicos con un mismo producto.',
        },
        {tipo: 'clave', texto: 'Comercio electrónico: B2C (empresa a consumidor), B2B (empresa a empresa), C2C (consumidor a consumidor) y C2B (consumidor a empresa). Modelos: tienda propia, marketplace, suscripción y redes sociales.'},
      ],
      6: [
        {tipo: 'texto', texto: 'El embudo de conversión o funnel de ventas muestra el camino de una persona desde que conoce la marca hasta que compra y vuelve. En cada etapa se pierden personas: arriba entran muchas y abajo salen pocas.'},
        {
          tipo: 'puntos',
          titulo: 'Las etapas del embudo, en orden',
          puntos: [
            'Atracción: la persona descubre la marca.',
            'Interés: busca información y la sigue.',
            'Decisión: compara y evalúa la oferta.',
            'Acción: compra.',
            'Fidelización: vuelve a comprar y recomienda.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Tasa de conversión: el porcentaje de personas que pasa a la compra.',
            'Lead: una persona interesada que dejó sus datos.',
            'Modelo AIDA: atención, interés, deseo y acción.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Parte alta y parte baja del embudo',
          columnas: ['Parte alta', 'Parte baja'],
          filas: [
            {aspecto: 'Número de personas', a: 'Muchas.', b: 'Pocas.'},
            {aspecto: 'Qué buscan', a: 'Conocer la marca.', b: 'Comprar.'},
            {aspecto: 'Acción del negocio', a: 'Publicaciones y anuncios.', b: 'Ofertas y atención personal.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Medir la conversión',
          situacion: 'Una tienda en línea recibe 2 000 visitas al mes y 60 personas compran. ¿Cuál es su tasa de conversión?',
          explicacion: 'Fórmula: compras ÷ visitas × 100. Cálculo: 60 ÷ 2 000 × 100 = 3 %. Lectura: 3 de cada 100 visitantes compran; mejorar la página o las ofertas puede subir ese porcentaje.',
        },
        {tipo: 'clave', texto: 'Embudo de conversión: atracción, interés, decisión, acción y fidelización. Tasa de conversión = compras ÷ visitas × 100. Modelo AIDA: atención, interés, deseo y acción.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const ID = 'emp-idea';
const OR = 'emp-organizacion';
const IV = 'emp-inversion';
const MK = 'emp-marketing';

export const PREGUNTAS_FORMULACION: Pregunta[] = [
  // ── Design thinking
  q('emp-id-01', `${ID}-1`, D, 1, 'La primera etapa del design thinking es ____.', ['empatizar', 'prototipar', 'evaluar', 'idear'], 0, [
    'Correcto: todo parte de comprender al usuario.',
    'Prototipar viene después de idear.',
    'Evaluar es la última etapa.',
    'Antes de idear hay que empatizar y definir.',
  ], {formato: 'completamiento'}),
  q('emp-id-02', `${ID}-1`, D, 1, 'En el design thinking, construir una versión sencilla de la solución para probarla es ____.', ['prototipar', 'empatizar', 'definir', 'vender'], 0, [
    'Correcto: el prototipo permite aprender rápido.',
    'Empatizar es comprender al usuario.',
    'Definir es formular el problema.',
    'Vender no es una etapa del design thinking.',
  ], {formato: 'completamiento'}),
  q('emp-id-03', `${ID}-1`, PP, 2, 'Ordena las etapas del design thinking.', ['2, 4, 1, 5, 3', '2, 1, 4, 5, 3', '4, 2, 1, 5, 3', '2, 4, 5, 1, 3'], 0, [
    'Correcto: empatizar, definir, idear, prototipar y evaluar.',
    'Antes de idear hay que definir el problema.',
    'Primero se empatiza.',
    'Primero se idea y después se prototipa.',
  ], {formato: 'ordenamiento', elementos: ['Idear', 'Empatizar', 'Evaluar', 'Definir', 'Prototipar'], solucion: [1, 3, 0, 4, 2]}),
  q('emp-id-04', `${ID}-1`, PP, 1, 'El mapa de empatía sirve para ____.', ['entender lo que el usuario piensa, siente, dice y hace', 'calcular el punto de equilibrio', 'ordenar las cuentas contables', 'fijar el precio'], 0, [
    'Correcto: es una herramienta de la etapa de empatizar.',
    'Eso es un cálculo financiero.',
    'Eso es contabilidad.',
    'Eso es una decisión de marketing.',
  ], {formato: 'completamiento'}),
  q('emp-id-05', `${ID}-1`, PP, 1, 'La lluvia de ideas se usa sobre todo en la etapa de ____.', ['idear', 'evaluar', 'empatizar', 'definir'], 0, [
    'Correcto: se generan muchas ideas sin juzgarlas.',
    'En evaluar se prueba el prototipo.',
    'En empatizar se escucha al usuario.',
    'En definir se formula el problema.',
  ], {formato: 'completamiento'}),

  // ── Tipos de emprendimiento
  q('emp-id-06', `${ID}-2`, D, 1, 'Un emprendimiento que busca resolver un problema social o ambiental, además de ganar dinero, es ____.', ['social', 'por necesidad', 'escalable', 'tradicional'], 0, [
    'Correcto: une la ganancia con el impacto.',
    'Por necesidad nace por falta de ingresos.',
    'Escalable se refiere a su capacidad de crecer.',
    'Tradicional se refiere a un negocio común y local.',
  ], {formato: 'completamiento'}),
  q('emp-id-07', `${ID}-2`, PP, 1, 'Una aplicación que puede crecer mucho y rápido hacia otros mercados es un emprendimiento ____.', ['escalable', 'tradicional', 'por necesidad', 'artesanal'], 0, [
    'Correcto: su crecimiento no tiene un límite local.',
    'El tradicional crece lento y local.',
    'El motivo no es la necesidad.',
    'No es una producción manual.',
  ], {formato: 'completamiento'}),
  q('emp-id-08', `${ID}-2`, PP, 1, 'Una cooperativa de productores es un emprendimiento ____.', ['asociativo', 'individual', 'unipersonal', 'informal'], 0, [
    'Correcto: la forman varias personas.',
    'No es de una sola persona.',
    'No es de una sola persona.',
    'Una cooperativa es una organización formal.',
  ], {formato: 'completamiento'}),
  q('emp-id-09', `${ID}-2`, PP, 2, 'Une cada tipo de emprendimiento con su rasgo.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: por necesidad-sin otros ingresos, por oportunidad-un hueco en el mercado, innovador-algo nuevo.',
    'Por necesidad no se refiere a un hueco en el mercado.',
    'Por necesidad no significa innovar.',
    'Por oportunidad no significa falta de ingresos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Por necesidad', 'Por oportunidad', 'Innovador'], derecha: ['Ofrece algo nuevo', 'No hay otra fuente de ingresos', 'Se detecta un hueco en el mercado']}, solucion: [1, 2, 0]}),
  q('emp-id-10', `${ID}-2`, PP, 2, 'Una asociación de tejedoras vende en línea a otros países y financia becas. ¿Qué rasgos tiene?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: asociativo, social y con potencial escalable.',
    'Vende al exterior: sí busca crecer.',
    'Vende al exterior: sí busca crecer.',
    'Faltan el rasgo social y el escalable.',
  ], {formato: 'seleccion', elementos: ['Asociativo', 'Social', 'Por necesidad y sin crecimiento', 'Con potencial escalable'], solucion: [0, 1, 3]}),

  // ── Lienzo de modelo de negocio
  q('emp-or-01', `${OR}-1`, D, 1, 'En el lienzo de modelo de negocio, el bloque que dice qué problema resuelve o qué beneficio ofrece el negocio es ____.', ['la propuesta de valor', 'la estructura de costos', 'los socios clave', 'los recursos clave'], 0, [
    'Correcto: es el centro del lienzo.',
    'La estructura de costos resume los gastos.',
    'Los socios son aliados y proveedores.',
    'Los recursos son lo indispensable para funcionar.',
  ], {formato: 'completamiento'}),
  q('emp-or-02', `${OR}-1`, PP, 1, 'El lienzo de modelo de negocio tiene ____ bloques.', ['nueve', 'cuatro', 'cinco', 'doce'], 0, [
    'Correcto: describe todo el negocio en una hoja.',
    'Cuatro son las P del marketing.',
    'Son más de cinco.',
    'Son menos.',
  ], {formato: 'completamiento'}),
  q('emp-or-03', `${OR}-1`, PP, 2, 'Al llenar el lienzo se suele empezar por ____.', ['los segmentos de clientes y la propuesta de valor', 'la estructura de costos', 'los socios clave', 'las actividades clave'], 0, [
    'Correcto: primero a quién y qué valor se le ofrece.',
    'Los costos se llenan al final.',
    'Los socios van después.',
    'Las actividades van después.',
  ], {formato: 'completamiento'}),
  q('emp-or-04', `${OR}-1`, PP, 2, 'Une cada bloque del lienzo con su contenido.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: canales-cómo llega el producto, ingresos-cómo pagan, socios-aliados y proveedores.',
    'Los canales no son cómo pagan los clientes.',
    'Los canales no son los aliados.',
    'Las fuentes de ingresos no son los aliados.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Canales', 'Fuentes de ingresos', 'Socios clave'], derecha: ['Aliados y proveedores importantes', 'Cómo llega el producto al cliente', 'Cómo y cuánto pagan los clientes']}, solucion: [1, 2, 0]}),

  // ── Organigrama
  q('emp-or-05', `${OR}-2`, D, 1, 'El organigrama muestra ____.', ['los departamentos, los cargos y las líneas de autoridad', 'las ventas del mes', 'los costos fijos', 'el proceso de producción'], 0, [
    'Correcto: es el dibujo de la estructura.',
    'Las ventas están en los reportes.',
    'Los costos están en la contabilidad.',
    'El proceso se describe en un flujograma.',
  ], {formato: 'completamiento'}),
  q('emp-or-06', `${OR}-2`, PP, 1, 'El departamento que maneja el dinero, los registros y los impuestos es ____.', ['finanzas y contabilidad', 'producción', 'talento humano', 'comercialización'], 0, [
    'Correcto: lleva las cuentas del negocio.',
    'Producción elabora el bien.',
    'Talento humano cuida al personal.',
    'Comercialización vende.',
  ], {formato: 'completamiento'}),
  q('emp-or-07', `${OR}-2`, PP, 2, 'Un contador externo que aconseja sin mandar aparece en el organigrama como ____.', ['asesoría o staff', 'línea de autoridad', 'gerencia', 'producción'], 0, [
    'Correcto: se dibuja con una línea lateral o punteada.',
    'No da órdenes.',
    'No dirige el negocio.',
    'No elabora el producto.',
  ], {formato: 'completamiento'}),
  q('emp-or-08', `${OR}-2`, PP, 1, 'Seleccionar, capacitar y cuidar al personal es función de ____.', ['talento humano', 'ventas', 'producción', 'finanzas'], 0, [
    'Correcto: gestiona a las personas.',
    'Ventas comercializa.',
    'Producción elabora.',
    'Finanzas maneja el dinero.',
  ], {formato: 'completamiento'}),

  // ── Proceso productivo
  q('emp-or-09', `${OR}-3`, D, 1, 'La etapa del proceso productivo en la que los insumos se convierten en el producto es ____.', ['la transformación', 'el abastecimiento', 'la distribución', 'la planificación'], 0, [
    'Correcto: es el corazón de la producción.',
    'El abastecimiento consigue los insumos.',
    'La distribución lleva el producto al cliente.',
    'La planificación decide qué producir.',
  ], {formato: 'completamiento'}),
  q('emp-or-10', `${OR}-3`, PP, 2, 'Ordena las etapas del proceso productivo.', ['2, 4, 1, 5, 3', '4, 2, 1, 5, 3', '2, 4, 5, 1, 3', '2, 1, 4, 5, 3'], 0, [
    'Correcto: planificación, abastecimiento, transformación, control de calidad y distribución.',
    'Primero se planifica.',
    'La calidad se controla después de transformar.',
    'Antes de transformar hay que abastecerse.',
  ], {formato: 'ordenamiento', elementos: ['Transformación', 'Planificación', 'Distribución', 'Abastecimiento', 'Control de calidad'], solucion: [1, 3, 0, 4, 2]}),
  q('emp-or-11', `${OR}-3`, PP, 1, 'Revisar que el producto cumpla lo esperado antes de entregarlo es ____.', ['el control de calidad', 'el abastecimiento', 'la planificación', 'la promoción'], 0, [
    'Correcto: evita entregar productos defectuosos.',
    'El abastecimiento consigue insumos.',
    'La planificación es previa.',
    'La promoción es parte del marketing.',
  ], {formato: 'completamiento'}),
  q('emp-or-12', `${OR}-3`, PP, 1, 'La producción en serie, con máquinas y productos iguales en cada unidad, es ____.', ['industrial', 'artesanal', 'manual', 'única'], 0, [
    'Correcto: produce grandes volúmenes.',
    'La artesanal es manual y en pequeño volumen.',
    'Se hace con máquinas.',
    'Produce muchas unidades iguales.',
  ], {formato: 'completamiento'}),

  // ── Capital de trabajo
  q('emp-iv-01', `${IV}-1`, D, 1, 'El dinero para pagar insumos, sueldos y gastos mientras el negocio empieza a vender es ____.', ['el capital de trabajo', 'el activo fijo', 'el activo diferido', 'la utilidad'], 0, [
    'Correcto: financia el funcionamiento diario.',
    'El activo fijo son bienes duraderos.',
    'El diferido son gastos de constitución y permisos.',
    'La utilidad es la ganancia.',
  ], {formato: 'completamiento'}),
  q('emp-iv-02', `${IV}-1`, PP, 2, 'Una cafetería gasta $3 200 al mes y tardará 3 meses en cubrir sus gastos con las ventas. Necesita un capital de trabajo de ____.', ['$9 600', '$3 200', '$1 067', '$6 400'], 0, [
    'Correcto: 3 200 × 3 = $9 600.',
    'Alcanza para un solo mes.',
    'Sería dividir en lugar de multiplicar.',
    'Alcanza solo para 2 meses.',
  ], {formato: 'completamiento'}),
  q('emp-iv-03', `${IV}-1`, PP, 1, 'Un horno industrial es parte de ____.', ['los activos fijos', 'el capital de trabajo', 'los activos diferidos', 'los ingresos'], 0, [
    'Correcto: es un bien que dura varios años.',
    'El capital de trabajo es para el día a día.',
    'Los diferidos son gastos de constitución y permisos.',
    'No es un ingreso.',
  ], {formato: 'completamiento'}),
  q('emp-iv-04', `${IV}-1`, PP, 1, 'Los gastos de constitución y de permisos son ____.', ['activos diferidos', 'activos fijos', 'capital de trabajo', 'costos variables'], 0, [
    'Correcto: se pagan al inicio y benefician varios períodos.',
    'No son bienes físicos.',
    'No son para el funcionamiento diario.',
    'No cambian con la producción.',
  ], {formato: 'completamiento'}),

  // ── Punto de equilibrio
  q('emp-iv-05', `${IV}-2`, D, 1, 'El punto de equilibrio es el nivel de ventas en el que el negocio ____.', ['no gana ni pierde', 'gana lo máximo', 'pierde todo', 'paga sus impuestos'], 0, [
    'Correcto: los ingresos cubren justo los costos.',
    'No es el máximo de ganancia.',
    'No hay pérdida en ese punto.',
    'No se refiere a los impuestos.',
  ], {formato: 'completamiento'}),
  q('emp-iv-06', `${IV}-2`, PP, 3, 'Rosa vende empanadas a $1,50, cada una le cuesta $0,50 y sus costos fijos son $600 al mes. Su punto de equilibrio es de ____ empanadas.', ['600', '300', '400', '1 200'], 0, [
    'Correcto: 600 ÷ (1,50 − 0,50) = 600.',
    'Sería dividir para 2.',
    'Sería dividir para el precio sin restar el costo variable.',
    'Sería dividir para el costo variable.',
  ], {formato: 'completamiento'}),
  q('emp-iv-07', `${IV}-2`, PP, 2, 'En el caso de Rosa, el punto de equilibrio en dólares es ____.', ['$900', '$600', '$300', '$1 500'], 0, [
    'Correcto: 600 empanadas × $1,50 = $900.',
    'Son los costos fijos.',
    'No corresponde a ningún cálculo correcto.',
    'Sería multiplicar 1 000 empanadas.',
  ], {formato: 'completamiento'}),
  q('emp-iv-08', `${IV}-2`, PP, 1, 'El margen de contribución unitario es ____.', ['el precio menos el costo variable por unidad', 'el costo fijo dividido para el precio', 'el precio más el costo fijo', 'la utilidad neta del mes'], 0, [
    'Correcto: es lo que cada unidad aporta para cubrir los costos fijos.',
    'No es esa división.',
    'No es una suma.',
    'La utilidad es otra medida.',
  ], {formato: 'completamiento'}),

  // ── Financiamiento
  q('emp-iv-09', `${IV}-3`, D, 1, 'Financiar un emprendimiento con dinero de terceros se llama ____.', ['apalancamiento', 'depreciación', 'capital propio', 'punto de equilibrio'], 0, [
    'Correcto: se usa dinero ajeno para invertir.',
    'La depreciación es la pérdida de valor de un activo.',
    'El capital propio es del emprendedor.',
    'El punto de equilibrio es otro concepto.',
  ], {formato: 'completamiento'}),
  q('emp-iv-10', `${IV}-3`, PP, 2, 'A diferencia de un crédito, un inversionista ____.', ['recibe una parte del negocio y comparte el riesgo', 'cobra intereses fijos', 'no pide nada a cambio', 'presta sin condiciones'], 0, [
    'Correcto: se vuelve socio.',
    'Eso hace un banco.',
    'Pide una parte del negocio.',
    'Tiene condiciones.',
  ], {formato: 'completamiento'}),
  q('emp-iv-11', `${IV}-3`, PP, 1, 'Un ejemplo de financiamiento público para pequeños productores es ____.', ['un crédito de BanEcuador', 'un inversionista ángel', 'los ahorros propios', 'un préstamo de un amigo'], 0, [
    'Correcto: es banca pública.',
    'Es una fuente privada.',
    'Son recursos propios.',
    'Es una fuente privada e informal.',
  ], {formato: 'completamiento'}),
  q('emp-iv-12', `${IV}-3`, PP, 2, '¿Cuáles son fuentes privadas de financiamiento?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: un banco privado, una cooperativa y un inversionista.',
    'La banca pública es del Estado.',
    'La banca pública es del Estado.',
    'La banca pública es del Estado y faltan otras fuentes.',
  ], {formato: 'seleccion', elementos: ['Un banco privado', 'Una cooperativa de ahorro y crédito', 'La banca pública', 'Un inversionista'], solucion: [0, 1, 3]}),

  // ── Interés
  q('emp-iv-13', `${IV}-4`, PP, 2, 'Un préstamo de $2 000 al 12 % anual por 3 años genera un interés simple de ____.', ['$720', '$240', '$2 720', '$72'], 0, [
    'Correcto: 2 000 × 0,12 × 3 = $720.',
    'Es el interés de un solo año.',
    'Es el monto total, no el interés.',
    'Sería usar 1,2 % en lugar de 12 %.',
  ], {formato: 'completamiento'}),
  q('emp-iv-14', `${IV}-4`, PP, 2, '$1 000 al 10 % de interés compuesto anual durante 2 años se convierten en ____.', ['$1 210', '$1 200', '$1 100', '$2 000'], 0, [
    'Correcto: 1 000 × 1,1² = $1 210.',
    'Ese sería el monto con interés simple.',
    'Es el monto de un solo año.',
    'No corresponde a la fórmula.',
  ], {formato: 'completamiento'}),
  q('emp-iv-15', `${IV}-4`, PP, 1, 'En el interés compuesto, ____.', ['los intereses se suman al capital y también generan intereses', 'el interés se calcula siempre sobre el capital inicial', 'no se cobra interés', 'el interés baja cada año'], 0, [
    'Correcto: por eso crece cada vez más.',
    'Eso es el interés simple.',
    'Sí se cobra interés.',
    'Crece, no baja.',
  ], {formato: 'completamiento'}),

  // ── Segmentación
  q('emp-mk-01', `${MK}-1`, D, 1, 'Dividir el mercado en grupos de clientes con características parecidas es ____.', ['segmentar', 'posicionar', 'promocionar', 'distribuir'], 0, [
    'Correcto: así se elige a quién dirigirse.',
    'Posicionar es ocupar un lugar en la mente del cliente.',
    'Promocionar es comunicar.',
    'Distribuir es llevar el producto al cliente.',
  ], {formato: 'completamiento'}),
  q('emp-mk-02', `${MK}-1`, PP, 1, 'Segmentar por edad, sexo e ingresos es usar un criterio ____.', ['demográfico', 'geográfico', 'psicográfico', 'conductual'], 0, [
    'Correcto: son datos de la población.',
    'El geográfico es el lugar.',
    'El psicográfico es el estilo de vida.',
    'El conductual es cómo compra.',
  ], {formato: 'completamiento'}),
  q('emp-mk-03', `${MK}-1`, PP, 1, 'Segmentar por estilo de vida y valores es usar un criterio ____.', ['psicográfico', 'demográfico', 'geográfico', 'conductual'], 0, [
    'Correcto: mira cómo piensa y vive el cliente.',
    'El demográfico es edad, sexo o ingresos.',
    'El geográfico es el lugar.',
    'El conductual es cómo compra.',
  ], {formato: 'completamiento'}),
  q('emp-mk-04', `${MK}-1`, PP, 1, 'Un segmento pequeño y muy específico, como la comida sin gluten para celíacos, es ____.', ['un nicho de mercado', 'un mercado masivo', 'un canal de venta', 'una marca'], 0, [
    'Correcto: tiene menos competencia.',
    'El masivo es para todos.',
    'Un canal es una vía de venta.',
    'Una marca identifica al producto.',
  ], {formato: 'completamiento'}),

  // ── 4P y 4C
  q('emp-mk-05', `${MK}-2`, D, 1, 'Las 4P del marketing mix son ____.', ['producto, precio, plaza y promoción', 'planificación, producción, personal y publicidad', 'precio, publicidad, pago y punto de venta', 'producto, proveedor, plaza y público'], 0, [
    'Correcto: son las decisiones de la empresa.',
    'No son las 4P.',
    'No son las 4P.',
    'No son las 4P.',
  ], {formato: 'completamiento'}),
  q('emp-mk-06', `${MK}-2`, PP, 2, 'Une cada P con la C que le corresponde.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: precio-costo, plaza-conveniencia, promoción-comunicación.',
    'El precio se corresponde con el costo para el cliente.',
    'El precio no es la comunicación.',
    'La plaza se corresponde con la conveniencia.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Precio', 'Plaza', 'Promoción'], derecha: ['Comunicación', 'Costo para el cliente', 'Conveniencia']}, solucion: [1, 2, 0]}),
  q('emp-mk-07', `${MK}-2`, PP, 1, 'Publicar ofertas en Instagram corresponde a la P de ____.', ['promoción', 'producto', 'plaza', 'precio'], 0, [
    'Correcto: es comunicación comercial.',
    'El producto es lo que se vende.',
    'La plaza es el canal de venta.',
    'El precio es lo que se cobra.',
  ], {formato: 'completamiento'}),
  q('emp-mk-08', `${MK}-2`, PP, 1, 'Las 4C miran el marketing desde el punto de vista ____.', ['del cliente', 'de la empresa', 'del Estado', 'de la competencia'], 0, [
    'Correcto: cliente, costo, conveniencia y comunicación.',
    'Eso hacen las 4P.',
    'No es su enfoque.',
    'No es su enfoque.',
  ], {formato: 'completamiento'}),

  // ── Precios
  q('emp-mk-09', `${MK}-3`, D, 1, 'Fijar un precio bajo al inicio para ganar clientes rápido es la estrategia de ____.', ['penetración', 'descremado', 'precio psicológico', 'precio de paquete'], 0, [
    'Correcto: busca entrar rápido al mercado.',
    'El descremado empieza con un precio alto.',
    'El psicológico juega con terminaciones como ,99.',
    'El de paquete agrupa productos.',
  ], {formato: 'completamiento'}),
  q('emp-mk-10', `${MK}-3`, PP, 2, 'Un bolso cuesta $8 y se quiere ganar el 50 % sobre el costo. El precio es ____.', ['$12', '$16', '$8,50', '$4'], 0, [
    'Correcto: 8 + 0,5 × 8 = $12.',
    'Sería ganar el 100 %.',
    'Sería ganar solo $0,50.',
    'Es solo la ganancia.',
  ], {formato: 'completamiento'}),
  q('emp-mk-11', `${MK}-3`, PP, 1, 'Poner un precio de $9,99 en lugar de $10 es un ejemplo de precio ____.', ['psicológico', 'de penetración', 'de descremado', 'basado en costos'], 0, [
    'Correcto: parece menor de lo que es.',
    'No es un precio bajo para entrar al mercado.',
    'No es un precio alto de lanzamiento.',
    'No sale de un cálculo de costos.',
  ], {formato: 'completamiento'}),
  q('emp-mk-12', `${MK}-3`, PP, 1, 'Lanzar un celular nuevo a un precio alto y bajarlo después es la estrategia de ____.', ['descremado', 'penetración', 'paquete', 'competencia'], 0, [
    'Correcto: aprovecha a los primeros compradores.',
    'La penetración empieza con precio bajo.',
    'No agrupa productos.',
    'No se basa en la competencia.',
  ], {formato: 'completamiento'}),

  // ── Plan de marketing
  q('emp-mk-13', `${MK}-4`, PP, 2, 'Ordena las etapas del plan de marketing.', ['3, 1, 5, 4, 2', '1, 3, 5, 4, 2', '3, 1, 4, 5, 2', '3, 5, 1, 4, 2'], 0, [
    'Correcto: análisis, objetivos, estrategias, plan de acción y control.',
    'Primero se analiza la situación.',
    'Las estrategias van antes del plan de acción.',
    'Los objetivos van antes que las estrategias.',
  ], {formato: 'ordenamiento', elementos: ['Objetivos', 'Control', 'Análisis de la situación', 'Plan de acción', 'Estrategias'], solucion: [2, 0, 4, 3, 1]}),
  q('emp-mk-14', `${MK}-4`, PP, 1, 'En el FODA, las amenazas son factores ____.', ['externos y negativos', 'internos y negativos', 'externos y positivos', 'internos y positivos'], 0, [
    'Correcto: vienen del entorno.',
    'Esos son las debilidades.',
    'Esos son las oportunidades.',
    'Esos son las fortalezas.',
  ], {formato: 'completamiento'}),
  q('emp-mk-15', `${MK}-4`, PP, 1, '¿Cuál es un objetivo bien planteado para un plan de marketing?', ['Aumentar las ventas en un 15 % hasta junio', 'Vender más', 'Ser los mejores', 'Tener muchos clientes'], 0, [
    'Correcto: es medible y tiene plazo.',
    'Es vago: no se puede medir.',
    'Es vago: no se puede medir.',
    'No dice cuántos ni cuándo.',
  ]),

  // ── Comercio electrónico
  q('emp-mk-16', `${MK}-5`, PP, 1, 'Una tienda en línea que vende ropa a personas hace comercio ____.', ['B2C', 'B2B', 'C2C', 'C2B'], 0, [
    'Correcto: de empresa a consumidor.',
    'B2B es entre empresas.',
    'C2C es entre personas.',
    'C2B es de personas a empresas.',
  ], {formato: 'completamiento'}),
  q('emp-mk-17', `${MK}-5`, PP, 1, 'Un mercado en línea de artículos usados entre personas es comercio ____.', ['C2C', 'B2B', 'B2C', 'C2B'], 0, [
    'Correcto: de consumidor a consumidor.',
    'B2B es entre empresas.',
    'B2C es de empresa a persona.',
    'C2B es de persona a empresa.',
  ], {formato: 'completamiento'}),
  q('emp-mk-18', `${MK}-5`, PP, 1, 'Vender dentro de una plataforma con muchos vendedores es usar un ____.', ['marketplace', 'modelo de suscripción', 'catálogo impreso', 'local físico'], 0, [
    'Correcto: la plataforma reúne a muchos vendedores.',
    'La suscripción es un pago periódico.',
    'No es comercio electrónico.',
    'No es comercio electrónico.',
  ], {formato: 'completamiento'}),

  // ── Embudo de conversión
  q('emp-mk-19', `${MK}-6`, PP, 2, 'Ordena las etapas del embudo de conversión.', ['2, 4, 1, 5, 3', '4, 2, 1, 5, 3', '2, 4, 5, 1, 3', '2, 1, 4, 5, 3'], 0, [
    'Correcto: atracción, interés, decisión, acción y fidelización.',
    'Primero la persona descubre la marca.',
    'Primero decide y después compra.',
    'El interés va antes de la decisión.',
  ], {formato: 'ordenamiento', elementos: ['Decisión', 'Atracción', 'Fidelización', 'Interés', 'Acción'], solucion: [1, 3, 0, 4, 2]}),
  q('emp-mk-20', `${MK}-6`, PP, 2, 'Una tienda en línea recibe 2 000 visitas al mes y 60 personas compran. Su tasa de conversión es ____.', ['3 %', '30 %', '60 %', '0,3 %'], 0, [
    'Correcto: 60 ÷ 2 000 × 100 = 3 %.',
    'Sería 600 compras.',
    'Son las compras, no el porcentaje.',
    'Sería 6 compras.',
  ], {formato: 'completamiento'}),
  q('emp-mk-21', `${MK}-6`, PP, 1, 'En la parte alta del embudo hay ____.', ['muchas personas que recién conocen la marca', 'pocas personas listas para comprar', 'solo clientes fieles', 'solo personas que ya compraron'], 0, [
    'Correcto: luego muchas se quedan en el camino.',
    'Eso ocurre en la parte baja.',
    'Los fieles están al final.',
    'Las compras ocurren abajo.',
  ], {formato: 'completamiento'}),
];

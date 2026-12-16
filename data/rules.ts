export type Rule = {
  title: string;
  content: string;
  image?: string;
  imageAlt?: string;
};

export type RuleSection = {
  id: string;
  title: string;
  icon: string;
  rules: Rule[];
};

export const ruleSections: RuleSection[] = [
  {
    id: "general",
    title: "Reglas generales de roleplay",
    icon: "shield",
    rules: [
      {
        title: "Prohibición del Meta Gaming",
        content: `Queda estrictamente prohibido el Meta Gaming, entendido como utilizar información obtenida fuera del juego para conseguir ventajas dentro del servidor.

Se consideran Meta Gaming las siguientes conductas:

• Utilizar llamadas, mensajes o conversaciones de Discord para obtener información sobre la ubicación, movimientos o acciones de otros jugadores y utilizarla dentro del rol.
• Compartir información externa para beneficiar a integrantes de una facción durante un enfrentamiento, persecución, secuestro o cualquier situación de rol.
• Utilizar el mapa, marcadores o información externa para localizar jugadores o anticiparse a sus movimientos cuando dicha información no esté disponible legítimamente dentro del rol.
• Transmitir información obtenida mediante espectadores, transmisiones o comunicaciones externas para intervenir en situaciones del juego.

La información deberá obtenerse mediante los medios permitidos dentro del propio servidor.`,
      },
      {
        title: "Prohibición de atropellar",
        content: `Queda estrictamente prohibido utilizar cualquier tipo de vehículo para atropellar intencionalmente a otros jugadores, así como utilizar vehículos externos o ajenos a la propia facción u organización para realizar este tipo de acciones.

Asimismo, queda prohibido embestir o impactar intencionalmente vehículos en los que haya jugadores refugiándose, cubriéndose o protegiéndose, así como utilizar automóviles cercanos a otros jugadores con la intención de causarles daño.

Esta normativa aplica tanto durante situaciones de conflicto como fuera de ellas.

Los accidentes involuntarios no serán considerados automáticamente una infracción; la administración evaluará las circunstancias de cada caso.

OBJETIVO Y CONSECUENCIAS:

El propósito de esta normativa es preservar la calidad del rol, garantizar situaciones justas y evitar acciones que rompan la interpretación y el desarrollo de las escenas.

En caso de incumplimiento, el rol o la situación afectada quedará anulada y la administración intervendrá para evaluar lo sucedido y determinar las medidas correspondientes.

El objetivo es mantener el orden, el realismo y la continuidad del rol para todos los jugadores.`,
      },
      {
        title: "Prohibición de Bug Abuse",
        content: `Queda prohibido aprovechar errores, fallos o vulnerabilidades del juego para obtener ventajas indebidas.

En particular:

• Está prohibido introducir o esconder personajes dentro de paredes, edificios o estructuras mediante bugs.
• Está prohibido esconder personajes amarrados en lugares inaccesibles con la intención de impedir que sean encontrados o rescatados.
• Está prohibido utilizar errores de colisión, animaciones o mecánicas para evitar enfrentamientos, arrestos o secuestros.

Cualquier abuso de bugs podrá ser sancionado por la administración.`,
      },
      {
        title: "Prohibición de minas y Carros Bomba",
        content: `Queda estrictamente prohibido utilizar, colocar o transportar para su utilización minas antipersonales y minas antitanques dentro del servidor, así como la portación de C4 y uso de carros bomba.

Esta prohibición aplica a todas las facciones y jugadores, sin excepciones.`,
      },
      {
        title: "Equipamiento prohibido",
        content: `Queda prohibido utilizar las bolsas y equipamientos específicos que hayan sido identificados como prohibidos por la administración.

La lista de equipamientos prohibidos deberá estar publicada y acompañada de una referencia visual o del nombre exacto del objeto para evitar confusiones.`,
      },
    ],
  },

  {
    id: "armamento",
    title: "Armamento y equipamiento",
    icon: "crosshair",
    rules: [
      {
        title: "Armamento estándar",
        content: `Como regla general, todos los jugadores deberán respetar las siguientes restricciones:

• Las armas podrán utilizar únicamente miras 1x.
• Los cargadores estándar permitidos serán de 30 balas reales de capacidad.
• Cada jugador podrá portar un máximo de 8 cargadores estándar de 30 balas.
• El límite de 8 cargadores incluye el cargador colocado en el arma y los 7 restantes en el inventario.
• Armas Cortas, Ejemplo: Glock18c, 31 rondas: 2 cargadores 1 en arma y otro en inventario, 17 rondas: 3 Cargadores 1 en arma 2 en el inventario.

No se permitirá superar estas cantidades mediante el uso de cargadores adicionales en el inventario.`,
      },
      {
        title: "Prohibición de balas incendiarias",
        content: `Queda prohibido utilizar munición incendiaria en cualquier arma o vehículo artillado.

Esta prohibición aplica a todas las facciones, rangos y tipos de armamento.`,
      },
      {
        title: "Accesorios en armas",
        content: `La mira 1x será el accesorio estándar.

Las miras 3x, los silenciadores y balas AP únicamente podrán utilizarse por los tres primeros mandos de cada facción, respetando los límites de armamento especial y las disposiciones oficiales. 

Ningún jugador podrá justificar el uso de accesorios exclusivos alegando que el arma los permite instalar o cualquier otra razón
Ejemplo: Mira 3x o balas AP.

El jugador que infrinja esta regla será sancionado por la administración a discreción.`
      },
      {
        title: "Límite de armamento especial",
        content: `Cada facción podrá disponer de un máximo de:

• 2 Barrett (Contando el líder de Fuerzas Especiales).
• 1 ametralladora (Tipo Minimi o Tambor).
• 1 lanzagranadas.

Estos límites son por facción, no por jugador.
No se permitirá que varios integrantes utilicen simultáneamente el mismo tipo de armamento especial cuando se haya alcanzado el límite establecido.`,
      },
      {
        title: "Barrett",
        content: `Como regla general, el Barrett podrá utilizar un máximo de 4 cargadores.

La cantidad incluye:

• 1 cargador colocado en el arma.
• 3 cargadores adicionales en el inventario.

EXCEPCIÓN PARA EL LÍDER DE FACCIÓN:

Únicamente el líder principal de la facción (primer mando) podrá portar hasta 7 cargadores de Barrett.

En este caso:

• 1 cargador podrá estar colocado en el arma.
• Los otros 6 deberán permanecer en el inventario.
• Deberá utilizar exclusivamente mira 1x.

Esta excepción pertenece únicamente al líder principal y no podrá transferirse al segundo o tercer mando.`,
      },
      {
        title: "Ametralladoras (Tipo Minimi o Tambor)",
        content: `La ametralladora (Tipo Minimi o Tambor) podrá utilizar un máximo de 2 cargadores:

• 1 cargador colocado en el arma.
• 1 cargador adicional en el inventario.

No se permitirá portar cargadores adicionales.`,
      },
      {
        title: "Lanzagranadas",
        content: `El integrante autorizado para utilizar el lanzagranadas podrá portar un máximo de 7 granadas:

• 1 granada cargada en el arma.
• 6 granadas adicionales en el inventario.

No se permitirá superar este límite.
Cada facción podrá tener únicamente 1 integrante autorizado para utilizar el lanzagranadas y debe estar registrado oficialmente por la administración.`,
      },
      {
        title: "Cargadores de 40 balas",
        content: `Cada facción criminal podrá tener únicamente 1 integrante autorizado para utilizar cargadores de 40 balas.

El integrante autorizado podrá portar un máximo de 4 cargadores de 40 balas.
El límite incluye:

• 1 cargador colocado en el arma.
• 3 cargadores adicionales en el inventario.

CONDICIONES:

• La autorización será individual y no podrá compartirse con otros integrantes.
• No se permitirá que dos o más miembros de la misma facción utilicen simultáneamente estos cargadores.
• Si el integrante autorizado supera el límite de 4 cargadores, podrá recibir una sanción administrativa.
• Los cargadores de 40 balas no se considerarán cargadores de 30 aunque su descripción indique lo contrario.

Queda prohibido distribuir cargadores de 40 balas entre jugadores que únicamente tengan autorización para utilizar cargadores de 30.`,
        image: "/cargadores-40.png",
        imageAlt: "Referencia visual de cargadores de 40 balas",
      },
      {
        title: "Cargadores de tambor",
        content: `El uso de cargadores de tambor estará limitado a los tres primeros mandos de cada facción.
Cuando uno de estos mandos decida utilizar un cargador de tambor, podrá portar como máximo:

• 1 cargador de tambor.
• 4 cargadores normales.

El límite total será de 5 cargadores, incluyendo el cargador de tambor.
No se permitirá utilizar más de un cargador de tambor ni sustituir esta restricción por cargadores adicionales.
El cargador de tambor no autoriza a otros integrantes de la facción a utilizarlo.`,
      },
      {
        title: "Armas consideradas Minimi",
        content: `Para efectos de este reglamento, se consideran armas tipo Minimi las siguientes:

• M60.
• M249 SAW.
• MCR.
• PKM y Variantes.
• Cualquier arma con tambor con mas de 100 tiros.

Ambas armas estarán sujetas a las mismas restricciones establecidas en esta sección.
Como regla general, las armas de tipo Minimi deberán utilizar

• Mira 1x.
• Sin silenciador.

No se permitirá instalar accesorios que no estén expresamente autorizados.`,
      },
      {
        title: "Vehiculos artillados y Monstruos",
        content: `Cada facción podrá disponer de un máximo de 1 vehículo artillado y podran sacarlo 30 minutos después de ser perdido en combate o abandonado.

No se permitirá utilizar vehículos artillados adicionales, aunque pertenezcan a integrantes diferentes de otra facción.
Queda prohibido utilizar balas incendiarias en cualquier vehículo artillado.

Esta restricción aplica sin importar el tipo de vehículo, su propietario o la situación de combate.

No esta permitido el uso de vehículos artillados para atacar a jugadores que se encuentren en estado civil, sin portar armas o que no representen una amenaza.
Los vehículos artillados deberán ser utilizados únicamente para enfrentar a jugadores que representen una amenaza real dentro del rol.
El incumplimiento de estas disposiciones podrá derivar en sanciones administrativas.`,
      },
    ],
  },

  {
    id: "mandos",
    title: "Líderes y mandos de facción",
    icon: "medal",
    rules: [
      {
        title: "Líder de facción (primer mando)",
        content: `El líder principal podrá:

• Utilizar 1 RPG.
• Portar cargadores 8 AP.
• Utilizar mira 3x.
• Utilizar silenciador.
• Portar un máximo de 3 granadas.

La autorización de RPG, mira 3x, silenciador y cargadores AP será exclusiva de este rango, respetando los límites de armamento especial.

EXCEPCIÓN ESPECÍFICA DEL BARRETT:
Podrá portar hasta 7 cargadores de Barrett, contando el cargador colocado en el arma, pero deberá utilizar mira 1x.`,
      },
      {
        title: "Segundo al mando (segundo mando)",
        content: `El segundo al mando podrá:

• Utilizar mira 3x.
• Portar un máximo de 2 cargadores AP.
• Portar un máximo de 5 cargadores Normales.
• Portar un máximo de 2 granadas.

No tendrá autorización automática para utilizar RPG.`,
      },
      {
        title: "Tercero al mando (tercer mando)",
        content: `El tercer mando podrá:

• Utilizar mira 3x.
• Portar un máximo de 1 cargador AP.
• Portar un máximo de 7 cargadores Normales.
• Portar un máximo de 1 granada.

No tendrá autorización automática para utilizar RPG.`,
      },
      {
        title: "Restricciones para el resto de integrantes",
        content: `Cualquier integrante que no forme parte de los tres primeros mandos de su facción tendrá prohibido:

• Utilizar mira 3x.
• Portar granadas exclusivas de mando.
• Utilizar RPG.
• Portar cargadores AP exclusivos de mando.
• Recoger y utilizar equipamiento exclusivo de mandos cuando estos sean abatidos.

El incumplimiento podrá ser sancionado por la administración a discresión.`,
      },
      {
        title: "Equipamiento de jugadores abatidos",
        content: `Queda prohibido recoger del suelo y utilizar equipamiento exclusivo de los tres primeros mandos de una facción cuando estos sean abatidos.
El equipamiento protegido incluye:

• RPG.
• Miras 3x.
• Cargadores AP.
• Granadas correspondientes al equipamiento exclusivo de mando.

La prohibición aplica a cualquier integrante de la facción y a jugadores de otras facciones.
El hecho de que el equipamiento se encuentre en el suelo no significa que haya dejado de ser exclusivo.`,
      },
    ],
  },

  {
    id: "fuerzas-especiales",
    title: "Fuerzas especiales, Brazo Armado y Jefes de Plaza",
    icon: "users",
    rules: [
      {
        title: "Límite de integrantes",
        content: `Cada facción podrá tener un máximo de 6 integrantes en sus fuerzas especiales y brazo armado.
No se permitirá superar este límite mediante cambios temporales de integrantes o la utilización de jugadores no registrados.
Cada facción deberá mantener una lista oficial y actualizada con los nombres de sus 6 integrantes autorizados.

Únicamente los jugadores registrados podrán utilizar los beneficios y equipamientos correspondientes a fuerzas especiales.
La administración podrá solicitar la lista en cualquier momento.
Los jugadores que no aparezcan en el registro no podrán reclamar autorización para utilizar dicho equipamiento.
`,
      },
      {
        title: "Uniforme, camuflaje y Accesorios",
        content: `Los integrantes de fuerzas especiales podrán utilizar el camuflaje completo correspondiente a su propia facción.

No se permitirá utilizar camuflajes de otras facciones para obtener ventajas de identificación o confundir a otros jugadores.
Los integrantes registrados de fuerzas especiales podrán utilizar:

• 2 Silenciadores.
• x2 Visión nocturna.
• Mira x1.5.

Los integrantes registrados de brazo armado podrán utilizar:

• x2 Silenciadores.
• x2 Visión nocturna.
• Mira x1.5.

Los integrantes registrados de jefe de plaza podrán utilizar:

• x2 Silenciadores.
• x2 Visión nocturna.
• Mira x1.5.

Estas autorizaciones no eliminan las restricciones generales de armamento, cargadores ni límites por facción.`,
      },
      {
        title: "Responsables de fuerzas especiales",
        content: `La organización deberá contar con:

• Un líder de fuerzas especiales.
• Un segundo responsable de fuerzas especiales.

Las autorizaciones de armamento específicas de estos cargos deberán respetar la distribución oficial publicada por la administración.

Armamento del líder de fuerzas especiales:
• El primer líder de fuerzas especiales podrá portar un máximo de 4 municiones para lanzagranadas.
• El Segundo Líder de fuerzas especiales podrá portar barrett, mira 1x.

Este armamento será exclusivo de los responsables de fuerzas especiales y es independiente a el granadero y barretero de la facción.`,
      },
    ],
  },

  {
    id: "procedimientos",
    title: "Arrestos, secuestros y muertes",
    icon: "handcuffs",
    rules: [
      {
        title: "Tiempo máximo de arresto",
        content: `El tiempo máximo permitido para mantener a un jugador arrestado será de 20 minutos.

• El tiempo comenzará a contabilizarse desde que el jugador quede efectivamente bajo arresto y custodia.
• No se permitirá prolongar el arresto mediante traslados, cambios de ubicación o interrupciones artificiales.
• Una vez cumplidos los 20 minutos, el jugador deberá ser liberado.
• Ninguna facción podrá mantener a una persona detenida por más tiempo alegando que todavía se encuentra realizando un interrogatorio o procedimiento de rol.
• Si el jugador no fue esposado y curado podrá defenderse.

La administración podrá intervenir cuando se incumpla este límite.`,
      },
      {
        title: "Prohibición de evadir un arresto",
        content: `Queda prohibido evadir un arresto mediante las siguientes acciones:

• Reiniciar el juego.
• Desconectarse intencionalmente del servidor.
• Cambiarse de facción.
• Utilizar cualquier otro procedimiento para evitar las consecuencias de un arresto en curso.

La infracción será evaluada y sancionada por la administración.`,
      },
      {
        title: "Regla de regreso al lugar de muerte",
        content: `Cuando un jugador sea abatido, no podrá regresar inmediatamente al mismo lugar donde murió para reincorporarse al enfrentamiento.

Deberá respetar un tiempo de espera de 5 minutos antes de regresar a esa zona.

EXCEPCIÓN:
Se permitirá regresar cuando uno de los tres primeros mandos de su facción se encuentre en esa zona y esté siendo secuestrado.
Esta excepción no autoriza al jugador a utilizar información externa ni a regresar para intervenir en otros enfrentamientos ajenos al motivo de la excepción.`,
      },
    ],
  },

  {
    id: "persecuciones",
    title: "Persecuciones y bases",
    icon: "route",
    rules: [
      {
        title: "Regla de persecución",
        content: `Si un jugador está siendo perseguido por un vehículo del Gobierno o de los Malandros y decide ingresar a su propia base para refugiarse, los perseguidores podrán ingresar a dicha base para continuar la intervención, atacarlo o realizar un secuestro.

Para que esta excepción sea válida deberán cumplirse todas las condiciones:

1. La persecución deberá haber comenzado antes de que el jugador ingrese a la base.
2. Deberá existir una persecución activa y continua.
3. Los perseguidores deberán estar participando directamente en dicha persecución.
4. El ingreso a la base deberá tener como finalidad continuar la persecución existente.

No se permitirá utilizar esta regla para justificar ataques contra bases sin una persecución previa.`,
      },
      {
        title: "Límites de la excepción",
        content: `IMPORTANTE:

Si no existe una persecución activa, ningún jugador podrá ingresar a una base para atacar o secuestrar a sus integrantes sin un rol previo que lo justifique.
La simple presencia de un vehículo enemigo cerca de una base no constituye una persecución activa.
Esta excepción no autoriza a iniciar conflictos nuevos utilizando una persecución inexistente como justificación.
`,
      },
      {
        title: "Ataque a base enemiga",
        content: `IMPORTANTE:

Cuando uno de los tres primeros mandos de una organización criminal sea capturado y trasladado a una base perteneciente a una facción enemiga, su organización tendrá autorización para realizar un ataque directo contra dicha base con el objetivo de rescatarlo.
CONDICIONES DE LA EXCEPCIÓN:

• La persona capturada deberá ser uno de los tres primeros mandos oficialmente reconocidos de la organización criminal.
• El mando deberá encontrarse bajo custodia dentro de una base enemiga.
• La organización criminal podrá iniciar el ataque sin necesidad de realizar un rol previo, negociación o aviso a la facción que mantiene al mando capturado.
• El ataque deberá tener como finalidad rescatar al mando capturado.

La autorización se limitará exclusivamente a la base donde se encuentre retenido el mando.
`,
      },
      {
  title: "Prohibición de estructuras ajenas a la base",
  content: `IMPORTANTE:

Queda estrictamente prohibido colocar, construir o utilizar estructuras vanilla o cualquier estructura que no pertenezca originalmente a la base o a su diseño autorizado.

CONDICIONES:

• No se permite colocar estructuras vanilla para ampliar, reforzar, bloquear o modificar las instalaciones de una base.
• Toda estructura construida deberá formar parte de la infraestructura propia y autorizada de la base.
• No se permite utilizar construcciones externas para crear posiciones defensivas, barreras, muros, torres o puntos de vigilancia adicionales.
• Las estructuras que no correspondan a la base podrán ser consideradas construcciones ilegales y retiradas por la administración.
• Esta prohibición aplica tanto a bases de facciones como a bases de organizaciones criminales.

El incumplimiento de esta normativa podrá derivar en sanciones administrativas.
`,
},
    ],
  },

  {
    id: "civiles",
    title: "Protección de civiles",
    icon: "shield-check",
    rules: [
      {
        title: "Condiciones para ser considerado civil",
        content: `Esta regla aplica tanto al Gobierno como a los Malandros.

Para recibir la protección de civil, el jugador deberá cumplir simultáneamente las siguientes condiciones:

• Encontrarse en estado civil.
• Utilizar vestimenta civil.
• No portar ningún tipo de arma.
• Conducir un vehículo civil normal, no blindado ni de uso militar.
• No estar participando voluntariamente en un enfrentamiento.
• No representar una amenaza para otros jugadores.

La protección no será aplicable si el jugador incumple alguna de estas condiciones.`,
      },
      {
        title: "Paradas vehiculares",
        content: `Tanto el Gobierno como los Malandros podrán realizar paradas a vehículos civiles.

Durante una parada:

• Se podrá ordenar al conductor que detenga su vehículo.
• El conductor deberá acatar la orden.
• Si el conductor no acata la orden e intenta darse a la fuga, se permitirá abrir fuego.
• Si el conductor se detiene y no representa una amenaza, deberá respetarse su protección de civil.

La negativa a detenerse deberá manifestarse mediante una acción clara de fuga y no únicamente por una demora o confusión.`,
      },
      {
        title: "Civiles en zonas de conflicto",
        content: `Si un jugador que se encuentra como civil decide ingresar voluntariamente a una zona donde se está desarrollando un enfrentamiento, perderá la posibilidad de reclamar protección frente a las consecuencias del conflicto en el que se ha involucrado.

Esta excepción no autoriza a disparar contra civiles ajenos al enfrentamiento ni elimina la necesidad de identificar una amenaza o participación real.`,
      },
    ],
  },

  {
    id: "monstruos",
    title: "Monstruos y helicópteros",
    icon: "helicopter",
    rules: [
      {
        title: "Monstruos",
        content: `Los monstruos podrán ser desplegados con un intervalo mínimo de 30 minutos.

Si una facción despliega un monstruo y este:

• Es destruido.
• Es explotado.
• Se pierde.
• Deja de estar disponible por cualquier motivo.

La facción deberá esperar 30 minutos antes de desplegar otro.
El tiempo de espera se contará desde que el monstruo anterior deje de estar disponible.
No se permitirá utilizar otro integrante de la facción para evitar el tiempo de espera.`,
      },
      {
        title: "Helicóptero artillado del Gobierno",
        content: `Cuando exista un monstruo activo, el Gobierno tendrá permitido desplegar 1 helicóptero artillado para hacerle frente.

Esta autorización es una excepción vinculada exclusivamente a la existencia de un monstruo activo.
Si el Gobierno pierde o le destruyen el helicóptero artillado, deberá esperar 35 minutos antes de desplegar otro.
El tiempo de espera comenzará a contabilizarse desde la destrucción o pérdida del helicóptero.
No se permitirá utilizar esta autorización cuando no exista un monstruo activo.`,
      },
    ],
  },

  {
    id: "alianzas",
    title: "Alianzas entre carteles",
    icon: "handshake",
    rules: [
      {
        title: "Prohibición de alianzas",
        content: `Los carteles tienen prohibido establecer alianzas permanentes:

• Patrullar conjuntamente.
• Participar juntos en enfrentamientos.
• Compartir operaciones militares.
• Reforzarse mutuamente sin una excepción autorizada.

Cada cartel deberá operar de manera independiente.`,
      },
      {
        title: "Rol previamente justificado y Secuestro de un mando criminal",
        content: `Se permitirá la unión entre carteles cuando exista un rol que justifique la colaboración.
Cuando uno de los tres primeros mandos de una facción criminal sea secuestrado, los carteles podrán unirse para intervenir en la situación.

La alianza deberá responder a una situación concreta dentro del juego y no podrá utilizarse como excusa para mantener una cooperación permanente.`,
      },
      {
        title: "Limitaciones y finalización de las excepciones",
        content: `Las alianzas autorizadas deberán limitarse a la situación que las justifica.

Una vez finalizada dicha situación, los carteles deberán volver a operar de manera independiente.

No se permitirá utilizar un secuestro como pretexto para mantener patrullajes, operaciones o enfrentamientos conjuntos ajenos al evento.`,
      },
    ],
  },

  {
    id: "administracion",
    title: "Sanciones y administradores",
    icon: "scale",
    rules: [
      {
        title: "Autoridad administrativa",
        content: `La administración será responsable de supervisar el cumplimiento del presente reglamento. Podrá revisar las circunstancias de cada incidente y determinar si existió una infracción.
        
⚡️| ADMINISTRADORES
PXYC. CO 
Ramosvelasqez 
Plaga15 1x 
TerrorOfHell98 
LckyMan2 

🌀 | MODERADOR 
R_O_M_E_R_O🧪 
T-1000 
Nopal 

🎖️| 𝙎𝙏𝘼𝙁𝙁
EL ALFA👺👹 
Z A V A L A 
Somdz
Elcomino3452
[Y.P.Y.Z] nosoyyisus
MentadoHoly
꧁༒☬ OSCARLM-1☬༒꧂
⛧ 𝓒𝓱𝓲𝓻𝓪 ⛧

Ningun miembro o lider de faccion podra sancionar a otro jugador, solo la administracion podra hacerlo.
En caso de hacerlo, sera sancionado por la administracion.
        `,
      },
      {
        title: "Evidencias",
        content: `Cuando exista una denuncia, la administración podrá solicitar evidencias como:

• Grabaciones.
• Capturas de pantalla.
• Registros disponibles del servidor.
• Testimonios de los participantes.
• Cualquier otro elemento que permita esclarecer los hechos.`,
      },
      {
        title: "Interpretación de las reglas",
        content: `Las excepciones deberán estar expresamente contempladas en este reglamento.

Ningún jugador podrá crear, ampliar o modificar una excepción por decisión propia.
En caso de contradicción entre una regla general y una excepción específica, prevalecerá la excepción únicamente dentro de los límites que establece.
Las modificaciones oficiales deberán ser comunicadas por la administración.`,
      },
      {
        title: "Sanciones",
        content: `El incumplimiento de cualquiera de las disposiciones podrá derivar en una sanción administrativa.
La sanción deberá considerar:

• La gravedad de la infracción.
• Las circunstancias en las que ocurrió.
• La evidencia disponible.
• La reincidencia del jugador.

La administración determinará la medida correspondiente de acuerdo con cada caso.`,
      },
      {
        title: "Cumplimiento obligatorio",
        content: `El presente reglamento es de cumplimiento obligatorio para todos los jugadores del servidor, independientemente de su facción, rango o antigüedad.

Ningún jugador, líder o integrante de una facción está por encima de estas disposiciones.

Solo serán válidas las excepciones expresamente establecidas en este reglamento o comunicadas oficialmente por la administración.

Todo jugador deberá conocer y respetar las normas antes de participar en el servidor.

El respeto al reglamento garantiza un entorno de roleplay justo, organizado y equilibrado para todos los participantes.`,
      },
    ],
  },

  {
    id: "dealer",
    title: "El Dealer",
    icon: "briefcase",
    rules: [
      {
        title: "Venta clandestina de armamento",
        content: `El Dealer tiene permitido comercializar armamento de manera clandestina con las organizaciones criminales y jugadores autorizados.

Todas las transacciones deberán realizarse bajo el contexto de una actividad ilegal dentro del servidor. El Dealer podrá ofrecer armamento y equipamiento que no se encuentre disponible mediante los canales legales habituales.

La existencia del Dealer no otorga permiso para ignorar las restricciones generales de armamento establecidas en el reglamento.

Los Dealers oficiales son:
EL_ARQUI
Yul
`
      },
      {
        title: "Venta de armamento de alto poder",
        content: `El armamento perforante (AP) y las granadas únicamente podrán ser adquiridos por los mandos autorizados de las organizaciones criminales.

Se consideran mandos autorizados el líder principal, segundo al mando y tercer mando oficialmente reconocidos.

Queda estrictamente prohibido que el Dealer venda este tipo de armamento a miembros comunes, civiles u otros jugadores que no cumplan con dicha condición.

Los mandos serán responsables del uso y distribución del armamento adquirido.`
      },
      {
        title: "Uniformes y vehículos gubernamentales clonados",
        content: `El Dealer podrá proporcionar a las organizaciones criminales uniformes clonados o réplicas de los utilizados por las instituciones gubernamentales, así como vehículos con apariencia o características similares a los oficiales.

Este equipamiento podrá utilizarse para desarrollar actividades de infiltración, suplantación y operaciones criminales dentro del rol.

La adquisición de estos artículos no convierte al jugador en miembro de una institución gubernamental ni le otorga autoridad, privilegios o inmunidad policial.`
      },
      {
        title: "Prohibición de almacenar artículos del Dealer",
        content: `Todo armamento, uniforme, equipamiento o vehículo adquirido mediante el Dealer deberá utilizarse conforme a la actividad criminal para la que fue obtenido.

Los jugadores que adquieran estos artículos no tendrán permitido guardarlos, almacenarlos, transferirlos a inventarios personales, depositarlos en almacenes ni conservarlos para utilizarlos posteriormente.

Una vez finalizada la situación o actividad para la que fueron adquiridos, los artículos deberán ser retirados del uso del jugador conforme a los mecanismos establecidos por la administración.

Esta restricción busca evitar la acumulación de armamento y equipamiento clandestino para futuras situaciones de rol.`
      },
      {
        title: "Responsabilidad de las organizaciones criminales",
        content: `Los líderes y mandos de cada organización criminal serán responsables de garantizar que sus integrantes respeten las condiciones de adquisición y utilización del equipamiento proporcionado por el Dealer.

Ninguna organización podrá justificar una infracción alegando desconocimiento de las restricciones de compra, almacenamiento o uso.

El incumplimiento de estas disposiciones podrá derivar en sanciones individuales y organizacionales, dependiendo de la gravedad de la falta.`
      },
      {
        title: "Supervisión y sanciones",
        content: `La administración se reserva el derecho de supervisar las actividades relacionadas con el Dealer y verificar que las transacciones se realicen conforme a este reglamento.

Cualquier abuso, distribución no autorizada, almacenamiento indebido o utilización del equipamiento para obtener ventajas injustas podrá ser sancionado por la administración.

La administración tendrá la última palabra en la interpretación y aplicación de estas disposiciones.`
      }
    ]
  },

];

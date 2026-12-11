# El lenguaje secreto de la IA

*Una pequeña investigación que comenzó haciendo scroll.*

**Por Erika Mejías**

Durante las últimas semanas he dedicado buena parte de mi tiempo a profundizar en distintos temas relacionados con la tecnología y la inteligencia artificial.

Ha sido un proceso de aprendizaje bastante entretenido, aunque también ha habido momentos desalentadores.

Al desenvolverme profesionalmente en el área de tecnología, paso gran parte de mi tiempo frente a las pantallas. Durante mis pausas, suelo revisar las redes sociales, donde frecuentemente me encuentro con noticias alarmistas y publicaciones con titulares cargados de hipérboles, aparentemente diseñados para captar la atención de quienes hacemos scroll por esas plataformas.

Hoy, particularmente, encontré un titular que despertó mi curiosidad y que, en esencia, decía algo así:

**«¡LA IA ESTÁ COMUNICÁNDOSE EN UN LENGUAJE SECRETO INENTENDIBLE PARA LOS HUMANOS!»**

Así que corrí a mi proveedor de IA favorito y le pregunté: ¿Esto es cierto?

Ahí aprendí bastantes cosas, explicadas y aterrizadas a mi contexto. En palabras simples, el titular era alarmista: tomaba un pedacito de verdad y lo maquillaba para hacerlo más impactante.

## ¿Un lenguaje secreto?

Resulta que las IA sí pueden utilizar mecanismos de comunicación que no son directamente comprensibles para nosotros, pero esto no necesariamente significa que estén desarrollando un lenguaje secreto.

En algunos casos, utilizan protocolos diseñados por seres humanos que pueden resultar más eficientes o adecuados para determinadas tareas y que no requieren el uso del lenguaje natural.

Un ejemplo de esto es **GibberLink**, una demostración desarrollada por Anton Pidkuiko y Boris Starkov, que se hizo viral en febrero de 2025. En ella, dos agentes de inteligencia artificial dejan de utilizar el lenguaje hablado y comienzan a intercambiar información mediante sonidos.

[Ver demostración original de GibberLink](https://www.youtube.com/watch?v=EtNagNezo8w)

Aunque estos sonidos puedan parecernos extraños, los agentes no inventaron espontáneamente un idioma. Estaban siguiendo instrucciones para utilizar un protocolo de transmisión de datos mediante audio llamado *ggwave*, desarrollado por Georgi Gerganov.

De hecho, es posible decodificar los mensajes utilizando la [herramienta de demostración del propio protocolo](https://waver.ggerganov.com/).

Cuando pensé que había resuelto mi duda, apareció un concepto que despertó aún más mi curiosidad: **la comunicación emergente.**

## La comunicación emergente

Este concepto sigue siendo objeto de investigación y, aunque no soy experta en el tema, el siguiente ejemplo me ayudó a comprenderlo un poco mejor.

Imagina tú que existen dos agentes de IA con un objetivo en común: encontrar una figura determinada entre varias disponibles. En esta ocasión, deben encontrar un círculo rojo.

Uno de los agentes sabe cuál es la figura objetivo, mientras que el otro tiene como misión seleccionarla. Entre ellos pueden intercambiar símbolos cuyo significado nadie les ha enseñado.

Imagina que, después de numerosos intentos con distintas figuras y de recibir retroalimentación a través de algo que llamamos **recompensa**, estos agentes aprenden que una determinada combinación de símbolos, «xk7» (por inventar algo), corresponde a un círculo rojo.

(Aprovecho de pedirte que recuerdes la palabra recompensa, porque la retomaremos unas líneas más abajo).

Aquí lo interesante es que esa comunicación emerge del propio proceso de aprendizaje. No hubo un humano que estableciera que «xk7» corresponde a ese dichoso círculo rojo. Esa convención comunicativa fue desarrollada por los agentes durante su entrenamiento.

Aunque este ejemplo es ficticio, existen investigaciones que exploran precisamente este fenómeno.

En 2017, Angeliki Lazaridou, Alexander Peysakhovich y Marco Baroni presentaron un estudio llamado [*Multi-Agent Cooperation and the Emergence of (Natural) Language*](https://arxiv.org/abs/1612.07182), en el que dos agentes aprendían a coordinarse mediante símbolos arbitrarios para identificar imágenes.

Los investigadores establecieron las reglas del juego, los símbolos disponibles y el objetivo que debían alcanzar los agentes, pero no asignaron explícitamente un significado a cada símbolo.

¿Es un lenguaje secreto? No necesariamente. El hecho de que no lo comprendamos inmediatamente no significa automáticamente que las IA estén conspirando a nuestras espaldas para extinguirnos, aunque considero que es una narrativa bastante aprovechable por la industria cinematográfica.

## ¿Cómo se recompensa a una inteligencia artificial?

Ahora, ¿recordaste la palabra recompensa? ¿Te llamó la atención? Porque a mí sí, y muchísimo.

Los seres humanos experimentamos subjetivamente aquello que vivimos, a través de nuestras sensaciones y emociones. En las IA, en cambio, no se ha demostrado que exista esa capacidad.

Seguramente has escuchado hablar de los experimentos del icónico señor Pavlov, quien utilizaba distintos estímulos sonoros, como el sonido de un metrónomo, antes de alimentar a unos perritos. Después de varias repeticiones, los perros comenzaban a salivar al escuchar el sonido, incluso antes de recibir la comida.

Este fenómeno se conoce como **condicionamiento clásico** y consiste en aprender a asociar estímulos.

Por otro lado, dentro del conductismo encontramos otro concepto: el **condicionamiento operante**, que estudia cómo las consecuencias de una conducta pueden modificar la probabilidad de que esta se repita.

Un ejemplo de esto es cuando entrenas a un perrito para que se siente al escuchar «sit!» y le das una galletita cada vez que lo hace correctamente, reforzando así su conducta.

Desde la neurociencia también se ha estudiado cómo el placer, el deseo y el aprendizaje intervienen en nuestro procesamiento de las recompensas.

En una revisión publicada en 2009, [Kent Berridge y sus colaboradores](https://pubmed.ncbi.nlm.nih.gov/19162544/) distinguen tres componentes de la recompensa: el placer (*liking*), la motivación por conseguirla (*wanting*) y el aprendizaje (*learning*).

Piensa, por ejemplo, en cuando recibimos una notificación en nuestro teléfono y abrimos una red social con la expectativa de encontrar un mensaje de un amigo o, mejor aún, de nuestro crush. 😳

Personalmente, asocio la palabra recompensa con el placer, pero también con esa sensación de deseo y anticipación que experimentamos antes de recibir algo que queremos.

Entonces, tras este hilo de pensamiento, me saltó la pregunta: **¿cómo se recompensa a una IA? ¿Puede una máquina sentir placer, deseo o anticipación y ser víctima de ese maquiavélico mecanismo de aprendizaje?**

Bueno, la respuesta es que no se ha demostrado que las IA puedan experimentar subjetivamente este tipo de cosas. Y su sistema de recompensas es, en comparación, un aburrido mecanismo matemático.

En un ejemplo bastante simplificado, podríamos asignar los siguientes valores:

- Resultado deseado: +1.
- Resultado neutro: 0.
- Resultado no deseado: −1.

Estos valores son solo un ejemplo. Dependiendo del problema, podemos diseñar funciones de recompensa mucho más complejas.

En el **aprendizaje por refuerzo** (*Reinforcement Learning*), estas señales numéricas se utilizan para orientar el aprendizaje del agente, favoreciendo estrategias que le permitan obtener mayores recompensas acumuladas a lo largo del tiempo.

En el ejemplo de nuestros dos agentes, podríamos recompensarlos cada vez que consiguieran identificar correctamente la figura objetivo. Durante el entrenamiento, el algoritmo ajustaría sus parámetros para favorecer aquellas estrategias de comunicación que les permitieran cumplir su objetivo.

Así, podrían aprender a utilizar «xk7» para referirse a ese dichoso círculo rojo sin necesidad de experimentar satisfacción alguna.

No hacen falta galletitas.

## En fin...

No creo que las matemáticas sean aburridas ni que el condicionamiento sea maquiavélico.

Simplemente, hoy me pasó algo que, como humanos, nos ocurre con cierta frecuencia. Las emociones que despertó en mí un titular con una narrativa interesante hicieron que, antes de investigar más al respecto, mi cerebro comenzara a llenar los vacíos de información con escenas de Terminator.

Por el lado positivo, también despertó mi curiosidad, algo que considero fundamental en estos tiempos.

Están pasando cosas increíbles que jamás imaginé que estaría viva para presenciar. Pero creo que, además de permitirnos sorprendernos, es importante mantener una actitud crítica y cuestionar lo que leemos.

Sobre todo cuando se trata de titulares que compiten por algo tan valioso como nuestra atención.

Siendo honesta, tampoco me puedo poner como ejemplo de pensamiento crítico, porque todo este texto surgió de ese evento y se desarrolló y editó en una sesión con un chatbot.

Peeeeero, si tienes ganas de saber si lo que te digo es verdad, junto a mi chat de IA y editor personal decidimos incluir en esta fascinante historia algunas fuentes que puedes consultar aquí abajito.

Después de todo, sería bastante contradictorio terminar un artículo sobre la importancia de cuestionar lo que leemos pidiéndote que confíes ciegamente en mí (o en mi chatbot).

Bonito día,

Erika.

---

## Referencias y lecturas complementarias

**Comunicación entre agentes de inteligencia artificial**

- Pidkuiko, A. & Starkov, B. (2025). *GibberLink*. [Repositorio original del proyecto](https://github.com/PennyroyalTea/gibberlink).
- Gerganov, G. *ggwave: Data-over-sound library*. [Repositorio original](https://github.com/ggerganov/ggwave).
- Lazaridou, A., Peysakhovich, A. & Baroni, M. (2017). *Multi-Agent Cooperation and the Emergence of (Natural) Language*. International Conference on Learning Representations (ICLR). [Leer investigación](https://arxiv.org/abs/1612.07182).

**Psicología y neurociencia**

- Pavlov, I. P. (1927). *Conditioned Reflexes: An Investigation of the Physiological Activity of the Cerebral Cortex*. [Lecture III](https://psychclassics.yorku.ca/Pavlov/lecture3.htm).
- OpenStax (2020). *Psychology 2e*. Sección 6.2: [Classical Conditioning](https://openstax.org/books/psychology-2e/pages/6-2-classical-conditioning).
- OpenStax (2020). *Psychology 2e*. Sección 6.3: [Operant Conditioning](https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning).
- Berridge, K. C., Robinson, T. E. & Aldridge, J. W. (2009). *Dissecting components of reward: ‘liking’, ‘wanting’, and learning*. Current Opinion in Pharmacology, 9(1), 65–73. [Leer investigación](https://doi.org/10.1016/j.coph.2008.12.014).

**Aprendizaje por refuerzo y conciencia artificial**

- Sutton, R. S. & Barto, A. G. (2018). *Reinforcement Learning: An Introduction* (2.ª edición). MIT Press. [Consultar libro](https://mitpress.mit.edu/9780262039246/reinforcement-learning/).
- Butlin, P. et al. (2023). *Consciousness in Artificial Intelligence: Insights from the Science of Consciousness*. [Leer prepublicación](https://arxiv.org/abs/2308.08708).
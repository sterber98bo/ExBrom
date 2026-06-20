// Base de datos de 70 preguntas basadas en tus apuntes de Química
const originalQuestions = [
    {
        question: "Según el documento, ¿cuáles son los tres grupos importantes en los que se dividen las bebidas alcohólicas?",
        options: [
            "Bebidas alcohólicas fermentadas, destiladas y licores.",
            "Vinos, cervezas y licores dulces.",
            "Aguardientes, vinos de mesa y cervezas oscuras.",
            "Bebidas carbonatadas, jugos fermentados y destilados."
        ],
        correctAnswer: "Bebidas alcohólicas fermentadas, destiladas y licores."
    },
    {
        question: "¿Cómo se obtienen las bebidas destiladas según el texto?",
        options: [
            "Por infusión de miel y componentes vegetales.",
            "Únicamente prensando frutas en ausencia de oxígeno.",
            "Por la destilación del alcohol obtenido en el proceso de fermentación, junto con sustancias volátiles.",
            "A través del malteado y maceración de cebada."
        ],
        correctAnswer: "Por la destilación del alcohol obtenido en el proceso de fermentación, junto con sustancias volátiles."
    },
    {
        question: "¿Cuáles son los productos finales de la fermentación alcohólica originada por microorganismos?",
        options: [
            "Alcohol etílico, dióxido de carbono y moléculas de ATP.",
            "Ácido láctico, agua y sacarosa.",
            "Colágeno, oxígeno y gas sulfhídrico.",
            "Lactosa, fructosa y gas metano."
        ],
        correctAnswer: "Alcohol etílico, dióxido de carbono y moléculas de ATP."
    },
    {
        question: "¿Qué tipo de microorganismos son los responsables de llevar a cabo el 96% de la producción de etanol?",
        options: [
            "Virus bacteriófagos y micoplasmas.",
            "Hongos microscópicos, principalmente diferentes especies de levaduras.",
            "Únicamente bacterias termófilas de origen animal.",
            "Estreptococos y lactobacilos."
        ],
        correctAnswer: "Hongos microscópicos, principalmente diferentes especies de levaduras."
    },
    {
        question: "¿Qué es el vino de acuerdo con su definición formal?",
        options: [
            "Bebida gasificada de manzana madura.",
            "Licor endulzado a base de frutas maduras y miel.",
            "Es el líquido, a la vez acuoso, alcohólico y ácido que se obtiene por fermentación alcohólica del zumo de uvas maduras.",
            "Extracto destilado a partir de melazas de caña."
        ],
        correctAnswer: "Es el líquido, a la vez acuoso, alcohólico y ácido que se obtiene por fermentación alcohólica del zumo de uvas maduras."
    },
    {
        question: "¿Qué porcentaje de azúcares invertidos llega a contener la pulpa de la uva?",
        options: [
            "Entre 1 y 5%.",
            "Entre 18 a 25%.",
            "Menos del 10%.",
            "Aproximadamente 60 a 70%."
        ],
        correctAnswer: "Entre 18 a 25%."
    },
    {
        question: "¿Cuál es el propósito de la sulfatación del mosto en la elaboración del vino?",
        options: [
            "Para proporcionar color rosado al líquido.",
            "Para inhibir la flora bacteriana del hollejo que no es seleccionada y evitar fermentaciones indeseables.",
            "Para gasificar el vino y convertirlo en champaña.",
            "Para aumentar la cantidad de azúcares dulces en la mezcla."
        ],
        correctAnswer: "Para inhibir la flora bacteriana del hollejo que no es seleccionada y evitar fermentaciones indeseables."
    },
    {
        question: "¿Qué caracteriza a la fermentación tumultuosa del vino?",
        options: [
            "Es lenta, silenciosa y ocurre a muy bajas temperaturas.",
            "Dura dos años en toneles de roble.",
            "Hay formación de etanol y CO2, elevación de temperatura, y el mosto es turbio y espumoso.",
            "Es la etapa donde se congela el cuello de la botella."
        ],
        correctAnswer: "Hay formación de etanol y CO2, elevación de temperatura, y el mosto es turbio y espumoso."
    },
    {
        question: "¿Cuál es la graduación alcohólica aproximada de un vino común o de mesa?",
        options: [
            "40% de etanol.",
            "5% de etanol.",
            "12% de etanol.",
            "20% de etanol."
        ],
        correctAnswer: "12% de etanol."
    },
    {
        question: "¿Cómo se clasifican los vinos que dejan azúcar sin fermentar, o se les agrega luego del proceso?",
        options: [
            "Vinos finos o de reserva.",
            "Vinos postre (Ej.: Oporto, Jerez).",
            "Vinos espumantes.",
            "Vinos quinados."
        ],
        correctAnswer: "Vinos postre (Ej.: Oporto, Jerez)."
    },
    {
        question: "¿Cuáles son los tres productos básicos para la elaboración de la cerveza?",
        options: [
            "Jugo de uva, lúpulo y miel.",
            "Melaza de caña, levadura y especias.",
            "Malta de cebada, lúpulo y agua.",
            "Sémola de maíz, levadura y sal."
        ],
        correctAnswer: "Malta de cebada, lúpulo y agua."
    },
    {
        question: "¿Qué característica específica le otorga el lúpulo a la cerveza?",
        options: [
            "El sabor dulce intenso.",
            "Dota a la cerveza de gusto amargo, agradable aroma e interviene en la calidad de la espuma.",
            "Es el principal sustrato almidonado para fermentar.",
            "Clarifica totalmente el producto final eliminando sólidos."
        ],
        correctAnswer: "Dota a la cerveza de gusto amargo, agradable aroma e interviene en la calidad de la espuma."
    },
    {
        question: "En el proceso cervecero, ¿para qué se añaden 'reforzadores amiláceos' como el arroz o sémola de maíz?",
        options: [
            "Para dotar de sabor amargo a la mezcla.",
            "Como materiales ricos en azúcares o almidón que aportan mayor cantidad de glucosa para fermentar.",
            "Para detener la fermentación de golpe.",
            "Para eliminar los minerales del agua potable."
        ],
        correctAnswer: "Como materiales ricos en azúcares o almidón que aportan mayor cantidad de glucosa para fermentar."
    },
    {
        question: "¿A qué temperatura se realiza la fermentación de las cervezas tipo LAGER (fermentación baja)?",
        options: [
            "A más de 30 °C.",
            "A temperaturas menores de 15 °C.",
            "A temperatura ambiente (25 °C).",
            "Exactamente a 75 °C."
        ],
        correctAnswer: "A temperaturas menores de 15 °C."
    },
    {
        question: "¿Qué bebida se obtiene exclusivamente por fermentación alcohólica y destilación de melazas o jarabes de caña de azúcar?",
        options: [
            "El Singani.",
            "El Whisky.",
            "El Ron.",
            "El Vodka."
        ],
        correctAnswer: "El Ron."
    },
    {
        question: "¿Cuál es el componente base fundamental a partir del cual se elabora el Tequila?",
        options: [
            "Cebada germinada.",
            "Tubérculos purificados.",
            "Zumo de caña de azúcar.",
            "Fermentación y destilado del jugo extraído del agave (agave azul)."
        ],
        correctAnswer: "Fermentación y destilado del jugo extraído del agave (agave azul)."
    },
    {
        question: "Según el documento, ¿qué es el Singani?",
        options: [
            "Destilado originario de Jalisco a base de agave.",
            "Cerveza sin alcohol evaporada al vacío.",
            "Destilado elaborado a partir del vino de uva moscatel de Alejandría.",
            "Licor hidroalcohólico dulce de bayas enebro."
        ],
        correctAnswer: "Destilado elaborado a partir del vino de uva moscatel de Alejandría."
    },
    {
        question: "En cuanto al valor energético de las grasas, ¿cuántas calorías proporcionan los lípidos biológicamente?",
        options: [
            "4 cal/g.",
            "9.4 cal/g.",
            "7 cal/g.",
            "12 cal/g."
        ],
        correctAnswer: "9.4 cal/g."
    },
    {
        question: "¿Cuáles son las vitaminas liposolubles que transportan los lípidos en el organismo?",
        options: [
            "Vitamina B1, B2, B6 y B12.",
            "Vitamina C y complejo B.",
            "A, D, E, K y ácido linoleico.",
            "Únicamente Vitamina C y ácido fólico."
        ],
        correctAnswer: "A, D, E, K y ácido linoleico."
    },
    {
        question: "Dentro de los lípidos simples, ¿qué son químicamente las ceras?",
        options: [
            "Unión de glicerol y ácido graso.",
            "Glicerol, ácido graso y fosfato.",
            "Alcohol de cadena larga y ácido graso de cadena larga.",
            "Esfingosina unida a un ácido graso y un azúcar simple."
        ],
        correctAnswer: "Alcohol de cadena larga y ácido graso de cadena larga."
    },
    {
        question: "¿Qué fenómeno se define como la oxidación espontánea de una sustancia en contacto con el oxígeno molecular, causante de la rancidez de las grasas?",
        options: [
            "Caramelización.",
            "Hidrogenación.",
            "Autooxidación.",
            "Saponificación."
        ],
        correctAnswer: "Autooxidación."
    },
    {
        question: "En el mecanismo general de la autooxidación de lípidos de radicales libres, ¿cuál es el producto intermedio central propuesto en la cadena (etapa de propagación)?",
        options: [
            "El colesterol libre.",
            "El hidroperóxido (ROOH).",
            "La esfingomielina activa.",
            "La lectina."
        ],
        correctAnswer: "El hidroperóxido (ROOH)."
    },
    {
        question: "¿De qué forma actúa la luz ultravioleta sobre el deterioro lipídico?",
        options: [
            "Inhibe completamente a los radicales libres.",
            "Favorece la reducción térmica del aceite.",
            "Es un factor iniciador de la reacción en cadena que descompone el hidroperóxido.",
            "Solamente cambia el color del lípido, pero no induce oxidación."
        ],
        correctAnswer: "Es un factor iniciador de la reacción en cadena que descompone el hidroperóxido."
    },
    {
        question: "¿Cómo actúan los antioxidantes Tipo I (ej. BHA y BHT) sobre las grasas?",
        options: [
            "Acelerando las reacciones colaterales no deseadas.",
            "Interrumpen la reacción en cadena de radicales disminuyendo la velocidad de reacción.",
            "Impidiendo la formación inicial de los compuestos enzimáticos.",
            "Creando condiciones físicas de exclusión de humedad."
        ],
        correctAnswer: "Interrumpen la reacción en cadena de radicales disminuyendo la velocidad de reacción."
    },
    {
        question: "¿Qué efecto provocan los antioxidantes Tipo II como el EDTA y el ácido cítrico?",
        options: [
            "Son pro-oxidantes que inician el deterioro.",
            "Impiden la formación de radicales actuando como agentes quelantes de metales.",
            "Solo estabilizan la temperatura en aceites crudos.",
            "Absorben los rayos ultravioleta exclusivamente."
        ],
        correctAnswer: "Impiden la formación de radicales actuando como agentes quelantes de metales."
    },
    {
        question: "¿Cuál es la definición de mantequilla en el documento?",
        options: [
            "Grasa sólida de origen 100% vegetal sometida a hidrogenación.",
            "Aceite refinado enriquecido con betacarotenos.",
            "Emulsión tipo agua/aceite obtenida por desuero y amasado de conglomerados de glóbulos grasos de crema pasteurizada.",
            "Mezcla de sebo vacuno y lecitinas sintéticas batidas en frío."
        ],
        correctAnswer: "Emulsión tipo agua/aceite obtenida por desuero y amasado de conglomerados de glóbulos grasos de crema pasteurizada."
    },
    {
        question: "¿Qué bacterias se inoculan clásicamente a la crema madurada de la mantequilla para la producción de ácido láctico y compuestos aromáticos?",
        options: [
            "Saccharomyces cerevisiae y Escherichia coli.",
            "Streptococcus lactis, cremoris, citrovorum y paracitrovorum.",
            "Clostridium botulinum y Salmonella.",
            "Lactobacilo bulgaricus exclusivamente."
        ],
        correctAnswer: "Streptococcus lactis, cremoris, citrovorum y paracitrovorum."
    },
    {
        question: "En la elaboración de margarinas vegetales, ¿cómo se transforman las grasas insaturadas líquidas en grasas saturadas más sólidas?",
        options: [
            "Por proceso de refinado físico en vacío.",
            "Sometiéndolas a un proceso de hidrogenación (borboteo de hidrógeno en presencia de níquel).",
            "A través de congelación profunda por 3 semanas.",
            "Por adición de cloruro de sodio y emulsificantes sintéticos al 10%."
        ],
        correctAnswer: "Sometiéndolas a un proceso de hidrogenación (borboteo de hidrógeno en presencia de níquel)."
    },
    {
        question: "En las grasas procesadas como la margarina, ¿qué porcentaje de ácidos grasos en configuración trans se suele encontrar en promedio?",
        options: [
            "Casi el 50%.",
            "Menos del 1%.",
            "Valores medios del 16%.",
            "Exceden el 85%."
        ],
        correctAnswer: "Valores medios del 16%."
    },
    {
        question: "¿Qué impurezas se eliminan principalmente durante el proceso de refinado o purificación de aceites de semillas?",
        options: [
            "Sólidos grandes, cortezas y agua exclusivamente.",
            "Los ácidos grasos libres y los fosfolípidos.",
            "La vitamina A natural y las ceras sólidas.",
            "Las toxinas fúngicas y la humedad residual del 10%."
        ],
        correctAnswer: "Los ácidos grasos libres y los fosfolípidos."
    },
    {
        question: "Sobre los edulcorantes y azúcares simples, ¿qué valor calórico pueden llegar a tener 100g de estos productos dulces?",
        options: [
            "Aproximadamente 40 a 50 calorías.",
            "Entre 400 y 500 calorías.",
            "Apenas 100 calorías.",
            "Más de 1000 calorías."
        ],
        correctAnswer: "Entre 400 y 500 calorías."
    },
    {
        question: "¿Qué edulcorante natural tiene menor poder edulcorante que la sacarosa y se usa por su rápida absorción en preparados energéticos?",
        options: [
            "Lactosa.",
            "Fructosa.",
            "Glucosa.",
            "Sorbitol."
        ],
        correctAnswer: "Glucosa."
    },
    {
        question: "¿Cuál es el edulcorante que se obtiene industrialmente a partir de la caña de azúcar y la remolacha azucarera?",
        options: [
            "La fructosa.",
            "El jarabe de maltosa.",
            "La sacarosa.",
            "El manitol."
        ],
        correctAnswer: "La sacarosa."
    },
    {
        question: "¿Qué componentes estructurales forman el disacárido de la lactosa?",
        options: [
            "Dos moléculas de glucosa.",
            "Una molécula de fructosa y una de glucosa.",
            "Una molécula de galactosa y una de glucosa.",
            "Una molécula de manosa y una de xilosa."
        ],
        correctAnswer: "Una molécula de galactosa y una de glucosa."
    },
    {
        question: "¿Cómo se llama la mezcla de partes iguales de glucosa y fructosa generada cuando se hidroliza la sacarosa (hirviéndola o con enzimas)?",
        options: [
            "Azúcar mascabado.",
            "Jarabe de almidón.",
            "Azúcar rubia.",
            "Azúcar invertido."
        ],
        correctAnswer: "Azúcar invertido."
    },
    {
        question: "¿Cuáles de los siguientes compuestos actúan como 'azúcares alcohol', conservando dulzor y usándose en dietas para diabéticos?",
        options: [
            "Sacarina y aspartame.",
            "Sorbitol, manitol y xilitol.",
            "Galactosa y maltosa.",
            "Esteviósido y taumatina."
        ],
        correctAnswer: "Sorbitol, manitol y xilitol."
    },
    {
        question: "¿Qué problema puede causar a nivel intestinal la mala o nula absorción de azúcares alcohol en el colon?",
        options: [
            "Absorción inmediata que eleva la glicemia bruscamente.",
            "Detención del tránsito intestinal severa.",
            "Atraen agua formando solución isotónica y provocan diarrea osmótica.",
            "Cristalización de azúcares en las heces."
        ],
        correctAnswer: "Atraen agua formando solución isotónica y provocan diarrea osmótica."
    },
    {
        question: "¿Qué es el Esteviósido mencionado en el texto?",
        options: [
            "Un glúcido artificial derivado de aminoácidos sulfurados.",
            "Un glucósido complejo extraído de plantas, que es 300 veces más dulce que el azúcar.",
            "Una proteína de alto peso molecular prohibida.",
            "Un azúcar alcohol sintético de cero absorción gástrica."
        ],
        correctAnswer: "Un glucósido complejo extraído de plantas, que es 300 veces más dulce que el azúcar."
    },
    {
        question: "Sobre la taumatina, se indica que es un edulcorante intenso que resulta de:",
        options: [
            "Una síntesis química de aspartame purificado.",
            "Una resina extraída de maderas aromáticas y fermentadas.",
            "Una proteína extraída de una planta africana, metabolizada en el organismo como cualquier otra proteína y 2500 veces más dulce que el azúcar.",
            "Un derivado de las secreciones florales de abejas expuestas a polen amargo."
        ],
        correctAnswer: "Una proteína extraída de una planta africana, metabolizada en el organismo como cualquier otra proteína y 2500 veces más dulce que el azúcar."
    },
    {
        question: "¿Cuál es el contenido típico de agua que se encuentra en la composición normal de la miel?",
        options: [
            "30 - 45%.",
            "14 - 22% (con 17% como contenido típico).",
            "Menos del 5%.",
            "Cerca del 50%."
        ],
        correctAnswer: "14 - 22% (con 17% como contenido típico)."
    },
    {
        question: "¿Qué carbohidrato tiene el mayor rango de presencia típico (38%) en la miel de abejas?",
        options: [
            "Sacarosa.",
            "Maltosa.",
            "Glucosa.",
            "Fructosa."
        ],
        correctAnswer: "Fructosa."
    },
    {
        question: "¿Qué clase de miel es aquella obtenida por simple acción de la gravedad, al dejarla caer a través de finas mallas de los panales desoperculados sin presionar?",
        options: [
            "Miel prensada.",
            "Miel centrifugada.",
            "Miel virgen o escurrida.",
            "Miel filtrada química."
        ],
        correctAnswer: "Miel virgen o escurrida."
    },
    {
        question: "En las bebidas gaseosas como las 'colas', ¿cuál es el ácido característico que se encuentra añadido?",
        options: [
            "Ácido láctico.",
            "Ácido málico.",
            "Ácido tartárico.",
            "Ácido fosfórico."
        ],
        correctAnswer: "Ácido fosfórico."
    },
    {
        question: "¿Qué es un 'néctar' según la definición bromatológica del documento?",
        options: [
            "Bebida gasificada carbonatada de sabor artificial a limón.",
            "Polvo saborizado de disolución rápida sin pulpa natural.",
            "Producto no fermentado de jugo y pulpa finamente dividida, con agua y azúcar.",
            "Extracción directa al vacío 100% pura de la fruta fresca sin nada añadido."
        ],
        correctAnswer: "Producto no fermentado de jugo y pulpa finamente dividida, con agua y azúcar."
    },
    {
        question: "¿Qué es el agua tónica?",
        options: [
            "Preparación a base de nuez de cola y ácido láctico.",
            "Bebida endulzada 100% jugo de vegetales gasificados.",
            "Agua con contenido de sal de quinina que sirve de principio amargo.",
            "Agua pura destilada enriquecida con aminoácidos."
        ],
        correctAnswer: "Agua con contenido de sal de quinina que sirve de principio amargo."
    },
    {
        question: "Además de proporcionar cantidades limitadas de energía, ¿qué fin prioritario tienen los electrolitos en las bebidas isotónicas/deportivas?",
        options: [
            "Dotar al producto de un color vistoso y estable.",
            "Facilitar la absorción de agua para la rehidratación.",
            "Hacer la bebida resistente al deterioro fúngico.",
            "Prevenir enfermedades cardíacas congénitas."
        ],
        correctAnswer: "Facilitar la absorción de agua para la rehidratación."
    },
    {
        question: "¿Qué efectos produce el alcaloide cafeína en el cuerpo humano?",
        options: [
            "Deprime el sistema inmunológico bajando defensas.",
            "Relaja totalmente el músculo esquelético induciendo el sueño prolongado.",
            "Estimula el sistema nervioso central, músculo cardíaco y respiratorio, además de ser diurético.",
            "Causa acumulación de grasa subcutánea si no se hace deporte de inmediato."
        ],
        correctAnswer: "Estimula el sistema nervioso central, músculo cardíaco y respiratorio, además de ser diurético."
    },
    {
        question: "En la composición del café molido o en grano, ¿qué compuesto ejerce efecto antimigrañoso e hipoglucemiante?",
        options: [
            "Trigonelina.",
            "Ácido clorogénico.",
            "Glucuronolactona.",
            "Inositol."
        ],
        correctAnswer: "Trigonelina."
    },
    {
        question: "Señala la diferencia principal de la elaboración del té verde frente al té negro.",
        options: [
            "Se aplastan las hojas vigorosamente bajo agua fría.",
            "Se macera en toneles de roble junto a miel pura de abeja.",
            "Se aplica tratamiento de calor inmediato (sin fermentar) para inactivar enzimas y evitar oscurecimiento.",
            "Se añaden bacterias lácticas de maduración prolongada."
        ],
        correctAnswer: "Se aplica tratamiento de calor inmediato (sin fermentar) para inactivar enzimas y evitar oscurecimiento."
    },
    {
        question: "¿Cuál de las siguientes etapas inicia de inmediato el proceso de elaboración del té negro para evaporar el alto contenido de agua?",
        options: [
            "La fermentación anaerobia de la hoja.",
            "El desecado con ventiladores fuertes a baja presión.",
            "El enrollado con maquinaria o palmas de mano.",
            "El marchitamiento extendiendo las hojas a 25-30°C."
        ],
        correctAnswer: "El marchitamiento extendiendo las hojas a 25-30°C."
    },
    {
        question: "En relación al funcionamiento de las bebidas energizantes, ¿qué neurotransmisores incrementan su nivel extracelular favoreciendo concentración y alerta?",
        options: [
            "GABA y melatonina.",
            "Serotonina en exclusiva.",
            "Noradrenalina y dopamina.",
            "Acetilcolina reduciendo estrés."
        ],
        correctAnswer: "Noradrenalina y dopamina."
    },
    {
        question: "De acuerdo a la Norma Boliviana 33013, ¿cuál de las siguientes opciones define correctamente la leche cruda?",
        options: [
            "Producto pasteurizado en empaque tetraédrico a alta presión.",
            "Suero de leche centrifugado libre de nata y con azúcar.",
            "Líquido limpio y fresco del ordeño higiénico de vacas sanas, exento de calostro, sin adiciones ni sustracciones.",
            "Cualquier derivado mamario de abasto concentrado y enriquecido de minerales."
        ],
        correctAnswer: "Líquido limpio y fresco del ordeño higiénico de vacas sanas, exento de calostro, sin adiciones ni sustracciones."
    },
    {
        question: "¿Qué componente confiere a la leche cierto aspecto ligeramente amarillento en su porción superior o crema?",
        options: [
            "La concentración elevada de azúcar caseína.",
            "El agua que diluye la riboflavina fosforescente.",
            "La porción lipídica (grasa) por los pigmentos carotenoides provenientes de la dieta de pasto del animal.",
            "La precipitación incontrolada de iones metálicos pesados residuales."
        ],
        correctAnswer: "La porción lipídica (grasa) por los pigmentos carotenoides provenientes de la dieta de pasto del animal."
    },
    {
        question: "Aproximadamente, ¿qué porcentaje de agua posee típicamente la leche de vaca según la Tabla 2?",
        options: [
            "40 - 50%.",
            "Cerca del 88%.",
            "Más del 98%.",
            "Alrededor de 65%."
        ],
        correctAnswer: "Cerca del 88%."
    },
    {
        question: "¿Cuál es el principal glúcido o carbohidrato que se halla en disolución real en la leche de vaca?",
        options: [
            "Fructosa cristalizada.",
            "Lactosa.",
            "Galactomanano residual.",
            "Sacarosa soluble."
        ],
        correctAnswer: "Lactosa."
    },
    {
        question: "Dentro de la proteína total de la leche, el grupo proteico mayoritario (aprox. 75-80%) son:",
        options: [
            "Las albúminas y globulinas del suero.",
            "Las actinas séricas.",
            "Las caseínas, dispuestas en micelas que precipitan en acidez.",
            "Los aminoácidos libres de la fracción NNP."
        ],
        correctAnswer: "Las caseínas, dispuestas en micelas que precipitan en acidez."
    },
    {
        question: "¿Qué característica presentan los glóbulos grasos (lípidos) suspendidos en el agua de la leche de vaca?",
        options: [
            "Constituyen entre 3,5 y 6,0% y están formados mayormente por triglicéridos.",
            "Representan más del 15% del total nutricional de forma cristalizada.",
            "Están ausentes por naturaleza salvo en épocas de estrés extremo del animal.",
            "Precipitan como masa plástica dura al llegar a la ubre."
        ],
        correctAnswer: "Constituyen entre 3,5 y 6,0% y están formados mayormente por triglicéridos."
    },
    {
        question: "¿Qué metales o minerales abundan particularmente unidos a las micelas de caseína de la leche humana o de vaca favoreciendo el crecimiento óseo?",
        options: [
            "Cobre nativo y molibdeno soluble.",
            "Zinc libre en grandes volúmenes.",
            "Fósforo (P) y Calcio (Ca).",
            "Hierro en altas concentraciones que evita cualquier anemia."
        ],
        correctAnswer: "Fósforo (P) y Calcio (Ca)."
    },
    {
        question: "¿Cuál de estos tratamientos en la industria láctea se corresponde con la Pasteurización baja?",
        options: [
            "135 °C a 140 °C por apenas unos segundos.",
            "72 °C por escasos 15 o 20 segundos.",
            "63 °C sostenidos durante 30 minutos.",
            "Calentamiento de la leche al vacío absoluto hasta condensación parcial."
        ],
        correctAnswer: "63 °C sostenidos durante 30 minutos."
    },
    {
        question: "El método térmico en continuo 'HTST' calienta la leche a:",
        options: [
            "130-140 °C por más de tres minutos.",
            "Exactamente 50 °C durante una hora.",
            "72 °C o 73 °C durante de 15 a 20 segundos.",
            "Congelación repentina con gas inerte."
        ],
        correctAnswer: "72 °C o 73 °C durante de 15 a 20 segundos."
    },
    {
        question: "¿Qué asegura aplicar el método de Ultrapasteurización UHT en combinación con envasado aséptico en recipientes herméticos (tetraédricos)?",
        options: [
            "Fermentación controlada dando una bebida espesa y ácida a baja temperatura.",
            "Reducción total de agua libre logrando leche en polvo instantánea.",
            "Garantiza esterilidad comercial destruyendo la flora sin dañar exageradamente sabor, logrando larga vida útil a temperatura ambiente.",
            "Desnaturalización abrupta y total formando enormes grumos cuajados y precipitación total de proteínas lácticas."
        ],
        correctAnswer: "Garantiza esterilidad comercial destruyendo la flora sin dañar exageradamente sabor, logrando larga vida útil a temperatura ambiente."
    },
    {
        question: "¿Cuál es el propósito del equipo homogeneizador en la línea de procesos de la leche líquida?",
        options: [
            "Inyectar vapor a presión para saborizar intensamente los productos light terminados.",
            "Reducir por fricción y presión estrecha el tamaño del glóbulo graso (hasta a 1/5) para evitar su coalescencia (nata flotante).",
            "Eliminar impurezas burdas provenientes del ordeño como pajas y lodo a temperatura fría.",
            "Aumentar en gran volumen las partículas de colesterol aglomerándolas artificialmente."
        ],
        correctAnswer: "Reducir por fricción y presión estrecha el tamaño del glóbulo graso (hasta a 1/5) para evitar su coalescencia (nata flotante)."
    },
    {
        question: "¿Qué particularidad de adición y concentración define a la clásica 'Leche Condensada'?",
        options: [
            "Se diluye al 1/5 con agua potable neutra en autoclaves y se le quita lactosa enteramente.",
            "Adición de sacarosa en grandes cantidades (hasta un 45%), inhibiendo crecimiento fúngico y evaporando agua para espesarla.",
            "Adición pura de bacterias termo-tolerantes para espesamiento acídico extremo sin azúcar.",
            "Adición forzada de aire seco caliente hasta polvorear la lactosa libre para secado crudo."
        ],
        correctAnswer: "Adición de sacarosa en grandes cantidades (hasta un 45%), inhibiendo crecimiento fúngico y evaporando agua para espesarla."
    },
    {
        question: "En la elaboración industrial de leches fermentadas tipo Yogurt búlgaro, ¿qué cepas viables resultan comunes como inóculo en el proceso biológico?",
        options: [
            "Lactobacillus bulgaricus y Estreptococo termófilo.",
            "Solo levaduras enólicas como Saccharomyces.",
            "Salmonella y bacterias ácidas de la carne bovina muerta.",
            "Micrococos lipofílicos no fermentadores de suero."
        ],
        correctAnswer: "Lactobacillus bulgaricus y Estreptococo termófilo."
    },
    {
        question: "¿Cómo interviene de forma tradicional la quimosina, renina o el fermento 'lab' estomacal en la fabricación clásica de quesos?",
        options: [
            "Pule y da brillo sintético a las cortezas fúngicas.",
            "Roba la lactosa de golpe y endulza artificialmente el producto sobrante seco.",
            "Rompe enlaces de las micelas de caseína-k produciendo la precipitación con calcio para formar el coagulo del queso.",
            "Inyecta nitrógeno a los agujeros gruesos de los quesos amarillos exclusivamente de ovejas maduras."
        ],
        correctAnswer: "Rompe enlaces de las micelas de caseína-k produciendo la precipitación con calcio para formar el coagulo del queso."
    },
    {
        question: "Se entiende en bromatología carnica por la palabra 'canal' al:",
        options: [
            "Animal caminando o en fase de engorde masivo intenso.",
            "Sistema arterial interno del bovino donde fluye linfa pura en reposo vital.",
            "Cuerpo del animal desprovisto de todos sus órganos internos después de haber sido sangrado y faenado.",
            "Desecho o despojo absoluto no apto para alimento que sale del matadero oficial."
        ],
        correctAnswer: "Cuerpo del animal desprovisto de todos sus órganos internos después de haber sido sangrado y faenado."
    },
    {
        question: "Cuando un animal perece en faena, ¿qué proceso fisiológico derivado del cese en oxigenación de tejidos marca la transformación en carne comestible por irreversibilidad actina-miosina?",
        options: [
            "La rigidez cadavérica impulsada por baja o caída drástica de ATP y producción en ácido láctico por glucólisis anaerobia.",
            "La saponificación extrema por inmersión de lípidos en fluidos del hueso magro y sales secas del tejido estromático.",
            "La pasteurización baja inmediata del tejido muscular profundo generada por la respiración.",
            "El secado atmosférico en los capilares a menos de 5°C provocando la gelatinización."
        ],
        correctAnswer: "La rigidez cadavérica impulsada por baja o caída drástica de ATP y producción en ácido láctico por glucólisis anaerobia."
    },
    {
        question: "Considerando la calidad cárnica normal en reses sacrificadas, ¿cuál rango de pH oscilatorio post-mortem de la carne nos indica normalidad bromatológica saludable antes de putrefacción o deterioro?",
        options: [
            "Alrededor de 1,2 a 2,0 máximo.",
            "Aproximadamente neutro arriba del 8,0 fuertemente alcalino limitando la flora.",
            "Oscila típicamente entre 5,8 y 6,6.",
            "Por debajo de 2,5 siempre en un buen faenado animal joven exento de sangre venosa residual."
        ],
        correctAnswer: "Oscila típicamente entre 5,8 y 6,6."
    },
    {
        question: "La textura cárnica depende en gran parte de cierta proteína del tejido conjuntivo o estroma animal fibroso. ¿Qué proteína, abundante en este tejido, experimenta gelatinización al alcanzar temperaturas de 80 °C (cocción prolongada)?",
        options: [
            "Caseína láctica adherida a fibras musculares vivas.",
            "La queratina que compone exclusivamente astas y pezuñas rebotando en fibras blandas en frío.",
            "Colágeno (formado por triple hélice).",
            "Miosina globular de rápida contracción y albúmina del hueso en crudo estromático salino puro sin desnaturalizar por calor."
        ],
        correctAnswer: "Colágeno (formado por triple hélice)."
    },
    {
        question: "¿Qué proteína predominante del sarcoplasma muscular actúa reteniendo el oxígeno fisiológico y fijando en gran medida el color rojo brillante de la carne recién fresca cortada?",
        options: [
            "Colágeno elástico capilar transparente.",
            "Actina F fibrilar incolora pura densa compacta de unión simple por puentes y doble hélice desnaturalizada.",
            "Mioglobina (heteroproteína porfirínica con hierro bivalente).",
            "La lactosa y sus derivados metabólicos puros de superficie cutánea del músculo desangrado."
        ],
        correctAnswer: "Mioglobina (heteroproteína porfirínica con hierro bivalente)."
    },
    {
        question: "Al congelar lentamente carnes frescas provocando formación de grandes cristales de hielo en células musculares, ¿qué sucede al descongelar la pieza?",
        options: [
            "Aumenta permanentemente su dureza de hueso o rigidez de actina-miosina.",
            "Mejora un 300% su sabor de cocción evitando todo exudado o sangría.",
            "Hay un descenso notable de la capacidad de retención de agua, manifestándose por un fuerte exudado nutritivo y textura 'resecada'.",
            "Incrementa su pH a 12 tornándose fosforescente en oscuridad e inhibiendo nitrosaminas orgánicas de base láctica fermentativa general."
        ],
        correctAnswer: "Hay un descenso notable de la capacidad de retención de agua, manifestándose por un fuerte exudado nutritivo y textura 'resecada'."
    },
    {
        question: "En la elaboración de derivados cárnicos crudos y cocidos curados (ej. jamones y salchichas rojas de cerdo), ¿qué aditivo clave se adiciona generando ácido nitroso en medio ácido para mantener y fijar color característico e inhibir bacterias (como botulinum)?",
        options: [
            "Sal ácida de calcio libre de yodo y fluoruro diluido al cero absoluto en grasas polares saturadas con gas metano residual biológico y natural fermentado puro o sintético clorado.",
            "Glutamato puro natural en costras de almidón modificado estéril.",
            "Cloruro de plata crudo o blanqueador de potasio en polvo fino.",
            "Nitrito y nitrato sódico (formando compuestos estables como la nitrosomioglobina)."
        ],
        correctAnswer: "Nitrito y nitrato sódico (formando compuestos estables como la nitrosomioglobina)."
    },
    {
        question: "El exceso inseguro de nitritos aplicados de base química curante ante reacciones en frituras intensas o cocinas calientes desmedidas puede combinarse químicamente con aminas cárnicas induciendo la aparición perjudicial de:",
        options: [
            "Amoníaco respiratorio de alta volatilidad no tóxico ni cancerígeno jamás reportado.",
            "Humo dulce o hidroperóxidos volátiles benignos al gusto amargo del humo crudo blanco pálido.",
            "Nitrosaminas orgánicas secundarias de probado potencial carcinogénico o riesgo celular si se descontrolan.",
            "Gelatina natural curada e hidratante."
        ],
        correctAnswer: "Nitrosaminas orgánicas secundarias de probado potencial carcinogénico o riesgo celular si se descontrolan."
    },
    {
        question: "En la cocción de carnes, ¿a partir de qué temperatura aproximada comienzan a desnaturalizarse drásticamente las proteínas sarcoplasmáticas musculares?",
        options: [
            "A partir de los 50 grados.",
            "Superando rigurosamente los 100 grados Celsius.",
            "Únicamente al alcanzar los 30 °C.",
            "Exactamente a los -5 °C de refrigeración."
        ],
        correctAnswer: "A partir de los 50 grados."
    },
    {
        question: "La legislación señala a los 'alimentos para dietas o situaciones metabólicas alteradas donde debe proscribirse estrictamente cereales como trigo, cebada, centeno y la avena contaminada cruzada de silos, para pacientes celíacos alérgicos orgánicos'. Son llamados en forma concisa:",
        options: [
            "Alimentos integrales enriquecidos con purinas.",
            "Derivados amiláceos ultra procesados libres de sodio.",
            "Alimentos o dietas elaboradas Sin Gluten (específicamente sin gliadina).",
            "Mieles naturales crudas de eucalipto fermentado anaerobio."
        ],
        correctAnswer: "Alimentos o dietas elaboradas Sin Gluten (específicamente sin gliadina)."
    },
    {
        question: "Dentro del mercado de alimentos especiales de bajo perfil de azúcar y grasa reduciendo peso, ¿cuánto es la cuota mínima de reducción de valor energético de producto base referente natural para ser lícitamente calificado o marcado de categoría LIGHT?",
        options: [
            "La mitad exacta de las calorías globales sin contar fibras o vitaminas añadidas posteriormente al proceso físico base del laboratorio fabricante o productor manual artesano casero común y corriente sin certificar su origen o trazabilidad real de envase y origen del agua base de mezcla cruda del molino centralizado rural y urbano periférico marginal crudo y seco duro sin procesar del campo original de siembra nativa sin agroquímico alguno.",
            "Menos de un gramo absoluto empírico base grasa saturada del lomo animal faenado.",
            "Reducen el valor energético como mínimo el 30% respecto al producto original base o de referencia cruda similar.",
            "Un 95% estricto sin tolerancia."
        ],
        correctAnswer: "Reducen el valor energético como mínimo el 30% respecto al producto original base o de referencia cruda similar."
    },
    {
        question: "La dieta de restricción de presión arterial para formulaciones procesadas bajo la norma como 'reducido contenido en Sodio' exige por producto un límite general máximo aproximado comercial de:",
        options: [
            "1 gramo estricto del cloruro porción servida.",
            "Cero o absoluta ausencia sin sabor posible comercializable.",
            "Máximo 120 mg de sodio por cada 100 g de producto procesado terminado.",
            "Hasta un kilo diluido de sulfato o bromuro base amoniaco puro sin aditivo conservante y estabilizante extra o secado solar y madurado térmico en cámara fría hermética al vacio total."
        ],
        correctAnswer: "Máximo 120 mg de sodio por cada 100 g de producto procesado terminado."
    },
    {
        question: "En elaboraciones y preparaciones dirigidas de régimen particular para personas diagnosticadas clínicamente Diabéticas se formulan restricciones estrictas prohibiéndose radicalmente legalmente la adición comercial de:",
        options: [
            "Proteínas crudas globulares miofibrilares ricas en agua y pigmento hemínico orgánico madurado enzimáticamente a baja temperatura constante.",
            "Aspartame o edulcorante intensivo sacarina amarga.",
            "Glucosa, azúcar invertido, sacarosa o hidrolizados puros de almidón asimilables bruscos.",
            "Sorbitol, xilitol de fruta, almidón lento, proteínas secas o grasas fibrosas libres de carbohidrato libre absorbible veloz o amilasas vegetales inactivas en polvo fino."
        ],
        correctAnswer: "Glucosa, azúcar invertido, sacarosa o hidrolizados puros de almidón asimilables bruscos."
    },
    {
        question: "Si a un alimento convencional natural o añadido modificado de planta se le demuestra por base seria que posee en cuerpo vital algún beneficio biológico claro específico al tracto digestivo de alivio o efecto más allá del nutricional general tradicional simple al ingerirlo (ej. previene ciertas enfermedades crónicas), es validamente descrito por especialistas técnicos del mundo como un:",
        options: [
            "Aguardiente de reserva fina curativa chamánica.",
            "Alimento Funcional, en presentación habitual como una dieta normal y cotidiana preventiva o promotora en salud.",
            "Producto de base tóxica letal proscrito comercial y mundial o genotóxico puro irreversible sintético o irradiado beta inactivo radioactivo y cancerígeno comprobado prohibido global.",
            "Bebida edulcorante tónica adictiva base a la nuez alcaloide purgante animal o purina de carne cruda en putrefacción láctica inicial fermentativa sin control térmico ni sal seca protectora antibotulínica."
        ],
        correctAnswer: "Alimento Funcional, en presentación habitual como una dieta normal y cotidiana preventiva o promotora en salud."
    },
    {
        question: "¿A qué categoría clave pertenecen como base fundamental aquellas colonias o preparaciones de cepas de las bacterias enteras y enteramente vivas aplicadas o adicionadas para consumir, generando en su flora un impacto valioso reequilibrando y curando diarreas y fortaleciendo inmunidad del ecosistema del intestino orgánico vivo?",
        options: [
            "Carbohidrato celulósico indigerible residual o fibra amilácea resistente cruda al 100%.",
            "Bacterias putrefactivas crudas de botulismo terminal.",
            "Los probióticos (microorganismos vivos simbióticos benignos del huésped mamífero o infante de cuna y abuelo enfermo frágil y deshidratado sin cura antibiótica efectiva y rápida química de hospital por infección entérica severa aguda).",
            "Saponinas espumantes amargas y tóxicas hepáticas orgánicas del forraje perjudicial seco crudo y picado mal silado para vacunos débiles y flacos que comen lodo del chiquero sucio infectado crónicamente siempre sin desparasitante eficaz veterinario al día."
        ],
        correctAnswer: "Los probióticos (microorganismos vivos simbióticos benignos del huésped mamífero o infante de cuna y abuelo enfermo frágil y deshidratado sin cura antibiótica efectiva y rápida química de hospital por infección entérica severa aguda)."
    },
    {
        question: "Finalmente, en términos de ingeniería genética, ¿qué se ha insertado al maíz agrícola industrial moderno categorizado ahora comercialmente como 'Maíz Bt' de forma concreta técnica?",
        options: [
            "Gen endógeno original idéntico clonado de cebada silvestre nativa cruda amarilla pura antigua y natural.",
            "Se ha insertado un gen purificado específico desde la bacteria Bacillus thuringiensis codificando una endotoxina proteica para ser resistente frente al gusano letal o plaga taladro o barrenador devastador del 20% en campo o silo mundial y regional endémico en plantas y vegetales comerciales actuales.",
            "Múltiples bacterias enterococos crudos que licúan la hoja a glucosa libre cristalina y salmuera espesa base de azúcar natural inyectado a los granos gruesos del choclo nuevo tierno de consumo directo o cocido al vapor en ollas de barro curado rústico regional sin sal agregada o aceite frito rancio.",
            "Exclusivamente vacunas antirrábicas para prevenir mordidas del gusano en fase larvaria o huevo aéreo de la polilla del algodonero blanco de la costa lejana marítima salina desértica inhóspita sin riego y abono orgánico casero."
        ],
        correctAnswer: "Se ha insertado un gen purificado específico desde la bacteria Bacillus thuringiensis codificando una endotoxina proteica para ser resistente frente al gusano letal o plaga taladro o barrenador devastador del 20% en campo o silo mundial y regional endémico en plantas y vegetales comerciales actuales."
    }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let timeLeft = 45;

// Elementos del DOM
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionNumber = document.getElementById('question-number');
const progressBar = document.getElementById('progress');
const timerDisplay = document.getElementById('timer');
const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
});
restartBtn.addEventListener('click', startQuiz);

// Función matemática para desordenar arreglos (Algoritmo de Fisher-Yates)
function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex != 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

function startQuiz() {
    // Clona y desordena las preguntas al iniciar
    shuffledQuestions = shuffle([...originalQuestions]);
    currentQuestionIndex = 0;
    score = 0;
    
    startScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');
    showQuestion();
}

function showQuestion() {
    resetState();
    startTimer();

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
    
    questionNumber.innerText = `Pregunta ${currentQuestionIndex + 1} de ${shuffledQuestions.length}`;
    progressBar.style.width = `${((currentQuestionIndex + 1) / shuffledQuestions.length) * 100}%`;

    // Desordenamos los incisos/opciones de esta pregunta específica
    const shuffledOptions = shuffle([...currentQuestion.options]);
    const letters = ["A", "B", "C", "D"];

    shuffledOptions.forEach((optionText, index) => {
        const button = document.createElement('button');
        // Agrega el inciso aleatorio correspondiente (A, B, C o D) delante del texto
        button.innerText = `${letters[index]}) ${optionText}`;
        button.classList.add('option');
        
        // Verificamos si esta opción desordenada es la correcta
        const isCorrect = (optionText === currentQuestion.correctAnswer);
        if (isCorrect) {
            button.dataset.correct = "true";
        }

        button.addEventListener('click', (e) => selectOption(e.target));
        optionsContainer.appendChild(button);
    });
}

function resetState() {
    clearInterval(timerInterval);
    timeLeft = 45;
    timerDisplay.innerText = timeLeft;
    timerDisplay.classList.remove('warning');
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = '';
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;

        if (timeLeft <= 5) timerDisplay.classList.add('warning');

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            revealCorrectAnswer();
        }
    }, 1000);
}

function selectOption(selectedButton) {
    clearInterval(timerInterval);
    const buttons = optionsContainer.querySelectorAll('.option');

    buttons.forEach(btn => {
        btn.classList.add('disabled');
        // Marca la correcta en verde siempre
        if (btn.dataset.correct === "true") {
            btn.classList.add('correct');
        }
    });

    // Si el usuario acertó
    if (selectedButton.dataset.correct === "true") {
        score++;
    } else {
        // Si falló, la suya se pone roja y la verde ya se reveló arriba
        selectedButton.classList.add('wrong');
    }

    nextBtn.classList.remove('hidden');
}

function revealCorrectAnswer() {
    const buttons = optionsContainer.querySelectorAll('.option');
    buttons.forEach(btn => {
        btn.classList.add('disabled');
        if (btn.dataset.correct === "true") {
            btn.classList.add('correct');
        }
    });
    nextBtn.classList.remove('hidden');
}

function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    finalScore.innerText = `${score} / ${shuffledQuestions.length}`;

    const percentage = (score / shuffledQuestions.length) * 100;
    if (percentage === 100) {
        resultMessage.innerText = "¡Perfecto! Dominio total. 🏆";
    } else if (percentage >= 70) {
        resultMessage.innerText = "¡Muy bien hecho! Gran puntaje. 🌟";
    } else {
        resultMessage.innerText = "Sigue practicando para mejorar. 📚";
    }
}


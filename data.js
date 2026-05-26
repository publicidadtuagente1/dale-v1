// data.js - Base de datos simulada y configuraciones estáticas

const VENEZUELAN_SLANG_GREETINGS = [
    "¡Epa mi pana!", "¡Habla claro!", "¡Qué más chamo!", "¡Activo y con las pilas puestas!"
];

// Configuración inicial del Banco Central de Venezuela
const CONFIG_INICIAL = {
    tasaBCV: 36.50, // Bs por USD
    comisionDelivery: 2.00 // USD base por delivery
};

// 6 Restaurantes y 6 Farmacias, con 8 artículos cada uno, descripciones provocativas y fotos.
const ASOCIADOS = [
    // --- RESTAURANTES ---
    {
        id: "R001",
        tipo: "restaurante",
        nombre: "Hamburguesas El Chamo",
        descripcion: "Las hamburguesas más criminales de Barquisimeto.",
        logo: "🍔",
        rating: 4.8,
        productos: [
            { id: "P101", nombre: "Hamburguesa Súper Criminal", descripcion: "Doble carne de res, triple queso, tocino crujiente, huevo, y nuestra salsa secreta. ¡Para matar el hambre de verdad!", precio: 8.50, fotos: ["🍔", "🥓", "🥩"] },
            { id: "P102", nombre: "Pepito Guaro de a Metro", descripcion: "Un metro de puro sabor: lomito, pollo, chuleta, full queso pecorino y salsas. Comen 3 panas relajados.", precio: 15.00, fotos: ["🥖", "🥩", "🧀"] },
            { id: "P103", nombre: "Perro Caliente Resuelto", descripcion: "El clásico perrito de la calle pero premium. Salchicha polaca, cebolla picadita, papitas y salsa de ajo brutal.", precio: 3.00, fotos: ["🌭", "🧅", "🍟"] },
            { id: "P104", nombre: "Arepa Cabimera Explota'", descripcion: "Arepa frita cortada en trozos, cubierta con carne mechada, pernil, queso llanero rallado, repollo y salsa rosada.", precio: 6.00, fotos: ["🫓", "🥩", "🧀"] },
            { id: "P105", nombre: "Tequeños Jumbo (Ración)", descripcion: "5 tequeños tamaño jumbo, full queso llanero derretido. Acompañados de salsa de ajo y guasacaca.", precio: 5.00, fotos: ["🧀", "🫔", "🧄"] },
            { id: "P106", nombre: "Nuggets de Pollo Caseros", descripcion: "10 piezas de pechuga de pollo crujiente, nada de cartón. Para los chamos de la casa.", precio: 6.50, fotos: ["🍗", "🍟", "🥤"] },
            { id: "P107", nombre: "Papas Fritas Gratinadas", descripcion: "Montaña de papas fritas bañadas en queso cheddar fundido y trocitos de tocineta.", precio: 4.50, fotos: ["🍟", "🧀", "🥓"] },
            { id: "P108", nombre: "Refresco 2L", descripcion: "Para bajar toda esa comida, bien frío.", precio: 3.50, fotos: ["🥤", "🧊", "🍾"] }
        ]
    },
    {
        id: "R002",
        tipo: "restaurante",
        nombre: "Pizzería La Nona",
        descripcion: "Pizzas a la leña, sabor italiano con toque guaro.",
        logo: "🍕",
        rating: 4.7,
        productos: [
            { id: "P201", nombre: "Pizza Margarita Familiar", descripcion: "Masa fina, salsa de tomate natural, mozzarella de búfala y albahaca fresca.", precio: 10.00, fotos: ["🍕", "🍅", "🌿"] },
            { id: "P202", nombre: "Pizza Pepperoni Brutal", descripcion: "Extra de queso y full pepperoni crujiente que se dobla en los bordes.", precio: 12.00, fotos: ["🍕", "🥩", "🧀"] },
            { id: "P203", nombre: "Pizza Cuatro Quesos", descripcion: "Mozzarella, Roquefort, Parmesano y Provolone. Un infarto de sabor.", precio: 14.00, fotos: ["🍕", "🧀", "🥛"] },
            { id: "P204", nombre: "Calzone Relleno", descripcion: "Masa de pizza doblada y rellena de jamón, queso ricotta y champiñones.", precio: 8.00, fotos: ["🥟", "🧀", "🍄"] },
            { id: "P205", nombre: "Pan de Ajo con Queso", descripcion: "Ración de 4 rebanadas de pan campesino, full mantequilla de ajo y mozzarella gratinada.", precio: 4.00, fotos: ["🥖", "🧄", "🧀"] },
            { id: "P206", nombre: "Lasaña Tradicional", descripcion: "Lasaña de carne molida, salsa bechamel, queso parmesano, horneada al punto perfecto.", precio: 9.00, fotos: ["🍝", "🍅", "🧀"] },
            { id: "P207", nombre: "Ensalada César con Pollo", descripcion: "Lechuga romana, crutones, pollo a la plancha, parmesano y aderezo césar original.", precio: 7.00, fotos: ["🥗", "🍗", "🧀"] },
            { id: "P208", nombre: "Tiramisú Casero", descripcion: "El postre italiano por excelencia, con café venezolano bien cargado.", precio: 5.00, fotos: ["🍰", "☕", "🍫"] }
        ]
    },
    {
        id: "R003",
        tipo: "restaurante",
        nombre: "Arepas La Reina",
        descripcion: "Las mejores arepas asadas de Lara, resueltas y mundiales.",
        logo: "🫓",
        rating: 4.9,
        productos: [
            { id: "P301", nombre: "Arepa Reina Pepiada", descripcion: "La clásica: Pollo esmechado con aguacate y mayonesa. Bien resuelta.", precio: 4.50, fotos: ["🫓", "🥑", "🍗"] },
            { id: "P302", nombre: "Arepa Pelúa", descripcion: "Carne mechada jugosita con abundante queso amarillo rallado.", precio: 5.00, fotos: ["🫓", "🥩", "🧀"] },
            { id: "P303", nombre: "Arepa Catira", descripcion: "Pollo guisado con queso amarillo rallado.", precio: 4.50, fotos: ["🫓", "🍗", "🧀"] },
            { id: "P304", nombre: "Arepa Dominó", descripcion: "Caraotas negras refritas y full queso blanco llanero rallado.", precio: 3.50, fotos: ["🫓", "🫘", "🧀"] },
            { id: "P305", nombre: "Arepa Pabellón", descripcion: "Carne mechada, caraotas, tajadas y queso. Un almuerzo en una arepa.", precio: 6.00, fotos: ["🫓", "🥩", "🍌"] },
            { id: "P306", nombre: "Empanada de Cazón", descripcion: "Empanada frita y crujiente rellena del mejor guiso de cazón.", precio: 2.50, fotos: ["🥟", "🐟", "🍋"] },
            { id: "P307", nombre: "Mandocas con Queso", descripcion: "Ración de 4 mandocas zulianas, dulcitas y acompañadas de queso palmita.", precio: 3.00, fotos: ["🥨", "🧀", "🍯"] },
            { id: "P308", nombre: "Papelón con Limón Frío", descripcion: "Refrescante bebida tradicional venezolana, bien fría y dulce.", precio: 1.50, fotos: ["🥤", "🍋", "🧊"] }
        ]
    },
    {
        id: "R004",
        tipo: "restaurante",
        nombre: "Sushi Guaro",
        descripcion: "Fusión asiática-venezolana. Rollos tempurizados y más.",
        logo: "🍣",
        rating: 4.6,
        productos: [
            { id: "P401", nombre: "Roll Tempura Plátano", descripcion: "Relleno de cangrejo, queso crema, aguacate, envuelto en tajada de plátano frito y tempurizado.", precio: 12.00, fotos: ["🍣", "🍌", "🍤"] },
            { id: "P402", nombre: "Dragon Roll", descripcion: "Relleno de langostino tempura, envuelto en aguacate con salsa anguila.", precio: 14.00, fotos: ["🍣", "🥑", "🐉"] },
            { id: "P403", nombre: "Nigiri de Salmón (4pz)", descripcion: "Corte fresco de salmón sobre cama de arroz avinagrado.", precio: 8.00, fotos: ["🍣", "🐟", "🍚"] },
            { id: "P404", nombre: "Sashimi Mixto (10pz)", descripcion: "Cortes frescos de salmón, atún y pescado blanco.", precio: 16.00, fotos: ["🐟", "🔪", "🍋"] },
            { id: "P405", nombre: "Croquetas de Cangrejo", descripcion: "4 croquetas crujientes de pasta de cangrejo con salsa fuji.", precio: 7.00, fotos: ["🦀", "🍘", "🥣"] },
            { id: "P406", nombre: "Ensalada Neptuno", descripcion: "Wakame, salmón, atún, cangrejo, aguacate y salsa ponzu.", precio: 10.00, fotos: ["🥗", "🐟", "🥑"] },
            { id: "P407", nombre: "Arroz Frito Especial", descripcion: "Arroz salteado al wok con pollo, carne, camarones y vegetales.", precio: 11.00, fotos: ["🍚", "🍤", "🍳"] },
            { id: "P408", nombre: "Gyozas de Cerdo", descripcion: "5 empanaditas japonesas al vapor y selladas a la plancha.", precio: 6.00, fotos: ["🥟", "🥩", "🥢"] }
        ]
    },
    {
        id: "R005",
        tipo: "restaurante",
        nombre: "Asados El Llanero",
        descripcion: "Carne en vara y parrillas full plomo.",
        logo: "🥩",
        rating: 4.7,
        productos: [
            { id: "P501", nombre: "Parrilla Familiar (4 pers)", descripcion: "Kilo de solomo, pollo, chorizo, morcilla, yuca frita, guasacaca y hallaquitas.", precio: 35.00, fotos: ["🥩", "🍗", "🌭"] },
            { id: "P502", nombre: "Carne en Vara (Ración)", descripcion: "Ración de carne asada a la leña, jugosa y suave, con yuca sancochada.", precio: 12.00, fotos: ["🥩", "🔥", "🥔"] },
            { id: "P503", nombre: "Cachapa con Queso de Mano", descripcion: "Cachapa dulce recién hecha, con una rueda gruesa de queso de mano.", precio: 6.00, fotos: ["🌽", "🧀", "🧈"] },
            { id: "P504", nombre: "Cachapa con Cochino Frito", descripcion: "La misma cachapa pero coronada con trozos de cochino frito crujiente.", precio: 9.00, fotos: ["🌽", "🥩", "🧀"] },
            { id: "P505", nombre: "Morcilla Carupanera", descripcion: "Ración de 2 morcillas dulzonas y picanticas con arepitas.", precio: 5.00, fotos: ["🌭", "🔥", "🫓"] },
            { id: "P506", nombre: "Chorizo de Ajo", descripcion: "Ración de 2 chorizos asados bien condimentados.", precio: 5.00, fotos: ["🌭", "🧄", "🔥"] },
            { id: "P507", nombre: "Sopa de Res (Cruzado)", descripcion: "Sopa concentrada con costilla, lagarto, verduras y cilantro. ¡Levanta muertos!", precio: 7.00, fotos: ["🥣", "🥩", "🌽"] },
            { id: "P508", nombre: "Queso Telita Adicional", descripcion: "Porción extra de queso telita para acompañar la carne.", precio: 3.00, fotos: ["🧀", "🥛", "🔪"] }
        ]
    },
    {
        id: "R006",
        tipo: "restaurante",
        nombre: "Dulces Guaros",
        descripcion: "Postres tradicionales y tortas para pecar.",
        logo: "🍰",
        rating: 4.8,
        productos: [
            { id: "P601", nombre: "Porción Torta Tres Leches", descripcion: "Bizcocho súper húmedo bañado en tres tipos de leche, cubierto de merengue y canela.", precio: 4.00, fotos: ["🍰", "🥛", "🥧"] },
            { id: "P602", nombre: "Marquesa de Chocolate", descripcion: "Capas de galleta maría intercaladas con pudín espeso de chocolate.", precio: 4.50, fotos: ["🍫", "🍮", "🍪"] },
            { id: "P603", nombre: "Quesillo Tradicional", descripcion: "Flan de huevo y leche condensada con harto caramelo oscuro.", precio: 3.50, fotos: ["🍮", "🍯", "🥄"] },
            { id: "P604", nombre: "Golfeados con Queso", descripcion: "Pan dulce enrollado con papelón y anís, con un trozo de queso de mano encima.", precio: 3.00, fotos: ["🥐", "🧀", "🍯"] },
            { id: "P605", nombre: "Churros con Chocolate", descripcion: "Ración de 6 churros crujientes con azúcar, canela y dip de chocolate espeso.", precio: 5.00, fotos: ["🥖", "🍫", "☕"] },
            { id: "P606", nombre: "Brownie con Helado", descripcion: "Brownie caliente full chocolate (fudge) acompañado de helado de mantecado.", precio: 6.00, fotos: ["🍫", "🍨", "🔥"] },
            { id: "P607", nombre: "Dulce de Lechoza (Frasco)", descripcion: "Dulce tradicional en almíbar, ideal para tener en la nevera.", precio: 8.00, fotos: ["🍯", "🥭", "🥄"] },
            { id: "P608", nombre: "Café Guayoyo Grande", descripcion: "Un cafecito negro colado suave, perfecto para acompañar cualquier postre.", precio: 1.50, fotos: ["☕", "💨", "🖤"] }
        ]
    },

    // --- FARMACIAS ---
    {
        id: "F001",
        tipo: "farmacia",
        nombre: "Farmacia La Botica",
        descripcion: "Medicamentos, cuidado personal y chucherías. 24h.",
        logo: "💊",
        rating: 4.5,
        productos: [
            { id: "P701", nombre: "Paracetamol 500mg", descripcion: "Caja de 20 tabletas para fiebre y dolor.", precio: 2.00, fotos: ["💊", "🤒", "💧"] },
            { id: "P702", nombre: "Ibuprofeno 400mg", descripcion: "Caja de 10 cápsulas blandas. Antiinflamatorio.", precio: 3.50, fotos: ["💊", "🦵", "🔥"] },
            { id: "P703", nombre: "Vitamina C + Zinc", descripcion: "Tubo de 10 pastillas efervescentes para subir las defensas.", precio: 5.00, fotos: ["🍋", "💊", "💪"] },
            { id: "P704", nombre: "Alcohol Isopropílico 70%", descripcion: "Botella de 500ml para desinfección.", precio: 2.50, fotos: ["🧴", "🧼", "🦠"] },
            { id: "P705", nombre: "Protector Solar SPF 50", descripcion: "Loción dermatológica contra los rayos UVA/UVB.", precio: 15.00, fotos: ["☀️", "🧴", "😎"] },
            { id: "P706", nombre: "Crema Dental Blanca", descripcion: "Tubo grande, protección anticaries.", precio: 3.00, fotos: ["🪥", "🦷", "✨"] },
            { id: "P707", nombre: "Pañales Talla G", descripcion: "Paquete de 32 unidades, súper absorción.", precio: 12.00, fotos: ["👶", "🍼", "🧸"] },
            { id: "P708", nombre: "Chocolate de Leche (Barra)", descripcion: "Barra de 100g para los antojos de medianoche.", precio: 2.00, fotos: ["🍫", "😋", "🌙"] }
        ]
    },
    {
        id: "F002",
        tipo: "farmacia",
        nombre: "FarmaCentro Plus",
        descripcion: "Cuidado integral y primeros auxilios al instante.",
        logo: "🏥",
        rating: 4.6,
        productos: [
            { id: "P801", nombre: "Kit de Primeros Auxilios", descripcion: "Vendas, curitas, algodón, agua oxigenada y yodo.", precio: 10.00, fotos: ["🚑", "🩹", "🩸"] },
            { id: "P802", nombre: "Termómetro Digital", descripcion: "Lectura rápida y precisa, con alarma.", precio: 6.00, fotos: ["🌡️", "🤒", "⏰"] },
            { id: "P803", nombre: "Jarabe para la Tos (Miel)", descripcion: "Expectórate natural a base de miel y eucalipto.", precio: 5.50, fotos: ["🍯", "🌿", "🥄"] },
            { id: "P804", nombre: "Pastillas para la Garganta", descripcion: "Sabor a menta fuerte, alivio rápido.", precio: 1.50, fotos: ["🧊", "👄", "🍬"] },
            { id: "P805", nombre: "Antialérgico (Loratadina)", descripcion: "Caja de 10 tabletas 10mg, no da sueño.", precio: 4.00, fotos: ["🤧", "💊", "🌸"] },
            { id: "P806", nombre: "Gotas Oftálmicas", descripcion: "Lágrimas artificiales para ojos secos o irritados.", precio: 8.00, fotos: ["👁️", "💧", "💻"] },
            { id: "P807", nombre: "Desodorante Roll-On", descripcion: "Protección 48 horas, antitranspirante.", precio: 4.50, fotos: ["🧴", "🏃", "💦"] },
            { id: "P808", nombre: "Suero Oral (Manzana)", descripcion: "Botella de 500ml para rehidratación rápida.", precio: 2.50, fotos: ["🍎", "💧", "💪"] }
        ]
    },
    {
        id: "F003",
        tipo: "farmacia",
        nombre: "BioSalud Farmacias",
        descripcion: "Medicina naturista, vitaminas y suplementos.",
        logo: "🌿",
        rating: 4.7,
        productos: [
            { id: "P901", nombre: "Magnesio + Potasio", descripcion: "Frasco de 60 cápsulas para calambres y energía.", precio: 12.00, fotos: ["💊", "⚡", "🏃"] },
            { id: "P902", nombre: "Colágeno Hidrolizado", descripcion: "Polvo sabor a frutos rojos. Para piel y articulaciones.", precio: 25.00, fotos: ["🍓", "🦴", "✨"] },
            { id: "P903", nombre: "Melatonina 5mg", descripcion: "Frasco de 30 gomitas para dormir como un bebé.", precio: 14.00, fotos: ["💤", "🌙", "🧸"] },
            { id: "P904", nombre: "Té Verde Matcha", descripcion: "Polvo orgánico, antioxidante natural.", precio: 18.00, fotos: ["🍵", "🍃", "🧘"] },
            { id: "P905", nombre: "Proteína Whey (Vainilla)", descripcion: "Pote de 2Lbs para aumento de masa muscular.", precio: 45.00, fotos: ["🏋️", "💪", "🥛"] },
            { id: "P906", nombre: "Ginseng + Ginkgo Biloba", descripcion: "Cápsulas para memoria y concentración.", precio: 16.00, fotos: ["🧠", "📖", "🌿"] },
            { id: "P907", nombre: "Aceite de Coco Orgánico", descripcion: "Frasco de 500ml, uso culinario o cosmético.", precio: 9.00, fotos: ["🥥", "🍳", "💇"] },
            { id: "P908", nombre: "Jabón de Avena Artesanal", descripcion: "Barra limpiadora suave para pieles sensibles.", precio: 4.00, fotos: ["🧼", "🌾", "🚿"] }
        ]
    },
    {
        id: "F004",
        tipo: "farmacia",
        nombre: "FarmaAhorro",
        descripcion: "Los mejores precios en genéricos y cuidado diario.",
        logo: "💰",
        rating: 4.4,
        productos: [
            { id: "P1001", nombre: "Losartán Potásico 50mg", descripcion: "Caja de 30 tabletas para la tensión.", precio: 4.00, fotos: ["💊", "❤️", "🩺"] },
            { id: "P1002", nombre: "Omeprazol 20mg", descripcion: "Caja de 14 cápsulas para protector gástrico.", precio: 3.00, fotos: ["💊", "🔥", "🛡️"] },
            { id: "P1003", nombre: "Aspirina 100mg", descripcion: "Frasco de 30 tabletas de dosis baja.", precio: 2.50, fotos: ["💊", "🩸", "❤️"] },
            { id: "P1004", nombre: "Metformina 500mg", descripcion: "Caja de 30 tabletas para control de azúcar.", precio: 5.00, fotos: ["💊", "🩸", "📉"] },
            { id: "P1005", nombre: "Champú Anticaspa", descripcion: "Frasco 400ml, alivio de la picazón.", precio: 6.00, fotos: ["🧴", "🚿", "❄️"] },
            { id: "P1006", nombre: "Papel Higiénico (4 Rollos)", descripcion: "Doble hoja, suavidad máxima.", precio: 3.50, fotos: ["🧻", "🚽", "☁️"] },
            { id: "P1007", nombre: "Toallas Sanitarias (Día)", descripcion: "Paquete de 10 unidades con alas.", precio: 2.50, fotos: ["🩸", "🌸", "🛡️"] },
            { id: "P1008", nombre: "Prestobarbas (Paq. 3)", descripcion: "Afeitadoras desechables de doble hojilla.", precio: 3.00, fotos: ["🪒", "🧔", "✨"] }
        ]
    },
    {
        id: "F005",
        tipo: "farmacia",
        nombre: "DermoFarma",
        descripcion: "Especialistas en piel, cosmética y cuidado dermatológico.",
        logo: "💆",
        rating: 4.8,
        productos: [
            { id: "P1101", nombre: "Limpiador Facial Espumoso", descripcion: "Gel limpiador para piel grasa o mixta, 236ml.", precio: 18.00, fotos: ["🧴", "🧼", "✨"] },
            { id: "P1102", nombre: "Crema Hidratante Cerámidas", descripcion: "Hidratación profunda 24h, sin fragancia.", precio: 20.00, fotos: ["🧴", "💧", "🛡️"] },
            { id: "P1103", nombre: "Serum Vitamina C", descripcion: "Antioxidante facial para luminosidad.", precio: 25.00, fotos: ["✨", "🍋", "💧"] },
            { id: "P1104", nombre: "Agua Micelar Desmaquillante", descripcion: "Botella 400ml, limpia y desmaquilla ojos y cara.", precio: 12.00, fotos: ["💧", "👁️", "🧴"] },
            { id: "P1105", nombre: "Crema Contorno de Ojos", descripcion: "Reduce ojeras y bolsas de cansancio.", precio: 22.00, fotos: ["👁️", "✨", "🥱"] },
            { id: "P1106", nombre: "Protector Solar con Color", descripcion: "FPS 50+ con toque seco y tinte unificador.", precio: 24.00, fotos: ["☀️", "🎨", "😎"] },
            { id: "P1107", nombre: "Mascarilla de Arcilla", descripcion: "Pote de 100g para purificar poros.", precio: 15.00, fotos: ["💆", "🌿", "泥"] }, // Mud emoji doesn't exist widely, using a generic leaf/massage
            { id: "P1108", nombre: "Bálsamo Labial Reparador", descripcion: "Tubo para labios agrietados o secos.", precio: 6.00, fotos: ["👄", "❄️", "✨"] }
        ]
    },
    {
        id: "F006",
        tipo: "farmacia",
        nombre: "Farmacia Pediátrica Kids",
        descripcion: "Todo para los chamos: fórmulas, pañales y medicinas infantiles.",
        logo: "🧸",
        rating: 4.9,
        productos: [
            { id: "P1201", nombre: "Fórmula Láctea Etapa 1", descripcion: "Lata 400g, para lactantes de 0 a 6 meses.", precio: 15.00, fotos: ["🍼", "👶", "🥛"] },
            { id: "P1202", nombre: "Crema Antipañalitis", descripcion: "Tubo 100g, con óxido de zinc.", precio: 8.00, fotos: ["👶", "🧴", "🛡️"] },
            { id: "P1203", nombre: "Toallitas Húmedas (80 und)", descripcion: "Sin alcohol, con aloe vera.", precio: 4.00, fotos: ["🧻", "💧", "🌿"] },
            { id: "P1204", nombre: "Paracetamol Gotas", descripcion: "Frasco gotero sabor a fresa para bebés.", precio: 5.00, fotos: ["💧", "🍓", "🤒"] },
            { id: "P1205", nombre: "Solución Fisiológica", descripcion: "Para lavados nasales, 500ml.", precio: 3.00, fotos: ["👃", "💧", "🤧"] },
            { id: "P1206", nombre: "Aspirador Nasal", descripcion: "Manual, suave, de silicona.", precio: 6.00, fotos: ["👃", "👶", "🌬️"] },
            { id: "P1207", nombre: "Champú para Bebés", descripcion: "No irrita los ojos, aroma a manzanilla.", precio: 5.50, fotos: ["🚿", "👶", "🌼"] },
            { id: "P1208", nombre: "Mordedor Refrigerante", descripcion: "Para aliviar las encías por dentición.", precio: 4.00, fotos: ["🦷", "❄️", "👶"] }
        ]
    }
];

// Domiciliarios activos (Moto-panas)
const DOMICILIARIOS = [
    { id: "D001", nombre: "El Chamo Luis", vehiculo: "Moto Bera SBR", rating: 4.9, viajes: 1420, avatar: "🛵" },
    { id: "D002", nombre: "Carlos 'El Rápido'", vehiculo: "Moto Empire Keeway", rating: 4.8, viajes: 980, avatar: "🏍️" },
    { id: "D003", nombre: "Miguelón", vehiculo: "Bicicleta Eléctrica", rating: 4.7, viajes: 550, avatar: "🚲" }
];

// Usuarios simulados (Para autologin)
const USUARIOS = {
    cliente: { id: "C001", nombre: "Anais", saldoBolsillo: 0, telefono: "0414-5551234" },
    admin: { id: "A001", nombre: "Torre de Control Dale!" }
};

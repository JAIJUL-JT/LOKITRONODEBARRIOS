/*
 * Motor de idiomas de LokiTrono de Barrios.
 * Idiomas: castellano (es) y euskera (eu). Por defecto, castellano.
 *
 * El diccionario traduce por frase exacta (texto normalizado). Para que una
 * frase nueva aparezca en ambos idiomas basta con añadir su par es -> eu en
 * DICCIONARIO_EU. Las frases sin traducción se muestran en castellano.
 *
 * API: window.IdiomaLokitrono = {
 *   getIdioma(), setIdioma('es'|'eu'), aplicar(), t(texto), faltantes()
 * }
 */
(function () {
    'use strict';

    const STORAGE_KEY = 'lokitrono_idioma';
    const IDIOMAS = ['es', 'eu'];

    // Frases en castellano -> euskera. La clave debe coincidir con el texto
    // visible (sin espacios sobrantes).
    const DICCIONARIO_EU = {
        // --- Menú / navegación ---
        'LokiTrono de Barrios | Juego del Pintxo de Bilbao': 'LokiTrono de Barrios | Bilboko Pintxoaren Jokoa',
        '🛡️ Emblema del Consejo (MASTER):': '🛡️ Kontseiluaren emblema (MASTER):',
        '🏁 EL JUEGO HA CONCLUIDO — DATOS PROTEGIDOS': '🏁 JOKOA AMAITU DA — DATUAK BABESTUTA',
        '⏳ No hay ninguna votación abierta en estos momentos.': '⏳ Unean ez dago bozketa irekirik.',
        '⚠️ Voto duplicado detectado en la Mesa del Rey.': '⚠️ Bikoiztutako botua detektatu da Erregearen Mahaian.',
        'Descubre los minijuegos feudales, crónicas del reino, sabiduría de los barrios y canales directos con el Consejo.': 'Ezagutu joko feudal txikiak, erresumaren kronikak, auzoen jakinduria eta Kontseiluarekiko kanal zuzenak.',
        'El arcade medieval de plataformas. Corre, salta y defiende las torres de la Villa.': 'Plataforma-arcade medievala. Korrika egin, jauzi egin eta Villako dorreak defendatu.',
        'Los Consejeros del Consejo Imperial y los representantes oficiales de los feudos barriales (Lokitronistas y Ayudantes).': 'Kontseilu Inperialeko kontseilariak eta auzo-feudoen ordezkari ofizialak (Lokitronistak eta Laguntzaileak).',
        'Tras cada justa o festín oficial, los maestres puntúan al barrio anfitrión en': 'Justa edo jaialdi ofizial bakoitzaren ondoren, maisuek auzo ostalaria puntuatzen dute',
        '🍽️ Ocio Hostelero (50%)': '🍽️ Ostalaritza Aisia (50%)',
        '🚌 Accesibilidad (20%)': '🚌 Irisgarritasuna (20%)',
        '🎉 Ambiente de Barrio (30%)': '🎉 Auzo-giroa (30%)',
        '📜 Menú de Maestres': '📜 Maisuen menua',
        '👑 Administración': '👑 Administrazioa',
        '🏠 Inicio': '🏠 Hasiera',
        '📜 PapiroBLOG del Norte': '📜 Iparraldeko PapiroBLOGa',
        '📅 Calendario': '📅 Egutegia',
        '🗳️ Votar': '🗳️ Bozkatu',
        '📜 Pasaporte': '📜 Pasaportea',
        '🏆 Clasificación': '🏆 Sailkapena',
        '✨ Extras': '✨ Estra',
        '📜 Ver créditos': '📜 Kredituak ikusi',
        '🎉 Gala Final': '🎉 Azken Gala',
        '👥 Gestión Usuarios': '👥 Erabiltzaileen kudeaketa',
        '🏰 Gestión ubicaciones': '🏰 Kokalekuen kudeaketa',
        '📊 Estadísticas': '📊 Estatistikak',
        '✍️ Editor del Papiro': '✍️ Papiroaren editorea',
        '🗓️ Eventos': '🗓️ Ekitaldiak',
        '⚙️ Configuración': '⚙️ Konfigurazioa',
        '📣 Marketing (Promocionar Locales)': '📣 Marketinga (Lokalak sustatu)',
        '📜 Menú del Consejo': '📜 Kontseiluaren menua',
        'Inicia sesión para acceder a todas las secciones.': 'Hasi saioa atal guztietara sartzeko.',
        'Cerrar menú': 'Itxi menua',
        'Abrir menú de secciones': 'Ireki atalen menua',

        // --- Sesión / acceso ---
        'Acceder': 'Sartu',
        'Entrar': 'Sartu',
        'Email': 'Helbide elektronikoa',
        'PIN': 'PINa',
        'PIN secreto de 6 dígitos': '6 digituko PIN sekretua',
        '¿Has olvidado tu PIN?': 'PINa ahaztu duzu?',
        '📨 Solicitar nuevo PIN': '📨 PIN berria eskatu',
        'Recuperación de PIN': 'PINaren berreskuratzea',
        '🔑 Recuperación de PIN': '🔑 PINaren berreskuratzea',
        'Cancelar': 'Utzi',
        '🔙 Cancelar': '🔙 Utzi',
        'Enviar': 'Bidali',
        '✉️ Enviar': '✉️ Bidali',
        'Entendido': 'Ulertuta',
        'No volver a mostrar': 'Ez erakutsi berriro',
        'Empezar': 'Hasi',
        'Esta es tu guía rápida del reino:': 'Hau da erresumaren gida azkarra:',
        'Nombre': 'Izena',
        '🚪 Cerrar Sesión': '🚪 Amaitu saioa',
        'Cerrar Sesión': 'Amaitu saioa',
        'Rol de Acceso:': 'Sarbide rola:',
        'Superadmin (Administrador del Sistema)': 'Superadmina (Sistemaren administratzailea)',
        'Jugador / Maestre': 'Jokalaria / Maisua',
        'Maestre': 'Maisua',
        'Superadmin': 'Superadmina',
        'Administrador': 'Administratzailea',
        'Usuarios Autorizados Registrados': 'Erregistratutako baimendutako erabiltzaileak',
        '➕ Añadir Usuario Autorizado': '➕ Gehitu baimendutako erabiltzailea',
        'Añadir Usuario Autorizado': 'Gehitu baimendutako erabiltzailea',

        // --- Inicio ---
        '⚔️ Gran Justa Gastronómica de Bilbao ⚔️': '⚔️ Bilboko Gastronomia Justa Handia ⚔️',
        '«Cinco reinos, las más nobles tabernas de la Villa y un solo Trono Imperial. Cata, juzga según la Ley II de Bilbao y corona a tu barrio como Campeón Supremo.»':
            '«Bost erresuma, hiriko taberna nobleenak eta Tronu Inperial bakarra. Dastatu, epaitu Bilboko II. Legearen arabera eta koroatu zure auzoa Txapeldun Gorena bezala.»',
        '🎬 Presentación': '🎬 Aurkezpena',
        '«¡¡Ongi Etorri!! En este lugar os describimos el espíritu y las reglas del juego. Esperamos que lo disfrutéis, en caso de duda consultar la sección FAQ.»':
            '«¡¡Ongi Etorri!! Hemen jokoaren izpiritua eta arauak deskribatzen ditugu. Espero dugu gozatzea; zalantzarik izanez gero, kontsultatu FAQ atala.»',
        'Tu navegador no soporta la reproducción de vídeo HTML5.': 'Zure nabigatzaileak ez du HTML5 bideo-erreprodukziorik onartzen.',
        '🎬 Presentación del Reino': '🎬 Erresumaren aurkezpena',
        'Los vídeos oficiales de presentación de LokiTrono de Barrios: el espíritu del juego y las reglas del Reino.':
            'LokiTrono de Barrios-en aurkezpen-bideo ofizialak: jokoaren izpiritua eta Erresumaren arauak.',

        // --- Clasificación ---
        '🏆 CLASIFICACIÓN CAMPEONATO DE BARRIOS 🏆': '🏆 AUZOEN TXAPELKETAREN SAILKAPENA 🏆',
        'Status Quo de las lides en disputa': 'Norgehiagoken egungo egoera',
        '🏆 Ranking General': '🏆 Sailkapen Orokorra',
        '🗳️ Ranking del Evento': '🗳️ Ekitaldiaren Sailkapena',
        '📜 Histórico por Evento': '📜 Ekitaldika Historikoa',
        'Estatus': 'Egoera',
        'Reino / Feudo': 'Erresuma / Feudoa',
        'Ocio Hostelero (50%)': 'Ostalaritza Aisia (%50)',
        'Accesibilidad (20%)': 'Irisgarritasuna (%20)',
        'Ambiente (30%)': 'Giropena (%30)',
        'Nota Final': 'Azken Kalifikazioa',
        'Votos': 'Botoak',
        'Barrio': 'Auzoa',
        'Barrios': 'Auzoak',
        'Ranking': 'Sailkapena',
        'Estatus': 'Egoera',

        // --- Extras / minijuegos / multimedia ---
        '🎮 MINI-JUEGOS': '🎮 MINIJOKUAK',
        '🎮 Mini-Juegos Feudales': '🎮 Minijoku Feudalak',
        '🎮 Botxitrono': '🎮 Botxitrono',
        '🧠 El Trivial del Botxo': '🧠 Botxoko Triviala',
        '🧱 BotxoTetrix': '🧱 BotxoTetrix',
        'Jugar': 'Jolastu',
        '↗ Abrir en nueva pestaña': '↗ Ireki fitxa berrian',
        '↗ Nueva Pestaña': '↗ Fitxa berria',
        'El Tetris medieval del Botxo: apila murallas de las Casas Feudales y conquista los escenarios de Bilbao nivel a nivel.':
            'Botxoko Tetris medievala: pilatu Etxe Feudalen harresiak eta konkistatu Bilboko eszenatokiak mailaz maila.',
        'Pon a prueba tu sabiduría botxera: preguntas sobre barrios, historia y cultura bilbaína.':
            'Probatu zure botxotar jakinduria: auzoei, historiari eta bilbotar kulturari buruzko galderak.',
        '🎬 MULTI-MEDIA': '🎬 MULTIMEDIA',
        '🎬 Sala Multi-Media': '🎬 Multimedia Aretoa',
        '🎵 Ecos del Diskotrono': '🎵 Diskotronaren oihartzunak',
        '🎵 Canción del Juego': '🎵 Jokoaren abestia',
        '🎵 Himno Lokitrono': '🎵 LokiTrono ereserkia',
        '🎵 LokiTrono TX': '🎵 LokiTrono TX',
        'Escucha los temas oficiales del Reino que hacen vibrar los feudos de Bilbao.':
            'Entzun Bilboko feudoei dardara eragiten dieten Erresumako abesti ofizialak.',
        '🐉 Danza de Dragones': '🐉 Herensugeen dantza',
        '🔥 Iniciar Danza de Dragones': '🔥 Hasi Herensugeen dantza',
        'Convoca el vuelo acrobático de los tres dragones legendarios cruzando el firmamento con fuegos artificiales.':
            'Deitu hiru herensuge legendarioen hegaldi akrobatikoa zerua zeharkatuz su artifizialeekin.',
        'El Consejo de los Barrios': 'Auzoen Kontseilua',
        '👑 El Consejo': '👑 Kontseilua',
        '👑 Ir al Consejo': '👑 Joan Kontseilura',
        'Consejeros del Lokitrono': 'LokiTronoko kontseilariak',
        '💎 Consejeros del Lokitrono': '💎 LokiTronoko kontseilariak',
        'Defensores oficiales de cada barrio.': 'Auzo bakoitzeko defentsaile ofizialak.',
        'PapiroBLOG del Norte': 'Iparraldeko PapiroBLOGa',
        'Crónicas de las justas, entrevistas con taberneros, bandos reales y relatos de las Casas de Bilbao.':
            'Justen kronikak, taberneroekin elkarrizketak, errege-bandoak eta Bilboko Etxeen kontakizunak.',
        '📜 Ir a la Sala Completa del Papiro del Norte': '📜 Joan Iparraldeko Papiroaren areto osora',
        'Preguntas Frecuentes (FAQ)': 'Ohiko Galderak (FAQ)',
        'Respuestas a las cuestiones más comunes sobre el Trono del Pintxo y las leyes del Reino.':
            'Pintxo Tronuaren eta Erresumaren legeei buruzko ohiko galderen erantzunak.',
        '❓ Ver Guía Completa de Preguntas y Respuestas': '❓ Ikusi Galdera eta Erantzun Gida Osoa',
        'Buzón de Sugerencias': 'Iradokizunen postontzia',
        '📬 Buzón de Sugerencias': '📬 Iradokizunen postontzia',

        // --- Créditos ---
        '📜 Créditos de la Aventura': '📜 Abenturaren kredituak',
        'Aritza del Reino · Aventura gastronómica y feudal por los 40 barrios de Bilbao.':
            'Erresumako Aritza · Abentura gastronomiko eta feudala Bilboko 40 auzoen bidez.',
        '👑 Creadores y Diseñadores:': '👑 Sortzaileak eta diseinatzaileak:',
        '⚔️ Heroína:': '⚔️ Heroina:',
        '🏰 Mundo y Feudos:': '🏰 Mundua eta Feudoak:',
        '🎵 Música y Efectos:': '🎵 Musika eta efektuak:',
        '🤝 Agradecimientos:': '🤝 Eskerrak:',
        'Los 40 Barrios de la Noble Villa de Bilbao': 'Bilboko Villa Nobleko 40 auzoak',
        'Audio sintético Web Audio API e Himno Feudal de LokiTrono': 'Web Audio API audio sintetikoa eta LokiTronoren Ereserki Feudala',
        'Al Botxo, a cada taberna, a las cuadrillas y a cada rincón de la Ría de Bilbao.':
            'Botxoari, taberna bakoitzari, kuadrillei eta Bilboko Itsasadarraren txoko bakoitzari.',
        '🏠 Volver a Inicio': '🏠 Itzuli Hasierara',

        // --- Acciones y formularios comunes ---
        'Cerrar': 'Itxi',
        '✕ Cerrar': '✕ Itxi',
        '✕ Quitar': '✕ Kendu',
        'Eliminar': 'Ezabatu',
        '🗑️ Eliminar': '🗑️ Ezabatu',
        'Guardar': 'Gorde',
        '💾 Guardar Ajustes': '💾 Gorde ezarpenak',
        '💾 Guardar Títulos': '💾 Gorde tituluak',
        '💾 Guardar local': '💾 Gorde lokala',
        '💾 Guardar Webhook': '💾 Gorde webhooka',
        '💾 Publicar Crónica': '💾 Argitaratu kronika',
        'Seleccionar Tema Activo:': 'Hautatu gai aktiboa:',
        'Sí': 'Bai',
        'No': 'Ez',
        'Anterior': 'Aurrekoa',
        'Siguiente': 'Hurrengoa',
        '← Anterior': '← Aurrekoa',
        'Siguiente →': 'Hurrengoa →',
        'Hoy': 'Gaur',
        '🏰 Hoy': '🏰 Gaur',
        'Más información': 'Informazio gehiago',
        'Añadir seleccionados': 'Gehitu hautatutakoak',
        '➕ Añadir seleccionados': '➕ Gehitu hautatutakoak',
        'Añadir': 'Gehitu',
        'Sin imagen': 'Irudirik ez',
        'Sube un archivo': 'Igo fitxategi bat',
        'Aviso legal': 'Lege-oharra',
        'Privacidad': 'Pribatutasuna',
        'Términos de uso': 'Erabilera-baldintzak',
        'Cookies': 'Cookieak',
        'Configurar cookies': 'Ezarri cookieak',
        'Aviso IA': 'IA oharra',
        'Aviso de transparencia (IA):': 'Gardentasun-oharra (IA):',
        'Código postal:': 'Posta-kodea:',
        'Código Postal *:': 'Posta-kodea *:',
        'Municipio / Provincia *:': 'Udalerria / Probintzia *:',
        'Provincia / capital de provincia:': 'Probintzia / probintziako hiriburua:',
        'Ciudad / pueblo (municipio):': 'Hiria / herria (udalerria):',
        'Domicilio Fiscal / Dirección en España *:': 'Zerga-helbidea / Helbidea Espainian *:',
        'Email Corporativo / Facturación *:': 'Helbide elektroniko korporatiboa / Fakturazioa *:',
        'Teléfono de Contacto / WhatsApp *:': 'Kontakturako telefonoa / WhatsApp *:',
        'Nombre Comercial / Marca:': 'Izen komertziala / Marka:',
        'Persona de Contacto / Cargo:': 'Kontakturako pertsona / Kargua:',
        'Nombre del local *': 'Lokalaaren izena *',
        'Nombre del Evento:': 'Ekitaldiaren izena:',
        'Fecha del Evento:': 'Ekitaldiaren data:',
        'Hora de Inicio Evento:': 'Ekitaldiaren hasiera-ordua:',
        'Lugar / Ubicación:': 'Lekua / Kokapena:',
        'Lugar / Bastión de la Celebración:': 'Lekua / Ospakizunaren bastioia:',
        'Detalles / Descripción del Evento:': 'Ekitaldiaren xehetasunak / deskribapena:',
        'Premio / Recompensa para el Reino Ganador:': 'Saria / Saria Erresuma Irabazlearentzat:',
        'Título de la Gala Final:': 'Azken Galaren titulua:',
        'Fecha y Hora de la Gala:': 'Galaren data eta ordua:',
        'Añadir': 'Gehitu',
        'Cancelar Edición': 'Utzi edizioa',
        'Restaurar': 'Berrezarri',
        'Borrar / Reiniciar Configuración': 'Ezabatu / Berrezarri konfigurazioa',
        '↺ Restablecer Predeterminados': '↺ Berrezarri lehenetsitakoak',
        '🔴 Hora Cierre Votación:': '🔴 Bozketa ixteko ordua:',
        '🟢 Hora Inicio Votación:': '🟢 Bozketa hasteko ordua:',
        '⏰ Ventana de votación:': '⏰ Bozketa-leihoa:',
        '⏳ Estado de las Votaciones': '⏳ Bozketen egoera',
        '⏳ PRÓXIMO EVENTO EN:': '⏳ HURRENGO EKITALDIA:',
        '⏳ PRÓXIMA VOTACIÓN EN:': '⏳ HURRENGO BOZKETA:',
        '✅ Emitir Voto': '✅ Eman botoa',
        '🗳️ VOTAR': '🗳️ BOZKATU',
        'VOTAR': 'BOZKATU',
        '🗳️ Votar en la Justa Activa': '🗳️ Bozkatu Justa Aktiboan',
        '📍 Bastión de la Celebración': '📍 Ospakizunaren bastioia',
        '🎯 Puntúa cada subcategoría del 1 al 10': '🎯 Puntuatu azpikategoria bakoitza 1etik 10era',
        'Estás puntuando al barrio:': 'Auzo hau puntuatzen ari zara:',
        'Barrio o Casa a Visitar:': 'Bisitatzeko auzoa edo etxea:',
        'Selección para enfrentamientos': 'Aurkikuntzetarako hautaketa',
        'Barrio Representado ↕️': 'Auzo ordezkatua ↕️',
        'Barrio Asignado': 'Esleitutako auzoa',
        'Barrio asignado:': 'Esleitutako auzoa:',
        'Barrio representado:': 'Auzo ordezkatua:',
        'Título + Nombre ↕️': 'Titulua + Izena ↕️',
        'Teléfono ↕️': 'Telefonoa ↕️',
        'Rol ↕️': 'Rola ↕️',
        'Acciones': 'Ekintzak',
        'Orden de aparición': 'Agertzeko ordena',
        'Categoría de la crónica': 'Kronikaren kategoria',
        'Contenido de la crónica *': 'Kronikaren edukia *',
        'Título de la crónica *': 'Kronikaren titulua *',
        'Autor / Cronista': 'Egilea / Kronikagilea',
        'URL de la Imagen (opcional)': 'Irudiaren URLa (aukerakoa)',
        'Tonо de la Crónica': 'Kronikaren tonua',
        'Tono de la Crónica': 'Kronikaren tonua',
        'Tono de la Crónica:': 'Kronikaren tonua:',
        '📜 Página 1 de 11': '📜 1. orria 11tik',
        '📜 Crónicas Publicadas': '📜 Argitaratutako kronikak',
        '📜 Eventos Publicados en la Crónica': '📜 Kronikan argitaratutako ekitaldiak',
        '🆕 Nueva Crónica': '🆕 Kronika berria',
        '✍️ Nueva Crónica del Reino': '✍️ Erresumaren kronika berria',
        '✨ Invocación del Oráculo': '✨ Orakuluaren deialdia',
        '✨ Invocación del Oráculo (Generar Crónica)': '✨ Orakuluaren deialdia (kronika sortu)',
        '📜 Generador de Crónicas del Reino': '📜 Erresumaren kronika-sortzailea',

        // --- Meses ---
        'Enero': 'Urtarrila',
        'Febrero': 'Otsaila',
        'Marzo': 'Martxoa',
        'Abril': 'Apirila',
        'Mayo': 'Maiatza',
        'Junio': 'Ekaina',
        'Julio': 'Uztaila',
        'Agosto': 'Abuztua',
        'Septiembre': 'Iraila',
        'Octubre': 'Urria',
        'Noviembre': 'Azaroa',
        'Diciembre': 'Abendua',

        // --- Días (abreviaturas) ---
        'Lun': 'Al',
        'Mar': 'Ar',
        'Mié': 'Az',
        'Jue': 'Og',
        'Vie': 'Or',
        'Sáb': 'Lr',
        'Dom': 'Ig',

        // --- FAQ (títulos) ---
        '❓ Ayuda y Códice del Reino': '❓ Laguntza eta Erresumaren Kodexa',
        '❓ FAQ': '❓ FAQ',
        '¿Cómo conseguir sellos?': 'Nola lortu zigiluak?',
        '¿Qué roles existen en el juego?': 'Zein rol daude jokoan?',
        '¿Qué es el PapiroBLOG del Norte?': 'Zer da Iparraldeko PapiroBLOGa?',
        '¿Cuándo y cómo puedo emitir mi voto?': 'Noiz eta nola eman dezaket nire botoa?',
        '¿Qué hago si olvido mi PIN de acceso?': 'Zer egin sarbide-PINa ahaztuz gero?',
        '¿Cómo obtengo el Pase VIP Dorado Oficial?': 'Nola lortzen dut VIP Urrezko Pase Ofiziala?',
        '🧭 ¿Qué encontraré en la sección Extras?': '🧭 Zer aurkituko dut Estra atalean?',
        'Aviso de transparencia (IA):': 'Gardentasun-oharra (IA):',

        // --- Secciones, votación y Consejo ---
        '🗳️ Votar': '🗳️ Bozkatu',
        '📜 Cómo funciona la Votación (El Códice de la Villa)': '📜 Nola funtzionatzen duen bozketak (Herriko Kodexa)',
        '🗳️ Calificación Barrial — 10 subcategorías': '🗳️ Auzo-kalifikazioa — 10 azpikategoria',
        '📜 Mis votos emitidos': '📜 Nire emandako botoak',
        '👑 El Consejo de los Barrios y Consejeros del Lokitrono': '👑 Auzoen Kontseilua eta LokiTronoko kontseilariak',
        'Representación Oficial de los Barrios': 'Auzoen ordezkaritza ofiziala',
        '✨ Extras del Reino': '✨ Erresumaren estra',
        '👑 Ir al Consejo': '👑 Joan Kontseilura',
        '👑 Bienvenido al Consejo, Maestre': '👑 Ongi etorri Kontseilura, Maisu',

        // --- Buzón de sugerencias ---
        'Tu Nombre o Alias (opcional):': 'Zure izena edo aliasa (aukerakoa):',
        'Teléfono o Correo (opcional):': 'Telefonoa edo helbide elektronikoa (aukerakoa):',
        'Tipo de sugerencia:': 'Iradokizun mota:',
        'Tu Sugerencia o Comentario *:': 'Zure iradokizuna edo iruzkina *:',

        // --- Calendario y eventos ---
        '📅 Calendario de eventos': '📅 Ekitaldien egutegia',
        '⬅️ Anterior': '⬅️ Aurrekoa',
        '🔄 Ver todos los eventos del mes': '🔄 Ikusi hilabeteko ekitaldi guztiak',
        '📆 Gestión de eventos': '📆 Ekitaldien kudeaketa',
        '⚙️ Formulario de Generación de Eventos': '⚙️ Ekitaldiak sortzeko formularioa',
        'Barrio / Reino Host:': 'Auzoa / Erresuma ostalaria:',
        '📆 Fecha de Finalización del Evento (opcional):': '📆 Ekitaldiaren amaiera-data (aukerakoa):',
        '🌙 Hora de Finalización del Evento (opcional):': '🌙 Ekitaldiaren amaiera-ordua (aukerakoa):',
        '🗳️ Configuración del Periodo de Votaciones': '🗳️ Bozketa-aldiko konfigurazioa',
        '⚖️ Tipo de Evento:': '⚖️ Ekitaldi mota:',
        '📆 Fecha Cierre Votación (opcional):': '📆 Bozketa ixteko data (aukerakoa):',
        '🎨 Imágenes del Evento': '🎨 Ekitaldiaren irudiak',
        '🛡️ Logotipo del evento': '🛡️ Ekitaldiaren logotipoa',
        '🍢 Pintxo plebeyo': '🍢 Pintxo plebeioa',
        '👑 Pintxo real': '👑 Pintxo erreala',
        '🧪 Pócima': '🧪 Edabea',
        '🍷 Elixir': '🍷 Elixirra',
        '🏠 Foto del local': '🏠 Lokalaren argazkia',
        '🖼️ Pie de Foto y Galería Extra': '🖼️ Argazki-oina eta galeria estra',
        '📝 Pie de foto principal (leyenda de imagen):': '📝 Argazki-oina nagusia (irudiaren kondaira):',
        '📷 Foto extra 1': '📷 Argazki estra 1',
        '📷 Foto extra 2': '📷 Argazki estra 2',
        '🎟️ Modalidades del Evento': '🎟️ Ekitaldiaren modalitateak',
        '🎟️ Eventos con entradas': '🎟️ Sarrerak dituzten ekitaldiak',
        '💌 Eventos con invitaciones': '💌 Gonbidapenak dituzten ekitaldiak',
        '🏛️ Promoción subvencionada': '🏛️ Diruz lagundutako sustapena',
        '🆓 Acceso gratuito': '🆓 Sarrera doan',
        '➕ Añadir opción': '➕ Gehitu aukera',
        '🎫 Gestión Completa de Entradas': '🎫 Sarreren kudeaketa osoa',
        '🏷️ Tipos de entrada / invitación:': '🏷️ Sarrera / gonbidapen motak:',
        'Precio (€)': 'Prezioa (€)',
        'Aforo': 'Edukiera',
        'Desde': 'Noiztik',
        'Hasta': 'Noiz arte',
        '➕ Añadir tipo': '➕ Gehitu mota',
        '💳 Métodos de pago aceptados:': '💳 Onartutako ordainketa-metodoak:',
        '💵 Efectivo': '💵 Eskudirua',
        '💳 Tarjeta': '💳 Txartela',
        '🏦 Transferencia': '🏦 Transferentzia',
        '🌐 Pago online': '🌐 Ordainketa linean',
        '🚪 En puerta': '🚪 Atean',
        '📱 Bizum / Teléfono cobro:': '📱 Bizum / Kobrantza-telefonoa:',
        '🏦 IBAN (transferencia):': '🏦 IBANa (transferentzia):',
        '🌐 URL pago online:': '🌐 Lineako ordainketaren URLa:',
        '📤 Envío de entradas:': '📤 Sarreren bidalketa:',
        '📧 Por email': '📧 Helbide elektronikoz',
        '💬 Por WhatsApp': '💬 WhatsApp bidez',
        '📲 QR digital': '📲 QR digitala',
        '🖨️ Impreso físico': '🖨️ Inprimatua',
        '🎪 Recogida en taquilla': '🎪 Txarteldegian jasotzea',
        '💰 Presupuesto total (€)': '💰 Aurrekontu osoa (€)',
        '🏛️ Subvención recibida (€)': '🏛️ Jasotako dirulaguntza (€)',
        '🏷️ Gastos estimados (€)': '🏷️ Gutxi gorabeherako gastuak (€)',
        '📝 Notas contables': '📝 Kontularitza-oharrak',
        '📲 Generar QR para Evento': '📲 Sortu QRa ekitaldirako',
        '🎯 Tipo de QR:': '🎯 QR mota:',
        '🌐 Enlace / URL de destino del QR:': '🌐 QRaren helburuko esteka / URLa:',
        '📲 Generar QR': '📲 Sortu QRa',
        '⬇️ Descargar QR': '⬇️ Deskargatu QRa',
        '📋 Copiar Enlace': '📋 Kopiatu esteka',
        '📷 Escanear QR': '📷 Eskaneatu QRa',
        '🧾 Añadir Justificante / Ticket': '🧾 Gehitu ordainagiria / tiket-a',
        '✨ Generar / Guardar Evento': '✨ Sortu / Gorde ekitaldia',
        '📜 Eventos creados': '📜 Sortutako ekitaldiak',

        // --- Administración / Superadmin ---
        '👑 Consejo Real del Superadmin': '👑 Superadminaren Errege Kontseilua',
        '👑 Módulos Reservados del Trono Mayor (MASTER)': '👑 Tronu Nagusiaren modulu erreserbatuak (MASTER)',
        '🔮 ORACÚLO (IA)': '🔮 ORAKÚLO (IA)',
        '🍻 Trono Económico (Locales Promocionados)': '🍻 Tronu Ekonomikoa (Lokal sustatuak)',
        '🛡️ Emblema Personal del MASTER:': '🛡️ MASTERren emblema pertsonala:',
        '🏁 Cierre y Protección del Juego': '🏁 Jokoaren itxiera eta babesa',
        '🏁 FINALIZAR JUEGO': '🏁 AMAITU JOKOA',
        '🎨 Selector y Creador de Temas Visuales': '🎨 Gai bisualen hautatzailea eta sortzailea',
        '🔄 Restaurar Tema Original': '🔄 Berrezarri jatorrizko gaia',
        '➕ Generar Nuevo Tema Personalizado': '➕ Sortu gai pertsonalizatu berria',
        'Nombre del nuevo tema': 'Gai berriaren izena',
        'Color Dorado/Acento': 'Urrezko kolorea/Azentua',
        'Color Primario/Brillante': 'Kolore nagusia/distiratsua',
        'Color Fondo Base': 'Oinarrizko hondo-kolorea',
        '✨ Guardar y Aplicar Tema': '✨ Gorde eta aplikatu gaia',
        '⚡ Integración Make.com & Envío Automático por WhatsApp': '⚡ Make.com integrazioa eta WhatsApp bidezko bidalketa automatikoa',
        '🧪 Probar Envío WhatsApp': '🧪 Probatu WhatsApp bidalketa',
        '📊 Repositorio Central de Votos Reales': '📊 Errege boten biltegi zentrala',
        'Casa': 'Etxea',
        'Notas': 'Oharrak',
        '📤 Exportar Repositorio CSV': '📤 Esportatu biltegia CSV',
        '🎲 Sorteo y orden de los eventos de los barrios': '🎲 Auzoen ekitaldien zozketa eta ordena',
        '🎲 Generar sorteo': '🎲 Sortu zozketa',
        '💾 Guardar orden manual': '💾 Gorde ordena eskuzkoa',
        '🔄 Recargar orden': '🔄 Birkargatu ordena',
        '📜 Ver resultado del sorteo': '📜 Ikusi zozketaren emaitza',
        '☠️ Restaurar competición': '☠️ Berrezarri lehiaketa',
        '⚙️ Configuración de Títulos del Reino': '⚙️ Erresumaren tituluen konfigurazioa',
        '⚔️ Jugador (masculino):': '⚔️ Jokalaria (maskulinoa):',
        '⚔️ Jugador (femenino):': '⚔️ Jokalaria (femeninoa):',
        '👑 Lokitronista (masculino):': '👑 Lokitronista (maskulinoa):',
        '👑 Lokitronista (femenino):': '👑 Lokitronista (femeninoa):',
        '🏰 Superadmin (masculino):': '🏰 Superadmina (maskulinoa):',
        '🏰 Superadmin (femenino):': '🏰 Superadmina (femeninoa):',
        '🌍 Ciudades, distritos, barrios y códigos postales': '🌍 Hiriak, barrutiak, auzoak eta posta-kodeak',
        'Comunidad autónoma:': 'Autonomia-erkidegoa:',
        '⭐ Solo capitales de provincia': '⭐ Probintzia-hiriburuak soilik',
        '🗺️ Cargar en el mapa': '🗺️ Kargatu mapan',
        '🗑️ Borrar selección actual': '🗑️ Ezabatu uneko hautaketa',
        'País Vasco': 'Euskadi',
        'Comunidad de Madrid': 'Madrilgo Erkidegoa',
        'Cataluña': 'Katalunia',
        'Municipios cargados': 'Kargatutako udalerriak',
        'Distritos': 'Barrutiak',
        'Códigos postales': 'Posta-kodeak',

        // --- Estadísticas ---
        '📊 Estadísticas del Códice': '📊 Kodexaren estatistikak',
        '⬇️ Descargar estadísticas (CSV)': '⬇️ Deskargatu estatistikak (CSV)',
        '📈 Distribución numérica y porcentual': '📈 Banaketa numerikoa eta portzentuala',
        '📋 Desglose numérico y porcentual por barrio': '📋 Auzokako banaketa numerikoa eta portzentuala',
        '⚧ Desglose numérico y porcentual por género': '⚧ Generokako banaketa numerikoa eta portzentuala',
        '🧬 Desglose por barrio y tipo de voto': '🧬 Auzo eta boto motaren araberako banaketa',
        '🔍 Capilaridad voto a voto': '🔍 Botoz boto xehetasuna',
        '⬇️ Exportar votos detallados (CSV)': '⬇️ Esportatu boto zehatzak (CSV)',

        // --- Pasaporte / Gala ---
        '📜 Pasaporte del Maestre': '📜 Maisuaren pasaportea',
        '📜 Ir a la Sección Pasaporte Real': '📜 Joan Errege Pasaporte atalera',
        '← Volver a Configuración': '← Itzuli konfiguraziora',
        'Gran Coronación del Lokibarrio Txapeldun': 'Lokibarrio Txapeldun-en Koroatze Handia',
        '🏆 Premio Imperial al Reino Ganador': '🏆 Erresuma Irabazlearentzako Sari Inperiala',
        'Noble Maestre': 'Maisu Noblea',
        '🖨️ Imprimir Pase VIP Dorado': '🖨️ Inprimatu VIP Urrezko Pasea',
        '📆 Añadir Gala a mi Calendario (.ics)': '📆 Gehitu Gala nire egutegian (.ics)',
        '👑 Panel de Configuración de la Gala Final (Exclusivo Superadmin)': '👑 Azken Galaren konfigurazio-panela (Superadmin esklusiboa)',
        '👑 Guardar / Editar Gala Final': '👑 Gorde / Editatu Azken Gala',
        '📜 Sellos de Peregrinaje de Votación': '📜 Bozketa-erromeriko zigiluak',
        '📄 Descargar Pasaporte PDF': '📄 Deskargatu pasaportea PDF',
        '🔄 Refrescar Sellos': '🔄 Freskatu zigiluak',
        'Pase VIP Dorado Oficial': 'VIP Urrezko Pase Ofiziala',
        'Pase VIP Dorado Bloqueado': 'VIP Urrezko Pasea blokeatuta',
        '🗳️ Ir a Votar para conseguir Sellos': '🗳️ Joan bozkatzera zigiluak lortzeko',
        '🎲 RESULTADO DEL SORTEO': '🎲 ZOZKETAREN EMAITZA',
        '🔄 Realizar Nuevo Sorteo': '🔄 Egin zozketa berria',
        '📜 Identificación en el Consejo': '📜 Kontseiluan identifikatzea',
        '✉️ Solicitar Código por WhatsApp': '✉️ Eskatu kodea WhatsApp bidez',
        '👑 Acceder al Reino': '👑 Sartu Erresuman',

        // --- Locales promocionados ---
        '🍻 LOCALES PROMOCIONADOS DE LOS EVENTOS 🍻': '🍻 EKITALDIEN LOKAL SUSTATUAK 🍻',
        '✍️ Gestión de locales (Administración)': '✍️ Lokalen kudeaketa (Administrazioa)',
        'Dirección': 'Helbidea',
        'Fecha del evento en el local': 'Lokalean ekitaldiaren data',
        'Hora del evento': 'Ekitaldiaren ordua',
        'Redes sociales y web (enlaces etiquetados)': 'Sare sozialak eta webgunea (etiketatutako estekak)',
        '➕ Añadir enlace': '➕ Gehitu esteka',
        'Explicaciones / descripción del local': 'Azalpenak / lokalaren deskribapena',
        'Pintxo vinculado al local (nombre)': 'Lokalari lotutako pintxoa (izena)',
        'Imagen del pintxo (URL)': 'Pintxoaren irudia (URLa)',
        'Foto del local (URL)': 'Lokalaren argazkia (URLa)',
        '… o subir una imagen': '… edo igo irudi bat',
        '💰 Donación confirmada (mantenimiento del portal)': '💰 Emanaldia baieztatua (atariaren mantentzea)',
        '🗓️ Promoción activa': '🗓️ Sustapen aktiboa',
        '🆕 Nuevo local': '🆕 Lokal berria',
        '🗑️ Eliminar local': '🗑️ Ezabatu lokala',
        '📜 Locales registrados': '📜 Erregistratutako lokalak',
        '🏛️ LOCALES DEL EVENTO 🏛️': '🏛️ EKITALDIAREN LOKALAK 🏛️',
        '📋 Locales asociados al evento activo': '📋 Ekitaldi aktiboari lotutako lokalak',

        // --- Oráculo ---
        '🔮 ORÁCULO IMPERIAL & MODELOS DE IA 🔮': '🔮 ORAKULU INPERIALA ETA IA MODELOAK 🔮',
        '⚙️ Selección de Modelo de IA & Ajustes': '⚙️ IA modeloaren hautaketa eta ezarpenak',
        'Modelo IA Seleccionado:': 'Hautatutako IA modeloa:',
        '🍷 Recomendador Imperial de Pintxos': '🍷 Pintxoen Gomendatzaile Inperiala',
        'Preferencia o Antojo Feudal:': 'Lehentasun edo guraria feudala:',
        '🍷 Solicitar Recomendación Imperial': '🍷 Eskatu gomendio inperiala',
        '📜 Dictamen del ORACÚLO GPT-OSS 120B': '📜 GPT-OSS 120B ORAKÚLOren irizpena',
        '📊 Listado General de Participantes y Auditoría de Votos': '📊 Parte-hartzaileen zerrenda orokorra eta boten auditoria',

        // --- PapiroBLOG ---
        '📜 PAPIROBLOG DEL NORTE 📜': '📜 IPARRALDEKO PAPIROBLOGA 📜',
        '📜 Crónica Ilustrada del Juego': '📜 Jokoaren kronika ilustratua',
        '⛶ Pantalla Completa': '⛶ Pantaila osoa',
        '✍️ EDITOR DE PAPIROBLOG DEL NORTE ✍️': '✍️ IPARRALDEKO PAPIROBLOAREN EDITOREA ✍️',
        '🔮 ORACÚLO — Generador de Textos': '🔮 ORAKÚLO — Erresuma-txt-sortzailea',
        'Modelo de IA': 'IA modeloa',
        '📋 Usar como crónica': '📋 Erabili kronika gisa',
        '… o cargar archivo': '… edo kargatu fitxategia',

        // --- Alta de usuarios / empresas ---
        '👥 Alta de Usuario': '👥 Erabiltzailearen alta',
        '👤 Alta Individual': '👤 Alta indibiduala',
        '📂 Subir CSV / Hoja de Cálculo': '📂 Igo CSV / Kalkulu-orria',
        '🏢 Alta de Empresa Colaboradora': '🏢 Lankide enpresa alta',
        'Teléfono de WhatsApp (ej. 123456789 o +34123456789):': 'WhatsApp telefonoa (adib. 123456789 edo +34123456789):',
        'Nombre de Maestre / Usuario (Opcional):': 'Maisu / Erabiltzaile izena (aukerakoa):',
        'Email (Opcional):': 'Helbide elektronikoa (aukerakoa):',
        'Título personalizado (opcional, deja vacío para usar predeterminado):': 'Titulu pertsonalizatua (aukerakoa, utzi hutsik lehenetsia erabiltzeko):',
        'Tratamiento Predeterminado (M/F):': 'Tratamendu lehenetsia (M/F):',
        'PIN de acceso (6 dígitos — deja vacío para generar):': 'Sarbide-PINa (6 digitu — utzi hutsik sortzeko):',
        '📂 Importación Masiva de Usuarios (CSV / Hoja de Cálculo)': '📂 Erabiltzaileen inportazio masiboa (CSV / Kalkulu-orria)',
        '🚀 Procesar y Dar de Alta': '🚀 Prozesatu eta eman alta',
        '📥 Descargar Plantilla CSV': '📥 Deskargatu CSV txantiloia',
        '🏢 Formulario de Alta de Empresa / Local Colaborador': '🏢 Lankide enpresa / lokalaren alta formularioa',
        'Razón Social *:': 'Sozietatearen izena *:',
        'CIF / NIF España *:': 'CIF / NIF Espainia *:',
        '🌐 Redes Sociales y Web': '🌐 Sare sozialak eta webgunea',
        '🌐 Sitio Web': '🌐 Webgunea',
        '🎪 Tipo de Evento Deseado:': '🎪 Nahi den ekitaldi mota:',
        '🏰 Barrio / Feudo de Adscripción:': '🏰 Atxikipen auzoa / feudoa:',
        '💳 Formas de Pago / Donación': '💳 Ordainketa / emanaldi moduak',
        'Método preferido': 'Metodo hobetsia',
        'Importe donación / cuota (€)': 'Emanaldi / kuota zenbatekoa (€)',
        'IBAN para cobro / facturación (opcional)': 'IBANa kobrantza / fakturaziorako (aukerakoa)',
        '📢 Promoción, Visibilidad, Calendarios y Campañas': '📢 Sustapena, ikusgaitasuna, egutegiak eta kanpainak',
        '🌟 Destacado en Portada de LokiTrono': '🌟 Nabarmenduta LokiTronoren azalean',
        '📆 Inclusión en Calendario Feudal': '📆 Sarrera Egutegi Feudalean',
        '📜 Mención en El Papiro del Norte': '📜 Aipamena Iparraldeko Papiroan',
        '📱 Difusión en Instagram @lokitrono': '📱 Hedapena Instagramen @lokitrono',
        'Fecha inicio campaña': 'Kanpainaren hasiera-data',
        'Fecha fin campaña': 'Kanpainaren amaiera-data',
        '📷 Fotos del Local / Establecimiento': '📷 Lokalaren / establezimenduaren argazkiak',
        'Fachada / Interior del local': 'Lokalaren fatxada / barnealdea',
        'Logotipo o Pintxo estrella': 'Logotipoa edo pintxo izarra',
        '📤 Enviar Formulario de Alta de Empresa': '📤 Bidali enpresa-alta formularioa',
        '⬇️ Descargar credenciales (CSV)': '⬇️ Deskargatu kredentzialak (CSV)',
        'Rango': 'Maila',

        // --- Barrios ---
        '🏰 Gestión de Barrios y Poblaciones': '🏰 Auzoen eta herrien kudeaketa',
        'Reinos Actuales': 'Gaur egungo erresumak',
        'Nombre del Barrio / Población:': 'Auzoaren / herriaren izena:',
        'Lema / Frase del Reino:': 'Erresumaren leloa / esaldia:',
        '🎲 Generar Lema': '🎲 Sortu leloa',
        'Emblema del Reino (30 emblemas medievales):': 'Erresumaren emblema (30 emblema medieval):',
        '➕ Añadir Nuevo Barrio': '➕ Gehitu auzo berria',

        // --- Onboarding / menú ---
        '⚙️ Configuración inicial del reino': '⚙️ Erresumaren hasierako konfigurazioa',
        'Omitir': 'Saltatu',
        '🏆 Ranking': '🏆 Sailkapena',
        '☰ Menú': '☰ Menua',

        // --- FAQ (preguntas completas) ---
        '⚖️ ¿Cómo funciona el cálculo del ranking (Ley II de Bilbao)?': '⚖️ Nola kalkulatzen da sailkapena (Bilboko II. Legea)?',
        '📜 ¿Cómo se consiguen los sellos del Pasaporte y cómo se desbloquean las secciones?': '📜 Nola lortzen dira Pasaporteko zigiluak eta nola irekitzen dira atalak?',
        '🔑 ¿Cómo inicio sesión y qué hago si pierdo mi PIN?': '🔑 Nola hasi saioa eta zer egin PINa galtzen badut?',
        '⚖️ ¿Puedo votar más de una vez a la misma Casa o Barrio?': '⚖️ Etxe edo Auzo berari behin baino gehiagotan bozka dezaket?',
        '🍷 ¿Cuáles son los criterios de valoración y puntuación?': '🍷 Zein dira balorazio eta puntuazio irizpideak?',
        '👑 ¿Qué significan los roles del juego (Maestre, Lokitronista, Ayudante, Superadmin)?': '👑 Zer esan nahi dute jokoaren rolek (Maisua, Lokitronista, Laguntzailea, Superadmina)?',
        '📜 ¿Qué es el PapiroBLOG del Norte?': '📜 Zer da Iparraldeko PapiroBLOGa?',

        // --- Categorías, temas y tipos de evento ---
        '🎬 Cine': '🎬 Zinea',
        '🍂 Otoño': '🍂 Udazkena',
        '❄️ Nieve': '❄️ Elurra',
        '💃 Baile': '💃 Dantza',
        '👑 Bando': '👑 Bandoa',
        '☀️ Verano': '☀️ Udara',
        '💨 Viento': '💨 Haizea',
        '🎭 Teatro': '🎭 Antzerkia',
        '🍷 Receta': '🍷 Errezeta',
        '🎄 Navidad': '🎄 Eguberria',
        '🌧️ Lluvia': '🌧️ Euria',
        '📜 Crónica': '📜 Kronika',
        '📣 Anuncio': '📣 Iragarkia',
        '🗓️ Evento': '🗓️ Ekitaldia',
        '🛍️ Rebajas': '🛍️ Beherapenak',
        '❄️ Invierno': '❄️ Negua',
        '🎃 Halloween': '🎃 Halloween',
        '🌸 Primavera': '🌸 Udaberria',
        '🎭 Carnavales': '🎭 Inauteriak',
        '✨ Inauguración': '✨ Inaugurazioa',
        '🏖️ Vacaciones': '🏖️ Oporrak',
        '🎙️ Entrevista': '🎙️ Elkarrizketa',
        '❤️ San Valentín': '❤️ San Valentin',
        '🎉 Fiesta Final': '🎉 Azken Festa',
        '☀️ Sol Radiante': '☀️ Eguzki Distiratsua',
        '🏷️ Black Friday': '🏷️ Black Friday',
        '🕯️ Semana Santa': '🕯️ Aste Santua',
        '🎉 Gran Gala Final': '🎉 Azken Gala Handia',
        '🏛️ Evento Oficial': '🏛️ Ekitaldi Ofiziala',
        '🥇 Olimpiadas de Verano': '🥇 Udako Olinpiadak',
        '🏂 Olimpiadas de Invierno': '🏂 Neguko Olinpiadak',
        '🏆 Concurso Interbarrios': '🏆 Auzoen Arteko Lehiaketa',
        '🎪 Feria y Mercado Popular': '🎪 Azoka eta Herri Merkatua',
        '🍷 Cata y Maridaje Feudal': '🍷 Feudal Dastaketa eta Uztarketa',
        '🍢 Ruta Gastronómica de Pintxos': '🍢 Pintxoen Ibilbide Gastronomikoa',
        '💼 Congreso de Empresa': '💼 Enpresa Kongresua',
        '👑 Gala Privada / Corporativa': '👑 Gala Pribatua / Korporatiboa',
        '🏛️ Patrocinio General del Reino': '🏛️ Erresumaren Babeslego Orokorra',
        '🎁 Aportación en especie / Producto': '🎁 Gauza edo produktu ekarpena',
        '✨ Mensaje a los Maestres / Agradecimiento': '✨ Mezua maisuei / Esker ona',

        // --- Emblemas (1-30) ---
        '🏰 1. Castillo feudal': '🏰 1. Gaztelu feudala',
        '⚔️ 2. Espadas cruzadas': '⚔️ 2. Ezpata gurutzatuak',
        '👑 3. Corona imperial': '👑 3. Koro inperiala',
        '🛡️ 4. Escudo heráldico': '🛡️ 4. Ezkutu heraldikoa',
        '🍷 5. Copa del Consejo': '🍷 5. Kontseiluaren kopa',
        '🐉 6. Dragón del reino': '🐉 6. Erresumako dragoia',
        '🦁 7. León rampante': '🦁 7. Lehoi arrapalaria',
        '🐺 8. Lobo guerrero': '🐺 8. Otso gudaria',
        '🦅 9. Águila real': '🦅 9. Arrano erreala',
        '⚓ 10. Ancla de la ría': '⚓ 10. Itsasadarraren aingura',
        '🏹 11. Arco del guardián': '🏹 11. Zaindariaren arkua',
        '🗡️ 12. Daga de la guardia': '🗡️ 12. Guardiaren daga',
        '🐎 13. Corcel de batalla': '🐎 13. Gudu-zaldia',
        '🐻 14. Oso protector': '🐻 14. Hartz babeslea',
        '🦌 15. Ciervo noble': '🦌 15. Orein noblea',
        '🦉 16. Búho sabio': '🦉 16. Hontz jakintsua',
        '🐦‍⬛ 17. Cuervo mensajero': '🐦‍⬛ 17. Bele mezularia',
        '🌙 18. Luna del reino': '🌙 18. Erresumako ilargia',
        '☀️ 19. Sol de la victoria': '☀️ 19. Garaipenaren eguzkia',
        '🔥 20. Llama eterna': '🔥 20. Sugar betierekoa',
        '🌳 21. Árbol ancestral': '🌳 21. Arbasoen zuhaitza',
        '🌹 22. Rosa de la nobleza': '🌹 22. Nobleen arrosa',
        '⚜️ 23. Flor de lis': '⚜️ 23. Lis-lorea',
        '🔱 24. Tridente soberano': '🔱 24. Tridente subiranoa',
        '🏹 25. Arqueros del feudo': '🏹 25. Feudoaren arkulariak',
        '🪶 26. Pluma del cronista': '🪶 26. Kronikagilearen luma',
        '🗝️ 27. Llave de la fortaleza': '🗝️ 27. Gotorlekuaren gakoa',
        '🏆 28. Trofeo de los campeones': '🏆 28. Txapeldunen trofeoa',
        '💎 29. Gema de la corona': '💎 29. Koroaren harribitxia',
        '🌊 30. Olas de la ría': '🌊 30. Itsasadarraren olatuak',

        // --- Roles, títulos y modelos ---
        'Superadmin:': 'Superadmina:',
        'Lokitronista:': 'Lokitronista:',
        'Maestre (Jugador):': 'Maisua (Jokalaria):',
        'Maestre (jugador):': 'Maisua (jokalaria):',
        '👑 Lokitronista de Barrio': '👑 Auzoko Lokitronista',
        '🛡️ Ayudante de Lokitronista': '🛡️ Lokitronistaren laguntzailea',
        'Ayudante de Lokitronista:': 'Lokitronistaren laguntzailea:',
        'Forastero (sin barrio representado)': 'Kanpotarra (auzorik gabe)',
        'Forastero (por defecto si no se asigna barrio)': 'Kanpotarra (auzorik esleitzen ez bada lehenetsia)',
        'Masculino (Ej: Lord, Gran Maestre)': 'Maskulinoa (Adib.: Lord, Gran Maestre)',
        'Femenino (Ej: Lady, Gran Maestra)': 'Femeninoa (Adib.: Lady, Gran Maestra)',
        '🦙 GPT-OSS 120B (Equilibrado)': '🦙 GPT-OSS 120B (Orekatua)',
        '🧠 Qwen 3.8 27B (Razonamiento)': '🧠 Qwen 3.8 27B (Arrazoibidea)',
        '⚡ GPT-OSS 20B (Crónicas Rápidas)': '⚡ GPT-OSS 20B (Kronika Azkarrak)',

        // --- Tipos de sugerencia y QR ---
        '⚠️ Reporte de error o problema': '⚠️ Akats edo arazo baten berri ematea',
        '🗓️ Propuesta de justa o evento': '🗓️ Justa edo ekitaldi proposamena',
        '🍷 Sugerencia de taberna o barrio': '🍷 Taberna edo auzo iradokizuna',
        '💡 Propuesta de mejora / Nueva idea': '💡 Hobekuntza proposamena / Ideia berria',
        '💳 QR de Pago / Bizum': '💳 Ordainketa / Bizum QRa',
        '🎟️ QR de Entrada Digital': '🎟️ Sarrera Digital QRa',
        '🚪 QR de Acceso (Entrada al recinto)': '🚪 Sarbide QRa (barrutira sartzea)',
        '🗳️ QR de Votación (Votar en la justa)': '🗳️ Bozketa QRa (justan bozkatu)',
        '🏆 QR de Clasificación en directo': '🏆 Zuzenean Sailkapen QRa',
        'ℹ️ QR Informativo (Detalle del evento)': 'ℹ️ QR Informativoa (ekitaldiaren xehetasuna)',
        '🏦 Transferencia Bancaria (Factura B2B)': '🏦 Banku Transferentzia (B2B Faktura)',
        '📋 Domiciliación SEPA (B2B)': '📋 SEPA Domiziliazioa (B2B)',
        '💳 Tarjeta / TPV Virtual': '💳 Txartela / TPV Birtuala',
        '📱 Bizum Empresa': '📱 Bizum Enpresa',
        '📱 Bizum': '📱 Bizum',

        // --- Tonos del Oráculo y modalidades ---
        '📜 Burocrático / Administrativo': '📜 Burokratikoa / Administratiboa',
        '⚔️ Épico Feudal (Poema de Mío Cid)': '⚔️ Epiko Feudala (Mío Ciden Poema)',
        '🎭 Satírico & Tabernero (Coplas de Ciegos)': '🎭 Satirikoa eta Tabernazalea (Itsuen Kopak)',
        '👑 Bando Real Imperial (Solemne & Oficial)': '👑 Errege Bando Inperiala (Solemnea eta Ofiziala)',
        '📜 Sin Votación (solo informativo)': '📜 Bozketarik gabe (informatiboa soilik)',
        '🗳️ Con Votación (se puede puntuar)': '🗳️ Bozketarekin (puntua daiteke)',
        '🏰 Predeterminado (Feudal Bilbao)': '🏰 Lehenetsia (Bilbo Feudala)',
        'Preajustes:': 'Aurrezarpenak:',

        // --- Etiquetas, pasaporte y cabeceras ---
        'Menú': 'Menua',
        'Votar': 'Bozkatu',
        'Extras': 'Estra',
        'Inicio': 'Hasiera',
        '1 sello': 'Zigilu 1',
        '5 sellos': '5 zigilu',
        '1 Sello:': 'Zigilu 1:',
        '2 Sellos:': '2 zigilu:',
        '5 Sellos:': '5 zigilu:',
        '5/5 Sellos': '5/5 zigilu',
        '1 sello feudal': 'Zigilu feudal 1',
        '50% Festín': '50% Festina',
        '20% Caminos': '20% Bideak',
        '30% Espíritu': '30% Espiritua',
        'Ocio Hostelero (50%):': 'Ostalaritza Aisia (50%):',
        'Accesibilidad y Caminos (20%):': 'Irisgarritasuna eta Bideak (20%):',
        'Espíritu y Ambiente de Barrio (30%):': 'Espiritua eta Auzo-giroa (30%):',
        'Ley II de Bilbao': 'Bilboko II. Legea',
        'Ley de Voto Único': 'Boto Bakarraren Legea',
        'Aritza de Bilbao': 'Bilboko Aritza',
        'Superadmin': 'Superadmina',
        'código postal': 'posta-kodea',
        'comunidad autónoma': 'autonomia-erkidegoa',
        'provincia': 'probintzia',
        'ciudad / pueblo': 'hiria / herria',
        'número de teléfono': 'telefono-zenbakia',
        '40 barrios de Bilbao': 'Bilboko 40 auzoak',
        'Todas las provincias': 'Probintzia guztiak',
        'Todas las comunidades': 'Erkidego guztiak',
        'El juego está en curso.': 'Jokoa martxan dago.',
        '20 de Octubre de 2026, 20:30 hs': '2026ko urriaren 20a, 20:30',
        '20 Oct 2026': '2026 urr. 20',
        'Teatro Arriaga / Plaza Nueva': 'Arriaga Antzokia / Plaza Berria',
        'Teatro Arriaga': 'Arriaga Antzokia',
        'Julio Arteaga & Ainhoa Alonso': 'Julio Arteaga eta Ainhoa Alonso',
        'Julio Arteaga · LokiTrono de Barrios. Todos los derechos reservados.': 'Julio Arteaga · LokiTrono de Barrios. Eskubide guztiak erreserbatuak.',
        'CONSEJO IMPERIAL DE BILBAO': 'BILBOKO KONTSEILU INPERIALA',
        '👑 Bando Imperial de Bilbao': '👑 Bilboko Bando Inperiala',
        '🏆 Clasificación Real': '🏆 Errege Sailkapena',
        'Repositorio Central': 'Biltegi Zentrala',
        '🤖 Loki-Bot': '🤖 Loki-Bot',
        'Síguenos en Instagram @lokitrono': 'Jarrai gaitzazu Instagramen @lokitrono',
        'A la Gran Gala Final.': 'Azken Gala Handira.',
        'con acceso preferente de honor.': 'ohorezko sarbide hobetsiarekin.',
        'Acceso Preferente de Honor': 'Ohorezko Sarbide Hobetsia',
        'Acceso Preferente de Honor y Pase VIP Dorado Oficial': 'Ohorezko Sarbide Hobetsia eta VIP Urrezko Pase Ofiziala',
        'Necesitas 5 sellos para obtener tu acreditación de honor.': '5 zigilu behar dituzu zure ohorezko egiaztagiria lortzeko.',

        // --- Descripciones de secciones ---
        'Contenidos audiovisuales del Reino:': 'Erresumaren ikus-entzunezko edukiak:',
        'Crónicas y boletín oficial del Reino.': 'Erresumaren kronikak eta buletin ofiziala.',
        'Guía completa de preguntas frecuentes.': 'Ohiko galderen gida osoa.',
        'Puede catar pintxos y emitir juicios.': 'Pintxoak dastatu eta irizpenak eman ditzake.',
        'Ecos del Diskotrono y Danza de Dragones.': 'Diskotronoren Oihartzunak eta Dragoien Dantza.',
        'Canal para enviar sugerencias al Consejo.': 'Kontseiluari iradokizunak bidaltzeko kanala.',
        'Calidad del festín y pócimas en tabernas.': 'Festinaren kalitatea eta tabernetako edabeak.',
        'Ayuda del reino · respuestas instantáneas': 'Erresumaren laguntza · berehalako erantzunak',
        'Acceso a los juegos complementarios del reino:': 'Erresumako joko osagarrietarako sarbidea:',
        'Mini-Juegos Feudales, PapiroBLOG del Norte y Sala Multi-Media.': 'Joko Feudal Txikiak, Iparraldeko PapiroBLOGA eta Areto Multi-Media.',
        'Botxitrono, Trivial del Botxo y BotxoTetrix.': 'Botxitrono, Botxoko Triviala eta BotxoTetrix.',
        'Preguntas frecuentes y guía completa del juego.': 'Ohiko galderak eta jokoaren gida osoa.',
        'Participa en las jornadas y emite sus votos imparciales.': 'Hartu parte jardunaldietan eta eman zure boto inpartzialak.',
        'Autoridades del Consejo que gestionan tabernas, usuarios y eventos.': 'Tabernak, erabiltzaileak eta ekitaldiak kudeatzen dituzten Kontseiluko agintariak.',
        'Barrio o feudo asignado al usuario (editable en cualquier momento).': 'Erabiltzaileari esleitutako auzoa edo feudoa (noiznahi editagarria).',
        'Personaliza cómo se llaman los rangos de los usuarios en el Consejo.': 'Pertsonalizatu Kontseiluko erabiltzaileen mailen izenak.',
        'Administración del Consejo: vela por el orden, modera usuarios y organiza las justas.': 'Kontseiluaren administrazioa: ordena zaintzen du, erabiltzaileak moderatzen ditu eta justak antolatzen ditu.',
        'Descubre las reglas feudales, el mapa de tabernas y la senda hacia la gloria en la Gran Gala Final.': 'Ezagutu arau feudalak, tabernen mapa eta Azken Gala Handian aintzara doan bidea.',
        'Canal directo para enviar propuestas, quejas o ideas al Consejo del Reino.': 'Erresumako Kontseiluari proposamenak, kexak edo ideiak bidaltzeko kanal zuzena.',
        'Descubre los minijuegos feudales, crónicas del reino, sabiduría de los barrios y canales directos con el Consejo.': 'Ezagutu joko feudal txikiak, erresumaren kronikak, auzoen jakinduria eta Kontseiluarekiko kanal zuzenak.',

        // --- FAQ completas ---
        '👑 ¿Qué roles existen en el juego?': '👑 Zein rol daude jokoan?',
        '🔑 ¿Qué hago si olvido mi PIN de acceso?': '🔑 Zer egin sarbide-PINa ahaztuz gero?',
        '🗳️ ¿Cuándo y cómo puedo emitir mi voto?': '🗳️ Noiz eta nola eman dezaket nire botoa?',
        '🎫 ¿Cómo obtengo el Pase VIP Dorado Oficial?': '🎫 Nola lortzen dut VIP Urrezko Pase Ofiziala?',
        '📜 ¿Cómo se consiguen los sellos del Pasaporte y cómo se desbloquean las secciones bloqueadas?': '📜 Nola lortzen dira Pasaporteko zigiluak eta nola irekitzen dira atal blokeatuak?',
        '¿Cómo se desbloquean las secciones bloqueadas (Ley del Pasaporte)?': 'Nola irekitzen dira atal blokeatuak (Pasaportearen Legea)?',

        // --- Párrafos largos y descripciones ---
        'Fecha': 'Data',
        '❓ FAQ:': '❓ FAQ:',
        'MASTER': 'MASTER',
        '✨ Otro': '✨ Beste bat',
        'Ejemplo:': 'Adibidea:',
        '📬 Buzón:': '📬 Postontzia:',
        'La sección': 'Atalak',
        '🟢 Abierta': '🟢 Irekia',
        '👑 Zona VIP': '👑 VIP gunea',
        '📘 Facebook': '📘 Facebook',
        '📸 Instagram': '📸 Instagram',
        '📰 PapiroBLOG:': '📰 PapiroBLOGA:',
        'en tiempo real': 'denbora errealean',
        '🏰 El Consejo:': '🏰 Kontseilua:',
        '🗳️ Voto único:': '🗳️ Boto bakarra:',
        '⚖️ Neutralidad:': '⚖️ Neutraltasuna:',
        '🎮 MINI-JUEGOS:': '🎮 JOKO TXIKIAK:',
        '🎬 MULTI-MEDIA:': '🎬 MULTI-MEDIA:',
        '10 subcategorías': '10 azpikategoria',
        '🏰 Lokitronistas:': '🏰 Lokitronistak:',
        '🟡 No Configurado': '🟡 Konfiguratu gabe',
        '20:30 y las 23:30': '20:30 eta 23:30',
        'Trivial del Botxo': 'Botxoko Triviala',
        'Danza de Dragones': 'Dragoien Dantza',
        '⬇️ Rojo': '⬇️ Gorria',
        '⬇️ Verde': '⬇️ Berdea',
        '⬇️ Blanco': '⬇️ Zuria',
        'Descargar imágenes PNG:': 'Deskargatu PNG irudiak:',
        'Descarga imagen de los Dragones': 'Iragazken deskarga herensugeak',
        'Etiqueta de bloqueo': 'Loka-zenbaki marka',
        'Etiqueta de candado': 'Loka-zenbaki marka',
        '🔓': '🔓',
        '🔒': '🔒',
        'Ejecución condicional de descarga': 'Deskargatuaren kondisional-exekuzioa',
        'a la Gran Gala Final.': 'Azken Gala Handira.',
        'Pasaporte del Maestre': 'Maisuaren pasaportea',
        '(acceso y comodidad) y': '(sarbidea eta erosotasuna) eta',
        'Cruz Roja Imperial (❌)': 'Gurutze Gorri Inperiala (❌)',
        '👥 Usuarios por Barrio': '👥 Auzoko erabiltzaileak',
        '(calidad gastronómica),': '(kalitate gastronomikoa),',
        '🔗 URL Personalizada...': '🔗 URL Pertsonalizatua...',
        '🥧 % de Votos por Barrio': '🥧 Botoen % auzoka',
        '🥧 % de Votos por Género': '🥧 Botoen % generoka',
        '📆 Fecha y Hora Señalada': '📆 Adierazitako data eta ordua',
        '(vídeo épico del juego).': '(jokoaren bideo epikoa).',
        '📬 Buzón de Sugerencias:': '📬 Iradokizunen postontzia:',
        'con una ponderación fija:': 'ponderation finkoarekin:',
        '⚖️ Desglose por Categoría': '⚖️ Kategoriaren araberako banaketa',
        '📊 Contabilidad del Evento': '📊 Ekitaldiaren kontabilitatea',
        '🗳️ VOTACIÓN ABIERTA PARA —': '🗳️ BOZKETA IREKIA HONENTZAT —',
        '🔒 Zona exclusiva Maestres:': '🔒 Maisuentzako gune esklusiboa:',
        '🏰 El Consejo de los Barrios': '🏰 Auzoen Kontseilua',
        '🍷 Restauración / Gastronomía': '🍷 Ostalaritza / Gastronomia',
        '🗳️ Votos Emitidos por Evento': '🗳️ Ekitaldiko emandako botoak',
        '⚧ Usuarios y Votos por Género': '⚧ Erabiltzaileak eta botoak generoka',
        '— Elige un municipio primero —': '— Aukeratu udalerri bat lehenengo —',
        '— Elige una provincia primero —': '— Aukeratu probintzia bat lehenengo —',
        'Sin barrios creados en el Reino': 'Erresuman ez dago auzorik sortuta',
        '📜 Códice Feudal de Peregrinaje': '📜 Erromesaldiko Kodex Feudala',
        'Clasificación Real y El Consejo.': 'Errege Sailkapena eta Kontseilua.',
        '📜 Dictamen del ORACÚLO': '📜 ORAKÚLOren irizpena',
        '🥇 Ranking Media Ley II por Barrio': '🥇 II. Legearen batez besteko sailkapena auzoka',
        'telefono, nombre, rol, barrio, email': 'telefonoa, izena, rola, auzoa, helbidea',
        '🗑️ Borrar / Reiniciar Configuración': '🗑️ Ezabatu / Berrezarri konfigurazioa',
        'Ranking y estadísticas que se actualizan': 'Eguneratzen diren sailkapena eta estatistikak',
        '🎮 Botxitrono · Las 40 Leyendas del Botxo': '🎮 Botxitrono · Botxoko 40 kondairak',
        'Introduce tu número de teléfono de WhatsApp (ej. 123456789):': 'Sartu zure WhatsApp telefono-zenbakia (adib. 123456789):',
        'Selecciona una o varias modalidades. Pueden combinarse entre sí.': 'Hautatu modalitate bat edo gehiago. Elkarrekin konbina daitezke.',
        'Alegría, animación, acogida popular e identidad de la cuadrilla.': 'Alaitasuna, animazioa, herri-harrera eta kuadrillaren nortasuna.',
        'Transporte público (metro/autobús), aparcamiento y solidez de accesos.': 'Garraio publikoa (metroa/autobusa), aparkalekua eta sarbideen sendotasuna.',
        'Orden oficial de los barrios participantes según el último sorteo guardado.': 'Parte hartzen duten auzoen orden ofiziala gordetako azken zozketaren arabera.',
        'Publica, edita y elimina las crónicas oficiales que verán todos los maestres.': 'Argitaratu, editatu eta ezabatu maisu guztiek ikusiko dituzten kronika ofizialak.',
        'Incorpora, edita o elimina feudos y reinos de la competición feudal de Bilbao.': 'Gehitu, editatu edo ezabatu Bilboko lehiaketa feudaleko feuduak eta erresumak.',
        'Establece, edita o reinicia la convocatoria oficial de la ceremonia de coronación.': 'Ezarri, editatu edo berrezarri koroatze-zeremoniaren deialdi ofiziala.',
        'Permite asociar pintxos con sus imágenes a los locales donde se celebran las justas.': 'Justak egiten diren lokaletan pintxoak beren irudiekin lotzea ahalbidetzen du.',
        '«En la justa por el Honor, o se conquista el Reino... o se vuelve con la garganta seca»': '«Ohorearen justan, edo Erresuma konkistatzen da... edo eztarri lehorrekin itzultzen zara»',
        'Las herramientas de Estadísticas, Geografía y Puzzle están dentro de Configuración del Juego.': 'Estatistika, Geografia eta Puzzle tresnak Jokoaren Konfigurazioaren barruan daude.',
        'Personaliza la atmósfera del Reino al instante según la estación, festividad o tipo de evento.': 'Pertsonalizatu Erresumaren giroa berehala urtaroaren, jaien edo ekitaldi motaren arabera.',
        'Administra accesos, roles (máximo 2 Tronistas por barrio), asignación de reinos y credenciales.': 'Kudeatu sarbideak, rolak (gehienez 2 Tronista auzoko), erresumen esleipena eta kredentzialak.',
        'exportado desde Excel, Google Sheets o LibreOffice para incorporar múltiples usuarios a la vez.': 'Excel, Google Sheets edo LibreOffice-tik esportatua erabiltzaile anitz aldi berean sartzeko.',
        'Registro completo de entidades jurídicas, empresas, tabernas y locales patrocinadores en España.': 'Espainiako erakunde juridikoen, enpresen, tabernen eta babesle-lokalen erregistro osoa.',
        'Inteligencia Feudal para la Generación de Crónicas, Bandos de Guerra y Recomendaciones de Pintxos': 'Adimen Feudala kronikak, gerra-bandoak eta pintxo-gomendioak sortzeko',
        'Sin votos registrados en el repositorio central.': 'Ez dago botorik erregistratuta biltegi zentralan.',
        'Formato esperado de columnas (cabecera opcional):': 'Espero den zutabe-formatua (goiburua aukerakoa):',
        '📜 Crónica imperial de eventos. Los días marcados con la': '📜 Ekitaldien kronika inperiala. Honekin markatutako egunak',
        'Aritza del Reino · Aventura gastronómica y feudal por los': 'Erresumako Aritza · Abentura gastronomiko eta feudala',
        'Al votar se juzgan 3 pilares según el Códice de la Villa:': 'Bozkatzean 3 zutabe epaitzen dira Villako Kodexaren arabera:',
        'La puntuación final de cada barrio se calcula aplicando la': 'Auzo bakoitzaren azken puntuazioa aplikatuz kalkulatzen da',
        'agrupadas en tres disciplinas del Códice con esta ponderación:': 'Kodexaren hiru diziplinatan multzokatuta, ponderazio honekin:',
        'señalan las fechas con justas y festines oficiales del Consejo.': 'Kontseiluaren justa eta jaialdi ofizialak dituzten datak markatzen dituzte.',
        '(preguntas sobre la cultura, historia y gastronomía bilbaína) y': '(bilboko kultura, historia eta gastronomiari buruzko galderak) eta',
        '(durante su horario de votación abierta), ganas automáticamente': '(bere bozketa-ordutegi irekian), automatikoki irabazten duzu',
        'un solo voto por maestre y por barrio/evento. No se puede repetir.': 'boto bakarra maisuko eta auzo/ekitaldiko. Ezin da errepikatu.',
        '(dentro de su hora de inicio y fin). Antes o después quedará cerrada.': '(hasiera- eta amaiera-orduaren barruan). Lehenago edo geroago itxita egongo da.',
        'un Tronista no puede puntuar el evento celebrado en su propio barrio.': 'Tronistek ezin du bere auzoan egindako ekitaldia puntuatu.',
        'Cada evento abre una ventana oficial de votación (por defecto entre las': 'Ekitaldi bakoitzak bozketa-leiho ofizial bat irekitzen du (lehenetsita',
        ', y se regulariza para evitar rankings irreales en barrios con pocos votos.': ', eta erregularizatu egiten da boto gutxi dituzten auzoetan sailkapen irrealak saihesteko.',
        'Gran Gala Final y Pase VIP Dorado Oficial (con acceso preferente de honor).': 'Azken Gala Handia eta VIP Urrezko Pase Ofiziala (ohorezko sarbide hobetsiarekin).',
        'Cuando se active la ventana de votación de un evento, aparecerá aquí el botón': 'Ekitaldi baten bozketa-leihoa aktibatzen denean, hemen agertuko da botoia',
        'indicando el barrio a puntuar. Se actualiza en tiempo real para todos los maestres.': 'puntuatzen den auzoa adieraziz. Denbora errealean eguneratzen da maisu guztientzat.',
        'Gestión de locales vinculados a cada evento del torneo. Disponible exclusivamente para': 'Txapelketako ekitaldi bakoitzari lotutako lokalen kudeaketa. Soilik honentzat eskuragarri:',
        '¡Enhorabuena, noble Maestre! Habéis completado los 5 sellos del Pasaporte y contáis con': 'Zorionak, Maisu noblea! Pasaporteko 5 zigiluak osatu dituzue eta baduzue',
        'Defensor oficial de un barrio (máximo 2 por barrio). Para garantizar total juego limpio, un Lokitronista': 'Auzo baten defendatzaile ofiziala (gehienez 2 auzoko). Joko garbi osoa bermatzeko, Lokitronista batek',
        'Logotipo, pintxos, pócima, elixir y foto del local. Formatos PNG, JPG, WebP o GIF · máximo 5 MB por imagen.': 'Logotipoa, pintxoak, edabea, elixirra eta lokalaren argazkia. PNG, JPG, WebP edo GIF formatuak · gehienez 5 MB irudi bakoitzeko.',
        'Crónicas, noticias y anuncios oficiales del Lokitrono de Barrios. Lee las últimas publicaciones del Consejo.': 'LokiTrono de Barrioseko kronikak, albisteak eta iragarki ofizialak. Irakurri Kontseiluaren azken argitalpenak.',
        'El boletín y crónica oficial del Reino, con bandos, recetas, entrevistas y resúmenes de cada jornada barrial.': 'Erresumaren buletin eta kronika ofiziala, bando, errezeta, elkarrizketa eta auzo-jardunaldi bakoitzaren laburpenekin.',
        'Pasos recomendados para poner en marcha la competición. El progreso se calcula con los datos reales del reino.': 'Lehiaketa abian jartzeko gomendatutako urratsak. Aurrerapena erresumaren benetako datuekin kalkulatzen da.',
        'Acreditación oficial y preferente para la Gran Gala Final del Lokitrono de Barrios. Se desbloquea al conquistar': 'LokiTrono de Barriosen Azken Gala Handirako egiaztagiri ofizial eta hobetsia. Hau konkistatzean irekitzen da:',
        ', de forma individual, secreta y honesta. El peso de cada disciplina es la media ponderada de sus subcategorías.': ', modu indibidualean, sekretuan eta zintzoan. Diziplina bakoitzaren pisua bere azpikategorien batez besteko ponderatua da.',
        'El Pasaporte del Maestre y el Pase VIP Dorado Oficial disponen ahora de su propia sección exclusiva en el Consejo.': 'Maisuaren Pasaporteak eta VIP Urrezko Pase Ofizialak beren atal esklusiboa dute orain Kontseiluan.',
        'cada vez que votas en un evento barrial oficial. A medida que coleccionas sellos, desbloqueas secciones bloqueadas:': 'auzoko ekitaldi ofizial batean bozkatzen duzun bakoitzean. Zigiluak biltzen dituzun heinean, atal blokeatuak irekitzen dituzu:',
        'y podrás valorar la Casa en la pestaña 🗳️ Votar. Fuera de ese rango o una vez cerrada, no se admiten nuevos juicios.': 'eta Etxea 🗳️ Bozkatu fitxan baloratu ahal izango duzu. Tarte horretaz kanpo edo behin itxita, ez da irizpen berririk onartzen.',
        'Defensor oficial de un barrio (máximo 2 por barrio). Por juego limpio, no puede votar en el evento de su propio barrio.': 'Auzo baten defendatzaile ofiziala (gehienez 2 auzoko). Joko garbiaren alde, ezin du bere auzoko ekitaldian bozkatu.',
        'Todo lo que necesitas saber sobre el funcionamiento de las justas, votaciones, accesos y normas de LokiTrono de Barrios.': 'LokiTrono de Barrioseko justen, bozketen, sarbideen eta arauen inguruan jakin behar duzun guztia.',
        'Genera un código QR único para este evento. Configura el tipo de QR o indica la URL personalizada a la que debe dirigirse.': 'Sortu QR kode bakar bat ekitaldi honetarako. Ezarri QR mota edo adierazi zuzendu behar duen URL pertsonalizatua.',
        'Es el boletín y crónica oficial del Reino, donde se publican bandos, recetas, entrevistas y resúmenes de cada fiesta barrial.': 'Erresumaren buletin eta kronika ofiziala da, non bandoak, errezetak, elkarrizketak eta auzo-festa bakoitzaren laburpenak argitaratzen diren.',
        '(ambiente e identidad feudal). Además se aplica un factor bayesiano (K=3.0) para asegurar equilibrio y justicia entre barrios.': '(giroa eta identitate feudala). Gainera, faktore bayesiar bat aplikatzen da (K=3.0) auzoen arteko oreka eta justizia bermatzeko.',
        'Genera un orden aleatorio entre los barrios participantes o modifica manualmente el orden. El resultado se guarda en Supabase.': 'Sortu orden ausazkoa parte hartzen duten auzoen artean edo aldatu ordena eskuz. Emaitza Supabasen gordetzen da.',
        'Consulta al Oráculo para obtener una recomendación personalizada según tus gustos, el barrio objetivo y tu espíritu tabernero.': 'Galdetu Orakuluari gomendio pertsonalizatu bat lortzeko, zure gustuen, helburuko auzoaren eta zure espiritu tabernazalearen arabera.',
        'El Barril de Oro Imperial, el Trono Feudal de Bilbao y Pase VIP Dorado para la Gran Gala Final para todos sus Maestres de Honor.': 'Urrezko Upel Inperiala, Bilboko Tronu Feudala eta VIP Urrezko Pasea Azken Gala Handirako, bere Ohorezko Maisu guztientzat.',
        'Consulta quiénes son los Consejeros del juego y los defensores oficiales de cada barrio, sus insignias y su palmarés en el juego.': 'Ezagutu nor diren jokoaren Kontseilariak eta auzo bakoitzaren defendatzaile ofizialak, beren intsigniak eta jokoan duten palmaresa.',
        '¿Tienes ideas para mejorar el Reino, sugerencias de tabernas o propuestas de justas? Escríbenos y se remitirá directamente al Consejo (': 'Ideiarik baduzu Erresuma hobetzeko, taberna-iradokizunik edo justa-proposamenik? Idatzi iezaguzu eta zuzenean Kontseiluari bidaliko zaio (',
        'Representante colaborador del barrio que cuenta con acceso libre al Reino y puede ejercer el voto del barrio al que ayuda o representa.': 'Laguntzen edo ordezkatzen duen auzoaren botoa eman dezakeen eta Erresumarako sarbide librea duen auzoaren ordezkari kolaboratzailea.',
        'Introduce tu teléfono registrado. Se enviará un aviso por correo al Consejo (afjbilbao@gmail.com) para asignarte y comunicarte un nuevo PIN.': 'Sartu zure erregistratutako telefonoa. Kontseiluari (afjbilbao@gmail.com) posta bidez abisua bidaliko zaio PIN berri bat esleitu eta komunikatzeko.',
        '💎 Consejeros del Lokitrono (605676002, 663366786) siempre tendrán título Consejero/a del Lokitrono, independientemente de la configuración.': '💎 LokiTronoko kontseilariek (605676002, 663366786) beti izango dute LokiTronoko kontseilari titulua, konfigurazioaren arabera izan gabe.',
        'El Oráculo analiza la clasificación y los juicios emitidos para redactar una crónica. Puedes usarla como base y editarla antes de publicarla.': 'Orakuluak sailkapena eta emandako irizpenak aztertzen ditu kronika bat idazteko. Oinarri gisa erabili eta editatu dezakezu argitaratu aurretik.',
        'El Oráculo analiza la tabla de clasificación actual y los juicios emitidos para redactar una crónica medieval única con el modelo de IA activo.': 'Orakuluak uneko sailkapen-taula eta emandako irizpenak aztertzen ditu, IA modelo aktiboarekin Erdi Aroko kronika bakar bat idazteko.',
        'Consulta el listado de participantes de la competición, la asistencia separada por evento y los votos detallados emitidos por cada participante.': 'Kontsultatu lehiaketaren parte-hartzaileen zerrenda, ekitaldiko asistentzia bereizia eta parte-hartzaile bakoitzak emandako boto zehatzak.',
        '«Por decreto del Consejo y las Leyes del Consejo, se convoca a todas las Casas Feudales a la Gran Ceremonia de cierre del Lokitrono Txapelketa.»': '«Kontseiluaren dekretuaz eta Kontseiluaren Legeez, Etxe Feudal guztiak LokiTrono Txapelketaren itxiera-zeremonia handira deitzen dira.»',
        'Herramientas avanzadas reservadas para el Maestro del Consejo: Inteligencia Feudal (Oráculo IA) y Promoción de Empresas y Tabernas colaboradoras.': 'Kontseiluaren Maisuarentzat gordetako tresna aurreratuak: Adimen Feudala (IA Orakulua) eta Lankide Enpresen eta Tabernen Sustapena.',
        '🔒 El Oráculo se conecta a Groq mediante el servidor seguro del Reino. No necesitas introducir ninguna clave: la clave queda protegida en el servidor.': '🔒 Orakulua Groq-era konektatzen da Erresumaren zerbitzari seguruaren bidez. Ez duzu gakorik sartu behar: gakoa zerbitzarian babestuta geratzen da.',
        'Nota: Los roles del Consejo (Administradores, Lokitronistas y ayudantes) gozan de fuero real y disponen de acceso libre a todas las dependencias del Reino.': 'Oharra: Kontseiluko rolek (Administratzaileak, Lokitronistak eta laguntzaileak) foru erreala dute eta Erresumaren menpeko guztietarako sarbide librea dute.',
        '. Si lo olvidas o no dispones de él, contacta con la organización del juego: un administrador puede regenerar tu clave al instante con un nuevo código seguro.': '. Ahazten baduzu edo ez baduzu, jarri harremanetan jokoaren antolakuntzarekin: administratzaile batek zure gakoa berehala birsor dezake kode seguru berri batekin.',
        'a medida que avanzan las votaciones. Incluye el desglose por barrio y por cada tipo de voto (categorías y subcategorías), con acceso a la capilaridad de cada voto individual.': 'bozketek aurrera egin ahala. Auzokako eta boto mota bakoitzeko (kategoriak eta azpikategoriak) banaketa barne, boto indibidual bakoitzaren kapilaritatea ere bai.',
        'Al emitir votos válidos en los eventos de los diferentes barrios, conquistarás los sellos feudales en tu Pasaporte Real. Al completar 5 sellos, desbloquearás automáticamente el': 'Auzo ezberdinetako ekitaldietan boto baliogarriak ematean, zigilu feudalak konkistatuko dituzu zure Errege Pasaportean. 5 zigilu osatzean, automatikoki irekiko duzu',
        'Cada voto emitido sella tu Pasaporte Real en los eventos de los barrios de Bilbao. Conquista sellos para desbloquear las dependencias del Reino y alcanzar el Pase VIP Dorado Oficial.': 'Emandako boto bakoitzak zure Errege Pasaportea zigilatzen du Bilboko auzoen ekitaldietan. Konkistatu zigiluak Erresumaren menpekoak irekitzeko eta VIP Urrezko Pase Ofiziala lortzeko.',
        'Configura la URL de tu Webhook receptor en Make.com para disparar el envío automático de mensajes de bienvenida por WhatsApp con el PIN de 6 dígitos y notificaciones a los administradores del Reino.': 'Konfiguratu zure Make.com-eko Webhook hartzailearen URLa, 6 digituko PINarekin WhatsApp bidezko ongietorri-mezuen bidalketa automatikoa eta Erresumako administratzaileentzako jakinarazpenak abiarazteko.',
        'Cada voto emitido sella el pasaporte del maestre en el evento correspondiente. Al finalizar la competición, descarga tu documento PDF con todos los sellos, al estilo medieval del Camino de Santiago.': 'Emandako boto bakoitzak maisuaren pasaportea zigilatzen du dagokion ekitaldian. Lehiaketa amaitzean, deskargatu zure PDF dokumentua zigilu guztiekin, Donejakue Bidearen Erdi Aroko estiloan.',
        'En la pantalla de inicio de sesión dispones del botón «🔑 ¿Olvidaste tu PIN?». Al pulsarlo tras indicar tu teléfono, se enviará una solicitud directa a los administradores para asignarte un nuevo PIN.': 'Saioa hasteko pantailan «🔑 PINa ahaztu duzu?» botoia duzu. Telefonoa adierazi ondoren sakatzean, eskaera zuzena bidaliko zaie administratzaileei PIN berri bat esleitzeko.',
        '🤖 Este sitio y su contenido se han creado con ayuda de herramientas de inteligencia artificial bajo supervisión humana. El «ORACÚLO" usa IA (Groq) para generar textos que pueden contener errores.': '🤖 Gune hau eta bere edukia adimen artifizialeko tresnen laguntzaz sortu dira, giza gainbegiratupean. «ORAKÚLO" IA (Groq) erabiltzen du akatsak izan ditzaketen testuak sortzeko.',
        ': cada Maestre puede emitir un único juicio por cada Casa/Barrio participante. Si intentas valorar un feudo que ya juzgaste, el sistema te avisará de que tu voto ya está sellado en los pergaminos del Consejo.': ': maisu bakoitzak irizpen bakarra eman dezake parte hartzen duen Etxe/Auzo bakoitzeko. Jada epaitu duzun feudoa baloratzen saiatzen bazara, sistemak abisatuko dizu zure botoa jada Kontseiluaren pergaminoetan zigilatuta dagoela.',
        'Para los Maestres (jugadores), varias estancias del Consejo permanecen cerradas hasta demostrar su compromiso y lealtad con los barrios de Bilbao. Se desbloquean de forma progresiva según el número de sellos acumulados:': 'Maisuentzat (jokalarientzat), Kontseiluko hainbat areto itxita egoten dira Bilboko auzoekin duten konpromisoa eta leialtasuna erakutsi arte. Pixkanaka irekitzen dira pilatutako zigiluen kopuruaren arabera:',
        'Crea y administra eventos oficiales o de prueba para los distintos barrios del reino, configurando la fecha y hora de inicio y de finalización del evento, el lugar, la descripción y las horas (y fecha de cierre) independientes de votación.': 'Sortu eta kudeatu erresumako auzo ezberdinetarako ekitaldi ofizialak edo probakoak, ekitaldiaren hasiera- eta amaiera-data eta -ordua, lekua, deskribapena eta bozketaren orduak (eta ixte-data) independenteak konfiguratuz.',
        'Sección privada del Trono Mayor: locales donde se celebran los eventos, con su cuenta atrás (fecha y hora propias), redes sociales y fotografía. Solo se promociona un local cuando la donación para el mantenimiento del portal está confirmada.': 'Tronu Nagusiaren atal pribatua: ekitaldiak egiten diren lokalak, beren atzerako kontaketa (data eta ordu propioak), sare sozialak eta argazkia. Lokal bat soilik sustatzen da atariaren mantentze-emana baieztatuta dagoenean.',
        'estás interactuando con un sistema de inteligencia artificial (Groq, a través del servidor seguro del Reino). Los textos generados son contenido automático, pueden contener errores y no constituyen asesoramiento profesional. No introduzcas datos personales sensibles.': 'adimen artifizialeko sistema batekin elkarreragiten ari zara (Groq, Erresumaren zerbitzari seguruaren bidez). Sortutako testuak eduki automatikoa dira, akatsak izan ditzakete eta ez dute aholkularitza profesionalik osatzen. Ez sartu datu pertsonal sentikorrik.',

        // --- Fragmentos de párrafos con etiquetas inline ---
        'superadmin': 'superadmina',
        'puede reabrirla.': 'berrireki dezake.',
        'tras guardar el evento.': 'ekitaldia gorde ondoren.',
        'Para acceder necesitas tu': 'Sartzeko behar duzu zure',
        '. Esta acción es irreversible.': '. Ekintza hau atzeraezina da.',
        'Al finalizar, la competición queda': 'Amaitzean, lehiaketa geratzen da',
        '(crónicas, recetas y entrevistas) y la': '(kronikak, errezetak eta elkarrizketak) eta',
        '). Durante ese horario verás la etiqueta': '). Ordu-tarte horretan etiketa ikusiko duzu',
        '(el juego del botxo en versión digital),': '(botxoko jokoa bertsio digitalean),',
        '(la banda sonora oficial de la app) y la': '(apparen soinu-banda ofiziala) eta',
        'votos, eventos, códigos diarios y barrios': 'botoak, ekitaldiak, eguneroko kodeak eta auzoak',
        'emites un voto válido en un evento oficial': 'boto baliogarria ematen duzu ekitaldi ofizialean',
        '(Ecos del Diskotrono y Danza de Dragones).': '(Diskotronoren Oihartzunak eta Dragoien Dantza).',
        '(el Tetris medieval de las Casas Feudales).': '(Etxe Feudalen Tetris medievala).',
        '— QR aparecerá aquí al pulsar «Generar QR» —': '— QRa hemen agertuko da «Sortu QRa» sakatzean —',
        'Cada vez que asistes a una jornada barrial y': 'Auzo-jardunaldi batera joaten zaren bakoitzean eta',
        '📈 Panel de gestión completo disponible en el': '📈 Kudeaketa-panel osoa hemen eskuragarri:',
        'en tu Pasaporte o por distinción del Consejo.': 'zure Pasaportean edo Kontseiluaren aitorpenagatik.',
        'Ocio×0,50 + Accesibilidad×0,20 + Ambiente×0,30': 'Aisia×0,50 + Irisgarritasuna×0,20 + Giroa×0,30',
        'Devuelve el juego a su estado inicial: elimina': 'Jokoa hasierako egoerara itzultzen du: ezabatzen ditu',
        '. Marca las casillas que te interesen y pulsa «': '. Markatu interesatzen zaizkizun laukiak eta sakatu «',
        'no puede votar en el evento de su propio barrio': 'ezin du bere auzoko ekitaldian bozkatu',
        '(Botxitrono, Trivial del Botxo y BotxoTetrix), el': '(Botxitrono, Botxoko Triviala eta BotxoTetrix),',
        'agrupa contenidos adicionales divididos en submenús:': 'eduki osagarriak azpimenuetan banatuta biltzen ditu:',
        'solo puedes votar mientras la votación del evento esté': 'ekitaldiaren bozketa',
        'activada': 'aktibatuta dagoen bitartean soilik',
        'ℹ️ Al expirar el tiempo de cierre o alcanzarse el último minuto (': 'ℹ️ Ixte-denbora amaitzean edo azken minutua iristean (',
        ': nadie podrá modificar eventos, votos, barrios ni usuarios. Solo un': ': inork ezingo ditu ekitaldiak, botoak, auzoak edo erabiltzaileak aldatu. Soilik',
        '. Permite asociar pintxos con sus imágenes a los locales donde se celebran las justas.': '. Justak egiten diren lokaletan pintxoak beren irudiekin lotzea ahalbidetzen du.',
        '» para preparar los enfrentamientos. Puedes combinar varias ciudades. Los mapas se cargan a demanda.': '» prestatzeko. Hiri batzuk konbina ditzakezu. Mapak eskariaren arabera kargatzen dira.',
        ', que te confiere acceso preferente a la Gran Gala Final y te permite imprimir tu credencial medieval.': ', Azken Gala Handirako sarbide hobetsia ematen dizuna eta zure egiaztagiri medievala inprimatzeko aukera ematen dizuna.',
        'en tu Pasaporte Real para ese barrio. Cada barrio o evento distinto suma un sello nuevo a tu colección.': 'zure Errege Pasaportean auzo horretarako. Auzo edo ekitaldi bakoitzak zigilu berri bat gehitzen dio zure bildumari.',
        'Representantes oficiales del Lokitrono por cada reino barrial, agrupados por barrio (Lokitronistas y Ayudantes de Barrio). En este Consejo figuran también los': 'LokiTronoko ordezkari ofizialak auzo-erresuma bakoitzeko, auzoka bilduta (Lokitronistak eta Auzoko Laguntzaileak). Kontseilu honetan hauek ere badaude:',
        '600123456, Maestre Jon, jugador, Casco Viejo, jon@feudo.es': '600123456, Maisua Jon, jokalaria, Alde Zaharra, jon@feudo.es',
        '(excepto Forastero), y borra todas las cuentas salvo las de': '(Kanpotarra izan ezik), eta kontu guztiak ezabatzen ditu honako hauek izan ezik',
        '«Cinco barrios, las más nobles tabernas de la Villa y un sólo Trono, cata, juzga y encumbra a tu barrio como Campeón Supremo»': '«Bost auzo, Hiribilduko tabernarik nobleenak eta Trono bakarra; dastatu, epaitu eta goratu zure auzoa Txapeldun Goren gisa»',
        '🛡️ Jainvs – La bella y más audaz Dama del Botxo.': '🛡️ Jainvs – Botxoko damarik ederrena eta ausartena.',
        '🗺️ Los 40 Barrios del Mapa y su Descripción:': '🗺️ Mapako 40 Auzoak eta haien Deskribapena:',
        '⏸️ Pausar Himno Lokitrono': '⏸️ Pausatu LokiTrono ereserkia',
        '⏸️ Pausar Canción del Juego': '⏸️ Pausatu Jokoaren abestia',
        '⏸️ Pausar LokiTrono TX': '⏸️ Pausatu LokiTrono TX',
        '💾 Copia de Seguridad': '💾 Segurtasun-kopia',
        '🗺️ Incluir catálogo geográfico completo (ciudades, barrios y códigos postales)': '🗺️ Katalogo geografiko osoa sartu (hiriak, auzoak eta posta-kodeak)',
        '💾 Generar Copia Completa': '💾 Sortu Kopia Osoa',
        '⬇️ Descargar copia en dispositivo (.json)': '⬇️ Deskargatu kopia gailuan (.json)',
        '📂 Restaurar desde Backup': '📂 Berreskuratu Babeskopiatik'
    };

    const normalizar = (texto) => String(texto == null ? '' : texto).replace(/\s+/g, ' ').trim();
    const espacios = (texto) => {
        const ini = (texto.match(/^\s*/) || [''])[0];
        const fin = (texto.match(/\s*$/) || [''])[0];
        return { ini, fin };
    };

    // Claves del diccionario ya normalizadas para búsquedas rápidas.
    const CLAVES = new Map();
    Object.keys(DICCIONARIO_EU).forEach((clave) => {
        CLAVES.set(normalizar(clave), DICCIONARIO_EU[clave]);
    });

    let idiomaActual = 'es';
    try {
        const guardado = localStorage.getItem(STORAGE_KEY);
        if (IDIOMAS.includes(guardado)) idiomaActual = guardado;
    } catch (_) { /* almacenamiento no disponible */ }

    const ORIGINAL_TEXTO = new WeakMap();
    const ORIGINAL_ATRIBUTO = new WeakMap();
    const ATRIBUTOS = ['placeholder', 'title', 'aria-label', 'alt'];

    function ignorarNodo(nodo) {
        let el = nodo.nodeType === 1 ? nodo : nodo.parentElement;
        while (el) {
            if (el.hasAttribute && (el.hasAttribute('data-i18n-ignore') ||
                el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.tagName === 'NOSCRIPT')) {
                return true;
            }
            el = el.parentElement;
        }
        return false;
    }

    function traducirTexto(nodo) {
        if (!nodo || nodo.nodeType !== 3 || ignorarNodo(nodo)) return;
        const original = ORIGINAL_TEXTO.has(nodo) ? ORIGINAL_TEXTO.get(nodo) : nodo.nodeValue;
        const traduccion = CLAVES.get(normalizar(original));
        if (!traduccion) return;
        ORIGINAL_TEXTO.set(nodo, original);
        const { ini, fin } = espacios(original);
        nodo.nodeValue = ini + traduccion + fin;
    }

    function restaurarTexto(nodo) {
        if (!nodo || nodo.nodeType !== 3) return;
        if (ORIGINAL_TEXTO.has(nodo)) nodo.nodeValue = ORIGINAL_TEXTO.get(nodo);
    }

    function traducirAtributos(el) {
        if (!el || el.nodeType !== 1 || ignorarNodo(el)) return;
        ATRIBUTOS.forEach((attr) => {
            if (!el.hasAttribute(attr)) return;
            const actual = el.getAttribute(attr);
            let mapa = ORIGINAL_ATRIBUTO.get(el);
            if (!mapa) { mapa = {}; ORIGINAL_ATRIBUTO.set(el, mapa); }
            if (!(attr in mapa)) mapa[attr] = actual;
            const traduccion = CLAVES.get(normalizar(mapa[attr]));
            if (traduccion && el.getAttribute(attr) !== traduccion) el.setAttribute(attr, traduccion);
        });
        if (el.tagName === 'INPUT' && /^(submit|button)$/i.test(el.type || '')) {
            const actual = el.value;
            let mapa = ORIGINAL_ATRIBUTO.get(el);
            if (!mapa) { mapa = {}; ORIGINAL_ATRIBUTO.set(el, mapa); }
            if (!('value' in mapa)) mapa.value = actual;
            const traduccion = CLAVES.get(normalizar(mapa.value));
            if (traduccion && el.value !== traduccion) el.value = traduccion;
        }
    }

    function restaurarAtributos(el) {
        if (!el || el.nodeType !== 1) return;
        const mapa = ORIGINAL_ATRIBUTO.get(el);
        if (!mapa) return;
        Object.keys(mapa).forEach((attr) => {
            if (attr === 'value') el.value = mapa[attr];
            else el.setAttribute(attr, mapa[attr]);
        });
    }

    function recorrer(raiz, fnTexto, fnAtributo) {
        if (!raiz) return;
        if (raiz.nodeType === 3) { fnTexto(raiz); return; }
        if (raiz.nodeType !== 1 && raiz.nodeType !== 9 && raiz.nodeType !== 11) return;
        if (raiz.nodeType === 1) fnAtributo(raiz);
        const walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null);
        let nodo = walker.nextNode();
        while (nodo) { fnTexto(nodo); nodo = walker.nextNode(); }
        if (raiz.querySelectorAll) {
            raiz.querySelectorAll('*').forEach(fnAtributo);
        }
    }

    function aplicarIdioma() {
        const esEu = idiomaActual === 'eu';
        recorrer(document.body, esEu ? traducirTexto : restaurarTexto,
            esEu ? traducirAtributos : restaurarAtributos);
        actualizarTitulo(esEu);
    }

    let TITULO_ORIGINAL = null;
    function actualizarTitulo(esEu) {
        if (TITULO_ORIGINAL === null) TITULO_ORIGINAL = document.title;
        document.title = esEu ? (CLAVES.get(normalizar(TITULO_ORIGINAL)) || TITULO_ORIGINAL) : TITULO_ORIGINAL;
    }

    function actualizarControl() {
        const select = document.getElementById('selector-idioma');
        if (select && select.value !== idiomaActual) select.value = idiomaActual;
        document.documentElement.setAttribute('lang', idiomaActual);
    }

    function sincronizarIframes() {
        if (typeof document.querySelectorAll !== 'function') return;
        document.querySelectorAll('#botxitrono-iframe, #trivial-iframe, #botxotetrix-iframe').forEach((iframe) => {
            try {
                if (iframe.contentWindow && iframe.src && iframe.src !== 'about:blank') {
                    iframe.contentWindow.postMessage({ type: 'lokitrono-idioma', idioma: idiomaActual }, window.location.origin);
                }
            } catch (_) { /* ignore */ }
        });
    }

    function setIdioma(lang, opciones = {}) {
        idiomaActual = IDIOMAS.includes(lang) ? lang : 'es';
        try { localStorage.setItem(STORAGE_KEY, idiomaActual); } catch (_) { /* ignore */ }
        actualizarControl();
        aplicarIdioma();
        if (!opciones.desdeIframe) sincronizarIframes();
        try {
            window.dispatchEvent(new CustomEvent('idioma-cambiado', { detail: { idioma: idiomaActual } }));
        } catch (_) { /* ignore */ }
    }

    function t(texto) {
        if (idiomaActual !== 'eu') return texto;
        return CLAVES.get(normalizar(texto)) || texto;
    }

    // Lista de frases en castellano visibles que aún no tienen traducción.
    function faltantes() {
        const vistos = new Set();
        const lista = [];
        recorrer(document.body, (nodo) => {
            if (ignorarNodo(nodo)) return;
            const texto = normalizar(ORIGINAL_TEXTO.has(nodo) ? ORIGINAL_TEXTO.get(nodo) : nodo.nodeValue);
            if (!texto || texto.length < 3) return;
            if (!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(texto)) return;
            if (CLAVES.has(texto) || vistos.has(texto)) return;
            vistos.add(texto);
            lista.push(texto);
        }, () => {});
        return lista;
    }

    // Traduce en caliente el contenido dinámico que se vaya insertando.
    const observador = new MutationObserver((mutaciones) => {
        if (idiomaActual !== 'eu') return;
        mutaciones.forEach((mutacion) => {
            if (mutacion.type === 'childList') {
                mutacion.addedNodes.forEach((nodo) => {
                    if (nodo.nodeType === 3) traducirTexto(nodo);
                    else if (nodo.nodeType === 1) recorrer(nodo, traducirTexto, traducirAtributos);
                });
            } else if (mutacion.type === 'attributes' && mutacion.target) {
                traducirAtributos(mutacion.target);
            }
        });
    });

    function iniciar() {
        actualizarControl();
        if (idiomaActual === 'eu') aplicarIdioma();
        observador.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ATRIBUTOS
        });
        const select = document.getElementById('selector-idioma');
        if (select && !select.dataset.i18nBound) {
            select.dataset.i18nBound = '1';
            const manejarCambio = () => {
                if (select.value !== idiomaActual) setIdioma(select.value);
            };
            select.addEventListener('change', manejarCambio);
            select.addEventListener('input', manejarCambio);
        }
        window.addEventListener('storage', (ev) => {
            if (ev.key === STORAGE_KEY && IDIOMAS.includes(ev.newValue) && ev.newValue !== idiomaActual) {
                setIdioma(ev.newValue, { desdeIframe: true });
            }
        });
        window.addEventListener('message', (ev) => {
            if (ev.origin !== window.location.origin) return;
            if (ev.data && ev.data.type === 'lokitrono-idioma' && IDIOMAS.includes(ev.data.idioma) && ev.data.idioma !== idiomaActual) {
                setIdioma(ev.data.idioma, { desdeIframe: true });
            }
        });
    }

    window.IdiomaLokitrono = {
        getIdioma: () => idiomaActual,
        setIdioma,
        aplicar: aplicarIdioma,
        t,
        faltantes,
        idiomas: IDIOMAS.slice()
    };
    window.t = t;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciar);
    } else {
        iniciar();
    }
})();

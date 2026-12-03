/*
 * Selector de idioma de Botxitrono (castellano / euskera).
 * Traduce por frase exacta los textos visibles del DOM. Las frases sin
 * traducción se muestran en castellano.
 */
(function () {
    'use strict';

    const STORAGE_KEY = 'lokitrono_idioma';
    const IDIOMAS = ['es', 'eu'];

    const DICCIONARIO_EU = {
        'Botxitrono · El Botxo Medieval': 'Botxitrono · Botxo Erdi Arokoa',
        'NIVEL': 'MAILA',
        'MONEDAS': 'TXANPONAK',
        'PUNTOS': 'PUNTUAK',
        'NIVEL 1': '1. MAILA',
        'Donde despiertan las leyendas': 'Non esnatzen diren kondairak',
        'DISPARAR': 'TIROTU',
        'GOLPE': 'KOLPEA',
        'SALTAR': 'JAUZI',
        'Elige tu aventurera/o': 'Aukeratu zure abenturazalea',
        '¿Quién eres?': 'Nor zara?',
        'Cada héroe tiene su propia historia en el Botxo.': 'Heroi bakoitzak bere istorioa du Botxon.',
        'Heroína del Botxo': 'Botxoko heroina',
        'Héroe del Nervión': 'Nervioiko heroia',
        'Guerrera/o legendaria/o': 'Gerrako kondairazko pertsonaia',
        '← Volver al menú': '← Itzuli menuera',
        'LokiTrono de Barrios presenta': 'LokiTrono de Barrios aurkezten du',
        'Elige tu héroe y cruza los 40 barrios de Bilbao. Corre, lucha, compra pintxos en la DENDA y alcanza el castillo.': 'Aukeratu zure heroia eta zeharkatu Bilboko 40 auzoak. Korrika egin, borrokatu, erosi pintxoak DENDA-n eta iritsi gaztelura.',
        'RÉCORD': 'ERRECORRA',
        '¡A LAS ARMAS!': 'ARMAK HARTU!',
        '🏆 Tabla de Puntuaciones': '🏆 Puntuazio-taula',
        '🗺️ Mapa de Bilbao (40 Barrios)': '🗺️ Bilboko mapa (40 auzo)',
        'Cómo jugar': 'Nola jokatu',
        '📜 Ver créditos': '📜 Ikusi kredituak',
        '🏰 Volver a LokiTrono': '🏰 Itzuli LokiTronora',
        '🔊 Sonido': '🔊 Soinua',
        '✨ Animación': '✨ Animazioa',
        'Manual de la heroína': 'Heroinaren eskuliburua',
        'Muévete': 'Mugitu',
        'Salta': 'Jauzi egin',
        'Ataca': 'Eraso',
        'Dispara': 'Tiro egin',
        'monedas': 'txanpon',
        'castillo': 'gaztelu',
        '3 corazones': '3 bihotz',
        'Entendido': 'Ulertuta',
        'La aventura espera': 'Abenturak itxaroten du',
        'En pausa': 'Pausatuta',
        'Nivel': 'Maila',
        'Monedas': 'Txanponak',
        'Puntos': 'Puntuak',
        'Seguir adelante': 'Jarraitu aurrera',
        'Arco': 'Arkua',
        'Volver al menú': 'Itzuli menuera',
        '🏰 Salir a LokiTrono': '🏰 Irten LokiTronora',
        'Fin de la aventura': 'Abenturaren amaiera',
        'Has caído': 'Erori zara',
        '¡Nuevo récord!': 'Errekor berria!',
        'Récord': 'Errekorra',
        'Reino': 'Erresuma',
        'Registra tu hazaña en el Trono:': 'Erregistratu zure balentria Tronuan:',
        'Guardar 📜': 'Gorde 📜',
        'Empezar desde Nivel 1': 'Hasi 1. mailatik',
        'Nivel superado': 'Maila gainditua',
        '¡Castillo conquistado!': 'Gaztelua konkistatu da!',
        'Bonus': 'Bonusa',
        'Siguiente nivel': 'Hurrengo maila',
        'Abandonar y volver al menú': 'Utzi eta itzuli menuera',
        'Descanso del camino': 'Bideko atsedena',
        'Pintxos, pociones y equipo para seguir el camino.': 'Pintxoak, edabeak eta ekipoa bidea jarraitzeko.',
        'Seguir el camino': 'Jarraitu bidea',
        'Recorrido del Botxo': 'Botxoko ibilbidea',
        '🗺️ Bilbao Medieval — Los 40 Barrios': '🗺️ Bilbo Erdi Arokoa — 40 auzoak',
        '🟢 Conquistado': '🟢 Konkistatuta',
        '📍 Barrio Actual': '📍 Uneko auzoa',
        '🔒 Por Conquistar': '🔒 Konkistatzeko',
        '¡A la aventura!': 'Abenturara!',
        'Salón de la Fama': 'Famaren aretoa',
        '🏆 Puntuaciones del Botxo': '🏆 Botxoko puntuazioak',
        '● EN VIVO': '● ZUZENEAN',
        'Las hazañas legendarias registradas a lo largo de los 40 barrios de Bilbao.': 'Bilboko 40 auzoetan zehar erregistratutako balentria kondairazkoak.',
        'Héroe / Aventurero': 'Heroia / Abenturazalea',
        '🔄 Actualizar': '🔄 Eguneratu',
        'Volver al Menú': 'Itzuli menuera',
        'Créditos de la Aventura': 'Abenturaren kredituak',
        'Creadores y Diseñadores:': 'Sortzaileak eta diseinatzaileak:',
        'Heroína:': 'Heroina:',
        'Mundo:': 'Mundua:',
        'Música y Efectos:': 'Musika eta efektuak:',
        'Agradecimientos:': 'Eskerrak:',
        'JavaScript necesario': 'JavaScript beharrezkoa',
        'Aritza necesita JavaScript para funcionar.': 'Aritzak JavaScript behar du funtzionatzeko.',
        'Menú': 'Menua'
    };

    const normalizar = (t) => String(t == null ? '' : t).replace(/\s+/g, ' ').trim();
    const espacios = (t) => ({
        ini: (t.match(/^\s*/) || [''])[0],
        fin: (t.match(/\s*$/) || [''])[0]
    });
    const CLAVES = new Map();
    Object.keys(DICCIONARIO_EU).forEach((k) => CLAVES.set(normalizar(k), DICCIONARIO_EU[k]));

    let idiomaActual = 'es';
    try {
        const guardado = localStorage.getItem(STORAGE_KEY);
        if (IDIOMAS.includes(guardado)) idiomaActual = guardado;
    } catch (_) { /* ignore */ }

    const ORIGINAL = new WeakMap();
    const ATRIBUTOS = ['placeholder', 'title', 'aria-label', 'alt'];

    function ignorar(nodo) {
        let el = nodo.nodeType === 1 ? nodo : nodo.parentElement;
        while (el) {
            if (el.hasAttribute && (el.hasAttribute('data-i18n-ignore') ||
                el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.tagName === 'NOSCRIPT')) return true;
            el = el.parentElement;
        }
        return false;
    }

    function traducirTexto(nodo) {
        if (!nodo || nodo.nodeType !== 3 || ignorar(nodo)) return;
        const original = ORIGINAL.has(nodo) ? ORIGINAL.get(nodo) : nodo.nodeValue;
        const tr = CLAVES.get(normalizar(original));
        if (!tr) return;
        ORIGINAL.set(nodo, original);
        const { ini, fin } = espacios(original);
        nodo.nodeValue = ini + tr + fin;
    }

    function restaurarTexto(nodo) {
        if (nodo && nodo.nodeType === 3 && ORIGINAL.has(nodo)) nodo.nodeValue = ORIGINAL.get(nodo);
    }

    function traducirAtributos(el) {
        if (!el || el.nodeType !== 1 || ignorar(el)) return;
        ATRIBUTOS.forEach((attr) => {
            if (!el.hasAttribute(attr)) return;
            let mapa = ORIGINAL.get(el);
            if (!mapa) { mapa = {}; ORIGINAL.set(el, mapa); }
            if (!(attr in mapa)) mapa[attr] = el.getAttribute(attr);
            const tr = CLAVES.get(normalizar(mapa[attr]));
            if (tr && el.getAttribute(attr) !== tr) el.setAttribute(attr, tr);
        });
    }

    function restaurarAtributos(el) {
        if (!el || el.nodeType !== 1) return;
        const mapa = ORIGINAL.get(el);
        if (!mapa) return;
        Object.keys(mapa).forEach((attr) => el.setAttribute(attr, mapa[attr]));
    }

    function recorrer(raiz, fnTexto, fnAtributo) {
        if (!raiz) return;
        if (raiz.nodeType === 3) { fnTexto(raiz); return; }
        if (raiz.nodeType !== 1 && raiz.nodeType !== 9 && raiz.nodeType !== 11) return;
        if (raiz.nodeType === 1) fnAtributo(raiz);
        const walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null);
        let n = walker.nextNode();
        while (n) { fnTexto(n); n = walker.nextNode(); }
        if (raiz.querySelectorAll) raiz.querySelectorAll('*').forEach(fnAtributo);
    }

    function actualizarControl() {
        const select = document.getElementById('selector-idioma');
        if (select && select.value !== idiomaActual) select.value = idiomaActual;
        document.documentElement.setAttribute('lang', idiomaActual);
    }

    function aplicar() {
        const eu = idiomaActual === 'eu';
        recorrer(document.body, eu ? traducirTexto : restaurarTexto, eu ? traducirAtributos : restaurarAtributos);
    }

    function setIdioma(lang, opciones = {}) {
        idiomaActual = IDIOMAS.includes(lang) ? lang : 'es';
        try { localStorage.setItem(STORAGE_KEY, idiomaActual); } catch (_) { /* ignore */ }
        actualizarControl();
        aplicar();
        if (!opciones.desdePadre && window.parent && window.parent !== window) {
            try { window.parent.postMessage({ type: 'lokitrono-idioma', idioma: idiomaActual }, window.location.origin); } catch (_) {}
        }
    }

    const observador = new MutationObserver((mutaciones) => {
        if (idiomaActual !== 'eu') return;
        mutaciones.forEach((m) => {
            if (m.type === 'childList') {
                m.addedNodes.forEach((n) => {
                    if (n.nodeType === 3) traducirTexto(n);
                    else if (n.nodeType === 1) recorrer(n, traducirTexto, traducirAtributos);
                });
            } else if (m.type === 'attributes' && m.target) {
                traducirAtributos(m.target);
            }
        });
    });

    function iniciar() {
        actualizarControl();
        if (idiomaActual === 'eu') aplicar();
        observador.observe(document.body, {
            childList: true, subtree: true, attributes: true, attributeFilter: ATRIBUTOS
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
                setIdioma(ev.newValue, { desdePadre: true });
            }
        });
        window.addEventListener('message', (ev) => {
            if (ev.origin !== window.location.origin) return;
            if (ev.data && ev.data.type === 'lokitrono-idioma' && IDIOMAS.includes(ev.data.idioma) && ev.data.idioma !== idiomaActual) {
                setIdioma(ev.data.idioma, { desdePadre: true });
            }
        });
    }

    window.IdiomaLokitrono = {
        getIdioma: () => idiomaActual,
        setIdioma,
        aplicar,
        idiomas: IDIOMAS.slice()
    };
    window.t = (texto) => (idiomaActual === 'eu' ? (CLAVES.get(normalizar(texto)) || texto) : texto);

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();
})();

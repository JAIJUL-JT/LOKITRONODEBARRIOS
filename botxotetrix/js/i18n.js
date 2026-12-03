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
        'BotxoTetrix · El Tetris del Botxo': 'BotxoTetrix · Botxoko Tetrisa',
        'NIVEL': 'MAILA',
        'LÍNEAS': 'LERROAK',
        'PUNTOS': 'PUNTUAK',
        'SIGUIENTE': 'HURRENGOA',
        'CASA': 'ETXEA',
        'NIVEL 1': '1. MAILA',
        'El Reino se alza sobre el Nervión': 'Erresuma Nervión gainean altxatzen da',
        'ROTAR': 'BIRATU',
        'BAJAR': 'JAITSI',
        'LokiTrono de Barrios presenta': 'LokiTrono de Barrios aurkezten du',
        'Apila las murallas de las Casas Feudales, completa líneas y conquista los escenarios de Bilbao nivel a nivel.': 'Pilatu Etxe Feudalen harresiak, osatu lerroak eta konkistatu Bilboko eszenatokiak mailaz maila.',
        'RÉCORD': 'ERRECORRA',
        '¡A LA MURALLA!': 'HARRESIRA!',
        '🏆 Tabla de Puntuaciones': '🏆 Puntuazio-taula',
        'Cómo jugar': 'Nola jokatu',
        '🔊 Sonido': '🔊 Soinua',
        '🏰 Volver a LokiTrono': '🏰 Itzuli LokiTronora',
        'Manual del Maestre de Murallas': 'Harresien Maisuaren eskuliburua',
        'Mueve': 'Mugitu',
        'Rota': 'Biratu',
        'Ctrl Izquierdo': 'Ezker Ctrl',
        'Baja': 'Jaitsi',
        'Caída (drop)': 'Erorketa (drop)',
        'Barra Espaciadora': 'Zuriune-barra',
        'Líneas completas': 'Lerro osoak',
        '10 líneas': '10 lerro',
        'Cada pieza tiene textura de material arcade (ladrillos, madera, hierro, cantería, forja…).': 'Pieza bakoitzak arcade materialeko testura du (adreiluak, egurra, burdina, harlandua, forja…).',
        'Pausa': 'Pausa',
        '← Volver': '← Itzuli',
        'El Consejo aguarda': 'Kontseiluak itxaroten du',
        'Continuar': 'Jarraitu',
        'Abandonar partida': 'Utzi partida',
        'Las murallas han caído': 'Harresiak erori dira',
        'Fin de la Partida': 'Partidaren amaiera',
        'NOMBRE DEL MAESTRE': 'MAISUAREN IZENA',
        '🏆 Guardar en el Códice': '🏆 Gorde Kodexan',
        'Otra muralla': 'Beste harresi bat',
        'Menú': 'Menua',
        '🏆 Códice de Puntuaciones': '🏆 Puntuazioen Kodexa',
        '● EN VIVO': '● ZUZENEAN',
        'Maestre': 'Maisua',
        'Puntos': 'Puntuak',
        'Líneas': 'Lerroak',
        'Nivel': 'Maila',
        '🔄 Actualizar': '🔄 Eguneratu',
        'Volver al Menú': 'Itzuli menuera'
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

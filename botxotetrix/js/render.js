// render.js — Dibujo Canvas de BotxoTetrix: tablero, piezas y escenas de Bilbao.
import { BOARD_HEIGHT, BOARD_WIDTH, CASAS, getCells, ghostY, nivelInfo } from './core.js';

const CELL = 32;

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  let dpr = 1;
  let W = 0;
  let H = 0;
  let boardPx = { x: 0, y: 0, w: 0, h: 0, cell: CELL };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth || window.innerWidth;
    H = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const touchH = H < 700 ? 170 : 150;
    const topH = 64;
    const sideW = W > 720 ? 130 : 0;
    const maxCell = Math.floor(Math.min(
      (H - topH - touchH) / BOARD_HEIGHT,
      (W - sideW - 24) / BOARD_WIDTH,
      40
    ));
    const cell = Math.max(14, maxCell);
    const w = cell * BOARD_WIDTH;
    const h = cell * BOARD_HEIGHT;
    const x = Math.round((W - sideW - w) / 2);
    const y = Math.round(topH + (H - topH - touchH - h) / 2);
    boardPx = { x, y, w, h, cell };
  }

  function drawScene(level) {
    const info = nivelInfo(level);
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#0a1020');
    grad.addColorStop(0.55, '#141018');
    grad.addColorStop(1, '#050506');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Estrellas / brumas
    ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
    for (let i = 0; i < 40; i++) {
      const sx = ((i * 97) % 100) / 100 * W;
      const sy = ((i * 53) % 100) / 100 * (H * 0.55);
      const r = (i % 3) * 0.6 + 0.4;
      ctx.fillRect(sx, sy, r, r);
    }

    drawLandmark(info.escena, H);
  }

  function drawLandmark(escena, h) {
    const baseY = h * 0.78;
    ctx.save();
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
    ctx.fillStyle = 'rgba(20, 18, 24, 0.9)';
    ctx.lineWidth = 3;

    switch (escena) {
      case 'salve': {
        // Arco del Puente de La Salve + torre.
        ctx.beginPath();
        ctx.moveTo(W * 0.1, baseY);
        ctx.quadraticCurveTo(W * 0.5, baseY - h * 0.28, W * 0.9, baseY);
        ctx.stroke();
        ctx.fillRect(W * 0.46, baseY - h * 0.42, W * 0.08, h * 0.42);
        ctx.strokeRect(W * 0.46, baseY - h * 0.42, W * 0.08, h * 0.42);
        break;
      }
      case 'guggenheim': {
        // Bloques ondulados estilo titanio.
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const x0 = W * (0.15 + i * 0.14);
          ctx.moveTo(x0, baseY);
          ctx.bezierCurveTo(x0 + 20, baseY - 90, x0 + 50, baseY - 30, x0 + 70, baseY - 100);
          ctx.lineTo(x0 + 70, baseY);
        }
        ctx.stroke();
        ctx.fillRect(W * 0.2, baseY - 70, W * 0.55, 70);
        break;
      }
      case 'casco': {
        // Filas de casas apretadas con tejados a dos aguas.
        for (let i = 0; i < 8; i++) {
          const bw = W * 0.09;
          const bx = W * 0.08 + i * (bw + 6);
          const bh = 70 + (i % 3) * 25;
          ctx.fillRect(bx, baseY - bh, bw, bh);
          ctx.beginPath();
          ctx.moveTo(bx - 4, baseY - bh);
          ctx.lineTo(bx + bw / 2, baseY - bh - 28);
          ctx.lineTo(bx + bw + 4, baseY - bh);
          ctx.closePath();
          ctx.stroke();
        }
        break;
      }
      case 'artxanda': {
        // Colinas + cruz/antena.
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        ctx.quadraticCurveTo(W * 0.3, baseY - 140, W * 0.55, baseY - 60);
        ctx.quadraticCurveTo(W * 0.8, baseY - 160, W, baseY - 40);
        ctx.lineTo(W, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      }
      case 'ria': {
        // Arco del Zubizuri + ondas.
        ctx.beginPath();
        ctx.moveTo(W * 0.2, baseY);
        ctx.quadraticCurveTo(W * 0.5, baseY - 80, W * 0.8, baseY);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const y = baseY + 20 + i * 16;
          ctx.moveTo(0, y);
          for (let x = 0; x <= W; x += 40) {
            ctx.quadraticCurveTo(x + 20, y + (i % 2 ? 8 : -8), x + 40, y);
          }
        }
        ctx.strokeStyle = 'rgba(41, 128, 185, 0.45)';
        ctx.stroke();
        break;
      }
      case 'azkuna': {
        // Columnas / patios.
        for (let i = 0; i < 6; i++) {
          const cx = W * (0.15 + i * 0.14);
          ctx.fillRect(cx, baseY - 130, 22, 130);
          ctx.strokeRect(cx, baseY - 130, 22, 130);
        }
        ctx.fillRect(W * 0.12, baseY - 150, W * 0.76, 24);
        break;
      }
      case 'catedral': {
        // Torres gemelas.
        ctx.fillRect(W * 0.35, baseY - 150, 50, 150);
        ctx.fillRect(W * 0.55, baseY - 150, 50, 150);
        ctx.strokeRect(W * 0.35, baseY - 150, 50, 150);
        ctx.strokeRect(W * 0.55, baseY - 150, 50, 150);
        ctx.beginPath();
        ctx.moveTo(W * 0.35, baseY - 150);
        ctx.lineTo(W * 0.4, baseY - 190);
        ctx.lineTo(W * 0.45, baseY - 150);
        ctx.moveTo(W * 0.55, baseY - 150);
        ctx.lineTo(W * 0.6, baseY - 190);
        ctx.lineTo(W * 0.65, baseY - 150);
        ctx.stroke();
        break;
      }
      case 'torre': {
        // Torre Iberdrola.
        ctx.beginPath();
        ctx.moveTo(W * 0.42, baseY);
        ctx.lineTo(W * 0.46, baseY - 220);
        ctx.lineTo(W * 0.54, baseY - 220);
        ctx.lineTo(W * 0.58, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      }
      case 'caramelo': {
        // Monte.
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        ctx.lineTo(W * 0.35, baseY - 160);
        ctx.lineTo(W * 0.5, baseY - 90);
        ctx.lineTo(W * 0.7, baseY - 180);
        ctx.lineTo(W, baseY - 40);
        ctx.lineTo(W, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      }
      default: {
        // Murallas del Reino.
        ctx.fillRect(W * 0.05, baseY - 90, W * 0.9, 90);
        for (let i = 0; i < 12; i++) {
          ctx.fillRect(W * 0.05 + i * (W * 0.075), baseY - 118, W * 0.04, 30);
        }
        ctx.strokeRect(W * 0.05, baseY - 90, W * 0.9, 90);
        break;
      }
    }
    ctx.restore();
  }

  function drawBoardFrame() {
    const { x, y, w, h, cell } = boardPx;
    ctx.save();
    // Fondo del tablero
    ctx.fillStyle = 'rgba(5, 5, 6, 0.72)';
    ctx.fillRect(x, y, w, h);
    // Rejilla
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.12)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= BOARD_WIDTH; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * cell, y);
      ctx.lineTo(x + i * cell, y + h);
      ctx.stroke();
    }
    for (let j = 0; j <= BOARD_HEIGHT; j++) {
      ctx.beginPath();
      ctx.moveTo(x, y + j * cell);
      ctx.lineTo(x + w, y + j * cell);
      ctx.stroke();
    }
    // Marco dorado
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3;
    ctx.strokeRect(x - 2, y - 2, w + 4, h + 4);
    ctx.restore();
  }

  function drawCell(cx, cy, color, cell, opts = {}) {
    const targetCtx = opts.ctx || ctx;
    const px = Math.round(cx);
    const py = Math.round(cy);
    const type = opts.type || 'T';

    targetCtx.save();

    // 1. Fondo base de la pieza
    targetCtx.fillStyle = color;
    targetCtx.fillRect(px, py, cell, cell);

    // 2. Bisel 3D estilo Atari Tetris 1988 (luz superior/izquierda, sombra inferior/derecha)
    const b = Math.max(2, Math.floor(cell * 0.12));

    // Luz superior e izquierda
    targetCtx.fillStyle = 'rgba(255, 255, 255, 0.36)';
    targetCtx.beginPath();
    targetCtx.moveTo(px, py);
    targetCtx.lineTo(px + cell, py);
    targetCtx.lineTo(px + cell - b, py + b);
    targetCtx.lineTo(px + b, py + b);
    targetCtx.lineTo(px + b, py + cell - b);
    targetCtx.lineTo(px, py + cell);
    targetCtx.closePath();
    targetCtx.fill();

    // Sombra inferior y derecha
    targetCtx.fillStyle = 'rgba(0, 0, 0, 0.48)';
    targetCtx.beginPath();
    targetCtx.moveTo(px + cell, py);
    targetCtx.lineTo(px + cell, py + cell);
    targetCtx.lineTo(px, py + cell);
    targetCtx.lineTo(px + b, py + cell - b);
    targetCtx.lineTo(px + cell - b, py + cell - b);
    targetCtx.lineTo(px + cell - b, py + b);
    targetCtx.closePath();
    targetCtx.fill();

    // Área interior texturizada
    const ix = px + b;
    const iy = py + b;
    const iw = cell - b * 2;
    const ih = cell - b * 2;

    // 3. Texturas diferenciadas por material (estilo Atari arcade 1988)
    switch (type) {
      case 'T': {
        // LADRILLOS (Casco Viejo): mortero en hiladas alternas
        const midY = iy + Math.floor(ih / 2);
        targetCtx.fillStyle = 'rgba(15, 8, 8, 0.7)';
        targetCtx.fillRect(ix, midY - 1, iw, 2); // Junta horizontal

        const midX1 = ix + Math.floor(iw / 2);
        targetCtx.fillRect(midX1 - 1, iy, 2, midY - iy); // Junta vertical sup

        const midX2 = ix + Math.floor(iw * 0.25);
        const midX3 = ix + Math.floor(iw * 0.75);
        targetCtx.fillRect(midX2 - 1, midY, 2, iy + ih - midY); // Juntas verticales inf
        targetCtx.fillRect(midX3 - 1, midY, 2, iy + ih - midY);

        // Brillo superior de cada ladrillo
        targetCtx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        targetCtx.fillRect(ix + 1, iy + 1, midX1 - ix - 2, 1);
        targetCtx.fillRect(midX1 + 1, iy + 1, ix + iw - midX1 - 2, 1);
        targetCtx.fillRect(ix + 1, midY + 1, midX2 - ix - 2, 1);
        targetCtx.fillRect(midX2 + 1, midY + 1, midX3 - midX2 - 2, 1);
        targetCtx.fillRect(midX3 + 1, midY + 1, ix + iw - midX3 - 2, 1);
        break;
      }

      case 'O': {
        // MADERA (Indautxu): tablones horizontales con veta y clavos
        const pCount = 3;
        const pH = ih / pCount;
        for (let i = 0; i < pCount; i++) {
          const py0 = iy + Math.floor(i * pH);
          if (i > 0) {
            targetCtx.fillStyle = 'rgba(40, 20, 5, 0.75)';
            targetCtx.fillRect(ix, py0 - 1, iw, 2);
          }
          // Veta y reflejo de roble
          targetCtx.fillStyle = 'rgba(255, 255, 255, 0.16)';
          targetCtx.fillRect(ix + 2, py0 + 1, iw - 4, 1);
          targetCtx.fillStyle = 'rgba(50, 25, 5, 0.3)';
          targetCtx.fillRect(ix + 3, py0 + Math.max(2, Math.floor(pH * 0.55)), iw - 6, 1);
        }
        // Clavos oscuros en extremos
        targetCtx.fillStyle = 'rgba(25, 12, 3, 0.85)';
        targetCtx.fillRect(ix + 2, iy + 2, 2, 2);
        targetCtx.fillRect(ix + iw - 4, iy + 2, 2, 2);
        targetCtx.fillRect(ix + 2, iy + ih - 4, 2, 2);
        targetCtx.fillRect(ix + iw - 4, iy + ih - 4, 2, 2);
        break;
      }

      case 'I': {
        // HIERRO / METAL REMACHADO (Uribarri): placa de acero industrial
        targetCtx.fillStyle = 'rgba(255, 255, 255, 0.14)';
        targetCtx.fillRect(ix + 2, iy + 2, iw - 4, ih - 4);

        // Recuadro interior troquelado
        targetCtx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
        targetCtx.lineWidth = 1;
        targetCtx.strokeRect(ix + 3, iy + 3, iw - 6, ih - 6);

        // Remaches de acero en 4 esquinas
        const rSize = Math.max(2, Math.floor(cell * 0.12));
        const rOff = Math.max(2, Math.floor(cell * 0.08));
        const rivets = [
          [ix + rOff, iy + rOff],
          [ix + iw - rOff - rSize, iy + rOff],
          [ix + rOff, iy + ih - rOff - rSize],
          [ix + iw - rOff - rSize, iy + ih - rOff - rSize],
        ];
        for (const [rx, ry] of rivets) {
          targetCtx.fillStyle = 'rgba(0, 0, 0, 0.7)';
          targetCtx.fillRect(rx + 1, ry + 1, rSize, rSize);
          targetCtx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          targetCtx.fillRect(rx, ry, rSize, rSize);
          targetCtx.fillStyle = '#2c3e50';
          targetCtx.fillRect(rx + 1, ry + 1, rSize - 1, rSize - 1);
        }
        break;
      }

      case 'Z': {
        // CANTERÍA / PIEDRA DE SILLERÍA (Santutxu): bloques tallados
        targetCtx.fillStyle = 'rgba(25, 10, 10, 0.6)';
        const sy = iy + Math.floor(ih * 0.52);
        targetCtx.fillRect(ix, sy, iw, 2); // Junta horizontal de sillería
        const sx1 = ix + Math.floor(iw * 0.4);
        targetCtx.fillRect(sx1, iy, 2, sy - iy);
        const sx2 = ix + Math.floor(iw * 0.7);
        targetCtx.fillRect(sx2, sy, 2, iy + ih - sy);

        // Chispas/piqueteado de cantero
        targetCtx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        targetCtx.fillRect(ix + 2, iy + 2, 2, 2);
        targetCtx.fillRect(sx1 + 4, iy + 3, 2, 2);
        targetCtx.fillRect(ix + 3, sy + 3, 2, 2);
        targetCtx.fillRect(sx2 + 3, sy + 3, 2, 2);
        break;
      }

      case 'S': {
        // MALLA / ENREJADO DE FORJA (Deusto): rombos y forja naval
        targetCtx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
        targetCtx.lineWidth = Math.max(1, Math.floor(cell * 0.08));
        targetCtx.beginPath();
        // Cruce diagonal
        targetCtx.moveTo(ix, iy);
        targetCtx.lineTo(ix + iw, iy + ih);
        targetCtx.moveTo(ix + iw, iy);
        targetCtx.lineTo(ix, iy + ih);
        // Rombo interior
        targetCtx.moveTo(ix + iw / 2, iy);
        targetCtx.lineTo(ix + iw, iy + ih / 2);
        targetCtx.lineTo(ix + iw / 2, iy + ih);
        targetCtx.lineTo(ix, iy + ih / 2);
        targetCtx.closePath();
        targetCtx.stroke();

        // Remache central dorado
        targetCtx.fillStyle = '#fef08a';
        targetCtx.fillRect(ix + Math.floor(iw / 2) - 1, iy + Math.floor(ih / 2) - 1, 3, 3);
        break;
      }

      case 'J': {
        // GRANITO NOBLE / PIRÁMIDE FACETADA (Abando): relieve arcade
        const cx0 = ix + iw / 2;
        const cy0 = iy + ih / 2;
        targetCtx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        targetCtx.beginPath();
        targetCtx.moveTo(ix, iy);
        targetCtx.lineTo(ix + iw, iy);
        targetCtx.lineTo(cx0, cy0);
        targetCtx.closePath();
        targetCtx.fill();

        targetCtx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        targetCtx.beginPath();
        targetCtx.moveTo(ix, iy);
        targetCtx.lineTo(cx0, cy0);
        targetCtx.lineTo(ix, iy + ih);
        targetCtx.closePath();
        targetCtx.fill();

        targetCtx.fillStyle = 'rgba(0, 0, 0, 0.22)';
        targetCtx.beginPath();
        targetCtx.moveTo(ix + iw, iy);
        targetCtx.lineTo(ix + iw, iy + ih);
        targetCtx.lineTo(cx0, cy0);
        targetCtx.closePath();
        targetCtx.fill();

        targetCtx.fillStyle = 'rgba(0, 0, 0, 0.38)';
        targetCtx.beginPath();
        targetCtx.moveTo(ix, iy + ih);
        targetCtx.lineTo(ix + iw, iy + ih);
        targetCtx.lineTo(cx0, cy0);
        targetCtx.closePath();
        targetCtx.fill();

        targetCtx.fillStyle = '#fef08a';
        targetCtx.fillRect(Math.floor(cx0) - 1, Math.floor(cy0) - 1, 3, 3);
        break;
      }

      case 'L': {
        // TEJAS / CERÁMICA (San Mamés): tejas curvas escalonadas
        const tRows = 2;
        const tH = ih / tRows;
        for (let r = 0; r < tRows; r++) {
          const ry = iy + Math.floor(r * tH);
          targetCtx.fillStyle = 'rgba(0, 0, 0, 0.5)';
          targetCtx.fillRect(ix, ry + Math.floor(tH) - 2, iw, 2);

          targetCtx.fillStyle = 'rgba(255, 255, 255, 0.25)';
          targetCtx.beginPath();
          targetCtx.arc(ix + iw / 2, ry + tH * 0.3, iw * 0.35, Math.PI, 0, false);
          targetCtx.stroke();
          targetCtx.fillRect(ix + 2, ry + 1, iw - 4, 1);
        }
        break;
      }

      default: {
        targetCtx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        targetCtx.lineWidth = 1;
        targetCtx.strokeRect(ix + 1, iy + 1, iw - 2, ih - 2);
        break;
      }
    }

    // 4. Borde fino exterior de separación entre celdas (estilo Atari arcade)
    targetCtx.strokeStyle = 'rgba(0, 0, 0, 0.65)';
    targetCtx.lineWidth = 1;
    targetCtx.strokeRect(px, py, cell, cell);

    // Si es la pieza activa cayendo, resaltar con borde nítido
    if (opts.active) {
      targetCtx.strokeStyle = '#fef08a';
      targetCtx.lineWidth = 1.5;
      targetCtx.strokeRect(px + 0.5, py + 0.5, cell - 1, cell - 1);
    }

    targetCtx.restore();
  }

  function drawPlayfield(state) {
    const { x, y, cell } = boardPx;
    // Celdas fijas (con textura según la Casa Feudal del bloque)
    for (let r = 0; r < BOARD_HEIGHT; r++) {
      for (let c = 0; c < BOARD_WIDTH; c++) {
        const v = state.board[r][c];
        if (v) drawCell(x + c * cell, y + r * cell, v.color, cell, { type: v.type });
      }
    }
    if (!state.piece || state.status === 'over') return;

    // Pieza activa: estilo Atari 1988 (sin sombra / sin pieza fantasma)
    const pType = state.piece.type;
    const pColor = (CASAS[pType] || {}).color || '#888';
    const cells = getCells(pType, state.piece.rotation, state.piece.x, state.piece.y);
    for (const [cx, cy] of cells) {
      if (cy >= 0) drawCell(x + cx * cell, y + cy * cell, pColor, cell, { active: true, type: pType });
    }
  }

  function drawNext(type, canvasNext) {
    if (!canvasNext) return;
    const c = canvasNext.getContext('2d');
    const w = canvasNext.width;
    const h = canvasNext.height;
    c.clearRect(0, 0, w, h);
    if (!type) return;
    const cells = getCells(type, 0, 0, 0);
    const xs = cells.map((p) => p[0]);
    const ys = cells.map((p) => p[1]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const size = 20;
    const pw = (maxX - minX + 1) * size;
    const ph = (maxY - minY + 1) * size;
    const ox = (w - pw) / 2 - minX * size;
    const oy = (h - ph) / 2 - minY * size;
    const color = (CASAS[type] || {}).color || '#888';
    for (const [cx, cy] of cells) {
      const px = ox + cx * size;
      const py = oy + cy * size;
      drawCell(px, py, color, size, { type, ctx: c });
    }
  }

  function render(state) {
    resize();
    drawScene(state.level || 1);
    drawBoardFrame();
    drawPlayfield(state);
    drawNext(state.nextType, document.getElementById('next-canvas'));
  }

  resize();
  return { render, resize, drawNext, get boardPx() { return boardPx; } };
}

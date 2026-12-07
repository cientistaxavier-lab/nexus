import React, { useState, useEffect, useRef, useMemo } from 'react';

// ============================================================================
// 1. ÍCONES INLINE EM SVG PURO (ZERO DEPENDÊNCIAS EXTERNAS -> ZERO TELA BRANCA)
// ============================================================================
const SvgIcon = ({ d, size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`shrink-0 ${className}`}
  >
    {Array.isArray(d) ? d.map((p, idx) => <path key={idx} d={p} />) : <path d={d} />}
  </svg>
);

const Icons = {
  Activity: (p) => <SvgIcon {...p} d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  TrendingUp: (p) => <SvgIcon {...p} d={['M23 6l-9.5 9.5-5-5L1 18', 'M17 6h6v6']} />,
  TrendingDown: (p) => <SvgIcon {...p} d={['M23 18l-9.5-9.5-5 5L1 6', 'M17 18h6v-6']} />,
  Globe: (p) => (
    <SvgIcon
      {...p}
      d={[
        'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',
        'M2 12h20',
        'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'
      ]}
    />
  ),
  Calendar: (p) => (
    <SvgIcon
      {...p}
      d={['M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z', 'M16 2v4', 'M8 2v4', 'M3 10h18']}
    />
  ),
  Building: (p) => (
    <SvgIcon
      {...p}
      d={['M3 21h18', 'M5 21V7l8-4v18', 'M19 21V11l-6-4', 'M9 9h1', 'M9 13h1', 'M9 17h1']}
    />
  ),
  Server: (p) => (
    <SvgIcon
      {...p}
      d={['M2 2h20v8H2z', 'M2 14h20v8H2z', 'M6 6h.01', 'M6 18h.01']}
    />
  ),
  Zap: (p) => <SvgIcon {...p} d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />,
  Bell: (p) => <SvgIcon {...p} d={['M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9', 'M13.73 21a2 2 0 0 1-3.46 0']} />,
  GitCompare: (p) => (
    <SvgIcon
      {...p}
      d={['M18 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M6 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', 'M13 6h3a2 2 0 0 1 2 2v7', 'M11 18H8a2 2 0 0 1-2-2V9']}
    />
  ),
  Star: (p) => (
    <SvgIcon
      {...p}
      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
    />
  ),
  Sparkles: (p) => (
    <SvgIcon
      {...p}
      d={['M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z', 'M5 3v4', 'M3 5h4']}
    />
  ),
  Bot: (p) => (
    <SvgIcon
      {...p}
      d={['M12 8V4H8', 'M4 8h16v12H4z', 'M2 14h2', 'M20 14h2', 'M9 13v2', 'M15 13v2']}
    />
  ),
  Refresh: (p) => (
    <SvgIcon
      {...p}
      d={['M23 4v6h-6', 'M1 20v-6h6', 'M3.51 9a9 9 0 0 1 14.85-3.36L23 10', 'M1 14l4.64 4.36A9 9 0 0 0 20.49 15']}
    />
  ),
  VolumeOn: (p) => (
    <SvgIcon
      {...p}
      d={['M11 5L6 9H2v6h4l5 4V5z', 'M19.07 4.93a10 10 0 0 1 0 14.14', 'M15.54 8.46a5 5 0 0 1 0 7.07']}
    />
  ),
  VolumeOff: (p) => (
    <SvgIcon
      {...p}
      d={['M11 5L6 9H2v6h4l5 4V5z', 'M23 9l-6 6', 'M17 9l6 6']}
    />
  ),
  Wifi: (p) => (
    <SvgIcon
      {...p}
      d={['M5 12.55a11 11 0 0 1 14.08 0', 'M1.42 9a16 16 0 0 1 21.16 0', 'M8.53 16.11a6 6 0 0 1 6.95 0', 'M12 20h.01']}
    />
  ),
  Search: (p) => <SvgIcon {...p} d={['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.35-4.35']} />,
  Close: (p) => <SvgIcon {...p} d={['M18 6L6 18', 'M6 6l12 12']} />,
  Download: (p) => <SvgIcon {...p} d={['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3']} />,
  Send: (p) => <SvgIcon {...p} d={['M22 2L11 13', 'M22 2l-7 20-4-9-9-4 20-7z']} />,
  ChevronLeft: (p) => <SvgIcon {...p} d="M15 18l-6-6 6-6" />,
  ChevronRight: (p) => <SvgIcon {...p} d="M9 18l6-6-6-6" />,
  ZoomIn: (p) => <SvgIcon {...p} d={['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.35-4.35', 'M11 8v6', 'M8 11h6']} />,
  ZoomOut: (p) => <SvgIcon {...p} d={['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.35-4.35', 'M8 11h6']} />,
  Rotate: (p) => <SvgIcon {...p} d={['M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8', 'M21 3v5h-5']} />,
  Layers: (p) => (
    <SvgIcon
      {...p}
      d={['M12 2L2 7l10 5 10-5-10-5z', 'M2 17l10 5 10-5', 'M2 12l10 5 10-5']}
    />
  ),
  Shield: (p) => <SvgIcon {...p} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  Calculator: (p) => (
    <SvgIcon
      {...p}
      d={[
        'M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z',
        'M8 6h8',
        'M8 10h2',
        'M12 10h2',
        'M8 14h2',
        'M12 14h2',
        'M8 18h2',
        'M12 18h4'
      ]}
    />
  ),
  AlertTriangle: (p) => (
    <SvgIcon
      {...p}
      d={['M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z', 'M12 9v4', 'M12 17h.01']}
    />
  )
};

// ============================================================================
// 2. UTILITÁRIOS SEGUROS (STORAGE, TIMEOUT FETCH, WEB AUDIO, INDICADORES)
// ============================================================================
const STORAGE_KEYS = {
  WATCHLIST: 'nexus_gf_watchlist_v6',
  ALERTS: 'nexus_gf_alerts_v6',
  BRAPI_TOKEN: 'nexus_gf_brapi_token_v6',
  AV_TOKEN: 'nexus_gf_av_token_v6'
};

function safeNum(val, fallback = 0) {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

function safeReadStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed !== null && parsed !== undefined ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteStorage(key, val) {
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignora quota ou modo privado
  }
}

async function fetchWithTimeout(url, timeoutMs = 4000) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
    if (timer) clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    if (timer) clearTimeout(timer);
    throw err;
  }
}

async function fetchWithCorsFallback(url, timeoutMs = 4000) {
  const candidates = [
    url,
    `https://corsproxy.io/?${encodeURIComponent(url)}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`
  ];
  let lastErr = null;
  for (const endpoint of candidates) {
    try {
      const data = await fetchWithTimeout(endpoint, timeoutMs);
      if (data !== null && data !== undefined) return data;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('Falha nos gateways de rede');
}

function playAlertBeep(severity = 'info') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = severity === 'critical' ? 'sawtooth' : 'sine';
    const baseFreq = severity === 'critical' ? 660 : severity === 'opportunity' ? 587.33 : 523.25;
    osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.035, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.24);
  } catch {
    // Ignora bloqueio de áudio automático
  }
}

function generateInitialSeries(basePrice, volatility, points = 55) {
  const safeBase = Math.max(0.01, safeNum(basePrice, 100));
  const safeVol = Math.max(0.0002, safeNum(volatility, 0.0022));
  const data = [];
  let cur = safeBase * (1 - safeVol * 6);
  const now = Date.now();
  for (let i = points; i >= 0; i--) {
    const drift = (safeBase - cur) * 0.09;
    const shock = (Math.random() - 0.48) * safeBase * safeVol * 2.1;
    cur = Math.max(0.01, cur + drift + shock);
    if (i === 0) cur = safeBase;
    const d = new Date(now - i * 2000);
    data.push({
      time: d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      price: Number(cur.toFixed(2)),
      volume: Math.floor(Math.random() * 820 + 180)
    });
  }
  return data;
}

function computeSMA(series, period) {
  if (!Array.isArray(series) || series.length === 0) return [];
  return series.map((_, idx) => {
    if (idx < period - 1) return null;
    let sum = 0;
    for (let j = 0; j < period; j++) {
      sum += safeNum(series[idx - j]?.price, 0);
    }
    return sum / period;
  });
}

function computeRSI(series, period = 14) {
  if (!Array.isArray(series) || series.length === 0) return [];
  return series.map((_, idx) => {
    if (idx < period) return 50;
    let gains = 0;
    let losses = 0;
    for (let j = idx - period + 1; j <= idx; j++) {
      const diff = safeNum(series[j]?.price, 0) - safeNum(series[j - 1]?.price, 0);
      if (diff >= 0) gains += diff;
      else losses -= diff;
    }
    const avgGain = gains / period;
    const avgLoss = losses / period;
    if (avgLoss === 0) return 100;
    const rs = avgGain / avgLoss;
    return 100 - 100 / (1 + rs);
  });
}

function computePearson(seriesA, seriesB) {
  if (!Array.isArray(seriesA) || !Array.isArray(seriesB)) return 0;
  const n = Math.min(seriesA.length, seriesB.length);
  if (n < 5) return 0;
  const retA = [];
  const retB = [];
  for (let i = 1; i < n; i++) {
    const a0 = safeNum(seriesA[i - 1]?.price, 1) || 1;
    const b0 = safeNum(seriesB[i - 1]?.price, 1) || 1;
    retA.push((safeNum(seriesA[i]?.price, a0) - a0) / a0);
    retB.push((safeNum(seriesB[i]?.price, b0) - b0) / b0);
  }
  const m = retA.length;
  if (!m) return 0;
  const meanA = retA.reduce((s, v) => s + v, 0) / m;
  const meanB = retB.reduce((s, v) => s + v, 0) / m;
  let num = 0;
  let denA = 0;
  let denB = 0;
  for (let i = 0; i < m; i++) {
    const dA = retA[i] - meanA;
    const dB = retB[i] - meanB;
    num += dA * dB;
    denA += dA * dA;
    denB += dB * dB;
  }
  const denom = Math.sqrt(denA * denB);
  if (!Number.isFinite(denom) || denom === 0) return 0;
  return Math.max(-1, Math.min(1, num / denom));
}

// ============================================================================
// 3. ERROR BOUNDARY DE NÍVEL RAIZ (PROTEÇÃO TOTAL CONTRA TELA BRANCA)
// ============================================================================
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Erro inesperado durante a renderização.'
    };
  }

  componentDidCatch(error, info) {
    console.error('Nexus Global Finance ErrorBoundary:', error, info);
  }

  handleReset = () => {
    try {
      Object.values(STORAGE_KEYS).forEach((k) => window.localStorage.removeItem(k));
    } catch {
      // Ignora
    }
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-slate-900 border border-rose-500/40 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2.5 text-rose-400 font-extrabold text-lg">
              <Icons.AlertTriangle size={22} />
              <span>Recuperação Automática — Nexus Global Finance</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              O terminal interceptou uma exceção de renderização e ativou a proteção contra tela branca. Clique abaixo para restaurar os parâmetros padrão.
            </p>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-rose-300 break-all">
              {this.state.errorMessage}
            </div>
            <button
              type="button"
              onClick={this.handleReset}
              className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs inline-flex items-center gap-2 transition-all"
            >
              <Icons.Refresh size={15} />
              <span>Resetar Cache & Restaurar Terminal</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// 4. POLÍGONOS GEOGRÁFICOS REAIS DOS CONTINENTES PARA O GLOBO 3D HOLOGRÁFICO
// ============================================================================
const CONTINENT_POLYGONS = [
  {
    id: 'NORTH_AMERICA',
    name: 'América do Norte',
    fill: 'rgba(56, 189, 248, 0.16)',
    stroke: '#38bdf8',
    coords: [
      [70, -162], [71, -156], [69, -138], [62, -135], [58, -136], [54, -130],
      [48, -124], [40, -124], [34, -120], [28, -114], [23, -109], [18, -103],
      [15, -94], [18, -88], [21, -87], [20, -90], [22, -97], [26, -97],
      [29, -94], [30, -89], [25, -80], [31, -81], [35, -75], [40, -74],
      [43, -70], [46, -61], [52, -56], [60, -64], [63, -78], [56, -80],
      [54, -88], [60, -94], [66, -86], [70, -100], [72, -125], [70, -162]
    ]
  },
  {
    id: 'GREENLAND',
    name: 'Groenlândia',
    fill: 'rgba(129, 140, 248, 0.14)',
    stroke: '#818cf8',
    coords: [
      [82, -32], [77, -18], [70, -22], [65, -38], [60, -44], [65, -52],
      [72, -56], [78, -68], [82, -50], [82, -32]
    ]
  },
  {
    id: 'SOUTH_AMERICA',
    name: 'América do Sul & Brasil',
    fill: 'rgba(16, 185, 129, 0.22)',
    stroke: '#10b981',
    coords: [
      [11, -74], [10, -62], [6, -53], [1, -50], [-3, -38.5], [-7, -34.8],
      [-13, -38.5], [-20, -40], [-23, -43], [-26, -48.5], [-33, -53], [-38, -57.5],
      [-42, -64], [-48, -66], [-54, -68], [-55, -71], [-48, -75], [-40, -73.5],
      [-30, -71.5], [-18, -70.5], [-12, -77], [-4, -81], [2, -79], [8, -77], [11, -74]
    ]
  },
  {
    id: 'EUROPE',
    name: 'Europa',
    fill: 'rgba(129, 140, 248, 0.18)',
    stroke: '#818cf8',
    coords: [
      [36, -9], [43, -9], [43, -2], [47, -4], [49, 2], [53, 6], [56, 8],
      [55, 13], [59, 11], [63, 10], [70, 20], [71, 28], [66, 25], [60, 22],
      [60, 30], [54, 28], [46, 31], [44, 28], [41, 29], [38, 24], [40, 18],
      [44, 13], [41, 16], [38, 15], [41, 13], [43, 10], [43, 5], [41, 2],
      [36, -5], [36, -9]
    ]
  },
  {
    id: 'UK_IRELAND',
    name: 'Reino Unido',
    fill: 'rgba(192, 132, 252, 0.18)',
    stroke: '#c084fc',
    coords: [
      [50, -5], [53, -4], [58, -5], [58, -2], [54, 0], [51, 1], [50, -5]
    ]
  },
  {
    id: 'AFRICA',
    name: 'África',
    fill: 'rgba(34, 211, 238, 0.15)',
    stroke: '#22d3ee',
    coords: [
      [35, -6], [37, 10], [33, 12], [32, 24], [31, 32], [22, 37], [12, 44],
      [11, 51], [2, 45], [-6, 39], [-15, 40], [-25, 35], [-34, 26], [-34, 18],
      [-28, 16], [-18, 12], [-6, 12], [4, 9], [5, 2], [5, -8], [10, -15],
      [15, -17], [22, -17], [29, -11], [35, -6]
    ]
  },
  {
    id: 'ASIA',
    name: 'Ásia',
    fill: 'rgba(244, 63, 94, 0.15)',
    stroke: '#fb7185',
    coords: [
      [41, 29], [42, 41], [46, 50], [55, 60], [66, 68], [72, 85], [75, 110],
      [70, 140], [65, 175], [58, 162], [52, 157], [46, 142], [42, 132], [35, 129],
      [38, 122], [31, 121], [23, 117], [21, 108], [12, 109], [8, 104], [2, 103],
      [14, 98], [21, 92], [21, 87], [14, 80], [8, 77], [16, 73], [23, 68],
      [25, 61], [27, 56], [29, 48], [24, 54], [17, 54], [13, 44], [22, 39],
      [30, 34], [36, 36], [37, 27], [41, 29]
    ]
  },
  {
    id: 'JAPAN',
    name: 'Japão',
    fill: 'rgba(245, 158, 11, 0.22)',
    stroke: '#f59e0b',
    coords: [
      [31, 131], [35, 136], [39, 141], [44, 145], [43, 141], [38, 139],
      [34, 132], [31, 131]
    ]
  },
  {
    id: 'OCEANIA',
    name: 'Oceania',
    fill: 'rgba(56, 189, 248, 0.16)',
    stroke: '#38bdf8',
    coords: [
      [-12, 131], [-12, 136], [-16, 138], [-11, 142], [-19, 147], [-28, 153],
      [-37, 150], [-38, 141], [-34, 135], [-32, 128], [-34, 116], [-26, 113],
      [-19, 121], [-14, 126], [-12, 131]
    ]
  }
];

// ============================================================================
// 5. BASE DE DADOS INSTITUCIONAL (33 ATIVOS, ECONOMIAS GLOBAIS, TELECOM, ENERGIA)
// ============================================================================
const ASSET_CATEGORIES = [
  { id: 'all', label: 'Todos (33)' },
  { id: 'acoes_eua', label: 'Ações EUA & IA' },
  { id: 'acoes_b3', label: 'Ações B3' },
  { id: 'fiis', label: 'FIIs & REITs' },
  { id: 'rendafixa', label: 'Renda Fixa' },
  { id: 'cripto', label: 'Cripto' },
  { id: 'commodities', label: 'Câmbio & Commodities' },
  { id: 'telecom', label: 'Telecom & DC' },
  { id: 'energia', label: 'Energia & Cooling' }
];

const INITIAL_ASSETS = [
  {
    id: 'NVDA',
    ticker: 'NVDA',
    name: 'NVIDIA Corp (NASDAQ)',
    category: 'acoes_eua',
    currency: 'US$',
    price: 168.45,
    changePct: 3.42,
    volume: '48,2B',
    volatility: 0.0034,
    sentiment: 94,
    mentions: 24800,
    yield12m: 68.4,
    summary: 'Infraestrutura dominante para clusters de treinamento e inferência de IA (Blackwell / Rubin).',
    fundamentals: [
      { label: 'P/L (12m)', value: '38,4x' },
      { label: 'EV/EBITDA', value: '31,2x' },
      { label: 'ROE', value: '84,5%' },
      { label: 'Margem Líq.', value: '55,8%' },
      { label: 'Dív. Líq/EBITDA', value: '-0,6x' },
      { label: 'Capex Hyperscale', value: '+42% a.a.' }
    ]
  },
  {
    id: 'AAPL',
    ticker: 'AAPL',
    name: 'Apple Inc (NASDAQ)',
    category: 'acoes_eua',
    currency: 'US$',
    price: 244.1,
    changePct: 0.78,
    volume: '31,5B',
    volatility: 0.0019,
    sentiment: 82,
    mentions: 14900,
    yield12m: 24.5,
    summary: 'Ecossistema global de serviços de alta margem e silício proprietário com IA embarcada.',
    fundamentals: [
      { label: 'P/L (12m)', value: '32,1x' },
      { label: 'EV/EBITDA', value: '24,8x' },
      { label: 'ROE', value: '145,0%' },
      { label: 'Margem Bruta', value: '46,2%' },
      { label: 'Dividend Yield', value: '0,44%' },
      { label: 'Base Ativa', value: '2,2 Bi disp.' }
    ]
  },
  {
    id: 'MSFT',
    ticker: 'MSFT',
    name: 'Microsoft Corp (NASDAQ)',
    category: 'acoes_eua',
    currency: 'US$',
    price: 448.9,
    changePct: 1.54,
    volume: '26,4B',
    volatility: 0.0021,
    sentiment: 90,
    mentions: 16200,
    yield12m: 29.8,
    summary: 'Expansão acelerada do Azure AI e integração Copilot em toda a suíte corporativa.',
    fundamentals: [
      { label: 'P/L (12m)', value: '34,2x' },
      { label: 'EV/EBITDA', value: '25,4x' },
      { label: 'ROE', value: '37,1%' },
      { label: 'Cresc. Azure', value: '+33% a.a.' },
      { label: 'Margem Operac.', value: '44,6%' },
      { label: 'Rating Crédito', value: 'AAA' }
    ]
  },
  {
    id: 'PETR4',
    ticker: 'PETR4',
    name: 'Petrobras PN (B3)',
    category: 'acoes_b3',
    currency: 'R$',
    price: 39.84,
    changePct: 1.28,
    volume: '2,1B',
    volatility: 0.0024,
    sentiment: 79,
    mentions: 11200,
    yield12m: 22.4,
    summary: 'Baixo custo de extração no pré-sal e forte geração de fluxo de caixa livre para dividendos.',
    fundamentals: [
      { label: 'P/L (12m)', value: '4,8x' },
      { label: 'EV/EBITDA', value: '2,9x' },
      { label: 'ROE', value: '27,4%' },
      { label: 'Dividend Yield', value: '15,2%' },
      { label: 'Lifting Cost', value: 'US$ 5,9/boe' },
      { label: 'Dív. Líq/EBITDA', value: '0,85x' }
    ]
  },
  {
    id: 'VALE3',
    ticker: 'VALE3',
    name: 'Vale ON (B3)',
    category: 'acoes_b3',
    currency: 'R$',
    price: 62.4,
    changePct: 1.74,
    volume: '1,9B',
    volatility: 0.0026,
    sentiment: 81,
    mentions: 9850,
    yield12m: 16.5,
    summary: 'Beneficiada pela demanda asiática por minério de alta pureza e metais para transição energética.',
    fundamentals: [
      { label: 'P/L (12m)', value: '5,6x' },
      { label: 'EV/EBITDA', value: '3,7x' },
      { label: 'ROE', value: '23,1%' },
      { label: 'Dividend Yield', value: '10,4%' },
      { label: 'Minério 62% Fe', value: 'US$ 108,5/t' },
      { label: 'Dív. Líq/EBITDA', value: '0,62x' }
    ]
  },
  {
    id: 'ITUB4',
    ticker: 'ITUB4',
    name: 'Itaú Unibanco PN (B3)',
    category: 'acoes_b3',
    currency: 'R$',
    price: 36.92,
    changePct: 0.85,
    volume: '1,4B',
    volatility: 0.0017,
    sentiment: 86,
    mentions: 7400,
    yield12m: 19.1,
    summary: 'Rentabilidade líder entre os grandes bancos brasileiros com inadimplência historicamente baixa.',
    fundamentals: [
      { label: 'P/L (12m)', value: '8,4x' },
      { label: 'P/VP', value: '1,85x' },
      { label: 'ROE', value: '22,6%' },
      { label: 'Basileia', value: '16,4%' },
      { label: 'Dividend Yield', value: '8,9%' },
      { label: 'Inadimp. 90d', value: '2,6%' }
    ]
  },
  {
    id: 'HGLG11',
    ticker: 'HGLG11',
    name: 'CSHG Logística FII',
    category: 'fiis',
    currency: 'R$',
    price: 158.9,
    changePct: 0.64,
    volume: '18,4M',
    volatility: 0.0012,
    sentiment: 88,
    mentions: 6200,
    yield12m: 11.2,
    summary: 'Portfólio logístico AAA nos principais eixos rodoviários com contratos atípicos e baixa vacância.',
    fundamentals: [
      { label: 'P/VP', value: '0,97x' },
      { label: 'Cap Rate', value: '9,4% a.a.' },
      { label: 'Vacância', value: '2,1%' },
      { label: 'DY Mensal', value: '0,72%' },
      { label: 'DY 12m', value: '8,85%' },
      { label: 'ABL Total', value: '1,48 mi m²' }
    ]
  },
  {
    id: 'MXRF11',
    ticker: 'MXRF11',
    name: 'Maxi Renda FII',
    category: 'fiis',
    currency: 'R$',
    price: 9.88,
    changePct: 0.2,
    volume: '15,9M',
    volatility: 0.001,
    sentiment: 84,
    mentions: 9300,
    yield12m: 12.1,
    summary: 'Maior base de cotistas da B3 com carteira diversificada de CRIs e permutas financeiras.',
    fundamentals: [
      { label: 'P/VP', value: '0,99x' },
      { label: 'Taxa CRI', value: 'IPCA + 8,1%' },
      { label: 'Vacância', value: '0,0% (Papel)' },
      { label: 'DY Mensal', value: '0,96%' },
      { label: 'DY 12m', value: '11,90%' },
      { label: 'Cotistas', value: '1,24 Mi' }
    ]
  },
  {
    id: 'KNCR11',
    ticker: 'KNCR11',
    name: 'Kinea Rendimentos Imob.',
    category: 'fiis',
    currency: 'R$',
    price: 103.45,
    changePct: 0.32,
    volume: '24,1M',
    volatility: 0.0008,
    sentiment: 91,
    mentions: 7100,
    yield12m: 13.4,
    summary: 'Fundo de recebíveis High Grade indexado ao CDI, capturando diretamente o juro básico elevado.',
    fundamentals: [
      { label: 'P/VP', value: '1,01x' },
      { label: 'Taxa Carteira', value: 'CDI + 2,35%' },
      { label: 'Inadimplência', value: '0,0%' },
      { label: 'DY Mensal', value: '1,04%' },
      { label: 'DY 12m', value: '12,75%' },
      { label: 'PL Total', value: 'R$ 6,8 Bi' }
    ]
  },
  {
    id: 'KNRI11',
    ticker: 'KNRI11',
    name: 'Kinea Renda Imobiliária FII',
    category: 'fiis',
    currency: 'R$',
    price: 142.8,
    changePct: 0.48,
    volume: '14,2M',
    volatility: 0.0011,
    sentiment: 89,
    mentions: 6800,
    yield12m: 10.6,
    summary: 'Portfólio híbrido de galpões logísticos e edifícios corporativos AAA em SP e RJ com contratos atípicos.',
    fundamentals: [
      { label: 'P/VP', value: '0,89x' },
      { label: 'Cap Rate', value: '9,6% a.a.' },
      { label: 'Vacância', value: '3,4%' },
      { label: 'DY Mensal', value: '0,74%' },
      { label: 'DY 12m', value: '9,15%' },
      { label: 'Imóveis', value: '21 ativos' }
    ]
  },
  {
    id: 'XPML11',
    ticker: 'XPML11',
    name: 'XP Malls FII (Shoppings)',
    category: 'fiis',
    currency: 'R$',
    price: 104.6,
    changePct: 0.72,
    volume: '26,8M',
    volatility: 0.0013,
    sentiment: 90,
    mentions: 8400,
    yield12m: 11.8,
    summary: 'Participação nos principais shoppings dominantes do país com forte crescimento de vendas/m² e NOI.',
    fundamentals: [
      { label: 'P/VP', value: '0,93x' },
      { label: 'Cap Rate', value: '9,8% a.a.' },
      { label: 'Vacância', value: '4,1%' },
      { label: 'DY Mensal', value: '0,88%' },
      { label: 'DY 12m', value: '10,65%' },
      { label: 'Shoppings', value: '18 ativos' }
    ]
  },
  {
    id: 'VISC11',
    ticker: 'VISC11',
    name: 'Vinci Shopping Centers FII',
    category: 'fiis',
    currency: 'R$',
    price: 111.2,
    changePct: 0.41,
    volume: '12,7M',
    volatility: 0.0012,
    sentiment: 85,
    mentions: 5300,
    yield12m: 10.9,
    summary: 'Carteira pulverizada em 15 estados com foco em aluguel percentual e repasse de inflação (IGP-M/IPCA).',
    fundamentals: [
      { label: 'P/VP', value: '0,90x' },
      { label: 'Cap Rate', value: '9,5% a.a.' },
      { label: 'Vacância', value: '5,2%' },
      { label: 'DY Mensal', value: '0,81%' },
      { label: 'DY 12m', value: '9,85%' },
      { label: 'NOI/m²', value: '+8,4% a.a.' }
    ]
  },
  {
    id: 'PLD',
    ticker: 'PLD',
    name: 'Prologis Inc (REIT Logístico EUA)',
    category: 'fiis',
    currency: 'US$',
    price: 118.4,
    changePct: 1.15,
    volume: '980M',
    volatility: 0.0018,
    sentiment: 88,
    mentions: 5900,
    yield12m: 14.2,
    summary: 'Maior REIT logístico do planeta com galpões urbanos estratégicos e conversão para data centers edge.',
    fundamentals: [
      { label: 'P/FFO (12m)', value: '20,8x' },
      { label: 'Cap Rate', value: '6,2% a.a.' },
      { label: 'Vacância', value: '3,8%' },
      { label: 'Dividend Yield', value: '3,35%' },
      { label: 'Área Global', value: '1,2 Bi sq ft' },
      { label: 'Rating', value: 'A (S&P)' }
    ]
  },
  {
    id: 'O',
    ticker: 'O',
    name: 'Realty Income Corp (REIT Mensal)',
    category: 'fiis',
    currency: 'US$',
    price: 58.9,
    changePct: 0.56,
    volume: '620M',
    volatility: 0.0014,
    sentiment: 87,
    mentions: 6400,
    yield12m: 11.4,
    summary: 'The Monthly Dividend Company — mais de 15.400 imóveis comerciais com contratos Triple-Net (NNN).',
    fundamentals: [
      { label: 'P/FFO (12m)', value: '13,9x' },
      { label: 'Cap Rate', value: '7,1% a.a.' },
      { label: 'Vacância', value: '1,3%' },
      { label: 'Dividend Yield', value: '5,48%' },
      { label: 'Dividendo', value: 'Mensal (US$)' },
      { label: 'Contratos NNN', value: '9,4 anos' }
    ]
  },
  {
    id: 'IPCA2035',
    ticker: 'TESOURO IPCA+',
    name: 'Tesouro IPCA+ 2035 (Taxa Real)',
    category: 'rendafixa',
    currency: '% a.a.',
    price: 6.84,
    changePct: 0.44,
    volume: '4,8B',
    volatility: 0.0007,
    sentiment: 95,
    mentions: 15400,
    yield12m: 14.8,
    summary: 'Juro real próximo de 7% acima da inflação — oportunidade histórica de travamento de longo prazo.',
    fundamentals: [
      { label: 'Taxa Real', value: 'IPCA + 6,84%' },
      { label: 'Duration', value: '7,4 anos' },
      { label: 'Vencimento', value: '15/05/2035' },
      { label: 'Indexador', value: 'IPCA (IBGE)' },
      { label: 'Liquidez', value: 'D+0 (Tesouro)' },
      { label: 'Risco Soberano', value: 'Brasil (BB)' }
    ]
  },
  {
    id: 'SELIC2029',
    ticker: 'TESOURO SELIC',
    name: 'Tesouro Selic 2029 (Pós-Fixado)',
    category: 'rendafixa',
    currency: '% a.a.',
    price: 12.25,
    changePct: 0.05,
    volume: '9,2B',
    volatility: 0.0002,
    sentiment: 94,
    mentions: 13200,
    yield12m: 12.25,
    summary: 'Liquidez diária imediata com baixíssima volatilidade e carrego elevado atrelado à Selic.',
    fundamentals: [
      { label: 'Taxa Base', value: 'Selic + 0,11%' },
      { label: 'Duration', value: '0,01 ano' },
      { label: 'Vencimento', value: '01/03/2029' },
      { label: 'Indexador', value: 'Taxa Selic' },
      { label: 'Liquidez', value: 'Imediata D+0' },
      { label: 'Volatilidade', value: '0,04% a.a.' }
    ]
  },
  {
    id: 'BTC',
    ticker: 'BTC',
    name: 'Bitcoin Spot Global (Binance WS)',
    category: 'cripto',
    currency: 'US$',
    price: 104850.0,
    changePct: 4.18,
    volume: '62,4B',
    volatility: 0.0042,
    sentiment: 91,
    mentions: 31200,
    yield12m: 88.5,
    summary: 'Fluxo institucional contínuo via ETFs spot globais e adoção como reserva digital corporativa.',
    fundamentals: [
      { label: 'Market Cap', value: 'US$ 2,07 Tri' },
      { label: 'Dominância', value: '56,4%' },
      { label: 'Volat. 30d', value: '38,2% a.a.' },
      { label: 'Fluxo ETF 7d', value: '+US$ 1,42 Bi' },
      { label: 'Oferta Circ.', value: '19,82M BTC' },
      { label: 'Hashrate', value: '745 EH/s' }
    ]
  },
  {
    id: 'ETH',
    ticker: 'ETH',
    name: 'Ethereum Network (Binance WS)',
    category: 'cripto',
    currency: 'US$',
    price: 3890.5,
    changePct: 2.65,
    volume: '24,1B',
    volatility: 0.0039,
    sentiment: 84,
    mentions: 17400,
    yield12m: 52.3,
    summary: 'Principal camada de liquidação para tokenização de ativos reais (RWA) e finanças descentralizadas.',
    fundamentals: [
      { label: 'Market Cap', value: 'US$ 468 Bi' },
      { label: 'Dominância', value: '13,1%' },
      { label: 'Staking Yield', value: '3,4% a.a.' },
      { label: 'TVL DeFi', value: 'US$ 68,4 Bi' },
      { label: 'Queima Líq.', value: '-0,25% a.a.' },
      { label: 'L2 Rollups', value: '95+ redes' }
    ]
  },
  {
    id: 'SOL',
    ticker: 'SOL',
    name: 'Solana Network (Binance WS)',
    category: 'cripto',
    currency: 'US$',
    price: 218.4,
    changePct: 3.85,
    volume: '9,8B',
    volatility: 0.0046,
    sentiment: 88,
    mentions: 15900,
    yield12m: 112.4,
    summary: 'Alta capacidade de processamento paralelo com baixa latência e forte volume DEX.',
    fundamentals: [
      { label: 'Market Cap', value: 'US$ 104 Bi' },
      { label: 'Dominância', value: '3,2%' },
      { label: 'TPS Real', value: '4.200+ tx/s' },
      { label: 'Staking Yield', value: '6,8% a.a.' },
      { label: 'TVL DeFi', value: 'US$ 9,4 Bi' },
      { label: 'Finalidade', value: '400 ms' }
    ]
  },
  {
    id: 'USDBRL',
    ticker: 'USD/BRL',
    name: 'Dólar Comercial (AwesomeAPI)',
    category: 'commodities',
    currency: 'R$',
    price: 5.68,
    changePct: -0.48,
    volume: '18,7B',
    volatility: 0.0018,
    sentiment: 66,
    mentions: 16800,
    yield12m: 8.4,
    summary: 'Diferencial de juros favorável ao Real equilibra incertezas fiscais e fluxo comercial.',
    fundamentals: [
      { label: 'Cupom Cambial', value: '5,85% a.a.' },
      { label: 'Índice DXY', value: '104,20 pts' },
      { label: 'Reservas BCB', value: 'US$ 364 Bi' },
      { label: 'Balança 12m', value: '+US$ 82,4 Bi' },
      { label: 'Volat. 30d', value: '11,8% a.a.' },
      { label: 'Paridade PPP', value: 'R$ 4,95' }
    ]
  },
  {
    id: 'GOLD',
    ticker: 'OURO',
    name: 'Ouro Spot XAU/USD (Onça Troy)',
    category: 'commodities',
    currency: 'US$',
    price: 2785.4,
    changePct: 1.15,
    volume: '41,0B',
    volatility: 0.0016,
    sentiment: 90,
    mentions: 11500,
    yield12m: 28.9,
    summary: 'Acumulação recorde pelos bancos centrais globais consolida o metal como hedge monetário.',
    fundamentals: [
      { label: 'Compras BCs', value: '1.045 ton' },
      { label: 'Correl. DXY', value: '-0,68' },
      { label: 'Juro Real 10Y', value: '1,82% a.a.' },
      { label: 'Estoque ETFs', value: '3.210 ton' },
      { label: 'Volat. 30d', value: '13,2% a.a.' },
      { label: 'Retorno 5a', value: '+64,2%' }
    ]
  },
  {
    id: 'EQIX',
    ticker: 'EQIX',
    name: 'Equinix Inc (Data Centers REIT)',
    category: 'telecom',
    currency: 'US$',
    price: 942.6,
    changePct: 2.18,
    volume: '1,8B',
    volatility: 0.0021,
    sentiment: 93,
    mentions: 8400,
    yield12m: 26.4,
    summary: 'Líder mundial em interconexão privada (Equinix Fabric) com 264 data centers em 33 países.',
    fundamentals: [
      { label: 'P/FFO (12m)', value: '26,4x' },
      { label: 'Data Centers', value: '264 unid.' },
      { label: 'Interconexões', value: '478.000+' },
      { label: 'PUE Médio', value: '1,39' },
      { label: 'Dividend Yield', value: '1,92%' },
      { label: 'Renovável', value: '96%' }
    ]
  },
  {
    id: 'DLR',
    ticker: 'DLR',
    name: 'Digital Realty Trust (Hyperscale)',
    category: 'telecom',
    currency: 'US$',
    price: 184.35,
    changePct: 2.74,
    volume: '1,4B',
    volatility: 0.0024,
    sentiment: 90,
    mentions: 6900,
    yield12m: 31.8,
    summary: 'Backlog histórico de contratos hyperscale para treinamento de modelos fundacionais de IA.',
    fundamentals: [
      { label: 'P/FFO (12m)', value: '24,8x' },
      { label: 'Capacidade TI', value: '3,1 GW' },
      { label: 'Backlog IA', value: 'US$ 1,1 Bi' },
      { label: 'Ocupação', value: '84,6%' },
      { label: 'Dividend Yield', value: '2,85%' },
      { label: 'Regiões', value: '50+ Metros' }
    ]
  },
  {
    id: 'ANET',
    ticker: 'ANET',
    name: 'Arista Networks (800G AI Switching)',
    category: 'telecom',
    currency: 'US$',
    price: 118.9,
    changePct: 3.65,
    volume: '3,9B',
    volatility: 0.0032,
    sentiment: 94,
    mentions: 9800,
    yield12m: 54.2,
    summary: 'Switches Ethernet 400G/800G de ultra-baixa latência para interconectar mega-clusters de GPUs.',
    fundamentals: [
      { label: 'P/L (12m)', value: '42,5x' },
      { label: 'EV/EBITDA', value: '34,8x' },
      { label: 'ROE', value: '33,4%' },
      { label: 'Margem Bruta', value: '64,6%' },
      { label: 'Caixa Líq.', value: 'US$ 7,4 Bi' },
      { label: 'Share 800G', value: '44%' }
    ]
  },
  {
    id: 'AMT',
    ticker: 'AMT',
    name: 'American Tower Corp (5G & Edge)',
    category: 'telecom',
    currency: 'US$',
    price: 214.8,
    changePct: 1.12,
    volume: '1,1B',
    volatility: 0.0019,
    sentiment: 82,
    mentions: 4600,
    yield12m: 15.6,
    summary: 'Torres de telecomunicações 5G globais e data centers CoreSite na borda da rede.',
    fundamentals: [
      { label: 'P/FFO (12m)', value: '20,2x' },
      { label: 'Torres Ativas', value: '224.000+' },
      { label: 'Prazo Médio', value: '7,4 anos' },
      { label: 'Dividend Yield', value: '3,18%' },
      { label: 'Dív. Líq/EBITDA', value: '4,8x' },
      { label: 'Reajuste', value: 'Inflação + Spread' }
    ]
  },
  {
    id: 'VIVT3',
    ticker: 'VIVT3',
    name: 'Telefônica Brasil (Vivo Fibra & 5G)',
    category: 'telecom',
    currency: 'R$',
    price: 54.2,
    changePct: 0.94,
    volume: '310M',
    volatility: 0.0015,
    sentiment: 86,
    mentions: 5100,
    yield12m: 18.9,
    summary: 'Liderança nacional em fibra óptica FTTH e 5G Standalone com forte crescimento B2B Cloud.',
    fundamentals: [
      { label: 'P/L (12m)', value: '14,8x' },
      { label: 'EV/EBITDA', value: '4,6x' },
      { label: 'Casas FTTH', value: '28,4 mi' },
      { label: 'Dividend Yield', value: '6,85%' },
      { label: 'B2B Cloud', value: '+24% a.a.' },
      { label: 'Dív. Líq/EBITDA', value: '0,6x' }
    ]
  },
  {
    id: 'TIMS3',
    ticker: 'TIMS3',
    name: 'TIM Brasil ON (5G & IoT)',
    category: 'telecom',
    currency: 'R$',
    price: 18.65,
    changePct: 1.32,
    volume: '245M',
    volatility: 0.0017,
    sentiment: 85,
    mentions: 4400,
    yield12m: 21.4,
    summary: 'Maior cobertura 5G do país e liderança em conectividade IoT industrial e agronegócio.',
    fundamentals: [
      { label: 'P/L (12m)', value: '13,2x' },
      { label: 'EV/EBITDA', value: '4,1x' },
      { label: 'Cobertura 5G', value: '540+ cidades' },
      { label: 'Dividend Yield', value: '7,40%' },
      { label: 'Margem EBITDA', value: '49,8%' },
      { label: 'Agro IoT', value: '19 mi ha' }
    ]
  },
  {
    id: 'EQTL3',
    ticker: 'EQTL3',
    name: 'Equatorial Energia ON (B3)',
    category: 'energia',
    currency: 'R$',
    price: 34.85,
    changePct: 1.45,
    volume: '412M',
    volatility: 0.0018,
    sentiment: 88,
    mentions: 5800,
    yield12m: 21.8,
    summary: 'Distribuição e transmissão elétrica de alta eficiência no Nordeste e Centro-Oeste.',
    fundamentals: [
      { label: 'P/L (12m)', value: '11,4x' },
      { label: 'EV/EBITDA', value: '7,2x' },
      { label: 'ROE', value: '18,9%' },
      { label: 'RAB Regulatória', value: 'R$ 42,8 Bi' },
      { label: 'Dív. Líq/EBITDA', value: '3,1x' },
      { label: 'Perdas', value: '-60 bps' }
    ]
  },
  {
    id: 'EGIE3',
    ticker: 'EGIE3',
    name: 'Engie Brasil Energia ON (B3)',
    category: 'energia',
    currency: 'R$',
    price: 43.9,
    changePct: 0.92,
    volume: '285M',
    volatility: 0.0014,
    sentiment: 87,
    mentions: 5200,
    yield12m: 19.4,
    summary: 'Maior geradora privada 100% renovável do Brasil com PPAs de longo prazo para data centers.',
    fundamentals: [
      { label: 'P/L (12m)', value: '10,2x' },
      { label: 'EV/EBITDA', value: '6,8x' },
      { label: 'Matriz Limpa', value: '100%' },
      { label: 'Dividend Yield', value: '7,85%' },
      { label: 'Capacidade', value: '10,8 GW' },
      { label: 'Dív. Líq/EBITDA', value: '2,4x' }
    ]
  },
  {
    id: 'TAEE11',
    ticker: 'TAEE11',
    name: 'Taesa Units (Transmissão B3)',
    category: 'energia',
    currency: 'R$',
    price: 35.6,
    changePct: 0.58,
    volume: '198M',
    volatility: 0.0011,
    sentiment: 85,
    mentions: 6700,
    yield12m: 16.2,
    summary: 'Linhas de transmissão de extra-alta tensão (230kV/500kV) com RAP indexada à inflação.',
    fundamentals: [
      { label: 'P/L (12m)', value: '8,9x' },
      { label: 'EV/EBITDA', value: '7,6x' },
      { label: 'Margem EBITDA', value: '84,2%' },
      { label: 'Dividend Yield', value: '9,40%' },
      { label: 'Linhas Ativas', value: '14.900 km' },
      { label: 'Indexação RAP', value: 'IPCA / IGP-M' }
    ]
  },
  {
    id: 'CEG',
    ticker: 'CEG',
    name: 'Constellation Energy (NASDAQ)',
    category: 'energia',
    currency: 'US$',
    price: 256.4,
    changePct: 3.18,
    volume: '3,4B',
    volatility: 0.0033,
    sentiment: 94,
    mentions: 11800,
    yield12m: 78.5,
    summary: 'Maior frota nuclear livre de carbono dos EUA abastecendo mega data centers de IA 24/7.',
    fundamentals: [
      { label: 'P/L (12m)', value: '29,4x' },
      { label: 'EV/EBITDA', value: '18,6x' },
      { label: 'Cap. Nuclear', value: '22,1 GW' },
      { label: 'Fator Capac.', value: '94,6%' },
      { label: 'Backlog IA', value: '4,2 GW' },
      { label: 'ROE', value: '24,8%' }
    ]
  },
  {
    id: 'VST',
    ticker: 'VST',
    name: 'Vistra Corp (NYSE • Power & BESS)',
    category: 'energia',
    currency: 'US$',
    price: 158.75,
    changePct: 3.74,
    volume: '2,9B',
    volatility: 0.0037,
    sentiment: 92,
    mentions: 10200,
    yield12m: 96.4,
    summary: 'Geração despachável e armazenamento em baterias (BESS) no Texas para clusters de GPU.',
    fundamentals: [
      { label: 'P/L (12m)', value: '22,8x' },
      { label: 'EV/EBITDA', value: '13,4x' },
      { label: 'Capacidade', value: '41,0 GW' },
      { label: 'Baterias BESS', value: '1,9 GW' },
      { label: 'FCF Yield', value: '7,4%' },
      { label: 'Recompra', value: 'US$ 2,2 Bi' }
    ]
  },
  {
    id: 'VRT',
    ticker: 'VRT',
    name: 'Vertiv Holdings (Liquid Cooling)',
    category: 'energia',
    currency: 'US$',
    price: 134.2,
    changePct: 2.95,
    volume: '3,1B',
    volatility: 0.0031,
    sentiment: 95,
    mentions: 10900,
    yield12m: 69.2,
    summary: 'Líder global em refrigeração líquida (Direct-to-Chip) e distribuição elétrica crítica.',
    fundamentals: [
      { label: 'P/L (12m)', value: '34,6x' },
      { label: 'EV/EBITDA', value: '23,9x' },
      { label: 'Book-to-Bill', value: '1,4x' },
      { label: 'Backlog', value: 'US$ 7,9 Bi' },
      { label: 'Margem Op.', value: '19,8%' },
      { label: 'Aliança', value: 'NVIDIA Ref.' }
    ]
  }
];

const GLOBAL_ECONOMIES = [
  {
    id: 'USA',
    name: 'Estados Unidos',
    flag: '🇺🇸',
    lat: 39.8,
    lon: -98.5,
    color: '#38bdf8',
    status: 'Expansão Moderada / Ciclo IA',
    gdpGrowth: '+2,4% a.a.',
    interestRate: '4,25% - 4,50% (Fed)',
    inflation: '2,5% (CPI)',
    indexName: 'S&P 500',
    indexValue: '6.142,80',
    indexChange: '+1,12%',
    currency: 'USD (DXY 104,2)',
    summary: 'Economia americana impulsionada por investimentos recordes em data centers, semicondutores e produtividade.',
    highlights: [
      'Capex de IA das Big Techs supera US$ 280 bilhões ao ano.',
      'Treasuries de 10 anos próximos a 4,15% atraem fluxo institucional.',
      'Mercado de trabalho equilibrado sustenta pouso suave.'
    ]
  },
  {
    id: 'BRA',
    name: 'Brasil',
    flag: '🇧🇷',
    lat: -14.2,
    lon: -51.9,
    color: '#10b981',
    status: 'Juros Reais Elevados & Superávit Comercial',
    gdpGrowth: '+2,8% a.a.',
    interestRate: '12,25% (Selic)',
    inflation: '4,45% (IPCA)',
    indexName: 'IBOVESPA',
    indexValue: '134.890 pts',
    indexChange: '+0,84%',
    currency: 'BRL (R$ 5,68/USD)',
    summary: 'Brasil combina atividade resiliente e superávit comercial com um dos maiores juros reais do mundo.',
    highlights: [
      'Tesouro IPCA+ entrega juro real próximo a 6,84% a.a.',
      'Exportações de petróleo, minério e agro garantem balança robusta.',
      'Nordeste emerge como polo estratégico de energia limpa e cabos submarinos.'
    ]
  },
  {
    id: 'EUR',
    name: 'União Europeia',
    flag: '🇪🇺',
    lat: 50.1,
    lon: 10.4,
    color: '#818cf8',
    status: 'Afrouxamento Monetário & Soberania Cloud',
    gdpGrowth: '+1,2% a.a.',
    interestRate: '3,00% (BCE)',
    inflation: '2,1% (HICP)',
    indexName: 'EURO STOXX 50',
    indexValue: '5.085,40',
    indexChange: '+0,65%',
    currency: 'EUR (US$ 1,085)',
    summary: 'Inflação próxima à meta de 2% permite ao BCE reduzir juros e reativar investimentos industriais.',
    highlights: [
      'Regulação GDPR e EU AI Act impulsionam data centers soberanos em Frankfurt.',
      'Setores de energia limpa e automação industrial lideram fluxo.',
      'Queda nos custos energéticos melhora competitividade.'
    ]
  },
  {
    id: 'CHN',
    name: 'China',
    flag: '🇨🇳',
    lat: 35.8,
    lon: 104.1,
    color: '#f43f5e',
    status: 'Estímulos Fiscais & Transição Verde',
    gdpGrowth: '+4,7% a.a.',
    interestRate: '3,10% (LPR 1A)',
    inflation: '0,6% (CPI)',
    indexName: 'CSI 300',
    indexValue: '4.120,30',
    indexChange: '+1,95%',
    currency: 'CNY (7,18/USD)',
    summary: 'Estímulos monetários do PBoC e liderança em veículos elétricos e baterias sustentam o crescimento.',
    highlights: [
      'Injeção de liquidez impulsiona bolsas asiáticas e commodities metálicas.',
      'Exportações de alta tecnologia compensam ajuste imobiliário.',
      'Demanda firme por minério de ferro e soja beneficia o Brasil.'
    ]
  },
  {
    id: 'JPN',
    name: 'Japão',
    flag: '🇯🇵',
    lat: 36.2,
    lon: 138.2,
    color: '#f59e0b',
    status: 'Normalização Monetária & Robótica',
    gdpGrowth: '+1,4% a.a.',
    interestRate: '0,50% (BoJ)',
    inflation: '2,3% (Core CPI)',
    indexName: 'NIKKEI 225',
    indexValue: '39.840,00',
    indexChange: '+1,48%',
    currency: 'JPY (149,5/USD)',
    summary: 'Reformas de governança corporativa e subsídios a semicondutores atraem capital estrangeiro.',
    highlights: [
      'Recompras recordes de ações na Bolsa de Tóquio.',
      'Investimentos estatais em data centers soberanos de IA e redes ópticas.',
      'Aumento salarial real consolida saída da deflação.'
    ]
  },
  {
    id: 'GBR',
    name: 'Reino Unido',
    flag: '🇬🇧',
    lat: 54.0,
    lon: -2.5,
    color: '#c084fc',
    status: 'Desinflação & Hub Financeiro',
    gdpGrowth: '+1,5% a.a.',
    interestRate: '4,50% (BoE)',
    inflation: '2,2% (CPI)',
    indexName: 'FTSE 100',
    indexValue: '8.390,20',
    indexChange: '+0,52%',
    currency: 'GBP (US$ 1,278)',
    summary: 'Banco da Inglaterra conduz cortes graduais mantendo Londres como centro financeiro europeu.',
    highlights: [
      'Bancos e seguradoras entregam dividendos atrativos.',
      'Forte ecossistema de IA e fintechs em Londres.',
      'Libra esterlina resiliente frente às moedas do G10.'
    ]
  }
];

const TELECOM_HUBS = [
  {
    id: 'FOR',
    name: 'Fortaleza • Brasil (Praia do Futuro)',
    flag: '🇧🇷',
    lat: -3.73,
    lon: -38.52,
    color: '#10b981',
    role: '2º Maior Entroncamento de Cabos Submarinos das Américas (16+ Sistemas)',
    activeUsersMillions: 468.4,
    totalCapacityTbps: 412,
    avgLatency: '58 ms Europa • 64 ms EUA',
    submarineCables: [
      'EllaLink (Direto Brasil ↔ Portugal/Europa sem passar pelos EUA)',
      'Monet & Junior (Google • Fortaleza ↔ Boca Raton / Santos)',
      'SACS (Angola Cables • Direto América do Sul ↔ África)',
      'Malbec & Firmina (Meta/Google • Cone Sul ↔ América do Norte)'
    ],
    connectionMix: [
      { type: 'Fibra Óptica (FTTH & Backbone)', pct: 52, color: 'bg-cyan-400' },
      { type: '5G / 5G Standalone', pct: 24, color: 'bg-emerald-400' },
      { type: '4G LTE Regional', pct: 16, color: 'bg-indigo-400' },
      { type: 'Interconexão Cloud / IA', pct: 5, color: 'bg-violet-400' },
      { type: 'Satélite LEO (Starlink)', pct: 3, color: 'bg-amber-400' }
    ],
    thesis: 'Menor latência da América do Sul para Europa e África aliada à energia renovável abundante do Nordeste.'
  },
  {
    id: 'IAD',
    name: 'Ashburn, Virgínia • EUA (Data Center Alley)',
    flag: '🇺🇸',
    lat: 39.04,
    lon: -77.48,
    color: '#38bdf8',
    role: 'Epicentro Global da Nuvem & Clusters IA (70% do Tráfego Mundial)',
    activeUsersMillions: 592.0,
    totalCapacityTbps: 1280,
    avgLatency: '12 ms Costa Leste • 68 ms Europa',
    submarineCables: [
      'Dunant & Grace Hopper (Google • EUA ↔ França/Espanha/UK)',
      'MAREA (Microsoft/Meta • 200 Tbps EUA ↔ Bilbao)',
      'Amitié & Havfrue (EUA ↔ Norte da Europa)',
      'Monet & Seabras-1 (Interconexão Direta América do Sul)'
    ],
    connectionMix: [
      { type: 'Fibra Óptica Corporativa & FTTH', pct: 46, color: 'bg-cyan-400' },
      { type: '5G Ultra Wideband', pct: 31, color: 'bg-emerald-400' },
      { type: 'Interconexão Cloud / GPUs IA', pct: 13, color: 'bg-violet-400' },
      { type: '4G LTE & IoT', pct: 7, color: 'bg-indigo-400' },
      { type: 'Satélite LEO', pct: 3, color: 'bg-amber-400' }
    ],
    thesis: 'Maior concentração computacional do planeta (> 4,5 GW ativos), impulsionando EQIX, DLR e ANET.'
  },
  {
    id: 'FRA',
    name: 'Frankfurt • Alemanha (Hub DE-CIX)',
    flag: '🇩🇪',
    lat: 50.11,
    lon: 8.68,
    color: '#818cf8',
    role: 'Maior Ponto de Troca de Tráfego (IXP) da Europa & Nuvem Soberana',
    activeUsersMillions: 748.5,
    totalCapacityTbps: 940,
    avgLatency: '14 ms Intra-Europa • 58 ms Fortaleza',
    submarineCables: [
      'Apollo & AEC-2 (Rotas Transatlânticas)',
      'EllaLink (Conexão Direta Europa ↔ Fortaleza)',
      'SEA-ME-WE 5 & PEACE (Europa ↔ Ásia)',
      'Cobra & NordLink (Backbone Nórdico)'
    ],
    connectionMix: [
      { type: 'Fibra Óptica (FTTH & B2B)', pct: 54, color: 'bg-cyan-400' },
      { type: '5G Standalone (Indústria 4.0)', pct: 27, color: 'bg-emerald-400' },
      { type: '4G LTE', pct: 10, color: 'bg-indigo-400' },
      { type: 'Cloud Soberana & IXP', pct: 7, color: 'bg-violet-400' },
      { type: 'Satélite LEO', pct: 2, color: 'bg-amber-400' }
    ],
    thesis: 'Leis de soberania de dados (GDPR e EU AI Act) aceleram demanda por data centers locais.'
  },
  {
    id: 'SIN',
    name: 'Singapura • Ásia (Hub ASEAN)',
    flag: '🇸🇬',
    lat: 1.35,
    lon: 103.81,
    color: '#f59e0b',
    role: 'Principal Entroncamento Submarino da Ásia-Pacífico',
    activeUsersMillions: 1890.0,
    totalCapacityTbps: 1110,
    avgLatency: '34 ms Tóquio • 48 ms Índia',
    submarineCables: [
      'SEA-ME-WE 6 (21.700 km Singapura ↔ Europa)',
      'Bifrost & Echo (Meta/Google • Singapura ↔ EUA)',
      'ADC (Asia Direct Cable • China, Japão e Singapura)',
      'Indigo West/Central (Austrália)'
    ],
    connectionMix: [
      { type: '5G Móvel & Super-Apps', pct: 41, color: 'bg-emerald-400' },
      { type: 'Fibra Óptica Urbana (10 Gbps)', pct: 38, color: 'bg-cyan-400' },
      { type: '4G LTE', pct: 13, color: 'bg-indigo-400' },
      { type: 'Cloud IA & Finanças', pct: 6, color: 'bg-violet-400' },
      { type: 'Satélite LEO', pct: 2, color: 'bg-amber-400' }
    ],
    thesis: 'Digitalização acelerada na Índia e Sudeste Asiático gera demanda estrutural por capacidade submarina.'
  },
  {
    id: 'TYO',
    name: 'Tóquio • Japão (Gateway Transpacífico)',
    flag: '🇯🇵',
    lat: 35.67,
    lon: 139.65,
    color: '#f43f5e',
    role: 'Backbone Transpacífico de Ultra-Velocidade & Pesquisa 6G',
    activeUsersMillions: 1420.0,
    totalCapacityTbps: 980,
    avgLatency: '34 ms Singapura • 88 ms Costa Oeste EUA',
    submarineCables: [
      'JUPITER (400 Tbps • Japão ↔ EUA e Filipinas)',
      'FASTER & PLCN (Transpacífico)',
      'Topaz (Google • Japão ↔ Canadá)',
      'APG (Asia Pacific Gateway)'
    ],
    connectionMix: [
      { type: 'Fibra Óptica Ultra-Rápida', pct: 49, color: 'bg-cyan-400' },
      { type: '5G Standalone & Robótica', pct: 34, color: 'bg-emerald-400' },
      { type: 'Interconexão Cloud IA & HPC', pct: 9, color: 'bg-violet-400' },
      { type: '4G LTE', pct: 6, color: 'bg-indigo-400' },
      { type: 'Satélite LEO', pct: 2, color: 'bg-amber-400' }
    ],
    thesis: 'Subsídios estatais japoneses impulsionam data centers soberanos de IA e redes ópticas IOWN.'
  },
  {
    id: 'JNB',
    name: 'Joanesburgo / Cabo • África (Rota 2Africa)',
    flag: '🇿🇦',
    lat: -26.2,
    lon: 28.04,
    color: '#c084fc',
    role: 'Fronteira de Maior Crescimento de Usuários Conectados',
    activeUsersMillions: 721.0,
    totalCapacityTbps: 540,
    avgLatency: '62 ms Fortaleza (SACS) • 118 ms Europa',
    submarineCables: [
      '2Africa (45.000 km contornando o continente africano)',
      'Equiano (Google • 20x capacidade na costa oeste)',
      'SACS (Conexão direta Angola/África ↔ Fortaleza)',
      'WACS & EASSy'
    ],
    connectionMix: [
      { type: '4G LTE (Inclusão Digital)', pct: 46, color: 'bg-indigo-400' },
      { type: '5G Móvel & FWA', pct: 23, color: 'bg-emerald-400' },
      { type: 'Fibra Óptica B2B', pct: 21, color: 'bg-cyan-400' },
      { type: 'Satélite LEO (Starlink)', pct: 6, color: 'bg-amber-400' },
      { type: 'Cloud Regional & Fintechs', pct: 4, color: 'bg-violet-400' }
    ],
    thesis: 'Cabos 2Africa e Equiano reduziram custos de trânsito IP em mais de 60%, destravando data centers locais.'
  }
];

const DC_ENERGY_REGIONS = [
  {
    id: 'NE_BR',
    shortName: 'Nordeste • Pecém/FOR',
    name: 'Nordeste Brasil (Fortaleza / Pecém - CE)',
    flag: '🇧🇷',
    lat: -3.73,
    lon: -38.52,
    defaultTempC: 28.2,
    renewablePct: 94,
    tariffUsdMwh: 51,
    tariffLocal: 'R$ 285 / MWh (US$ 51)',
    gridHeadroomMw: 1850,
    queueMonths: '8 a 14 meses',
    baselinePue: 1.24,
    capexPerMwUsd: 7.4,
    defaultColoUsdKw: 148,
    edgeNote: 'Energia eólica/solar barata, 1.850 MW de folga na rede 500kV e 16+ cabos submarinos diretos para EUA e Europa.',
    substations: [
      { id: 'SE-PECEM2', name: 'SE Pecém II (500 / 230 kV)', operator: 'Chesf / Eletrobras', contractedMw: 620, availableMw: 880, accessMonths: 10 },
      { id: 'SE-FOR2', name: 'SE Fortaleza II (230 / 69 kV)', operator: 'Chesf / Enel CE', contractedMw: 410, availableMw: 390, accessMonths: 9 }
    ]
  },
  {
    id: 'SE_BR',
    shortName: 'Sudeste • SP/Campinas',
    name: 'Sudeste Brasil (Campinas / Barueri - SP)',
    flag: '🇧🇷',
    lat: -22.9,
    lon: -47.06,
    defaultTempC: 24.0,
    renewablePct: 84,
    tariffUsdMwh: 65,
    tariffLocal: 'R$ 365 / MWh (US$ 65)',
    gridHeadroomMw: 640,
    queueMonths: '18 a 30 meses',
    baselinePue: 1.32,
    capexPerMwUsd: 8.6,
    defaultColoUsdKw: 162,
    edgeNote: 'Menor latência para B3 e IX.br SP (< 3ms), mas com filas de acesso ONS acima de 24 meses.',
    substations: [
      { id: 'SE-SUMARE', name: 'SE Sumaré / Campinas (440 kV)', operator: 'ISA CTEEP', contractedMw: 780, availableMw: 320, accessMonths: 22 },
      { id: 'SE-EDGARD', name: 'SE Edgard de Souza / Barueri (345 kV)', operator: 'ISA CTEEP / Enel', contractedMw: 910, availableMw: 140, accessMonths: 30 }
    ]
  },
  {
    id: 'US_VA',
    shortName: 'Virgínia • Ashburn',
    name: 'Virgínia do Norte (Ashburn - EUA)',
    flag: '🇺🇸',
    lat: 39.04,
    lon: -77.48,
    defaultTempC: 11.8,
    renewablePct: 38,
    tariffUsdMwh: 78,
    tariffLocal: 'US$ 78 / MWh (PJM)',
    gridHeadroomMw: 310,
    queueMonths: '36 a 60 meses',
    baselinePue: 1.28,
    capexPerMwUsd: 11.2,
    defaultColoUsdKw: 192,
    edgeNote: 'Maior demanda cloud do mundo (US$ 192/kW), porém severamente limitado por gargalos de transmissão 500kV.',
    substations: [
      { id: 'SE-ASH500', name: 'SE Ashburn / Brambleton (500 kV)', operator: 'Dominion Energy', contractedMw: 1950, availableMw: 120, accessMonths: 48 }
    ]
  },
  {
    id: 'US_TX',
    shortName: 'Texas • Dallas/ERCOT',
    name: 'Texas (Dallas / Abilene - EUA)',
    flag: '🇺🇸',
    lat: 32.78,
    lon: -96.8,
    defaultTempC: 18.5,
    renewablePct: 56,
    tariffUsdMwh: 46,
    tariffLocal: 'US$ 46 / MWh (ERCOT)',
    gridHeadroomMw: 2400,
    queueMonths: '14 a 22 meses',
    baselinePue: 1.3,
    capexPerMwUsd: 9.4,
    defaultColoUsdKw: 158,
    edgeNote: 'Principal polo de expansão para mega-clusters de treinamento IA (100+ MW) nos EUA.',
    substations: [
      { id: 'SE-DFW345', name: 'SE Midlothian / Dallas South (345 kV)', operator: 'Oncor / ERCOT', contractedMw: 1120, availableMw: 1350, accessMonths: 16 }
    ]
  },
  {
    id: 'EU_FRA',
    shortName: 'Europa • Frankfurt',
    name: 'Europa Central (Frankfurt - Alemanha)',
    flag: '🇩🇪',
    lat: 50.11,
    lon: 8.68,
    defaultTempC: 8.2,
    renewablePct: 54,
    tariffUsdMwh: 142,
    tariffLocal: '€ 131 / MWh (US$ 142)',
    gridHeadroomMw: 220,
    queueMonths: '36 a 54 meses',
    baselinePue: 1.26,
    capexPerMwUsd: 12.6,
    defaultColoUsdKw: 208,
    edgeNote: 'Tarifa elétrica elevada, compensada por aluguéis premium sustentados por leis de soberania GDPR.',
    substations: [
      { id: 'SE-FRA380', name: 'SE Frankfurt Südwest (380 kV)', operator: 'Amprion / Mainova', contractedMw: 1420, availableMw: 220, accessMonths: 44 }
    ]
  },
  {
    id: 'EU_NORD',
    shortName: 'Nórdicos • Suécia',
    name: 'Nórdicos (Luleå / Estocolmo - Suécia)',
    flag: '🇸🇪',
    lat: 65.58,
    lon: 22.15,
    defaultTempC: -3.2,
    renewablePct: 99,
    tariffUsdMwh: 34,
    tariffLocal: 'SEK 360 / MWh (US$ 34)',
    gridHeadroomMw: 2100,
    queueMonths: '10 a 16 meses',
    baselinePue: 1.12,
    capexPerMwUsd: 9.1,
    defaultColoUsdKw: 138,
    edgeNote: 'Menor tarifa e melhor PUE térmico do planeta (1.12) graças ao free-cooling subártico.',
    substations: [
      { id: 'SE-LULEA400', name: 'SE Svartbyn / Luleå (400 kV)', operator: 'Svenska Kraftnät', contractedMw: 510, availableMw: 1450, accessMonths: 11 }
    ]
  }
];

const COOLING_OPTIONS = [
  { id: 'air', name: 'Air Cooling Tradicional', maxKw: 20, pueDelta: 0.14, capexMult: 0.94, wue: 1.45 },
  { id: 'rdhx', name: 'Rear-Door Heat Exchanger', maxKw: 45, pueDelta: 0.05, capexMult: 1.0, wue: 0.42 },
  { id: 'dtc', name: 'Direct-to-Chip Liquid Cooling', maxKw: 120, pueDelta: -0.04, capexMult: 1.09, wue: 0.12 },
  { id: 'immersion', name: 'Two-Phase Immersion Cooling', maxKw: 150, pueDelta: -0.07, capexMult: 1.16, wue: 0.02 }
];

const HEATMAP_SECTORS = [
  { id: 'all', label: 'Todos os Setores' },
  { id: 'Tech & IA', label: 'Tech & IA' },
  { id: 'Telecom & DC', label: 'Telecom & DC' },
  { id: 'Energia & Utilities', label: 'Energia & Utilities' },
  { id: 'Bancos & Financeiro', label: 'Bancos & Financeiro' },
  { id: 'Commodities', label: 'Commodities' },
  { id: 'Imobiliário & FIIs', label: 'Imobiliário & FIIs' },
  { id: 'Cripto', label: 'Cripto' }
];

const ASSET_SECTOR_META = {
  NVDA: { sector: 'Tech & IA', capB: 3420 },
  AAPL: { sector: 'Tech & IA', capB: 3680 },
  MSFT: { sector: 'Tech & IA', capB: 3340 },
  ANET: { sector: 'Tech & IA', capB: 152 },
  EQIX: { sector: 'Telecom & DC', capB: 91 },
  DLR: { sector: 'Telecom & DC', capB: 61 },
  AMT: { sector: 'Telecom & DC', capB: 101 },
  VIVT3: { sector: 'Telecom & DC', capB: 18 },
  TIMS3: { sector: 'Telecom & DC', capB: 9 },
  CEG: { sector: 'Energia & Utilities', capB: 82 },
  VST: { sector: 'Energia & Utilities', capB: 54 },
  VRT: { sector: 'Energia & Utilities', capB: 51 },
  EQTL3: { sector: 'Energia & Utilities', capB: 12 },
  EGIE3: { sector: 'Energia & Utilities', capB: 8 },
  TAEE11: { sector: 'Energia & Utilities', capB: 4 },
  ITUB4: { sector: 'Bancos & Financeiro', capB: 64 },
  PETR4: { sector: 'Commodities', capB: 92 },
  VALE3: { sector: 'Commodities', capB: 52 },
  GOLD: { sector: 'Commodities', capB: 1850 },
  USDBRL: { sector: 'Commodities', capB: 420 },
  HGLG11: { sector: 'Imobiliário & FIIs', capB: 6 },
  MXRF11: { sector: 'Imobiliário & FIIs', capB: 4 },
  KNCR11: { sector: 'Imobiliário & FIIs', capB: 7 },
  KNRI11: { sector: 'Imobiliário & FIIs', capB: 4 },
  XPML11: { sector: 'Imobiliário & FIIs', capB: 5 },
  VISC11: { sector: 'Imobiliário & FIIs', capB: 3 },
  PLD: { sector: 'Imobiliário & FIIs', capB: 110 },
  O: { sector: 'Imobiliário & FIIs', capB: 52 },
  IPCA2035: { sector: 'Bancos & Financeiro', capB: 140 },
  SELIC2029: { sector: 'Bancos & Financeiro', capB: 190 },
  BTC: { sector: 'Cripto', capB: 2070 },
  ETH: { sector: 'Cripto', capB: 468 },
  SOL: { sector: 'Cripto', capB: 104 }
};

const DC_GANTT_PHASES = [
  {
    id: 'ons',
    code: 'F1',
    name: 'Parecer de Acesso ONS/Concessionária & Licenciamento Ambiental',
    baseStart: 0,
    baseDuration: 5,
    capexShare: 0.06,
    delayWeight: 0.45,
    deliverable: 'Aprovação de conexão 230/500kV, outorga hídrica e Licença de Instalação (LI).'
  },
  {
    id: 'civil',
    code: 'F2',
    name: 'Terraplanagem, Fundações & Estrutura Civil Blindada',
    baseStart: 4,
    baseDuration: 6,
    capexShare: 0.22,
    delayWeight: 0.15,
    deliverable: 'Lajes de alta carga (2.500 kg/m²), contenção e salas brancas.'
  },
  {
    id: 'substation',
    code: 'F3',
    name: 'Subestação Dedicada, Linhas & Transformadores de Potência',
    baseStart: 7,
    baseDuration: 8,
    capexShare: 0.28,
    delayWeight: 0.85,
    deliverable: 'Transformadores abaixadores 230kV/13.8kV, disjuntores GIS e barramentos.'
  },
  {
    id: 'cooling',
    code: 'F4',
    name: 'Chillers, Torres & Liquid Cooling (Direct-to-Chip / CDU)',
    baseStart: 11,
    baseDuration: 6,
    capexShare: 0.24,
    delayWeight: 0.55,
    deliverable: 'Unidades CDU de distribuição líquida para racks de 60–120 kW.'
  },
  {
    id: 'commissioning',
    code: 'F5',
    name: 'Geradores, UPS, Fibra Óptica & Comissionamento Tier III/IV (IST)',
    baseStart: 15,
    baseDuration: 4,
    capexShare: 0.2,
    delayWeight: 0.35,
    deliverable: 'Testes integrados de falha elétrica/térmica e emissão do Ready for Service (RFS).'
  }
];

const STRESS_SCENARIOS = [
  {
    id: 'base',
    name: 'Cenário Base Atual',
    badge: 'EQUILÍBRIO',
    desc: 'Selic 12,25%, Fed em corte gradual, dólar R$ 5,68 e expansão contínua de Capex em IA.',
    selicDelta: 0,
    usdTarget: 5.68,
    tariffDeltaPct: 0,
    shocks: { stocks: 0, fiis: 0, fixed: 0, crypto: 0 },
    var95: 6.4,
    maxDd: -9.8,
    hedgeAdvice: 'Manter núcleo em Tesouro IPCA+ 2035 (6,84% real) combinado com geração de caixa em FIIs CDI e líderes de infraestrutura IA.'
  },
  {
    id: 'selic15',
    name: 'Selic sobe para 15% + Dólar a R$ 6,20',
    badge: 'CHOQUE FISCAL & CÂMBIO',
    desc: 'Abertura forte da curva DI Futuro, pressão inflacionária e fuga de capital estrangeiro da B3.',
    selicDelta: 2.75,
    usdTarget: 6.2,
    tariffDeltaPct: 9,
    shocks: { stocks: -8.5, fiis: -11.2, fixed: 2.4, crypto: 6.8 },
    var95: 13.8,
    maxDd: -19.4,
    hedgeAdvice: 'Aumentar alocação em Tesouro Selic / FIIs de Papel CDI (KNCR11) e ativos dolarizados (NVDA, EQIX, Ouro) para neutralizar desvalorização do Real.'
  },
  {
    id: 'energy_crisis',
    name: 'Crise Energética / Racionamento & Alta MWh',
    badge: 'GARGALO FÍSICO',
    desc: 'Escassez hídrica e gargalo nas subestações elevam tarifas de MWh em +38% e atrasam conexões.',
    selicDelta: 1.0,
    usdTarget: 5.9,
    tariffDeltaPct: 38,
    shocks: { stocks: -4.2, fiis: -3.5, fixed: -0.8, crypto: -6.0 },
    var95: 11.2,
    maxDd: -15.6,
    hedgeAdvice: 'Priorizar Data Centers com PPAs renováveis de longo prazo no Nordeste (Pecém/FOR) e geradoras/transmissoras (EGIE3, TAEE11, CEG).'
  },
  {
    id: 'ai_boom',
    name: 'Boom Global de Capex em IA & Data Centers',
    badge: 'EXPANSÃO ACELERADA',
    desc: 'Hyperscalers dobram pedidos de clusters GPU 800G e contratos de colocation saltam +22%.',
    selicDelta: -0.5,
    usdTarget: 5.45,
    tariffDeltaPct: 6,
    shocks: { stocks: 24.5, fiis: 7.4, fixed: 1.8, crypto: 28.0 },
    var95: 9.1,
    maxDd: -11.2,
    hedgeAdvice: 'Sobre-alocar na cadeia física da IA: semicondutores (NVDA), interconexão/DCs (EQIX, DLR, ANET) e liquid cooling (VRT).'
  },
  {
    id: 'us_recession',
    name: 'Recessão nos EUA & Corte Emergencial do Fed',
    badge: 'RISK-OFF GLOBAL',
    desc: 'Contração do PIB americano força o Fed a cortar juros rapidamente; Treasuries 10Y caem para 2,90%.',
    selicDelta: -1.5,
    usdTarget: 5.85,
    tariffDeltaPct: -12,
    shocks: { stocks: -16.8, fiis: 4.5, fixed: 8.6, crypto: -22.5 },
    var95: 16.5,
    maxDd: -24.1,
    hedgeAdvice: 'Renda Fixa prefixada/IPCA+ longa captura forte marcação a mercado positiva com a queda dos juros globais; Ouro atua como proteção.'
  }
];

function calcIofPctBrazil(days) {
  const table = [
    96, 93, 90, 86, 83, 80, 76, 73, 70, 66,
    63, 60, 56, 53, 50, 46, 43, 40, 36, 33,
    30, 26, 23, 20, 16, 13, 10, 6, 3
  ];
  const d = Math.max(1, Math.floor(safeNum(days, 30)));
  if (d >= 30) return 0;
  return table[d - 1] ?? 0;
}

function calcRegressiveIrBrazil(days) {
  const d = Math.max(1, Math.floor(safeNum(days, 365)));
  if (d <= 180) return 22.5;
  if (d <= 360) return 20.0;
  if (d <= 720) return 17.5;
  return 15.0;
}

const INITIAL_ALERT_RULES = [
  {
    id: 'rule-1',
    name: 'Rompimento Alta NVDA (Ciclo IA)',
    domain: 'price',
    targetId: 'NVDA',
    metric: 'price_above',
    threshold: 168.7,
    severity: 'opportunity',
    active: true,
    triggeredCount: 0,
    lastTriggeredAt: null
  },
  {
    id: 'rule-2',
    name: 'Sobrevenda RSI (14) < 35 em EQIX',
    domain: 'technical',
    targetId: 'EQIX',
    metric: 'rsi_below',
    threshold: 35,
    severity: 'opportunity',
    active: true,
    triggeredCount: 0,
    lastTriggeredAt: null
  },
  {
    id: 'rule-3',
    name: 'Margem Crítica SE Ashburn 500kV (< 119 MW)',
    domain: 'infra',
    targetId: 'SE-ASH500',
    metric: 'substation_below',
    threshold: 119,
    severity: 'critical',
    active: true,
    triggeredCount: 0,
    lastTriggeredAt: null
  },
  {
    id: 'rule-4',
    name: 'Pico Tráfego Cabos Submarinos Fortaleza (> 415 Tbps)',
    domain: 'infra',
    targetId: 'HUB-FOR',
    metric: 'telecom_above',
    threshold: 415,
    severity: 'info',
    active: true,
    triggeredCount: 0,
    lastTriggeredAt: null
  }
];

// ============================================================================
// 6. TRILHO HORIZONTAL DESLIZÁVEL (CLIQUE-E-ARRASTE + TOQUE + SETAS LATERAIS)
// ============================================================================
function HorizontalScrollTrack({ children, dragSuppressRef, trackClassName = '' }) {
  const ref = useRef(null);
  const drag = useRef({ down: false, startX: 0, scrollLeft: 0, moved: false });
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const checkEdges = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollWidth - el.clientWidth - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    checkEdges();
    const t = setTimeout(checkEdges, 100);
    window.addEventListener('resize', checkEdges);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', checkEdges);
    };
  }, [children, checkEdges]);

  const onMouseDown = (e) => {
    if (e.button !== 0 || !ref.current) return;
    drag.current = {
      down: true,
      startX: e.pageX - ref.current.offsetLeft,
      scrollLeft: ref.current.scrollLeft,
      moved: false
    };
  };

  const onMouseMove = (e) => {
    if (!drag.current.down || !ref.current) return;
    const x = e.pageX - ref.current.offsetLeft;
    const walk = x - drag.current.startX;
    if (Math.abs(walk) > 6) {
      drag.current.moved = true;
      if (dragSuppressRef) dragSuppressRef.current = true;
      ref.current.scrollLeft = drag.current.scrollLeft - walk * 1.15;
      checkEdges();
    }
  };

  const stopDrag = () => {
    if (!drag.current.down) return;
    drag.current.down = false;
    if (drag.current.moved && dragSuppressRef) {
      setTimeout(() => {
        if (dragSuppressRef) dragSuppressRef.current = false;
      }, 60);
    } else if (dragSuppressRef) {
      dragSuppressRef.current = false;
    }
  };

  const scrollByStep = (dir) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * 240, behavior: 'smooth' });
  };

  return (
    <div className="relative flex items-center">
      {canLeft && (
        <button
          type="button"
          onClick={() => scrollByStep(-1)}
          aria-label="Deslizar esquerda"
          className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:bg-cyan-500 hover:text-slate-950 mr-1.5 shrink-0 transition-all"
        >
          <Icons.ChevronLeft size={15} />
        </button>
      )}
      <div
        ref={ref}
        onScroll={checkEdges}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onTouchStart={() => {
          if (dragSuppressRef) dragSuppressRef.current = false;
        }}
        className={`flex-1 min-w-0 overflow-x-auto nexus-hide-scroll cursor-grab active:cursor-grabbing ${trackClassName}`}
      >
        {children}
      </div>
      {canRight && (
        <button
          type="button"
          onClick={() => scrollByStep(1)}
          aria-label="Deslizar direita"
          className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:bg-cyan-500 hover:text-slate-950 ml-1.5 shrink-0 transition-all"
        >
          <Icons.ChevronRight size={15} />
        </button>
      )}
    </div>
  );
}

// ============================================================================
// 7. GLOBO TERRESTRE 3D HOLOGRÁFICO GRANDE, REALISTA E INTERATIVO (CONTINENTES 3D)
// ============================================================================
function HolographicGlobe3D({ nodes, selectedNode, onSelectNode, arcs = [], title = 'PROJEÇÃO HOLOGRÁFICA 3D' }) {
  const [rotLon, setRotLon] = useState(48);
  const [rotLat, setRotLat] = useState(14);
  const [zoom, setZoom] = useState(1.0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [pulsePhase, setPulsePhase] = useState(0);
  const targetRotRef = useRef(null);
  const lastPos = useRef({ x: 0, y: 0 });
  const movedRef = useRef(false);

  const normalizeAngle = (deg) => {
    let a = deg % 360;
    if (a > 180) a -= 360;
    if (a < -180) a += 360;
    return a;
  };

  useEffect(() => {
    if (!selectedNode) return;
    targetRotRef.current = {
      lon: -selectedNode.lon,
      lat: Math.max(-42, Math.min(42, selectedNode.lat * 0.72))
    };
  }, [selectedNode]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulsePhase((p) => (p + 0.025) % 1);

      if (targetRotRef.current && !isDragging) {
        const t = targetRotRef.current;
        setRotLon((cur) => {
          const diff = normalizeAngle(t.lon - cur);
          if (Math.abs(diff) < 0.6) {
            targetRotRef.current = null;
            return t.lon;
          }
          return cur + diff * 0.14;
        });
        setRotLat((cur) => cur + (t.lat - cur) * 0.14);
      } else if (autoRotate && !isDragging) {
        setRotLon((prev) => (prev + 0.28) % 360);
      }
    }, 36);
    return () => clearInterval(timer);
  }, [autoRotate, isDragging]);

  const CX = 260;
  const CY = 260;
  const R = 192 * zoom;

  const project3D = React.useCallback(
    (lat, lon, altScale = 1) => {
      const phi = (lat * Math.PI) / 180;
      const lambda = ((lon + rotLon) * Math.PI) / 180;
      const tilt = (rotLat * Math.PI) / 180;

      const x0 = Math.cos(phi) * Math.sin(lambda);
      const y0 = Math.sin(phi);
      const z0 = Math.cos(phi) * Math.cos(lambda);

      const y1 = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
      const z1 = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);

      return {
        x: CX + x0 * R * altScale,
        y: CY - y1 * R * altScale,
        z: z1,
        visible: z1 > -0.05
      };
    },
    [rotLon, rotLat, R]
  );

  const slerpGeo = (lat1, lon1, lat2, lon2, t) => {
    const p1 = (lat1 * Math.PI) / 180;
    const l1 = (lon1 * Math.PI) / 180;
    const p2 = (lat2 * Math.PI) / 180;
    const l2 = (lon2 * Math.PI) / 180;

    const x1 = Math.cos(p1) * Math.cos(l1);
    const y1 = Math.cos(p1) * Math.sin(l1);
    const z1 = Math.sin(p1);

    const x2 = Math.cos(p2) * Math.cos(l2);
    const y2 = Math.cos(p2) * Math.sin(l2);
    const z2 = Math.sin(p2);

    const dot = Math.max(-1, Math.min(1, x1 * x2 + y1 * y2 + z1 * z2));
    const omega = Math.acos(dot);
    if (omega < 0.001) return { lat: lat1, lon: lon1 };
    const sinO = Math.sin(omega);
    const a = Math.sin((1 - t) * omega) / sinO;
    const b = Math.sin(t * omega) / sinO;

    const x = a * x1 + b * x2;
    const y = a * y1 + b * y2;
    const z = a * z1 + b * z2;

    return {
      lat: (Math.atan2(z, Math.sqrt(x * x + y * y)) * 180) / Math.PI,
      lon: (Math.atan2(y, x) * 180) / Math.PI
    };
  };

  const continentPaths = useMemo(() => {
    return CONTINENT_POLYGONS.map((cont) => {
      const projected = cont.coords.map(([lat, lon]) => {
        const p = project3D(lat, lon, 1);
        if (p.z >= 0) return { x: p.x, y: p.y, front: true };
        const dx = p.x - CX;
        const dy = p.y - CY;
        const dist = Math.hypot(dx, dy) || 1;
        return {
          x: CX + (dx / dist) * R,
          y: CY + (dy / dist) * R,
          front: false
        };
      });
      const frontCount = projected.filter((pt) => pt.front).length;
      if (frontCount < 2) return null;
      const d =
        projected
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
          .join(' ') + ' Z';
      return { ...cont, d, frontRatio: frontCount / projected.length };
    }).filter(Boolean);
  }, [project3D, R]);

  const handlePointerDown = (e) => {
    targetRotRef.current = null;
    setIsDragging(true);
    movedRef.current = false;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    lastPos.current = { x: clientX, y: clientY };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const dx = clientX - lastPos.current.x;
    const dy = clientY - lastPos.current.y;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) movedRef.current = true;
    lastPos.current = { x: clientX, y: clientY };
    setRotLon((prev) => (prev + dx * 0.45) % 360);
    setRotLat((prev) => Math.max(-52, Math.min(52, prev + dy * 0.32)));
  };

  const handlePointerUp = () => setIsDragging(false);

  const latRings = [-60, -30, 0, 30, 60];
  const lonMeridians = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150, 180];

  return (
    <div className="relative flex flex-col items-center justify-between bg-gradient-to-b from-slate-950 via-slate-900/95 to-slate-950 border border-cyan-500/30 rounded-3xl p-4 sm:p-5 shadow-[0_0_50px_rgba(6,182,212,0.12)] overflow-hidden select-none">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 48%, rgba(34,211,238,0.28), transparent 68%), linear-gradient(rgba(30,41,59,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(30,41,59,0.5) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 28px 28px, 28px 28px'
        }}
      />

      <div className="relative z-10 w-full flex items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="font-mono text-[11px] font-extrabold tracking-wider text-cyan-300 uppercase">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.12).toFixed(2))))}
            className="p-1.5 rounded-lg bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/50"
            title="Diminuir Zoom"
          >
            <Icons.ZoomOut size={14} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.12).toFixed(2))))}
            className="p-1.5 rounded-lg bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/50"
            title="Aumentar Zoom"
          >
            <Icons.ZoomIn size={14} />
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold border inline-flex items-center gap-1 ${
              autoRotate
                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
            title="Alternar Auto-Rotação 360°"
          >
            <Icons.Rotate size={12} />
            <span>{autoRotate ? '360° ON' : '360° OFF'}</span>
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 520 520"
        className="relative z-10 w-full max-w-[490px] h-[360px] sm:h-[450px] lg:h-[470px] cursor-grab active:cursor-grabbing touch-none"
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
      >
        <defs>
          <radialGradient id="holoCoreGrad" cx="36%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.28" />
            <stop offset="48%" stopColor="#0f172a" stopOpacity="0.82" />
            <stop offset="88%" stopColor="#020617" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.45" />
          </radialGradient>
          <radialGradient id="holoHaloGrad" cx="50%" cy="50%" r="50%">
            <stop offset="76%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="90%" stopColor="#22d3ee" stopOpacity="0.24" />
            <stop offset="97%" stopColor="#10b981" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="holoPedestal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          <clipPath id="holoSphereClip">
            <circle cx={CX} cy={CY} r={R} />
          </clipPath>
        </defs>

        <polygon
          points={`${CX - R * 0.55},${CY + R * 0.88} ${CX + R * 0.55},${CY + R * 0.88} ${CX + R * 0.85},504 ${CX - R * 0.85},504`}
          fill="url(#holoHaloGrad)"
          opacity="0.45"
        />
        <ellipse cx={CX} cy="502" rx={R * 0.82} ry="10" fill="none" stroke="url(#holoPedestal)" strokeWidth="2.2" />
        <ellipse cx={CX} cy="502" rx={R * 0.52} ry="5" fill="none" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.2" />

        <circle cx={CX} cy={CY} r={R * 1.18} fill="url(#holoHaloGrad)" />
        <ellipse
          cx={CX}
          cy={CY}
          rx={R * 1.19}
          ry={R * 0.36}
          transform={`rotate(-18 ${CX} ${CY})`}
          fill="none"
          stroke="#22d3ee"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <ellipse
          cx={CX}
          cy={CY}
          rx={R * 1.14}
          ry={R * 0.28}
          transform={`rotate(22 ${CX} ${CY})`}
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="3 7"
        />

        <circle cx={CX} cy={CY} r={R} fill="url(#holoCoreGrad)" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="1.8" />

        <g clipPath="url(#holoSphereClip)">
          {latRings.map((lat) => {
            const pts = [];
            for (let lon = -180; lon <= 180; lon += 8) {
              const p = project3D(lat, lon, 1);
              if (p.z > 0) pts.push(`${pts.length === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
            }
            return (
              <path
                key={lat}
                d={pts.join(' ')}
                fill="none"
                stroke={lat === 0 ? '#22d3ee' : '#1e293b'}
                strokeOpacity={lat === 0 ? '0.45' : '0.8'}
                strokeWidth={lat === 0 ? '1.3' : '0.8'}
                strokeDasharray={lat === 0 ? 'none' : '3 4'}
              />
            );
          })}

          {lonMeridians.map((lon) => {
            const pts = [];
            for (let lat = -86; lat <= 86; lat += 8) {
              const p = project3D(lat, lon, 1);
              if (p.z > 0) pts.push(`${pts.length === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
            }
            return (
              <path
                key={lon}
                d={pts.join(' ')}
                fill="none"
                stroke="#1e293b"
                strokeOpacity="0.8"
                strokeWidth="0.8"
              />
            );
          })}

          {continentPaths.map((c) => (
            <path
              key={c.id}
              d={c.d}
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth="1.45"
              strokeLinejoin="round"
              opacity={Math.min(0.95, 0.45 + c.frontRatio * 0.55)}
            />
          ))}

          <line
            x1={CX - R}
            y1={CY - R + pulsePhase * R * 2}
            x2={CX + R}
            y2={CY - R + pulsePhase * R * 2}
            stroke="#22d3ee"
            strokeOpacity="0.16"
            strokeWidth="2"
          />
        </g>

        {arcs.map(([fromId, toId, color], idx) => {
          const nA = nodes.find((n) => n.id === fromId);
          const nB = nodes.find((n) => n.id === toId);
          if (!nA || !nB) return null;

          const segments = 24;
          const arcPts = [];
          let visibleCount = 0;
          for (let s = 0; s <= segments; s++) {
            const frac = s / segments;
            const geo = slerpGeo(nA.lat, nA.lon, nB.lat, nB.lon, frac);
            const alt = 1 + Math.sin(frac * Math.PI) * 0.14;
            const p = project3D(geo.lat, geo.lon, alt);
            if (p.z > -0.05) visibleCount++;
            arcPts.push(p);
          }
          if (visibleCount < 4) return null;

          const pathD = arcPts
            .filter((p) => p.z > -0.08)
            .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
            .join(' ');

          const packetFrac = (pulsePhase + idx * 0.19) % 1;
          const packetGeo = slerpGeo(nA.lat, nA.lon, nB.lat, nB.lon, packetFrac);
          const packetAlt = 1 + Math.sin(packetFrac * Math.PI) * 0.14;
          const packetPos = project3D(packetGeo.lat, packetGeo.lon, packetAlt);

          return (
            <g key={`${fromId}-${toId}`}>
              <path
                d={pathD}
                fill="none"
                stroke={color}
                strokeWidth="1.8"
                strokeOpacity="0.65"
                strokeDasharray="4 4"
              />
              {packetPos.visible && (
                <>
                  <circle cx={packetPos.x} cy={packetPos.y} r="6" fill={color} fillOpacity="0.28" />
                  <circle cx={packetPos.x} cy={packetPos.y} r="3.4" fill="#ffffff" stroke={color} strokeWidth="1.6" />
                </>
              )}
            </g>
          );
        })}

        {nodes.map((node) => {
          const pos = project3D(node.lat, node.lon, 1.01);
          if (!pos.visible) return null;
          const isSelected = selectedNode?.id === node.id;
          return (
            <g
              key={node.id}
              onClick={(e) => {
                e.stopPropagation();
                if (!movedRef.current) onSelectNode(node);
              }}
              className="cursor-pointer"
            >
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isSelected ? '16' : '10'}
                fill={node.color}
                fillOpacity={isSelected ? '0.28' : '0.14'}
              >
                {isSelected && <animate attributeName="r" values="10;20;10" dur="1.8s" repeatCount="indefinite" />}
              </circle>

              <circle
                cx={pos.x}
                cy={pos.y}
                r={isSelected ? '7.5' : '5.5'}
                fill={node.color}
                stroke="#020617"
                strokeWidth="2"
              />

              <g transform={`translate(${pos.x + 10}, ${pos.y - 10})`}>
                <rect
                  x="0"
                  y="0"
                  width={isSelected ? '92' : '54'}
                  height="20"
                  rx="6"
                  fill="rgba(2, 6, 23, 0.88)"
                  stroke={isSelected ? node.color : 'rgba(51, 65, 85, 0.85)'}
                  strokeWidth={isSelected ? '1.4' : '1'}
                />
                <text
                  x="7"
                  y="13.5"
                  fill={isSelected ? '#ffffff' : '#cbd5e1'}
                  fontSize="10.5"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {isSelected ? `${node.id} • ATIVO` : node.id}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      <div className="relative z-10 w-full flex items-center justify-between text-[11px] text-slate-400 pt-1 px-1">
        <span>Arraste 360° para girar • Clique no pin para focar</span>
        <span className="font-mono text-cyan-400">
          LAT {rotLat.toFixed(0)}° • LON {normalizeAngle(-rotLon).toFixed(0)}°
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 7B. MINIATURA INTERATIVA DO GLOBO 3D HOLOGRÁFICO PARA A LOGO DO CABEÇALHO
// ============================================================================
function MiniHolographicGlobeLogo({ onNavigateGlobe }) {
  const [rotLon, setRotLon] = useState(42);
  const [rotLat, setRotLat] = useState(14);
  const [isDragging, setIsDragging] = useState(false);
  const [pulsePhase, setPulsePhase] = useState(0);
  const lastPos = useRef({ x: 0, y: 0 });
  const movedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulsePhase((p) => (p + 0.035) % 1);
      if (!isDragging) {
        setRotLon((prev) => (prev + 0.9) % 360);
      }
    }, 45);
    return () => clearInterval(timer);
  }, [isDragging]);

  const CX = 50;
  const CY = 47;
  const R = 33;

  const projectMini3D = React.useCallback(
    (lat, lon) => {
      const phi = (lat * Math.PI) / 180;
      const lambda = ((lon + rotLon) * Math.PI) / 180;
      const tilt = (rotLat * Math.PI) / 180;

      const x0 = Math.cos(phi) * Math.sin(lambda);
      const y0 = Math.sin(phi);
      const z0 = Math.cos(phi) * Math.cos(lambda);

      const y1 = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
      const z1 = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);

      return {
        x: CX + x0 * R,
        y: CY - y1 * R,
        z: z1
      };
    },
    [rotLon, rotLat]
  );

  const miniContinents = useMemo(() => {
    return CONTINENT_POLYGONS.map((cont) => {
      const projected = cont.coords.map(([lat, lon]) => {
        const p = projectMini3D(lat, lon);
        if (p.z >= 0) return { x: p.x, y: p.y, front: true };
        const dx = p.x - CX;
        const dy = p.y - CY;
        const dist = Math.hypot(dx, dy) || 1;
        return {
          x: CX + (dx / dist) * R,
          y: CY + (dy / dist) * R,
          front: false
        };
      });
      const frontCount = projected.filter((pt) => pt.front).length;
      if (frontCount < 2) return null;
      const d =
        projected
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
          .join(' ') + ' Z';
      return { id: cont.id, fill: cont.fill, stroke: cont.stroke, d };
    }).filter(Boolean);
  }, [projectMini3D]);

  const handlePointerDown = (e) => {
    e.stopPropagation();
    setIsDragging(true);
    movedRef.current = false;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    lastPos.current = { x: clientX, y: clientY };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const dx = clientX - lastPos.current.x;
    const dy = clientY - lastPos.current.y;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) movedRef.current = true;
    lastPos.current = { x: clientX, y: clientY };
    setRotLon((prev) => (prev + dx * 1.4) % 360);
    setRotLat((prev) => Math.max(-48, Math.min(48, prev + dy * 1.1)));
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (!movedRef.current && onNavigateGlobe) {
      onNavigateGlobe();
    }
  };

  return (
    <div
      title="Globo 3D Holográfico Interativo — Arraste 360° para girar ou clique para abrir o mapa global"
      className="relative w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-cyan-950/50 border border-cyan-400/50 shadow-[0_0_24px_rgba(34,211,238,0.28)] flex items-center justify-center shrink-0 select-none overflow-hidden group hover:border-emerald-400 transition-colors"
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={() => setIsDragging(false)}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
      >
        <defs>
          <radialGradient id="miniHoloSphere" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#0f172a" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.55" />
          </radialGradient>
          <linearGradient id="miniPedestalGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          <clipPath id="miniHoloClip">
            <circle cx={CX} cy={CY} r={R} />
          </clipPath>
        </defs>

        <polygon
          points={`${CX - 18},${CY + 28} ${CX + 18},${CY + 28} ${CX + 28},93 ${CX - 28},93`}
          fill="#22d3ee"
          fillOpacity="0.12"
        />
        <ellipse cx={CX} cy="93" rx="28" ry="3.5" fill="none" stroke="url(#miniPedestalGrad)" strokeWidth="2" />

        <ellipse
          cx={CX}
          cy={CY}
          rx={R * 1.26}
          ry={R * 0.36}
          transform={`rotate(-20 ${CX} ${CY})`}
          fill="none"
          stroke="#22d3ee"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />

        <circle cx={CX} cy={CY} r={R} fill="url(#miniHoloSphere)" stroke="#22d3ee" strokeWidth="1.5" />

        <g clipPath="url(#miniHoloClip)">
          {[-30, 0, 30].map((lat) => {
            const pts = [];
            for (let lon = -180; lon <= 180; lon += 15) {
              const p = projectMini3D(lat, lon);
              if (p.z > 0) pts.push(`${pts.length === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
            }
            return (
              <path
                key={lat}
                d={pts.join(' ')}
                fill="none"
                stroke={lat === 0 ? '#22d3ee' : '#1e293b'}
                strokeOpacity={lat === 0 ? '0.6' : '0.85'}
                strokeWidth={lat === 0 ? '1.1' : '0.7'}
              />
            );
          })}

          {[-120, -60, 0, 60, 120].map((lon) => {
            const pts = [];
            for (let lat = -85; lat <= 85; lat += 15) {
              const p = projectMini3D(lat, lon);
              if (p.z > 0) pts.push(`${pts.length === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
            }
            return (
              <path
                key={lon}
                d={pts.join(' ')}
                fill="none"
                stroke="#1e293b"
                strokeOpacity="0.85"
                strokeWidth="0.7"
              />
            );
          })}

          {miniContinents.map((c) => (
            <path
              key={c.id}
              d={c.d}
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          ))}

          <line
            x1={CX - R}
            y1={CY - R + pulsePhase * R * 2}
            x2={CX + R}
            y2={CY - R + pulsePhase * R * 2}
            stroke="#34d399"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// 8. GRÁFICO INTERATIVO EM TEMPO REAL (SMA 9/21 + RSI 14 + CROSSHAIR)
// ============================================================================
function RealtimeChartPanel({
  asset,
  series,
  timeframe,
  onTimeframeChange,
  isLive,
  onToggleLive,
  sourceBadge,
  countdown,
  isWatched,
  onToggleWatchlist,
  onQuickAlert
}) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const [showSMA, setShowSMA] = useState(true);
  const [showRSI, setShowRSI] = useState(true);
  const svgRef = useRef(null);

  const safeSeries =
    Array.isArray(series) && series.length > 0
      ? series
      : [{ time: '00:00:00', price: safeNum(asset?.price, 100), volume: 240 }];

  const sma9 = useMemo(() => computeSMA(safeSeries, 9), [safeSeries]);
  const sma21 = useMemo(() => computeSMA(safeSeries, 21), [safeSeries]);
  const rsi14 = useMemo(() => computeRSI(safeSeries, 14), [safeSeries]);

  const { minP, maxP, isUp, lastPrice, pctDiff } = useMemo(() => {
    const prices = safeSeries.map((d) => safeNum(d.price, 100));
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const pad = (max - min) * 0.14 || Math.max(0.05, max * 0.01);
    const first = prices[0] || 1;
    const last = prices[prices.length - 1] || first;
    const diff = ((last - first) / first) * 100;
    return {
      minP: min - pad,
      maxP: max + pad,
      isUp: last >= first,
      lastPrice: last,
      pctDiff: Number.isFinite(diff) ? diff : 0
    };
  }, [safeSeries]);

  const W = 800;
  const H = showRSI ? 350 : 275;
  const padL = 12;
  const padR = 72;
  const padT = 20;
  const padB = 22;
  const plotW = W - padL - padR;
  const mainH = showRSI ? 205 : H - padT - padB;
  const rsiTop = mainH + 38;
  const rsiH = 72;

  const getX = (i) => padL + (i / Math.max(1, safeSeries.length - 1)) * plotW;
  const getY = (val) => padT + mainH - ((safeNum(val, minP) - minP) / (maxP - minP || 1)) * mainH;
  const getRsiY = (val) => rsiTop + rsiH - (Math.max(0, Math.min(100, safeNum(val, 50))) / 100) * rsiH;

  const buildPath = (arr) => {
    let out = '';
    arr.forEach((v, i) => {
      if (v !== null && v !== undefined && Number.isFinite(v)) {
        out += `${out === '' ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(v).toFixed(1)} `;
      }
    });
    return out;
  };

  const mainPath = safeSeries
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.price).toFixed(1)}`)
    .join(' ');
  const areaPath = `${mainPath} L ${getX(safeSeries.length - 1).toFixed(1)} ${(padT + mainH).toFixed(1)} L ${getX(0).toFixed(1)} ${(padT + mainH).toFixed(1)} Z`;
  const rsiPath = rsi14.map((v, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getRsiY(v).toFixed(1)}`).join(' ');

  const stroke = isUp ? '#10b981' : '#f43f5e';
  const activeIdx = hoverIdx !== null && safeSeries[hoverIdx] ? hoverIdx : safeSeries.length - 1;
  const activePt = safeSeries[activeIdx];
  const activeRsi = safeNum(rsi14[activeIdx], 50);

  const handleMouseMove = (e) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / (rect.width || 1)) * W;
    const clamped = Math.max(padL, Math.min(padL + plotW, relX));
    const idx = Math.round(((clamped - padL) / plotW) * (safeSeries.length - 1));
    setHoverIdx(Math.max(0, Math.min(safeSeries.length - 1, idx)));
  };

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const val = minP + (maxP - minP) * t;
    return { val, y: getY(val) };
  });

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-cyan-400 font-mono font-extrabold text-xs sm:text-sm border border-slate-700">
              {asset.ticker}
            </span>
            <h2 className="text-base sm:text-xl font-extrabold text-white">{asset.name}</h2>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40">
              <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-emerald-400 animate-ping' : 'bg-slate-500'}`} />
              {isLive ? `${sourceBadge} (${countdown}s)` : 'PAUSADO'}
            </span>
          </div>

          <div className="flex items-baseline gap-3 mt-2 flex-wrap">
            <span className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-white">
              {asset.currency === '% a.a.'
                ? `${safeNum(activePt?.price, 0).toFixed(2)}% a.a.`
                : `${asset.currency} ${safeNum(activePt?.price, 0).toLocaleString('pt-BR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}`}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs sm:text-sm font-mono font-bold ${
                isUp
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                  : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
              }`}
            >
              {isUp ? <Icons.TrendingUp size={14} /> : <Icons.TrendingDown size={14} />}
              {isUp ? '+' : ''}
              {pctDiff.toFixed(2)}% ({timeframe})
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => onToggleWatchlist(asset.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border inline-flex items-center gap-1 transition-all ${
              isWatched
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Icons.Star size={14} />
            <span>{isWatched ? 'Favorito' : 'Favoritar'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSMA((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
              showSMA ? 'bg-amber-500/15 border-amber-500/40 text-amber-300' : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            SMA 9/21
          </button>

          <button
            type="button"
            onClick={() => setShowRSI((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
              showRSI ? 'bg-violet-500/15 border-violet-500/40 text-violet-300' : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            RSI (14)
          </button>

          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
            {['1M', '1H', '1D', '1S', '1A'].map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => onTimeframeChange(tf)}
                className={`px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                  timeframe === tf ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleLive}
            className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-emerald-400 hover:bg-slate-700"
            title={isLive ? 'Pausar stream' : 'Retomar stream'}
          >
            <Icons.Refresh size={14} />
          </button>

          <button
            type="button"
            onClick={() => onQuickAlert(asset)}
            className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-amber-500/15 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/40 inline-flex items-center gap-1 transition-all"
          >
            <Icons.Bell size={13} />
            <span>Criar Alerta</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 flex-wrap gap-2">
        <div className="flex items-center gap-4 flex-wrap">
          {showSMA && (
            <>
              <span className="text-amber-300">
                — SMA 9: {sma9[activeIdx] !== null && sma9[activeIdx] !== undefined ? sma9[activeIdx].toFixed(2) : '--'}
              </span>
              <span className="text-cyan-300">
                — SMA 21: {sma21[activeIdx] !== null && sma21[activeIdx] !== undefined ? sma21[activeIdx].toFixed(2) : '--'}
              </span>
            </>
          )}
          {showRSI && (
            <span className="text-violet-300">
              IFR/RSI (14):{' '}
              <strong className={activeRsi >= 70 ? 'text-rose-400' : activeRsi <= 30 ? 'text-emerald-400' : 'text-violet-200'}>
                {activeRsi.toFixed(1)} ({activeRsi >= 70 ? 'Sobrecomprado' : activeRsi <= 30 ? 'Sobrevendido' : 'Neutro'})
              </strong>
            </span>
          )}
        </div>
        <span>Tick: {activePt?.time}</span>
      </div>

      <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-2 overflow-hidden">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-72 sm:h-80 select-none cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id="areaUp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="areaDown" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
            </linearGradient>
          </defs>

          {yTicks.map((t, idx) => (
            <g key={idx}>
              <line x1={padL} y1={t.y} x2={padL + plotW} y2={t.y} stroke="#1e293b" strokeDasharray="4 4" />
              <text x={padL + plotW + 8} y={t.y + 4} fill="#64748b" fontSize="10.5" fontFamily="monospace">
                {t.val >= 1000 ? t.val.toLocaleString('pt-BR', { maximumFractionDigits: 0 }) : t.val.toFixed(2)}
              </text>
            </g>
          ))}

          <path d={areaPath} fill={`url(#${isUp ? 'areaUp' : 'areaDown'})`} />
          <path d={mainPath} fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />

          {showSMA && (
            <>
              <path d={buildPath(sma9)} fill="none" stroke="#fbbf24" strokeWidth="1.5" />
              <path d={buildPath(sma21)} fill="none" stroke="#38bdf8" strokeWidth="1.5" />
            </>
          )}

          <rect x={padL + plotW + 4} y={getY(lastPrice) - 10} width={64} height={20} rx="4" fill={stroke} />
          <text
            x={padL + plotW + 36}
            y={getY(lastPrice) + 4}
            textAnchor="middle"
            fill="#020617"
            fontSize="10.5"
            fontWeight="bold"
            fontFamily="monospace"
          >
            {lastPrice >= 1000 ? lastPrice.toLocaleString('pt-BR', { maximumFractionDigits: 0 }) : lastPrice.toFixed(2)}
          </text>

          <circle cx={getX(safeSeries.length - 1)} cy={getY(lastPrice)} r="4.5" fill={stroke} stroke="#020617" strokeWidth="1.5" />

          {showRSI && (
            <g>
              <line x1={padL} y1={rsiTop - 10} x2={padL + plotW} y2={rsiTop - 10} stroke="#1e293b" />
              <text x={padL} y={rsiTop - 1} fill="#a78bfa" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                RSI (14)
              </text>
              <line x1={padL} y1={getRsiY(70)} x2={padL + plotW} y2={getRsiY(70)} stroke="#f43f5e" strokeDasharray="3 3" opacity="0.7" />
              <text x={padL + plotW + 8} y={getRsiY(70) + 3} fill="#f43f5e" fontSize="9.5" fontFamily="monospace">
                70
              </text>
              <line x1={padL} y1={getRsiY(30)} x2={padL + plotW} y2={getRsiY(30)} stroke="#10b981" strokeDasharray="3 3" opacity="0.7" />
              <text x={padL + plotW + 8} y={getRsiY(30) + 3} fill="#10b981" fontSize="9.5" fontFamily="monospace">
                30
              </text>
              <path d={rsiPath} fill="none" stroke="#a78bfa" strokeWidth="1.8" />
            </g>
          )}

          {hoverIdx !== null && safeSeries[hoverIdx] && (
            <g>
              <line
                x1={getX(hoverIdx)}
                y1={padT}
                x2={getX(hoverIdx)}
                y2={showRSI ? rsiTop + rsiH : padT + mainH}
                stroke="#94a3b8"
                strokeDasharray="3 3"
              />
              <circle cx={getX(hoverIdx)} cy={getY(safeSeries[hoverIdx].price)} r="4.5" fill="#38bdf8" stroke="#020617" strokeWidth="2" />
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {asset.fundamentals.map((f, i) => (
          <div key={i} className="bg-slate-950/85 border border-slate-800 rounded-xl p-2.5">
            <span className="text-[11px] text-slate-400 block">{f.label}</span>
            <strong className="font-mono text-xs sm:text-sm text-white">{f.value}</strong>
          </div>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-cyan-950/25 border border-cyan-500/20 text-xs sm:text-sm text-slate-300">
        <strong className="text-cyan-300">Tese Institucional:</strong> {asset.summary}
      </div>
    </div>
  );
}

// ============================================================================
// 9. TERMINAL PRINCIPAL (TODAS AS 13 ABAS + BARRAMENTO 2s + COPILOTO IA)
// ============================================================================
function NexusGlobalTerminal() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [selectedAssetId, setSelectedAssetId] = useState('NVDA');
  const [timeframe, setTimeframe] = useState('1H');
  const [isLive, setIsLive] = useState(true);

  const [dataMode, setDataMode] = useState('real');
  const [countdown, setCountdown] = useState(2);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncAt, setLastSyncAt] = useState(null);
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [wsConnected, setWsConnected] = useState(false);
  const [brapiToken, setBrapiToken] = useState(() => safeReadStorage(STORAGE_KEYS.BRAPI_TOKEN, ''));
  const [avToken, setAvToken] = useState(() => safeReadStorage(STORAGE_KEYS.AV_TOKEN, ''));

  const [realSyncStats, setRealSyncStats] = useState({
    syncedCount: 0,
    totalCount: INITIAL_ASSETS.length,
    lastRealQuotes: {},
    lastSuccessAt: null
  });

  const [providerStatus, setProviderStatus] = useState({
    binance: 'online',
    awesome: 'online',
    bcb: 'online',
    equities: 'online',
    meteo: 'online'
  });

  const [macroData, setMacroData] = useState({
    selic: 12.25,
    cdi: 12.15,
    ipca12m: 4.45,
    ptax: 5.68,
    incc: 0.58
  });

  // Dados estruturados e histórico 12m para Imobiliário & INCC
  const [realEstateMetrics, setRealEstateMetrics] = useState({
    inccMonth: 0.58,
    incc12m: 6.42,
    igpmMonth: 0.49,
    igpm12m: 5.85,
    cubBrasilM2: 2184.5,
    avgCapRateFii: 9.45,
    avgVacancyPct: 8.2,
    refDate: 'Ref. BCB/FGV • Calibrado',
    sourceStatus: 'SINCRONIZANDO BCB SGS',
    history12m: [
      { month: 'Jan', incc: 0.42, igpm: 0.31, cub: 2072 },
      { month: 'Fev', incc: 0.38, igpm: 0.25, cub: 2080 },
      { month: 'Mar', incc: 0.45, igpm: 0.39, cub: 2089 },
      { month: 'Abr', incc: 0.51, igpm: 0.44, cub: 2100 },
      { month: 'Mai', incc: 0.68, igpm: 0.58, cub: 2114 },
      { month: 'Jun', incc: 0.62, igpm: 0.52, cub: 2127 },
      { month: 'Jul', incc: 0.55, igpm: 0.48, cub: 2139 },
      { month: 'Ago', incc: 0.59, igpm: 0.51, cub: 2152 },
      { month: 'Set', incc: 0.48, igpm: 0.46, cub: 2162 },
      { month: 'Out', incc: 0.53, igpm: 0.55, cub: 2173 },
      { month: 'Nov', incc: 0.44, igpm: 0.47, cub: 2182 },
      { month: 'Dez', incc: 0.58, igpm: 0.49, cub: 2184.5 }
    ]
  });

  const [inccSimBalance, setInccSimBalance] = useState(380000);
  const [inccSimMonths, setInccSimMonths] = useState(24);
  const [inccSimSpreadPct, setInccSimSpreadPct] = useState(0);
  const [realEstateFilter, setRealEstateFilter] = useState('all');

  const [assetBadges, setAssetBadges] = useState(() => {
    const m = {};
    INITIAL_ASSETS.forEach((a) => {
      m[a.id] = {
        sourceTag: a.category === 'cripto' ? 'WS LIVE' : 'SINCRONIZANDO',
        lastSyncTime: '--:--:--',
        isLiveMarket: false
      };
    });
    return m;
  });

  const [selectedCountry, setSelectedCountry] = useState(GLOBAL_ECONOMIES[1]);
  const [calendarFilter, setCalendarFilter] = useState('Todos');
  const [curveCountry, setCurveCountry] = useState('brazil');

  const [wStocks, setWStocks] = useState(35);
  const [wFiis, setWFiis] = useState(25);
  const [wFixed, setWFixed] = useState(25);
  const [wCrypto, setWCrypto] = useState(15);
  const [horizonYears, setHorizonYears] = useState(5);

  const [selectedHub, setSelectedHub] = useState(TELECOM_HUBS[0]);
  const [selectedYearDc, setSelectedYearDc] = useState('2026');
  const [selectedArchLayer, setSelectedArchLayer] = useState('ai-clusters');
  const [telecomLiveDelta, setTelecomLiveDelta] = useState({});

  const [selectedEnergyId, setSelectedEnergyId] = useState('NE_BR');
  const [dcMw, setDcMw] = useState(40);
  const [rackKw, setRackKw] = useState(60);
  const [coolingId, setCoolingId] = useState('dtc');
  const [coloUsdKw, setColoUsdKw] = useState(155);
  const [weatherByPole, setWeatherByPole] = useState({});
  const [substationDelta, setSubstationDelta] = useState({});

  const [alertRules, setAlertRules] = useState(() => {
    const saved = safeReadStorage(STORAGE_KEYS.ALERTS, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_ALERT_RULES;
  });
  const [alertLogs, setAlertLogs] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [unreadAlerts, setUnreadAlerts] = useState(0);
  const [newAlertTicker, setNewAlertTicker] = useState('NVDA');
  const [newAlertMetric, setNewAlertMetric] = useState('price_above');
  const [newAlertThreshold, setNewAlertThreshold] = useState('170');

  const [compareIds, setCompareIds] = useState(['NVDA', 'EQIX', 'CEG', 'BTC']);

  const [watchlist, setWatchlist] = useState(() => {
    const saved = safeReadStorage(STORAGE_KEYS.WATCHLIST, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return [
      { assetId: 'NVDA', targetPrice: 185.0, thesis: 'Liderança em infraestrutura de IA' },
      { assetId: 'EQIX', targetPrice: 1020.0, thesis: 'Interconexão cloud global' },
      { assetId: 'IPCA2035', targetPrice: 6.4, thesis: 'Travamento de juro real acima de 6,8%' },
      { assetId: 'HGLG11', targetPrice: 172.0, thesis: 'Logística AAA com P/VP descontado' }
    ];
  });
  const [reportSections, setReportSections] = useState({
    macro: true,
    watchlist: true,
    telecom: true,
    energia: true
  });
  const [copyFeedback, setCopyFeedback] = useState(false);

  const [heatmapSector, setHeatmapSector] = useState('all');
  const [orderBookPulse, setOrderBookPulse] = useState(0);

  const [supplyDelayMonths, setSupplyDelayMonths] = useState(2);
  const [idcRatePct, setIdcRatePct] = useState(11.5);

  const [activeStressId, setActiveStressId] = useState('base');

  const [taxInvestAmount, setTaxInvestAmount] = useState(100000);
  const [taxDays, setTaxDays] = useState(540);
  const [taxGrossAnnualPct, setTaxGrossAnnualPct] = useState(13.2);
  const [taxMonthlyStockSales, setTaxMonthlyStockSales] = useState(18500);
  const [taxDayTradeMode, setTaxDayTradeMode] = useState(false);

  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [copilotInput, setCopilotInput] = useState('');
  const [copilotMessages, setCopilotMessages] = useState([
    {
      role: 'assistant',
      text: 'Olá! Sou o Copiloto Institucional do Nexus Global Finance. Acompanho em tempo real suas cotações (2s), indicadores técnicos (SMA/RSI), curva de juros, cabos submarinos e subestações elétricas. Como posso ajudar?'
    }
  ]);
  const [advisorPrompt, setAdvisorPrompt] = useState('Monte uma carteira equilibrada combinando Renda Fixa IPCA+, FIIs, IA e Energia.');
  const [advisorReply, setAdvisorReply] = useState(
    'Alocação Recomendada (Perfil Moderado Institucional): 35% Renda Fixa (Tesouro IPCA+ 2035 a 6,84% real + Selic para liquidez), 25% FIIs (KNCR11/HGLG11 para renda mensal isenta), 25% Ações Globais & Infra IA (NVDA, EQIX, CEG, ITUB4) e 15% Ouro/Bitcoin como proteção cambial.'
  );

  useEffect(() => safeWriteStorage(STORAGE_KEYS.ALERTS, alertRules), [alertRules]);
  useEffect(() => safeWriteStorage(STORAGE_KEYS.WATCHLIST, watchlist), [watchlist]);

  const [seriesMap, setSeriesMap] = useState(() => {
    const m = {};
    INITIAL_ASSETS.forEach((a) => {
      m[a.id] = generateInitialSeries(a.price, a.volatility, 55);
    });
    return m;
  });

  const topNavDragRef = useRef(false);
  const catDragRef = useRef(false);
  const tickerDragRef = useRef(false);
  const realAnchorsRef = useRef({});
  const isSyncingRef = useRef(false);
  const syncCountRef = useRef(0);
  const lastAlertTsRef = useRef({});
  const stateRef = useRef({ assets, seriesMap, alertRules, soundEnabled });
  stateRef.current = { assets, seriesMap, alertRules, soundEnabled };

  const selectedAsset = useMemo(
    () => assets.find((a) => a.id === selectedAssetId) || assets[0],
    [assets, selectedAssetId]
  );

  const filteredAssets = useMemo(() => {
    return assets.filter((a) => {
      const catOk = selectedCategory === 'all' || a.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const qOk = !q || a.ticker.toLowerCase().includes(q) || a.name.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [assets, selectedCategory, searchQuery]);

  // ==========================================================================
  // WEBSOCKET BINANCE EM TEMPO REAL (BTC, ETH, SOL)
  // ==========================================================================
  useEffect(() => {
    if (!isLive || dataMode !== 'real') {
      setWsConnected(false);
      return;
    }
    let ws = null;
    let disposed = false;
    try {
      ws = new WebSocket('wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker/solusdt@ticker');
      ws.onopen = () => {
        if (!disposed) {
          setWsConnected(true);
          setProviderStatus((p) => ({ ...p, binance: 'online' }));
        }
      };
      ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          const d = msg?.data;
          if (!d?.s || !d?.c) return;
          const idMap = { BTCUSDT: 'BTC', ETHUSDT: 'ETH', SOLUSDT: 'SOL' };
          const id = idMap[d.s];
          if (!id) return;
          const price = Number(safeNum(d.c, 0).toFixed(2));
          const changePct = Number(safeNum(d.P, 0).toFixed(2));
          if (price > 0) {
            const nowTime = new Date().toLocaleTimeString('pt-BR', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            });
            realAnchorsRef.current[id] = {
              price,
              changePct,
              lastSyncTime: nowTime,
              isLiveMarket: true,
              provider: 'Binance WS'
            };
            setAssetBadges((prev) => ({
              ...prev,
              [id]: { sourceTag: 'API REAL AO VIVO', lastSyncTime: nowTime, isLiveMarket: true }
            }));
          }
        } catch {
          // Ignora frame inválido
        }
      };
      ws.onerror = () => {
        if (!disposed) setWsConnected(false);
      };
      ws.onclose = () => {
        if (!disposed) setWsConnected(false);
      };
    } catch {
      setWsConnected(false);
    }
    return () => {
      disposed = true;
      if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
        try {
          ws.close();
        } catch {
          // Ignora
        }
      }
    };
  }, [isLive, dataMode]);

  // ==========================================================================
  // SINCRONIZAÇÃO COM APIS REAIS (BINANCE REST, AWESOMEAPI, BCB SGS, BRAPI, YAHOO, OPEN-METEO)
  // ==========================================================================
  const syncAllRealApis = React.useCallback(async () => {
    if (isSyncingRef.current) return;
    isSyncingRef.current = true;
    setIsSyncing(true);
    syncCountRef.current += 1;
    const cycle = syncCountRef.current;
    const nowTime = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    const recordRealQuote = (id, price, changePct, provider) => {
      if (!Number.isFinite(price) || price <= 0) return;
      const roundedPrice = Number(price.toFixed(2));
      const roundedPct = Number(safeNum(changePct, 0).toFixed(2));
      realAnchorsRef.current[id] = {
        price: roundedPrice,
        changePct: roundedPct,
        lastSyncTime: nowTime,
        isLiveMarket: true,
        provider
      };
      setAssetBadges((prev) => ({
        ...prev,
        [id]: { sourceTag: `API REAL • ${provider}`, lastSyncTime: nowTime, isLiveMarket: true }
      }));
    };

    try {
      // 1. Binance REST (BTC, ETH, SOL)
      try {
        const binData = await fetchWithTimeout(
          'https://api.binance.com/api/v3/ticker/24hr?symbols=%5B%22BTCUSDT%22,%22ETHUSDT%22,%22SOLUSDT%22%5D',
          3500
        );
        if (Array.isArray(binData)) {
          const mapBin = { BTCUSDT: 'BTC', ETHUSDT: 'ETH', SOLUSDT: 'SOL' };
          binData.forEach((item) => {
            const id = mapBin[item?.symbol];
            if (id && item?.lastPrice) {
              recordRealQuote(id, safeNum(item.lastPrice, 0), safeNum(item.priceChangePercent, 0), 'Binance');
            }
          });
          setProviderStatus((prev) => ({ ...prev, binance: 'online' }));
        }
      } catch {
        setProviderStatus((prev) => ({ ...prev, binance: wsConnected ? 'online' : 'fallback' }));
      }

      // 2. AwesomeAPI (USD-BRL)
      try {
        const fxData = await fetchWithTimeout('https://economia.awesomeapi.com.br/last/USD-BRL', 3500);
        const usd = fxData?.USDBRL;
        if (usd?.bid) {
          const bid = safeNum(usd.bid, 0);
          const pct = safeNum(usd.pctChange, 0);
          if (bid > 0) {
            recordRealQuote('USDBRL', bid, pct, 'AwesomeAPI');
            setMacroData((prev) => ({ ...prev, ptax: Number(bid.toFixed(2)) }));
            setProviderStatus((prev) => ({ ...prev, awesome: 'online' }));
          }
        }
      } catch {
        setProviderStatus((prev) => ({ ...prev, awesome: 'fallback' }));
      }

      // 3. BCB SGS (Selic, CDI, IPCA 12m + séries históricas 12m de INCC-M [192] e IGP-M [189])
      if (cycle === 1 || cycle % 4 === 0) {
        const series = [
          ['selic', 432],
          ['cdi', 4389],
          ['ipca12m', 13522]
        ];
        let hits = 0;
        await Promise.all(
          series.map(async ([key, code]) => {
            try {
              const data = await fetchWithCorsFallback(
                `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${code}/dados/ultimos/1?formato=json`,
                3500
              );
              if (Array.isArray(data) && data[0]?.valor) {
                const v = safeNum(String(data[0].valor).replace(',', '.'), NaN);
                if (Number.isFinite(v)) {
                  hits++;
                  setMacroData((prev) => ({ ...prev, [key]: v }));
                  if (key === 'selic') {
                    recordRealQuote('SELIC2029', v, 0.02, 'BCB SGS');
                  }
                }
              }
            } catch {
              // Mantém último valor
            }
          })
        );

        // Busca últimos 12 meses reais do INCC-M (Série 192) e IGP-M (Série 189) no BCB SGS
        try {
          const [inccList, igpmList] = await Promise.all([
            fetchWithCorsFallback('https://api.bcb.gov.br/dados/serie/bcdata.sgs.192/dados/ultimos/12?formato=json', 3800),
            fetchWithCorsFallback('https://api.bcb.gov.br/dados/serie/bcdata.sgs.189/dados/ultimos/12?formato=json', 3800)
          ]);

          if (Array.isArray(inccList) && inccList.length > 0) {
            hits++;
            const parsedIncc = inccList
              .map((item) => ({
                date: item?.data || '',
                val: safeNum(String(item?.valor ?? '0').replace(',', '.'), 0)
              }))
              .filter((x) => Number.isFinite(x.val));

            const parsedIgpm = Array.isArray(igpmList)
              ? igpmList.map((item) => safeNum(String(item?.valor ?? '0').replace(',', '.'), 0))
              : [];

            if (parsedIncc.length > 0) {
              const lastIncc = parsedIncc[parsedIncc.length - 1];
              const accIncc12m = Number(
                ((parsedIncc.reduce((acc, cur) => acc * (1 + cur.val / 100), 1) - 1) * 100).toFixed(2)
              );
              const lastIgpm = parsedIgpm.length > 0 ? parsedIgpm[parsedIgpm.length - 1] : 0.49;
              const accIgpm12m =
                parsedIgpm.length > 0
                  ? Number(((parsedIgpm.reduce((acc, cur) => acc * (1 + cur / 100), 1) - 1) * 100).toFixed(2))
                  : 5.85;

              let runningCub = 2070;
              const updatedHist = parsedIncc.map((pt, idx) => {
                runningCub = Number((runningCub * (1 + pt.val / 100)).toFixed(2));
                const shortDate = pt.date ? pt.date.slice(3, 10) : `M${idx + 1}`;
                return {
                  month: shortDate,
                  incc: Number(pt.val.toFixed(2)),
                  igpm: Number((parsedIgpm[idx] ?? 0.45).toFixed(2)),
                  cub: runningCub
                };
              });

              setMacroData((prev) => ({ ...prev, incc: Number(lastIncc.val.toFixed(2)) }));
              setRealEstateMetrics((prev) => ({
                ...prev,
                inccMonth: Number(lastIncc.val.toFixed(2)),
                incc12m: accIncc12m,
                igpmMonth: Number(lastIgpm.toFixed(2)),
                igpm12m: accIgpm12m,
                cubBrasilM2: runningCub,
                refDate: lastIncc.date ? `BCB SGS • ${lastIncc.date}` : prev.refDate,
                sourceStatus: 'API BCB SGS ONLINE',
                history12m: updatedHist.length >= 6 ? updatedHist : prev.history12m
              }));
            }
          }
        } catch {
          setRealEstateMetrics((prev) => ({
            ...prev,
            sourceStatus: prev.sourceStatus === 'API BCB SGS ONLINE' ? 'API BCB SGS ONLINE' : 'BASE CALIBRADA FGV/BCB'
          }));
        }

        setProviderStatus((prev) => ({ ...prev, bcb: hits > 0 ? 'online' : 'fallback' }));
      }

      // 4. Ações B3 & FIIs via Brapi + fallback CORS
      let equityHits = 0;
      try {
        const b3Tickers = 'PETR4,VALE3,ITUB4,EQTL3,EGIE3,TAEE11,VIVT3,TIMS3,HGLG11,MXRF11,KNCR11,KNRI11,XPML11,VISC11';
        const qToken = brapiToken ? `?token=${encodeURIComponent(brapiToken)}` : '';
        const brapi = await fetchWithCorsFallback(`https://brapi.dev/api/quote/${b3Tickers}${qToken}`, 4200);
        if (Array.isArray(brapi?.results)) {
          brapi.results.forEach((r) => {
            if (r?.symbol && Number.isFinite(Number(r.regularMarketPrice))) {
              equityHits++;
              recordRealQuote(
                r.symbol,
                Number(r.regularMarketPrice),
                safeNum(r.regularMarketChangePercent, 0),
                'Brapi B3'
              );
            }
          });
        }
      } catch {
        // Continua para Yahoo Finance
      }

      // 5. Ações EUA, B3 (.SA) & Ouro via Yahoo Finance v8
      const yahooList = [
        ['NVDA', 'NVDA'],
        ['AAPL', 'AAPL'],
        ['MSFT', 'MSFT'],
        ['EQIX', 'EQIX'],
        ['DLR', 'DLR'],
        ['ANET', 'ANET'],
        ['AMT', 'AMT'],
        ['CEG', 'CEG'],
        ['VST', 'VST'],
        ['VRT', 'VRT'],
        ['GOLD', 'GC=F'],
        ['PETR4', 'PETR4.SA'],
        ['VALE3', 'VALE3.SA'],
        ['ITUB4', 'ITUB4.SA'],
        ['EQTL3', 'EQTL3.SA'],
        ['EGIE3', 'EGIE3.SA'],
        ['TAEE11', 'TAEE11.SA'],
        ['VIVT3', 'VIVT3.SA'],
        ['TIMS3', 'TIMS3.SA'],
        ['HGLG11', 'HGLG11.SA'],
        ['MXRF11', 'MXRF11.SA'],
        ['KNCR11', 'KNCR11.SA'],
        ['KNRI11', 'KNRI11.SA'],
        ['XPML11', 'XPML11.SA'],
        ['VISC11', 'VISC11.SA'],
        ['PLD', 'PLD'],
        ['O', 'O']
      ];
      await Promise.all(
        yahooList.map(async ([id, sym]) => {
          try {
            const yUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?interval=1m&range=1d`;
            const yData = await fetchWithCorsFallback(yUrl, 4200);
            const meta = yData?.chart?.result?.[0]?.meta;
            if (meta && Number.isFinite(Number(meta.regularMarketPrice))) {
              const p = Number(meta.regularMarketPrice);
              const prevClose = safeNum(meta.chartPreviousClose ?? meta.previousClose, p);
              const pct = prevClose > 0 ? ((p - prevClose) / prevClose) * 100 : 0;
              equityHits++;
              recordRealQuote(id, p, pct, 'Yahoo Finance');
            }
          } catch {
            // Mantém âncora real anterior
          }
        })
      );
      setProviderStatus((prev) => ({
        ...prev,
        equities: equityHits > 0 || Object.keys(realAnchorsRef.current).length >= 5 ? 'online' : 'fallback'
      }));

      // 6. Temperatura real dos polos via Open-Meteo API
      if (cycle === 1 || cycle % 10 === 0) {
        let meteoHits = 0;
        await Promise.all(
          DC_ENERGY_REGIONS.map(async (reg) => {
            try {
              const w = await fetchWithTimeout(
                `https://api.open-meteo.com/v1/forecast?latitude=${reg.lat}&longitude=${reg.lon}&current=temperature_2m`,
                3500
              );
              const temp = safeNum(w?.current?.temperature_2m, NaN);
              if (Number.isFinite(temp)) {
                meteoHits++;
                setWeatherByPole((prev) => ({
                  ...prev,
                  [reg.id]: {
                    tempC: Number(temp.toFixed(1)),
                    pueDelta: Number(((temp - 22) * 0.0022).toFixed(3))
                  }
                }));
              }
            } catch {
              // Usa defaultTempC
            }
          })
        );
        setProviderStatus((prev) => ({ ...prev, meteo: meteoHits > 0 ? 'online' : 'fallback' }));
      }

      const anchors = realAnchorsRef.current;
      const syncedKeys = Object.keys(anchors);
      const sampleQuotes = {};
      ['BTC', 'USDBRL', 'NVDA', 'PETR4', 'EQIX'].forEach((k) => {
        if (anchors[k]) sampleQuotes[k] = anchors[k];
      });

      setRealSyncStats({
        syncedCount: syncedKeys.length,
        totalCount: INITIAL_ASSETS.length,
        lastRealQuotes: sampleQuotes,
        lastSuccessAt: syncedKeys.length > 0 ? nowTime : null
      });

      setLastSyncAt(nowTime);
    } finally {
      isSyncingRef.current = false;
      setIsSyncing(false);
    }
  }, [brapiToken, wsConnected]);

  // ==========================================================================
  // LOOP MESTRE DE 2 SEGUNDOS (2000ms): COTAÇÕES, TELECOM, SUBESTAÇÕES E ALERTAS
  // ==========================================================================
  useEffect(() => {
    if (!isLive) return;
    if (dataMode === 'real') {
      syncAllRealApis();
    }

    const secTimer = setInterval(() => {
      setCountdown((c) => (c <= 1 ? 2 : c - 1));
    }, 1000);

    const tickTimer = setInterval(() => {
      setCountdown(2);
      if (dataMode === 'real') {
        syncAllRealApis();
      }

      const nowStr = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const curAssets = stateRef.current.assets;
      const curSeries = stateRef.current.seriesMap;
      const curRules = stateRef.current.alertRules;

      const updatedAssets = curAssets.map((a) => {
        const anchor = dataMode === 'real' ? realAnchorsRef.current[a.id] : null;
        if (anchor) {
          if (anchor.isLiveMarket) {
            return { ...a, price: anchor.price, changePct: anchor.changePct };
          }
          const microSpread = (Math.random() - 0.5) * anchor.price * 0.00035;
          const liveAdjusted = Math.max(0.01, Number((anchor.price + microSpread).toFixed(2)));
          return { ...a, price: liveAdjusted, changePct: anchor.changePct };
        }
        const base = a.price;
        const delta = (Math.random() - 0.492) * base * a.volatility;
        const newPrice = Math.max(0.01, Number((base + delta).toFixed(2)));
        const newPct = Number((a.changePct + (delta / (base || 1)) * 100).toFixed(2));
        return { ...a, price: newPrice, changePct: newPct };
      });

      const updatedSeries = { ...curSeries };
      updatedAssets.forEach((a) => {
        const prev = updatedSeries[a.id] || [];
        updatedSeries[a.id] = [
          ...prev.slice(1),
          { time: nowStr, price: a.price, volume: Math.floor(Math.random() * 820 + 180) }
        ];
      });

      setTelecomLiveDelta((prev) => {
        const next = { ...prev };
        TELECOM_HUBS.forEach((h) => {
          const cur = next[h.id] || { users: 0, tbps: 0, lat: 0 };
          next[h.id] = {
            users: Number((cur.users + (Math.random() - 0.44) * 0.3).toFixed(2)),
            tbps: Number(Math.max(-6, Math.min(22, cur.tbps + (Math.random() - 0.45) * 1.5)).toFixed(1)),
            lat: Math.round((Math.random() - 0.5) * 2)
          };
        });
        return next;
      });

      const ashburnLive = Number((120 + (Math.random() - 0.52) * 6).toFixed(1));
      const pecemLive = Number((880 + (Math.random() - 0.48) * 14).toFixed(1));
      const fortalezaTbpsLive = Number((412 + (Math.random() - 0.45) * 6).toFixed(1));
      setSubstationDelta({
        'SE-ASH500': Number((ashburnLive - 120).toFixed(1)),
        'SE-PECEM2': Number((pecemLive - 880).toFixed(1)),
        'SE-FOR2': Number(((Math.random() - 0.48) * 8).toFixed(1))
      });
      setOrderBookPulse((p) => (p + 1) % 10000);

      const fired = [];
      const nextRules = curRules.map((rule) => {
        if (!rule.active) return rule;
        const lastTs = lastAlertTsRef.current[rule.id] || 0;
        if (Date.now() - lastTs < 20000) return rule;

        let matched = false;
        let msg = '';

        if (rule.domain === 'price') {
          const t = updatedAssets.find((a) => a.id === rule.targetId);
          if (t) {
            if (rule.metric === 'price_above' && t.price >= rule.threshold) {
              matched = true;
              msg = `${t.ticker} atingiu ${t.currency} ${t.price.toFixed(2)} (Alvo ≥ ${rule.threshold})`;
            } else if (rule.metric === 'price_below' && t.price <= rule.threshold) {
              matched = true;
              msg = `${t.ticker} recuou para ${t.currency} ${t.price.toFixed(2)} (Alvo ≤ ${rule.threshold})`;
            }
          }
        } else if (rule.domain === 'technical') {
          const ser = updatedSeries[rule.targetId];
          const t = updatedAssets.find((a) => a.id === rule.targetId);
          if (ser && t) {
            const rsiArr = computeRSI(ser, 14);
            const curRsi = safeNum(rsiArr[rsiArr.length - 1], 50);
            if (rule.metric === 'rsi_below' && curRsi <= rule.threshold) {
              matched = true;
              msg = `RSI (14) de ${t.ticker} entrou em sobrevenda: ${curRsi.toFixed(1)} pts`;
            }
          }
        } else if (rule.domain === 'infra') {
          if (rule.metric === 'substation_below' && ashburnLive <= rule.threshold) {
            matched = true;
            msg = `SE Ashburn 500kV: margem livre caiu para ${ashburnLive} MW`;
          } else if (rule.metric === 'telecom_above' && fortalezaTbpsLive >= rule.threshold) {
            matched = true;
            msg = `Hub Fortaleza: vazão óptica atingiu ${fortalezaTbpsLive} Tbps`;
          }
        }

        if (matched) {
          lastAlertTsRef.current[rule.id] = Date.now();
          const log = {
            id: `al-${Date.now()}-${rule.id}`,
            title: rule.name,
            message: msg,
            severity: rule.severity,
            domain: rule.domain,
            targetId: rule.targetId,
            time: nowStr
          };
          fired.push(log);
          return { ...rule, triggeredCount: rule.triggeredCount + 1, lastTriggeredAt: nowStr };
        }
        return rule;
      });

      setAssets(updatedAssets);
      setSeriesMap(updatedSeries);

      if (fired.length > 0) {
        setAlertRules(nextRules);
        setAlertLogs((prev) => [...fired, ...prev].slice(0, 30));
        setUnreadAlerts((c) => c + fired.length);
        setToasts((prev) => [...fired, ...prev].slice(0, 3));
        fired.forEach((f) => {
          setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== f.id)), 6000);
        });
        if (stateRef.current.soundEnabled) {
          playAlertBeep(fired[0].severity);
        }
      }
    }, 2000);

    return () => {
      clearInterval(secTimer);
      clearInterval(tickTimer);
    };
  }, [isLive, dataMode, syncAllRealApis]);

  const handleToggleWatchlist = (assetId) => {
    setWatchlist((prev) => {
      if (prev.some((w) => w.assetId === assetId)) return prev.filter((w) => w.assetId !== assetId);
      const a = assets.find((x) => x.id === assetId);
      return [...prev, { assetId, targetPrice: Number(((a?.price || 100) * 1.12).toFixed(2)), thesis: a?.summary || '' }];
    });
  };

  const handleTimeframeChange = (tf) => {
    setTimeframe(tf);
    const mult = tf === '1M' ? 0.5 : tf === '1H' ? 1 : tf === '1D' ? 2.2 : tf === '1S' ? 4.5 : 10;
    setSeriesMap((prev) => ({
      ...prev,
      [selectedAsset.id]: generateInitialSeries(selectedAsset.price, selectedAsset.volatility * mult, 55)
    }));
  };

  const handleSendCopilot = (customText) => {
    const q = (customText || copilotInput).trim();
    if (!q) return;
    if (!customText) setCopilotInput('');
    const ser = seriesMap[selectedAsset.id] || [];
    const rsiArr = computeRSI(ser, 14);
    const curRsi = safeNum(rsiArr[rsiArr.length - 1], 50).toFixed(1);
    const lower = q.toLowerCase();

    let answer = `Leitura ao Vivo (${selectedAsset.ticker} a ${selectedAsset.currency} ${selectedAsset.price.toFixed(2)} • RSI ${curRsi}): `;
    if (lower.includes('telecom') || lower.includes('fortaleza') || lower.includes('submarino')) {
      answer += `Fortaleza opera com ${TELECOM_HUBS[0].totalCapacityTbps} Tbps base e 16+ cabos submarinos (EllaLink, Monet, SACS), oferecendo a menor latência da América do Sul para Europa/África.`;
    } else if (lower.includes('energia') || lower.includes('pecem') || lower.includes('pecém') || lower.includes('pue')) {
      answer += `No polo Nordeste (Pecém/Fortaleza), a tarifa média de US$ 51/MWh e matriz 94% renovável garantem Yield on Cost superior a 16% a.a. para Data Centers de IA.`;
    } else if (lower.includes('juros') || lower.includes('selic') || lower.includes('ipca')) {
      answer += `Com Selic em ${macroData.selic.toFixed(2)}% a.a. e IPCA 12m em ${macroData.ipca12m.toFixed(2)}%, o Tesouro IPCA+ 2035 entrega juro real de 6,84% acima da inflação.`;
    } else {
      answer += `${selectedAsset.summary} Sua Watchlist possui ${watchlist.length} ativos monitorados e o dólar PTAX opera a R$ ${macroData.ptax.toFixed(2)}.`;
    }

    setCopilotMessages((prev) => [...prev, { role: 'user', text: q }, { role: 'assistant', text: answer }]);
  };

  const activeEnergyReg = useMemo(
    () => DC_ENERGY_REGIONS.find((r) => r.id === selectedEnergyId) || DC_ENERGY_REGIONS[0],
    [selectedEnergyId]
  );
  const activeCooling = useMemo(
    () => COOLING_OPTIONS.find((c) => c.id === coolingId) || COOLING_OPTIONS[2],
    [coolingId]
  );
  const activeStress = useMemo(
    () => STRESS_SCENARIOS.find((s) => s.id === activeStressId) || STRESS_SCENARIOS[0],
    [activeStressId]
  );

  const calcDcMetrics = React.useCallback(
    (reg) => {
      const wInfo = weatherByPole[reg.id] || { tempC: reg.defaultTempC, pueDelta: 0 };
      const pue = Number(Math.max(1.06, reg.baselinePue + activeCooling.pueDelta + wInfo.pueDelta).toFixed(2));
      const totalMw = Number((dcMw * pue).toFixed(1));
      const effectiveTariff = reg.tariffUsdMwh * (1 + (activeStress?.tariffDeltaPct || 0) / 100);
      const capexUsdMi = Number((dcMw * reg.capexPerMwUsd * activeCooling.capexMult).toFixed(1));
      const annualEnergyUsdMi = Number(((totalMw * 8760 * effectiveTariff) / 1_000_000).toFixed(2));
      const annualRevUsdMi = Number(((dcMw * 1000 * coloUsdKw * 12) / 1_000_000).toFixed(2));
      const ebitdaUsdMi = Number((annualRevUsdMi - annualEnergyUsdMi - annualRevUsdMi * 0.19).toFixed(2));
      const yocPct = capexUsdMi > 0 ? Number(((ebitdaUsdMi / capexUsdMi) * 100).toFixed(2)) : 0;
      const paybackYrs = ebitdaUsdMi > 0 ? Number((capexUsdMi / ebitdaUsdMi).toFixed(1)) : 99;
      return { pue, totalMw, capexUsdMi, annualEnergyUsdMi, annualRevUsdMi, ebitdaUsdMi, yocPct, paybackYrs, tempC: wInfo.tempC };
    },
    [weatherByPole, activeCooling, dcMw, coloUsdKw, activeStress]
  );

  const activeDcSim = useMemo(() => calcDcMetrics(activeEnergyReg), [calcDcMetrics, activeEnergyReg]);

  const ganttAnalysis = useMemo(() => {
    const phases = DC_GANTT_PHASES.map((ph) => {
      const startMonth = Number((ph.baseStart + supplyDelayMonths * (ph.baseStart > 0 ? 0.55 : 0)).toFixed(1));
      const durationMonth = Number((ph.baseDuration + supplyDelayMonths * ph.delayWeight).toFixed(1));
      const endMonth = Number((startMonth + durationMonth).toFixed(1));
      const phaseCapexUsdMi = Number((activeDcSim.capexUsdMi * ph.capexShare).toFixed(1));
      return { ...ph, startMonth, durationMonth, endMonth, phaseCapexUsdMi };
    });
    const baseRfsMonths = 19;
    const totalRfsMonths = Math.max(baseRfsMonths, Math.ceil(Math.max(...phases.map((p) => p.endMonth))));
    const extraMonths = Math.max(0, totalRfsMonths - baseRfsMonths);
    const idcPenaltyUsdMi = Number((activeDcSim.capexUsdMi * (idcRatePct / 100) * (extraMonths / 12) * 0.65).toFixed(2));
    const lostRevUsdMi = Number((activeDcSim.annualRevUsdMi * (extraMonths / 12)).toFixed(2));
    const stressedCapexUsdMi = Number((activeDcSim.capexUsdMi + idcPenaltyUsdMi).toFixed(1));
    const stressedYocPct =
      stressedCapexUsdMi > 0 ? Number(((activeDcSim.ebitdaUsdMi / stressedCapexUsdMi) * 100).toFixed(2)) : 0;
    const stressedPaybackYrs =
      activeDcSim.ebitdaUsdMi > 0
        ? Number((stressedCapexUsdMi / activeDcSim.ebitdaUsdMi + extraMonths / 12).toFixed(1))
        : 99;
    return {
      phases,
      baseRfsMonths,
      totalRfsMonths,
      extraMonths,
      idcPenaltyUsdMi,
      lostRevUsdMi,
      stressedCapexUsdMi,
      stressedYocPct,
      stressedPaybackYrs
    };
  }, [supplyDelayMonths, activeDcSim, idcRatePct]);

  const orderBookData = useMemo(() => {
    const mid = Math.max(0.01, safeNum(selectedAsset?.price, 100));
    const step = mid >= 1000 ? 12.5 : mid >= 100 ? 0.15 : mid >= 20 ? 0.03 : 0.01;
    const seed = (orderBookPulse + selectedAsset.id.charCodeAt(0)) % 17;
    const bids = [];
    const asks = [];
    let cumBid = 0;
    let cumAsk = 0;

    for (let i = 0; i < 8; i++) {
      const jitterB = ((seed * (i + 3) + i * 7) % 19) / 10;
      const jitterA = ((seed * (i + 5) + i * 11) % 19) / 10;
      const isIcebergB = i === 2 || i === 5;
      const isIcebergA = i === 1 || i === 4;
      const qtyB = Math.round((isIcebergB ? 4200 : 950) * (0.75 + jitterB * 0.45));
      const qtyA = Math.round((isIcebergA ? 3900 : 920) * (0.75 + jitterA * 0.45));
      cumBid += qtyB;
      cumAsk += qtyA;
      bids.push({
        level: i + 1,
        price: Number((mid - step * (i + 0.5)).toFixed(2)),
        qty: qtyB,
        cum: cumBid,
        iceberg: isIcebergB
      });
      asks.push({
        level: i + 1,
        price: Number((mid + step * (i + 0.5)).toFixed(2)),
        qty: qtyA,
        cum: cumAsk,
        iceberg: isIcebergA
      });
    }

    const maxCum = Math.max(cumBid, cumAsk, 1);
    const buyAggressionPct = Math.min(78, Math.max(24, Math.round((cumBid / (cumBid + cumAsk)) * 100 + (selectedAsset.changePct >= 0 ? 4 : -4))));
    const sellAggressionPct = 100 - buyAggressionPct;
    const instNetFlowM = Number((((buyAggressionPct - 50) * 1.85) + selectedAsset.changePct * 6.4).toFixed(1));
    const retailNetFlowM = Number(((-instNetFlowM * 0.42) + (seed - 8) * 0.7).toFixed(1));
    const spread = Number((asks[0].price - bids[0].price).toFixed(2));
    const spreadPct = Number(((spread / mid) * 100).toFixed(3));

    return { bids, asks, maxCum, buyAggressionPct, sellAggressionPct, instNetFlowM, retailNetFlowM, spread, spreadPct };
  }, [selectedAsset, orderBookPulse]);

  const quantSim = useMemo(() => {
    const sum = wStocks + wFiis + wFixed + wCrypto || 1;
    const ps = wStocks / sum;
    const pf = wFiis / sum;
    const pr = wFixed / sum;
    const pc = wCrypto / sum;
    const ret = ps * 15.8 + pf * 12.6 + pr * 12.9 + pc * 21.5;
    const vol = Math.sqrt(Math.pow(ps * 18, 2) + Math.pow(pf * 10, 2) + Math.pow(pr * 2.2, 2) + Math.pow(pc * 32, 2));
    const sharpe = (ret - 11.2) / (vol || 1);
    const corrIbov = ps * 0.78 + pf * 0.48 - pr * 0.18 + pc * 0.25;
    const finalCapital = 100000 * Math.pow(1 + ret / 100, horizonYears);

    const sh = activeStress.shocks;
    const stressImpactPct = ps * sh.stocks + pf * sh.fiis + pr * sh.fixed + pc * sh.crypto;
    const stressedRet = ret + stressImpactPct;
    const stressedCapital = 100000 * (1 + stressImpactPct / 100);
    const stressedSelic = Number((macroData.selic + activeStress.selicDelta).toFixed(2));

    return {
      ret: ret.toFixed(1),
      vol: vol.toFixed(1),
      sharpe: sharpe.toFixed(2),
      corrIbov: corrIbov.toFixed(2),
      finalCapital: finalCapital.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }),
      stressImpactPct: stressImpactPct.toFixed(2),
      stressedRet: stressedRet.toFixed(1),
      stressedCapital: stressedCapital.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }),
      stressedSelic
    };
  }, [wStocks, wFiis, wFixed, wCrypto, horizonYears, activeStress, macroData.selic]);

  const taxComparison = useMemo(() => {
    const P = Math.max(1000, safeNum(taxInvestAmount, 100000));
    const days = Math.max(1, safeNum(taxDays, 365));
    const years = days / 365;
    const rGross = Math.max(0.5, safeNum(taxGrossAnnualPct, 12)) / 100;
    const grossProfit = P * (Math.pow(1 + rGross, years) - 1);
    const iofPct = calcIofPctBrazil(days);
    const irRegPct = calcRegressiveIrBrazil(days);

    const iofAmount = grossProfit * (iofPct / 100);
    const afterIof = grossProfit - iofAmount;
    const irRfAmount = afterIof * (irRegPct / 100);
    const netRf = afterIof - irRfAmount;

    const netExemptRf = grossProfit;
    const grossUpEquivalentPct = Number(((rGross * 100) / (1 - irRegPct / 100)).toFixed(2));

    const fiiDivProfit = grossProfit * 0.75;
    const fiiCapGain = grossProfit * 0.25;
    const fiiTax = fiiCapGain * 0.2;
    const netFii = fiiDivProfit + (fiiCapGain - fiiTax);

    const isStockExempt = !taxDayTradeMode && taxMonthlyStockSales <= 20000;
    const stockTaxRate = isStockExempt ? 0 : taxDayTradeMode ? 20 : 15;
    const stockTax = grossProfit * (stockTaxRate / 100);
    const netStocksBr = grossProfit - stockTax;

    const semesters = Math.floor(days / 180);
    const comeCotasDrag = semesters > 0 ? grossProfit * 0.15 * Math.min(1, semesters * 0.18) : 0;
    const fundTotalTax = Math.max(comeCotasDrag, grossProfit * (irRegPct / 100) + comeCotasDrag * 0.22);
    const netFund = Math.max(0, grossProfit - fundTotalTax);

    const abroadTax = grossProfit * 0.15;
    const netAbroad = grossProfit - abroadTax;

    const vehicles = [
      {
        id: 'lci',
        name: 'LCI / LCA / CRI / CRA / Deb. Incentivada',
        rule: 'Isenção Total de IR e IOF (Pessoa Física)',
        grossProfit,
        taxPaid: 0,
        netProfit: netExemptRf,
        effTaxPct: 0,
        netAnnualPct: Number(((Math.pow((P + netExemptRf) / P, 1 / years) - 1) * 100).toFixed(2)),
        highlight: `Equivale a um CDB pagando ${grossUpEquivalentPct}% a.a.`
      },
      {
        id: 'stocks_br',
        name: 'Ações Brasil (B3)',
        rule: isStockExempt
          ? 'Isento (Vendas ≤ R$ 20.000/mês Swing Trade)'
          : taxDayTradeMode
          ? 'Day Trade: Alíquota 20% sobre lucro'
          : 'Swing Trade > R$ 20k/mês: Alíquota 15%',
        grossProfit,
        taxPaid: stockTax,
        netProfit: netStocksBr,
        effTaxPct: stockTaxRate,
        netAnnualPct: Number(((Math.pow((P + netStocksBr) / P, 1 / years) - 1) * 100).toFixed(2)),
        highlight: isStockExempt
          ? 'Economia máxima usando a faixa de isenção mensal de R$ 20 mil.'
          : 'Compensação de prejuízos acumulados permitida.'
      },
      {
        id: 'fiis',
        name: 'FIIs & FIAGRO (B3)',
        rule: 'Dividendos Isentos + 20% IR no Ganho de Capital',
        grossProfit,
        taxPaid: fiiTax,
        netProfit: netFii,
        effTaxPct: grossProfit > 0 ? Number(((fiiTax / grossProfit) * 100).toFixed(1)) : 0,
        netAnnualPct: Number(((Math.pow((P + netFii) / P, 1 / years) - 1) * 100).toFixed(2)),
        highlight: 'Fluxo mensal de aluguéis/CRIs cai líquido na conta.'
      },
      {
        id: 'abroad',
        name: 'Ações EUA / REITs / ETFs (Lei 14.754)',
        rule: 'Alíquota Fixa de 15% na Declaração Anual',
        grossProfit,
        taxPaid: abroadTax,
        netProfit: netAbroad,
        effTaxPct: 15,
        netAnnualPct: Number(((Math.pow((P + netAbroad) / P, 1 / years) - 1) * 100).toFixed(2)),
        highlight: 'Permite compensação ampla entre ativos financeiros no exterior.'
      },
      {
        id: 'cdb',
        name: 'CDB / Tesouro Selic / Tesouro IPCA+',
        rule: `IR Regressivo ${irRegPct}%${iofPct > 0 ? ` + IOF ${iofPct}%` : ' (Isento IOF ≥ 30d)'}`,
        grossProfit,
        taxPaid: iofAmount + irRfAmount,
        netProfit: netRf,
        effTaxPct: grossProfit > 0 ? Number((((iofAmount + irRfAmount) / grossProfit) * 100).toFixed(1)) : 0,
        netAnnualPct: Number(((Math.pow((P + netRf) / P, 1 / years) - 1) * 100).toFixed(2)),
        highlight: days <= 720 ? `Segurar até 721 dias reduz o IR para 15,0%.` : 'Já atingiu a alíquota mínima de 15,0%.'
      },
      {
        id: 'fund',
        name: 'Fundo Multimercado / RF Aberto (Come-Cotas)',
        rule: `Antecipação Semestral Mai/Nov (15%) • ${semesters} come-cotas no período`,
        grossProfit,
        taxPaid: fundTotalTax,
        netProfit: netFund,
        effTaxPct: grossProfit > 0 ? Number(((fundTotalTax / grossProfit) * 100).toFixed(1)) : 0,
        netAnnualPct: Number(((Math.pow((P + netFund) / P, 1 / years) - 1) * 100).toFixed(2)),
        highlight: 'O come-cotas reduz o efeito dos juros compostos no longo prazo.'
      }
    ];

    const bestNet = Math.max(...vehicles.map((v) => v.netProfit));
    const worstNet = Math.min(...vehicles.map((v) => v.netProfit));
    return {
      vehicles,
      maxTaxSavings: bestNet - worstNet,
      grossUpEquivalentPct,
      iofPct,
      irRegPct,
      isStockExempt
    };
  }, [taxInvestAmount, taxDays, taxGrossAnnualPct, taxMonthlyStockSales, taxDayTradeMode]);

  const executiveReportText = useMemo(() => {
    const lines = [
      `# RELATÓRIO EXECUTIVO INSTITUCIONAL — NEXUS GLOBAL FINANCE`,
      `Data/Hora: ${new Date().toLocaleString('pt-BR')} | Modo Feed: ${dataMode === 'real' ? 'APIs Reais (2s)' : 'Simulação (2s)'}`,
      ``
    ];
    if (reportSections.macro) {
      lines.push(
        `## 1. PANORAMA MACROECONÔMICO`,
        `- Selic Meta: ${macroData.selic.toFixed(2)}% a.a. | CDI: ${macroData.cdi.toFixed(2)}% a.a. | IPCA 12m: ${macroData.ipca12m.toFixed(2)}%`,
        `- Dólar Comercial: R$ ${macroData.ptax.toFixed(2)} | INCC-M Mensal: +${macroData.incc.toFixed(2)}% (12m: +${safeNum(realEstateMetrics.incc12m, 6.42).toFixed(2)}%)`,
        `- Foco Regional (${selectedCountry.name}): PIB ${selectedCountry.gdpGrowth}, Juros ${selectedCountry.interestRate}, ${selectedCountry.indexName} ${selectedCountry.indexValue}`,
        ``
      );
    }
    if (reportSections.watchlist) {
      lines.push(`## 2. WATCHLIST MONITORADA (${watchlist.length} ATIVOS)`);
      watchlist.forEach((w) => {
        const a = assets.find((x) => x.id === w.assetId);
        if (a) {
          const upside = a.price > 0 ? (((w.targetPrice - a.price) / a.price) * 100).toFixed(1) : '0.0';
          lines.push(`- **${a.ticker}** (${a.name}): Atual ${a.currency} ${a.price.toFixed(2)} | Alvo ${a.currency} ${w.targetPrice.toFixed(2)} (Upside: ${upside}%) — ${w.thesis}`);
        }
      });
      lines.push(``);
    }
    if (reportSections.telecom) {
      lines.push(
        `## 3. TELECOM & CABOS SUBMARINOS`,
        `- Hub Destaque: ${selectedHub.name} | Capacidade: ${selectedHub.totalCapacityTbps} Tbps | Usuários Conectados: ${selectedHub.activeUsersMillions} Mi`,
        `- Tese: ${selectedHub.thesis}`,
        ``
      );
    }
    if (reportSections.energia) {
      lines.push(
        `## 4. ENERGIA & VIABILIDADE DE DATA CENTER IA (${dcMw} MW TI)`,
        `- Polo Avaliado: ${activeEnergyReg.name} | Tarifa: ${activeEnergyReg.tariffLocal} | Matriz Renovável: ${activeEnergyReg.renewablePct}%`,
        `- PUE Dinâmico: ${activeDcSim.pue} (${activeDcSim.tempC}°C) | CAPEX Est.: US$ ${activeDcSim.capexUsdMi} Mi | Yield on Cost: ${activeDcSim.yocPct}% a.a. | Payback: ${activeDcSim.paybackYrs} anos`,
        ``
      );
    }
    return lines.join('\n');
  }, [reportSections, dataMode, macroData, realEstateMetrics, selectedCountry, watchlist, assets, selectedHub, dcMw, activeEnergyReg, activeDcSim]);

  const TABS = [
    { id: 'dashboard', label: 'Gráficos ao Vivo', icon: Icons.TrendingUp },
    { id: 'orderbook', label: 'Order Book & Heatmap', icon: Icons.Layers },
    { id: 'globe', label: 'Globo 3D & Fluxos', icon: Icons.Globe },
    { id: 'calendar', label: 'Calendário & BCs', icon: Icons.Calendar },
    { id: 'realestate', label: 'Imobiliário & INCC', icon: Icons.Building },
    { id: 'yields', label: 'Curva Juros & Stress Test', icon: Icons.Shield },
    { id: 'telecom', label: 'Telecom & Data Centers', icon: Icons.Server },
    { id: 'energia', label: 'Energia, Gantt & DC', icon: Icons.Zap },
    { id: 'tributacao', label: 'Tributação & Líquido', icon: Icons.Calculator },
    { id: 'alerts', label: 'Alertas & Gatilhos', icon: Icons.Bell },
    { id: 'compare', label: 'Comparador & Correlação', icon: Icons.GitCompare },
    { id: 'watchlist', label: 'Watchlist & Relatórios', icon: Icons.Star },
    { id: 'advisor', label: 'Consultor & Radar', icon: Icons.Sparkles }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16">
      <style>{`
        .nexus-hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        .nexus-hide-scroll::-webkit-scrollbar { display: none; }
      `}</style>

      {/* TOASTS FLUTUANTES DE ALERTAS EM TEMPO REAL */}
      {toasts.length > 0 && (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0 pointer-events-none">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="pointer-events-auto rounded-2xl bg-slate-900/95 border border-cyan-500/50 p-3.5 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-xs text-cyan-300 flex items-center gap-1.5">
                  <Icons.Bell size={14} /> {t.title}
                </span>
                <button
                  type="button"
                  onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
                  className="text-slate-400 hover:text-white"
                >
                  <Icons.Close size={13} />
                </button>
              </div>
              <p className="text-xs text-slate-200 mt-1">{t.message}</p>
            </div>
          ))}
        </div>
      )}

      {/* CABEÇALHO SUPERIOR FIXO */}
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-3">
              <MiniHolographicGlobeLogo onNavigateGlobe={() => setActiveTab('globe')} />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-base sm:text-xl font-extrabold tracking-tight text-white">
                    NEXUS GLOBAL FINANCE
                  </h1>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    HOLOGRAM 3D • 2s LIVE
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 hidden sm:block">
                  Mercados Globais, Globo 3D Holográfico, Telecom/Cabos Submarinos & Energia para Data Centers IA
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setDataMode('real')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition-all ${
                    dataMode === 'real' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icons.Wifi size={12} />
                  <span>APIs Reais • {countdown}s</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDataMode('sim')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    dataMode === 'sim' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Simulação 2s
                </button>
              </div>

              <button
                type="button"
                onClick={syncAllRealApis}
                disabled={isSyncing}
                className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-emerald-300 inline-flex items-center gap-1.5"
                title="Atualizar Agora"
              >
                <Icons.Refresh size={13} className={isSyncing ? 'animate-spin' : ''} />
                <span className="hidden md:inline">Atualizar Agora</span>
              </button>

              <button
                type="button"
                onClick={() => setIsApiModalOpen(true)}
                className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1.5"
              >
                <Icons.Server size={13} className="text-cyan-400" />
                <span>
                  Status ({realSyncStats.syncedCount}/{realSyncStats.totalCount})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSoundEnabled((s) => !s)}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                title={soundEnabled ? 'Som de Alertas Ativo' : 'Som Silenciado'}
              >
                {soundEnabled ? <Icons.VolumeOn size={15} className="text-amber-400" /> : <Icons.VolumeOff size={15} />}
              </button>

              <button
                type="button"
                onClick={() => setIsCopilotOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-xs font-extrabold text-cyan-200 inline-flex items-center gap-1.5"
              >
                <Icons.Bot size={15} className="text-cyan-400" />
                <span>Copiloto IA</span>
              </button>
            </div>
          </div>

          <HorizontalScrollTrack
            dragSuppressRef={topNavDragRef}
            trackClassName="flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800 select-none"
          >
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    if (topNavDragRef.current) return;
                    setActiveTab(t.id);
                    if (t.id === 'alerts') setUnreadAlerts(0);
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon size={14} />
                  <span>{t.label}</span>
                  {t.id === 'alerts' && unreadAlerts > 0 && (
                    <span className="px-1.5 rounded-full text-[10px] font-mono bg-rose-500 text-white">{unreadAlerts}</span>
                  )}
                </button>
              );
            })}
          </HorizontalScrollTrack>
        </div>
      </header>

      {/* CONTEÚDO DAS 13 ABAS */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* ================= ABA 1: GRÁFICOS AO VIVO ================= */}
        {activeTab === 'dashboard' && (
          <>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <HorizontalScrollTrack
                dragSuppressRef={catDragRef}
                trackClassName="flex items-center gap-2 pb-1 select-none"
              >
                {ASSET_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      if (catDragRef.current) return;
                      setSelectedCategory(c.id);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border transition-all ${
                      selectedCategory === c.id
                        ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </HorizontalScrollTrack>

              <div className="relative w-full lg:w-72 shrink-0">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                  <Icons.Search size={14} />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filtrar ativo (NVDA, EQIX, B3...)"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <HorizontalScrollTrack
              dragSuppressRef={tickerDragRef}
              trackClassName="flex items-stretch gap-3 pb-2 select-none"
            >
              {filteredAssets.map((a) => {
                const selected = a.id === selectedAsset.id;
                const up = a.changePct >= 0;
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      if (tickerDragRef.current) return;
                      setSelectedAssetId(a.id);
                    }}
                    className={`text-left p-3.5 rounded-2xl border transition-all min-w-[205px] w-[215px] shrink-0 flex flex-col justify-between ${
                      selected
                        ? 'bg-gradient-to-br from-slate-900 to-cyan-950/50 border-cyan-400 shadow-lg'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="font-mono font-extrabold text-xs text-cyan-400">{a.ticker}</span>
                      <span className={`font-mono text-[11px] font-bold ${up ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {up ? '+' : ''}
                        {a.changePct.toFixed(2)}%
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 truncate mb-2">{a.name}</div>
                    <div className="font-mono font-extrabold text-sm tabular-nums text-white">
                      {a.currency === '% a.a.'
                        ? `${a.price.toFixed(2)}%`
                        : `${a.currency} ${a.price.toLocaleString('pt-BR', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          })}`}
                    </div>
                  </button>
                );
              })}
            </HorizontalScrollTrack>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8">
                <RealtimeChartPanel
                  asset={selectedAsset}
                  series={seriesMap[selectedAsset.id] || []}
                  timeframe={timeframe}
                  onTimeframeChange={handleTimeframeChange}
                  isLive={isLive}
                  onToggleLive={() => setIsLive((v) => !v)}
                  sourceBadge={
                    dataMode === 'real'
                      ? `${assetBadges[selectedAsset.id]?.sourceTag || 'API REAL'} • ${assetBadges[selectedAsset.id]?.lastSyncTime || '--:--:--'}`
                      : 'SIMULAÇÃO • 2s'
                  }
                  countdown={countdown}
                  isWatched={watchlist.some((w) => w.assetId === selectedAsset.id)}
                  onToggleWatchlist={handleToggleWatchlist}
                  onQuickAlert={(a) => {
                    setNewAlertTicker(a.id);
                    setNewAlertThreshold(String(Number((a.price * 1.01).toFixed(2))));
                    setActiveTab('alerts');
                  }}
                />
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-white">Sentimento & Fluxo Institucional</h3>
                    <span className="font-mono text-xs font-bold text-emerald-400">{selectedAsset.sentiment}/100</span>
                  </div>
                  <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400"
                      style={{ width: `${selectedAsset.sentiment}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs">
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">Menções 24h</span>
                      <strong className="font-mono text-white">{selectedAsset.mentions.toLocaleString('pt-BR')}</strong>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">Retorno 12m</span>
                      <strong className="font-mono text-emerald-400">+{selectedAsset.yield12m}%</strong>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-white">Indicadores Macro ao Vivo</h3>
                    <span className="text-[10px] font-mono text-emerald-400">BCB SGS / AwesomeAPI</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">Taxa Selic Meta</span>
                      <strong className="font-mono text-emerald-400">{macroData.selic.toFixed(2)}% a.a.</strong>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">Dólar Comercial</span>
                      <strong className="font-mono text-cyan-300">R$ {macroData.ptax.toFixed(2)}</strong>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">IPCA Acum. 12m</span>
                      <strong className="font-mono text-amber-300">{macroData.ipca12m.toFixed(2)}%</strong>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">INCC-M Mensal</span>
                      <strong className="font-mono text-indigo-300">+{macroData.incc.toFixed(2)}%</strong>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-white">Fluxo Institucional & Book ({selectedAsset.ticker})</h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('orderbook')}
                      className="text-[11px] font-bold text-cyan-400 hover:text-cyan-300"
                    >
                      Abrir Book L2 →
                    </button>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-emerald-400">Agressão Compra: {orderBookData.buyAggressionPct}%</span>
                      <span className="text-rose-400">Venda: {orderBookData.sellAggressionPct}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-rose-500/40 rounded-full overflow-hidden flex">
                      <div className="h-full bg-emerald-400 transition-all" style={{ width: `${orderBookData.buyAggressionPct}%` }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Saldo Institucional</span>
                      <strong className={orderBookData.instNetFlowM >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                        {orderBookData.instNetFlowM >= 0 ? '+' : ''}
                        {orderBookData.instNetFlowM}M
                      </strong>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Spread Bid/Ask</span>
                      <strong className="text-cyan-300">
                        {orderBookData.spread.toFixed(2)} ({orderBookData.spreadPct}%)
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ================= ABA 2: ORDER BOOK L2, FLUXO & HEATMAP ================= */}
        {activeTab === 'orderbook' && (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-white">
                  Livro de Ofertas (Order Book L2), Fluxo Institucional & Heatmap de Mercado
                </h2>
                <p className="text-xs text-slate-400">
                  Profundidade Bid/Ask em tempo real (2s), detecção de ordens iceberg institucionais e mapa de calor setorial proporcional ao Market Cap.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {HEATMAP_SECTORS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setHeatmapSector(sec.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      heatmapSector === sec.id
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-base font-extrabold text-white">
                  Heatmap Global de Mercado (Proporcional ao Valor de Mercado • Clique para abrir gráfico)
                </h3>
                <div className="flex items-center gap-1.5 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-rose-600 text-white">-3%+</span>
                  <span className="px-2 py-0.5 rounded bg-rose-500/40 text-rose-200">-1%</span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">0%</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/40 text-emerald-200">+1%</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500 text-slate-950 font-bold">+3%+</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-2.5">
                {assets
                  .filter((a) => {
                    const meta = ASSET_SECTOR_META[a.id] || { sector: 'Tech & IA', capB: 50 };
                    return heatmapSector === 'all' || meta.sector === heatmapSector;
                  })
                  .sort((a, b) => (ASSET_SECTOR_META[b.id]?.capB || 10) - (ASSET_SECTOR_META[a.id]?.capB || 10))
                  .map((a) => {
                    const meta = ASSET_SECTOR_META[a.id] || { sector: 'Geral', capB: 30 };
                    const spanClass =
                      meta.capB >= 1500
                        ? 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2 min-h-[124px]'
                        : meta.capB >= 140
                        ? 'col-span-1 sm:col-span-2 lg:col-span-3 min-h-[92px]'
                        : 'col-span-1 sm:col-span-1 lg:col-span-2 min-h-[84px]';
                    const pct = a.changePct;
                    const bgClass =
                      pct >= 2.5
                        ? 'bg-emerald-500/35 border-emerald-400 text-white'
                        : pct >= 0.4
                        ? 'bg-emerald-500/18 border-emerald-500/50 text-emerald-100'
                        : pct <= -2.0
                        ? 'bg-rose-600/35 border-rose-400 text-white'
                        : pct < 0
                        ? 'bg-rose-500/18 border-rose-500/50 text-rose-100'
                        : 'bg-slate-800/80 border-slate-700 text-slate-200';

                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => {
                          setSelectedAssetId(a.id);
                          setActiveTab('dashboard');
                        }}
                        className={`${spanClass} ${bgClass} border rounded-xl p-3 text-left flex flex-col justify-between hover:scale-[1.01] transition-all shadow-md`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono font-extrabold text-xs sm:text-sm">{a.ticker}</span>
                          <span className="text-[10px] font-mono opacity-80">${meta.capB}B</span>
                        </div>
                        <div className="text-[10px] opacity-80 truncate">{meta.sector}</div>
                        <div className="flex items-baseline justify-between gap-1 pt-1 font-mono">
                          <span className="text-xs font-bold">
                            {a.currency === '% a.a.' ? `${a.price.toFixed(2)}%` : `${a.currency} ${a.price.toFixed(2)}`}
                          </span>
                          <span className="text-xs font-extrabold">
                            {pct >= 0 ? '+' : ''}
                            {pct.toFixed(2)}%
                          </span>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      Book de Ofertas L2 — {selectedAsset.ticker} ({selectedAsset.name})
                    </h3>
                    <span className="text-xs font-mono text-cyan-300">
                      Spread: {orderBookData.spread.toFixed(2)} ({orderBookData.spreadPct}%) • Atualização 2s
                    </span>
                  </div>
                  <select
                    value={selectedAssetId}
                    onChange={(e) => setSelectedAssetId(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-white"
                  >
                    {assets.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.ticker} — {a.currency} {a.price.toFixed(2)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-bold text-emerald-400 px-2">
                      <span>COMPRA (BID)</span>
                      <span>LOTE / ACUM.</span>
                    </div>
                    {orderBookData.bids.map((b) => (
                      <div
                        key={b.level}
                        className="relative flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800/80 overflow-hidden"
                      >
                        <div
                          className="absolute inset-y-0 right-0 bg-emerald-500/15"
                          style={{ width: `${Math.min(100, (b.cum / orderBookData.maxCum) * 100)}%` }}
                        />
                        <span className="relative z-10 font-bold text-emerald-300 flex items-center gap-1.5">
                          {b.price.toFixed(2)}
                          {b.iceberg && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                              ICEBERG
                            </span>
                          )}
                        </span>
                        <span className="relative z-10 text-slate-300">
                          {b.qty.toLocaleString('pt-BR')} <span className="text-slate-500">({b.cum.toLocaleString('pt-BR')})</span>
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-bold text-rose-400 px-2">
                      <span>VENDA (ASK)</span>
                      <span>LOTE / ACUM.</span>
                    </div>
                    {orderBookData.asks.map((ask) => (
                      <div
                        key={ask.level}
                        className="relative flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800/80 overflow-hidden"
                      >
                        <div
                          className="absolute inset-y-0 left-0 bg-rose-500/15"
                          style={{ width: `${Math.min(100, (ask.cum / orderBookData.maxCum) * 100)}%` }}
                        />
                        <span className="relative z-10 font-bold text-rose-300 flex items-center gap-1.5">
                          {ask.price.toFixed(2)}
                          {ask.iceberg && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                              PAREDE
                            </span>
                          )}
                        </span>
                        <span className="relative z-10 text-slate-300">
                          {ask.qty.toLocaleString('pt-BR')} <span className="text-slate-500">({ask.cum.toLocaleString('pt-BR')})</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <h3 className="text-base font-extrabold text-white">Fluxo Institucional & Agressão (Tape Reading)</h3>

                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex justify-between text-xs font-mono font-bold">
                      <span className="text-emerald-400">Agressão Compradora: {orderBookData.buyAggressionPct}%</span>
                      <span className="text-rose-400">Vendedora: {orderBookData.sellAggressionPct}%</span>
                    </div>
                    <div className="w-full h-3.5 bg-rose-500/40 rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all"
                        style={{ width: `${orderBookData.buyAggressionPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">Institucional / Estrangeiro</span>
                      <strong className={`text-base ${orderBookData.instNetFlowM >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {orderBookData.instNetFlowM >= 0 ? '+' : ''}
                        {selectedAsset.currency} {orderBookData.instNetFlowM}M
                      </strong>
                      <span className="text-[10px] text-slate-500 block mt-1">
                        {orderBookData.instNetFlowM >= 0 ? 'Acumulação líquida em blocos' : 'Distribuição institucional'}
                      </span>
                    </div>
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">Fluxo Varejo / Pessoa Física</span>
                      <strong className={`text-base ${orderBookData.retailNetFlowM >= 0 ? 'text-cyan-300' : 'text-amber-300'}`}>
                        {orderBookData.retailNetFlowM >= 0 ? '+' : ''}
                        {selectedAsset.currency} {orderBookData.retailNetFlowM}M
                      </strong>
                      <span className="text-[10px] text-slate-500 block mt-1">Ordens fracionárias e varejo</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-cyan-950/25 border border-cyan-500/20 text-xs text-slate-300 space-y-1">
                    <div className="font-bold text-cyan-300">Leitura do Algoritmo de Liquidez:</div>
                    <p>
                      {orderBookData.buyAggressionPct >= 54
                        ? `Forte absorção compradora detectada em ${selectedAsset.ticker}, com ordens iceberg institucionais defendendo o suporte imediato.`
                        : orderBookData.buyAggressionPct <= 46
                        ? `Pressão vendedora predominante no topo do book de ${selectedAsset.ticker}; aguardando reteste da zona de liquidez.`
                        : `Equilíbrio de microestrutura entre compradores e vendedores em ${selectedAsset.ticker}, com spread comprimido.`}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('dashboard')}
                  className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs"
                >
                  Ver Gráfico Técnico & RSI de {selectedAsset.ticker}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 3: GLOBO 3D & FLUXOS MACROECONÔMICOS ================= */}
        {activeTab === 'globe' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-white">Globo Terrestre 3D Holográfico & Fluxos Macroeconômicos</h2>
              <p className="text-xs text-slate-400">
                Visualização holográfica 3D com contornos continentais, rotação 360° interativa, zoom e corredores de capital entre os principais blocos econômicos.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <HolographicGlobe3D
                  title="GLOBO MACROECONÔMICO & FLUXOS DE CAPITAL 3D"
                  nodes={GLOBAL_ECONOMIES}
                  selectedNode={selectedCountry}
                  onSelectNode={setSelectedCountry}
                  arcs={[
                    ['USA', 'BRA', '#10b981'],
                    ['USA', 'EUR', '#38bdf8'],
                    ['EUR', 'CHN', '#818cf8'],
                    ['CHN', 'BRA', '#f43f5e'],
                    ['USA', 'JPN', '#f59e0b'],
                    ['EUR', 'GBR', '#c084fc']
                  ]}
                />
              </div>

              <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {GLOBAL_ECONOMIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCountry(c)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        selectedCountry.id === c.id
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {c.flag} {c.name}
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <div className="text-xs font-bold text-cyan-400 uppercase">{selectedCountry.status}</div>
                  <h3 className="text-2xl font-extrabold text-white mt-0.5">
                    {selectedCountry.flag} {selectedCountry.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{selectedCountry.summary}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">Crescimento PIB</span>
                    <strong className="font-mono text-emerald-400 text-sm">{selectedCountry.gdpGrowth}</strong>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">Taxa Básica Juros</span>
                    <strong className="font-mono text-amber-300 text-sm">{selectedCountry.interestRate}</strong>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">Inflação Anual</span>
                    <strong className="font-mono text-rose-300 text-sm">{selectedCountry.inflation}</strong>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">{selectedCountry.indexName}</span>
                    <strong className="font-mono text-cyan-300 text-sm">
                      {selectedCountry.indexValue} ({selectedCountry.indexChange})
                    </strong>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold uppercase text-slate-400">Vetores de Fluxo Institucional:</h4>
                  {selectedCountry.highlights.map((h, i) => (
                    <div key={i} className="text-xs text-slate-200 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
                      • {h}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 4: CALENDÁRIO ECONÔMICO & BANCOS CENTRAIS ================= */}
        {activeTab === 'calendar' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-white">Calendário Econômico & Decisões de Bancos Centrais</h2>
                <p className="text-xs text-slate-400">Monitoramento sincronizado de Fed (FOMC), BCB (Copom), BCE, PBoC e indicadores de inflação/atividade.</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Todos', 'Brasil', 'EUA', 'Europa', 'Ásia'].map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setCalendarFilter(reg)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      calendarFilter === reg
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-900 text-slate-300 border-slate-800'
                    }`}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { bc: 'BCB • COPOM', rate: `${macroData.selic.toFixed(2)}% a.a.`, bias: 'Vigilância Fiscal', next: 'Próxima Reunião: 45 dias' },
                { bc: 'FED • FOMC', rate: '4,25% - 4,50%', bias: 'Corte Gradual', next: 'Dot Plot: -50 bps em 12m' },
                { bc: 'BCE • EUROZONA', rate: '3,00% a.a.', bias: 'Afrouxamento', next: 'HICP próximo à meta de 2%' },
                { bc: 'PBoC • CHINA', rate: '3,10% (LPR 1A)', bias: 'Estímulo Pró-Crescimento', next: 'Injeção de liquidez no crédito' }
              ].map((item, i) => (
                <div key={i} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold text-cyan-400">{item.bc}</span>
                  <div className="text-xl font-extrabold font-mono text-white">{item.rate}</div>
                  <div className="text-xs font-semibold text-emerald-400">{item.bias}</div>
                  <div className="text-[11px] text-slate-400">{item.next}</div>
                </div>
              ))}
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-mono uppercase text-[11px]">
                      <th className="p-3.5">Horário</th>
                      <th className="p-3.5">Região</th>
                      <th className="p-3.5">Indicador / Evento</th>
                      <th className="p-3.5">Impacto</th>
                      <th className="p-3.5">Projeção</th>
                      <th className="p-3.5">Anterior</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {[
                      { time: '09:00', reg: 'Brasil', ev: 'IPCA-15 / Inflação Mensal (IBGE)', imp: 'ALTO', proj: '+0,42%', prev: '+0,38%' },
                      { time: '10:30', reg: 'EUA', ev: 'Core PCE Price Index (Inflação Fed)', imp: 'ALTO', proj: '+2,6% a.a.', prev: '+2,7% a.a.' },
                      { time: '11:00', reg: 'Europa', ev: 'PMI Composto Eurozona (S&P Global)', imp: 'MÉDIO', proj: '50,4 pts', prev: '49,8 pts' },
                      { time: '14:30', reg: 'Brasil', ev: 'Fluxo Cambial Semanal (Banco Central)', imp: 'MÉDIO', proj: '+US$ 1,2B', prev: '+US$ 0,8B' },
                      { time: '16:00', reg: 'EUA', ev: 'Decisão Taxa de Juros FOMC & Coletiva', imp: 'ALTO', proj: '4,25%-4,50%', prev: '4,50%-4,75%' },
                      { time: '22:30', reg: 'Ásia', ev: 'Produção Industrial & Vendas Varejo China', imp: 'ALTO', proj: '+5,4% a.a.', prev: '+5,1% a.a.' }
                    ]
                      .filter((r) => calendarFilter === 'Todos' || r.reg === calendarFilter)
                      .map((r, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/40">
                          <td className="p-3.5 font-mono font-bold text-cyan-300">{r.time}</td>
                          <td className="p-3.5 font-semibold text-white">{r.reg}</td>
                          <td className="p-3.5 text-slate-200">{r.ev}</td>
                          <td className="p-3.5">
                            <span
                              className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                                r.imp === 'ALTO'
                                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                              }`}
                            >
                              {r.imp}
                            </span>
                          </td>
                          <td className="p-3.5 font-mono font-bold text-emerald-400">{r.proj}</td>
                          <td className="p-3.5 font-mono text-slate-400">{r.prev}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 5: IMOBILIÁRIO, INCC-M & FIIS/REITS ================= */}
        {activeTab === 'realestate' && (() => {
          const inccMonthSafe = safeNum(realEstateMetrics?.inccMonth, safeNum(macroData?.incc, 0.58));
          const incc12mSafe = safeNum(realEstateMetrics?.incc12m, 6.42);
          const igpmMonthSafe = safeNum(realEstateMetrics?.igpmMonth, 0.49);
          const igpm12mSafe = safeNum(realEstateMetrics?.igpm12m, 5.85);
          const cubSafe = safeNum(realEstateMetrics?.cubBrasilM2, 2184.5);
          const avgCapRateSafe = safeNum(realEstateMetrics?.avgCapRateFii, 9.45);
          const avgVacancySafe = safeNum(realEstateMetrics?.avgVacancyPct, 8.2);
          const histList = Array.isArray(realEstateMetrics?.history12m) && realEstateMetrics.history12m.length > 0
            ? realEstateMetrics.history12m
            : [{ month: 'Atual', incc: inccMonthSafe, igpm: igpmMonthSafe, cub: cubSafe }];

          const maxBarVal = Math.max(
            0.8,
            ...histList.map((h) => Math.max(safeNum(h?.incc, 0), safeNum(h?.igpm, 0)))
          );

          // Cálculo do Simulador de Reajuste de Obra / Saldo Devedor pelo INCC-M
          const bal = Math.max(10000, safeNum(inccSimBalance, 380000));
          const months = Math.max(1, Math.min(60, safeNum(inccSimMonths, 24)));
          const spreadAnnual = Math.max(0, Math.min(18, safeNum(inccSimSpreadPct, 0)));
          const monthlyInccRate = inccMonthSafe / 100;
          const monthlySpreadRate = Math.pow(1 + spreadAnnual / 100, 1 / 12) - 1;
          const totalMonthlyRate = (1 + monthlyInccRate) * (1 + monthlySpreadRate) - 1;
          const projectedBalance = bal * Math.pow(1 + totalMonthlyRate, months);
          const totalInccCorrection = projectedBalance - bal;
          const totalCorrectionPct = bal > 0 ? (totalInccCorrection / bal) * 100 : 0;

          const fiiAndReitAssets = assets.filter((a) => {
            if (a.category !== 'fiis') return false;
            if (realEstateFilter === 'b3') return a.currency === 'R$';
            if (realEstateFilter === 'reits') return a.currency === 'US$';
            return true;
          });

          return (
            <div className="space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-extrabold text-white">
                      Mercado Imobiliário, Índice INCC-M (FGV/BCB), CUB & FIIs/REITs ao Vivo
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/40">
                      {realEstateMetrics?.sourceStatus || 'BCB SGS • SÉRIE 192 & 189'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Acompanhamento em tempo real do INCC-M (Índice Nacional de Custo da Construção), IGP-M de contratos, CUB/m² e cotação dos principais FIIs B3 e REITs globais.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-400">{realEstateMetrics?.refDate}</span>
                  <button
                    type="button"
                    onClick={syncAllRealApis}
                    disabled={isSyncing}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-cyan-300 inline-flex items-center gap-1.5"
                  >
                    <Icons.Refresh size={13} className={isSyncing ? 'animate-spin' : ''} />
                    <span>Sincronizar INCC</span>
                  </button>
                </div>
              </div>

              {/* 4 CARDS PRINCIPAIS DE INDICADORES IMOBILIÁRIOS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-900/90 border border-indigo-500/40 rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-indigo-300">INCC-M (FGV / BCB 192)</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">OBRAS</span>
                  </div>
                  <div className="text-2xl font-extrabold font-mono text-white">+{inccMonthSafe.toFixed(2)}% / mês</div>
                  <div className="text-xs font-mono text-emerald-400">Acumulado 12m: +{incc12mSafe.toFixed(2)}%</div>
                  <p className="text-[11px] text-slate-400">Indexador oficial de saldos devedores na planta e custos de insumos/mão de obra.</p>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-cyan-400">IGP-M (FGV / BCB 189)</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300">ALUGUÉIS</span>
                  </div>
                  <div className="text-2xl font-extrabold font-mono text-white">+{igpmMonthSafe.toFixed(2)}% / mês</div>
                  <div className="text-xs font-mono text-cyan-300">Acumulado 12m: +{igpm12mSafe.toFixed(2)}%</div>
                  <p className="text-[11px] text-slate-400">Referência para reajustes de contratos comerciais, shoppings e galpões logísticos.</p>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-amber-300">CUB MÉDIO BRASIL (R8-N)</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">SINDUSCON</span>
                  </div>
                  <div className="text-2xl font-extrabold font-mono text-white">
                    R$ {cubSafe.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/m²
                  </div>
                  <div className="text-xs font-mono text-amber-300">Custo Unitário Básico • Padrão Normal</div>
                  <p className="text-[11px] text-slate-400">Parâmetro de viabilidade para incorporações residenciais e galpões industriais.</p>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-emerald-400">CAP RATE & VACÂNCIA IFIX</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">TIJOLO AAA</span>
                  </div>
                  <div className="text-2xl font-extrabold font-mono text-emerald-400">{avgCapRateSafe.toFixed(2)}% a.a.</div>
                  <div className="text-xs font-mono text-slate-300">Vacância Física Média: {avgVacancySafe.toFixed(1)}%</div>
                  <p className="text-[11px] text-slate-400">Spread atrativo contra NTN-B com dividendos mensais isentos de IR para PF.</p>
                </div>
              </div>

              {/* GRÁFICO EVOLUÇÃO 12 MESES INCC-M vs IGP-M + SIMULADOR DE CORREÇÃO DE OBRA */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-white">
                        Trajetória Mensal (12 Meses): INCC-M vs. IGP-M
                      </h3>
                      <p className="text-xs text-slate-400">
                        Comparativo percentual mês a mês dos principais indexadores da cadeia imobiliária brasileira.
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-mono">
                      <span className="inline-flex items-center gap-1.5 text-indigo-300">
                        <span className="w-2.5 h-2.5 rounded-sm bg-indigo-400" /> INCC-M
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-cyan-300">
                        <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400" /> IGP-M
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4">
                    <div className="grid grid-cols-12 gap-1.5 sm:gap-2 items-end h-48 pt-6">
                      {histList.slice(-12).map((pt, idx) => {
                        const vIncc = Math.max(0.05, safeNum(pt?.incc, 0.4));
                        const vIgpm = Math.max(0.05, safeNum(pt?.igpm, 0.35));
                        const hInccPct = Math.min(100, Math.round((vIncc / maxBarVal) * 100));
                        const hIgpmPct = Math.min(100, Math.round((vIgpm / maxBarVal) * 100));
                        return (
                          <div key={idx} className="flex flex-col items-center h-full justify-end gap-1 group">
                            <div className="text-[9px] font-mono text-indigo-300 opacity-85 group-hover:opacity-100">
                              {vIncc.toFixed(2)}%
                            </div>
                            <div className="w-full flex items-end justify-center gap-0.5 sm:gap-1 h-32">
                              <div
                                title={`INCC-M (${pt?.month}): +${vIncc.toFixed(2)}%`}
                                className="w-2 sm:w-3 rounded-t bg-gradient-to-t from-indigo-600 to-indigo-400 transition-all"
                                style={{ height: `${Math.max(10, hInccPct)}%` }}
                              />
                              <div
                                title={`IGP-M (${pt?.month}): +${vIgpm.toFixed(2)}%`}
                                className="w-2 sm:w-3 rounded-t bg-gradient-to-t from-cyan-600 to-cyan-400 transition-all"
                                style={{ height: `${Math.max(10, hIgpmPct)}%` }}
                              />
                            </div>
                            <span className="text-[9px] sm:text-[10px] font-mono text-slate-400 truncate max-w-full">
                              {pt?.month || `M${idx + 1}`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 text-xs font-mono">
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Média Mensal INCC</span>
                      <strong className="text-indigo-300">+{(incc12mSafe / 12).toFixed(2)}% / mês</strong>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Spread INCC vs IPCA</span>
                      <strong className={incc12mSafe >= macroData.ipca12m ? 'text-amber-300' : 'text-emerald-400'}>
                        {incc12mSafe - macroData.ipca12m >= 0 ? '+' : ''}
                        {(incc12mSafe - macroData.ipca12m).toFixed(2)} p.p.
                      </strong>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Impacto Custo Obra</span>
                      <strong className="text-white">
                        {incc12mSafe > 7 ? 'Pressão Alta' : incc12mSafe > 5 ? 'Moderado' : 'Controlado'}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* SIMULADOR INTERATIVO DE REAJUSTE PELO INCC-M */}
                <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      Simulador de Correção de Obra & Saldo Devedor (INCC-M)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Projete o impacto do INCC-M atual (+{inccMonthSafe.toFixed(2)}%/mês) sobre parcelas na planta ou orçamento de construção.
                    </p>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between font-mono mb-1">
                        <span className="text-slate-300">Saldo Devedor / Orçamento Base:</span>
                        <strong className="text-cyan-300">
                          {bal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                        </strong>
                      </div>
                      <input
                        type="range"
                        min="50000"
                        max="3000000"
                        step="10000"
                        value={bal}
                        onChange={(e) => setInccSimBalance(Number(e.target.value))}
                        className="w-full accent-cyan-400"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-mono mb-1">
                        <span className="text-slate-300">Prazo até Entrega das Chaves:</span>
                        <strong className="text-indigo-300">{months} meses</strong>
                      </div>
                      <input
                        type="range"
                        min="3"
                        max="48"
                        step="1"
                        value={months}
                        onChange={(e) => setInccSimMonths(Number(e.target.value))}
                        className="w-full accent-indigo-400"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-mono mb-1">
                        <span className="text-slate-300">Juros Contratuais Adicionais (a.a.):</span>
                        <strong className="text-amber-300">{spreadAnnual.toFixed(1)}% a.a.</strong>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="12"
                        step="0.5"
                        value={spreadAnnual}
                        onChange={(e) => setInccSimSpreadPct(Number(e.target.value))}
                        className="w-full accent-amber-400"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/30 space-y-2.5 font-mono">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Correção Acumulada no Prazo:</span>
                      <strong className="text-amber-300">
                        +{totalInccCorrection.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })} (+
                        {totalCorrectionPct.toFixed(1)}%)
                      </strong>
                    </div>
                    <div className="flex justify-between text-sm pt-2 border-t border-slate-800">
                      <span className="text-slate-200 font-bold">Saldo Final Projetado:</span>
                      <strong className="text-emerald-400 text-base">
                        {projectedBalance.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                      </strong>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/25 text-xs text-slate-300">
                    <strong className="text-emerald-300">Estratégia de Hedge Imobiliário:</strong> Manter reserva de obra aplicada em FIIs de Papel CDI (como <span className="font-mono text-white">KNCR11</span>) ou Tesouro Selic neutraliza a correção mensal do INCC-M com liquidez e isenção fiscal nos dividendos.
                  </div>
                </div>
              </div>

              {/* PAINEL DE FIIS B3 & REITS GLOBAIS EM TEMPO REAL */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      Monitor de FIIs B3 & REITs Globais ao Vivo (Ciclo 2s)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Clique em qualquer fundo imobiliário para abrir o gráfico técnico completo com SMA 9/21, RSI (14) e fundamentos.
                    </p>
                  </div>

                  <div className="flex gap-1.5">
                    {[
                      { id: 'all', label: 'Todos (8)' },
                      { id: 'b3', label: 'FIIs Brasil (B3)' },
                      { id: 'reits', label: 'REITs EUA (US$)' }
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setRealEstateFilter(f.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                          realEstateFilter === f.id
                            ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {fiiAndReitAssets.map((fii) => {
                    const up = fii.changePct >= 0;
                    return (
                      <div
                        key={fii.id}
                        onClick={() => {
                          setSelectedAssetId(fii.id);
                          setActiveTab('dashboard');
                        }}
                        className="cursor-pointer bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-4 space-y-2.5 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 font-mono font-extrabold text-xs text-cyan-400">
                            {fii.ticker}
                          </span>
                          <span className={`font-mono text-xs font-bold ${up ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {up ? '+' : ''}
                            {fii.changePct.toFixed(2)}%
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-white truncate">{fii.name}</div>
                        <div className="font-mono text-lg font-extrabold text-white">
                          {fii.currency} {fii.price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-800/80 text-[11px] font-mono">
                          <div>
                            <span className="text-slate-500 block">{fii.fundamentals?.[0]?.label || 'P/VP'}</span>
                            <strong className="text-slate-200">{fii.fundamentals?.[0]?.value || '--'}</strong>
                          </div>
                          <div>
                            <span className="text-slate-500 block">{fii.fundamentals?.[4]?.label || 'DY 12m'}</span>
                            <strong className="text-emerald-400">{fii.fundamentals?.[4]?.value || '--'}</strong>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

        {/* ================= ABA 6: CURVA DE JUROS & STRESS TEST MACRO ================= */}
        {activeTab === 'yields' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-white">
                  Curva de Juros (ETTJ), Otimizador & Stress Test Macroeconômico
                </h2>
                <p className="text-xs text-slate-400">
                  Comparação entre a curva DI Futuro (Brasil) e US Treasuries, alocação quantitativa e simulação de choques extremos.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCurveCountry('brazil')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                    curveCountry === 'brazil'
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-slate-900 text-slate-300 border-slate-800'
                  }`}
                >
                  🇧🇷 Brasil (DI / IPCA+)
                </button>
                <button
                  type="button"
                  onClick={() => setCurveCountry('usa')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                    curveCountry === 'usa'
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                      : 'bg-slate-900 text-slate-300 border-slate-800'
                  }`}
                >
                  🇺🇸 EUA (US Treasuries)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                <h3 className="text-base font-extrabold text-white">
                  {curveCountry === 'brazil' ? 'Estrutura a Termo DI Futuro & Juro Real (Brasil)' : 'Curva Soberana US Treasuries (EUA)'}
                </h3>
                <div className="space-y-2.5">
                  {(curveCountry === 'brazil'
                    ? [
                        { tenor: '6 Meses (DI1)', rate: `${(macroData.selic + 0.35).toFixed(2)}%`, real: '7,60%' },
                        { tenor: '1 Ano (DI1)', rate: `${(macroData.selic + 0.85).toFixed(2)}%`, real: '7,95%' },
                        { tenor: '3 Anos (DI1)', rate: `${(macroData.selic + 1.15).toFixed(2)}%`, real: '7,20%' },
                        { tenor: '5 Anos (NTN-B)', rate: '13,10%', real: '6,92%' },
                        { tenor: '10 Anos (IPCA+ 2035)', rate: '12,95%', real: '6,84%' }
                      ]
                    : [
                        { tenor: '3 Meses (T-Bill)', rate: '4,38%', real: '1,88%' },
                        { tenor: '2 Anos (US2Y)', rate: '4,08%', real: '1,62%' },
                        { tenor: '5 Anos (US5Y)', rate: '4,04%', real: '1,70%' },
                        { tenor: '10 Anos (US10Y)', rate: '4,16%', real: '1,82%' },
                        { tenor: '30 Anos (US30Y)', rate: '4,39%', real: '2,04%' }
                      ]
                  ).map((pt, i) => (
                    <div key={i} className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                      <span className="font-bold text-slate-200">{pt.tenor}</span>
                      <div className="flex items-center gap-4 font-mono">
                        <span className="text-cyan-300 font-bold">Nominal: {pt.rate}</span>
                        <span className="text-emerald-400 font-bold">Real: {pt.real}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-white">Simulador Quantitativo de Carteira</h3>
                  <span className="text-xs font-mono text-cyan-400">Horizonte: {horizonYears} anos</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  {[
                    { label: 'Ações Globais & IA', val: wStocks, set: setWStocks, color: 'accent-cyan-400' },
                    { label: 'FIIs & REITs (Data Centers)', val: wFiis, set: setWFiis, color: 'accent-emerald-400' },
                    { label: 'Renda Fixa (IPCA+ / Selic)', val: wFixed, set: setWFixed, color: 'accent-amber-400' },
                    { label: 'Cripto & Ouro', val: wCrypto, set: setWCrypto, color: 'accent-violet-400' }
                  ].map((s, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between font-mono mb-1">
                        <span className="text-slate-300">{s.label}</span>
                        <strong className="text-white">{s.val}%</strong>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={s.val}
                        onChange={(e) => s.set(Number(e.target.value))}
                        className={`w-full ${s.color}`}
                      />
                    </div>
                  ))}
                  <div>
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-slate-300">Horizonte de Acumulação</span>
                      <strong className="text-cyan-300">{horizonYears} anos</strong>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="15"
                      value={horizonYears}
                      onChange={(e) => setHorizonYears(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2 font-mono text-xs">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Retorno Esperado</span>
                    <strong className="text-emerald-400 text-sm">{quantSim.ret}% a.a.</strong>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Índice Sharpe</span>
                    <strong className="text-cyan-300 text-sm">{quantSim.sharpe}</strong>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 col-span-2 sm:col-span-1">
                    <span className="text-slate-400 block text-[10px]">R$ 100k → {horizonYears}a</span>
                    <strong className="text-amber-300 text-sm">{quantSim.finalCapital}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    Stress Test Macroeconômico & Matriz de Choque (VaR 95% e Drawdown)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Selecione um cenário de estresse para recalcular imediatamente sua carteira e o Capex/Opex de Data Centers.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {STRESS_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setActiveStressId(sc.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        activeStressId === sc.id
                          ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {sc.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-slate-950/90 border border-slate-800 rounded-xl p-4">
                <div className="lg:col-span-5 space-y-1.5">
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-bold">
                    {activeStress.badge}
                  </span>
                  <h4 className="text-base font-extrabold text-white">{activeStress.name}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{activeStress.desc}</p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Impacto 12m Carteira</span>
                    <strong className={`text-sm ${Number(quantSim.stressImpactPct) >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {Number(quantSim.stressImpactPct) >= 0 ? '+' : ''}
                      {quantSim.stressImpactPct}%
                    </strong>
                    <span className="text-[10px] text-slate-500 block">Retorno: {quantSim.stressedRet}%</span>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">VaR 95% / Max DD</span>
                    <strong className="text-rose-400 text-sm">
                      -{activeStress.var95}% / {activeStress.maxDd}%
                    </strong>
                    <span className="text-[10px] text-slate-500 block">Risco de cauda</span>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Selic & Câmbio Choque</span>
                    <strong className="text-amber-300 text-sm">
                      {quantSim.stressedSelic}% • R$ {activeStress.usdTarget.toFixed(2)}
                    </strong>
                    <span className="text-[10px] text-slate-500 block">Tarifa MWh: {activeStress.tariffDeltaPct >= 0 ? '+' : ''}{activeStress.tariffDeltaPct}%</span>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">R$ 100k Pós-Choque</span>
                    <strong className="text-cyan-300 text-sm">{quantSim.stressedCapital}</strong>
                    <span className="text-[10px] text-slate-500 block">Valor marcado</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-950/25 border border-emerald-500/25 text-xs text-slate-200">
                <strong className="text-emerald-300">Protocolo de Hedge Recomendado:</strong> {activeStress.hedgeAdvice}
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 7: TELECOM & DATA CENTERS ================= */}
        {activeTab === 'telecom' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-white">Telecom Global, Cabos Submarinos & Data Centers de IA</h2>
              <p className="text-xs text-slate-400">
                Visualização 3D holográfica das rotas ópticas intercontinentais, destaque estratégico de Fortaleza (Praia do Futuro), usuários conectados e arquitetura interna dos Data Centers.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <HolographicGlobe3D
                  title="MALHA SUBMARINA GLOBAL & HUBS DE DATA CENTERS 3D"
                  nodes={TELECOM_HUBS}
                  selectedNode={selectedHub}
                  onSelectNode={setSelectedHub}
                  arcs={[
                    ['FOR', 'IAD', '#10b981'],
                    ['FOR', 'FRA', '#38bdf8'],
                    ['FOR', 'JNB', '#c084fc'],
                    ['IAD', 'FRA', '#818cf8'],
                    ['FRA', 'SIN', '#f59e0b'],
                    ['SIN', 'TYO', '#f43f5e'],
                    ['TYO', 'IAD', '#22d3ee']
                  ]}
                />
              </div>

              <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {TELECOM_HUBS.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setSelectedHub(h)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        selectedHub.id === h.id
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                          : 'bg-slate-950 text-slate-300 border-slate-800'
                      }`}
                    >
                      {h.flag} {h.name.split('•')[0]}
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <div className="text-xs font-bold text-emerald-400">{selectedHub.role}</div>
                  <h3 className="text-xl font-extrabold text-white mt-0.5">
                    {selectedHub.flag} {selectedHub.name}
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-2.5 text-xs font-mono">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Usuários Ativos</span>
                    <strong className="text-white">
                      {(selectedHub.activeUsersMillions + (telecomLiveDelta[selectedHub.id]?.users || 0)).toFixed(1)} Mi
                    </strong>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Vazão Óptica</span>
                    <strong className="text-cyan-300">
                      {(selectedHub.totalCapacityTbps + (telecomLiveDelta[selectedHub.id]?.tbps || 0)).toFixed(1)} Tbps
                    </strong>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Latência</span>
                    <strong className="text-emerald-400 text-[10px]">{selectedHub.avgLatency}</strong>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase text-slate-400">Tecnologias de Acesso & Conectividade:</h4>
                  {selectedHub.connectionMix.map((m, idx) => (
                    <div key={idx} className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-300">{m.type}</span>
                        <span className="font-mono font-bold text-white">{m.pct}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                        <div className={`h-full ${m.color}`} style={{ width: `${m.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 pt-2">
                  <h4 className="text-xs font-bold uppercase text-slate-400">Cabos Submarinos Principais:</h4>
                  {selectedHub.submarineCables.map((c, idx) => (
                    <div key={idx} className="text-xs text-slate-200 bg-slate-950/75 px-3 py-2 rounded-xl border border-slate-800/80">
                      • {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-white">Arquitetura Interna & Capacidade Global de Data Centers</h3>
                  <p className="text-xs text-slate-400">Explore as camadas físicas (Racks IA, Switches 800G, Subestação, Cooling) e projeção de GW.</p>
                </div>
                <div className="flex gap-1.5">
                  {['2024', '2025', '2026', '2028', '2030'].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setSelectedYearDc(yr)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border ${
                        selectedYearDc === yr ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-950 text-slate-300 border-slate-800'
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {[
                  { id: 'ai-clusters', title: 'Clusters GPU / IA', spec: 'Racks 60–120 kW • InfiniBand / RoCE 800G', cap: selectedYearDc === '2030' ? '142 GW' : selectedYearDc === '2028' ? '104 GW' : '68 GW' },
                  { id: 'optical-fabric', title: 'Backbone Óptico', spec: 'DWDM Coerente 800G/1.6T • Cabos Submarinos', cap: '4.800 Tbps' },
                  { id: 'cooling-loop', title: 'Liquid Cooling', spec: 'Direct-to-Chip & CDU • WUE < 0,15 L/kWh', cap: 'PUE 1,18' },
                  { id: 'power-sub', title: 'Subestações & UPS', spec: '230kV/500kV • Baterias LFP & Geradores HVO', cap: '99,999% Tier IV' }
                ].map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedArchLayer(layer.id)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      selectedArchLayer === layer.id
                        ? 'bg-cyan-950/35 border-cyan-400'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold text-cyan-400">{layer.cap}</div>
                    <div className="font-extrabold text-sm text-white mt-1">{layer.title}</div>
                    <div className="text-xs text-slate-400 mt-1">{layer.spec}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 8: ENERGIA, SUBESTAÇÕES, GANTT & SIMULADOR DC ================= */}
        {activeTab === 'energia' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-white">Energia, Subestações & Simulador de Viabilidade de Data Centers IA</h2>
              <p className="text-xs text-slate-400">
                Compare tarifas elétricas ($/MWh), folga na rede (MW), temperatura externa ao vivo (Open-Meteo), PUE dinâmico e Yield on Cost.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {DC_ENERGY_REGIONS.map((reg) => (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => {
                    setSelectedEnergyId(reg.id);
                    setColoUsdKw(reg.defaultColoUsdKw);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                    selectedEnergyId === reg.id
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {reg.flag} {reg.shortName}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                <h3 className="text-base font-extrabold text-white">Parâmetros Técnicos do Projeto</h3>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-slate-300">Carga Crítica de TI (MW)</span>
                      <strong className="text-cyan-300">{dcMw} MW</strong>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="250"
                      step="5"
                      value={dcMw}
                      onChange={(e) => setDcMw(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-slate-300">Densidade por Rack GPU (kW/rack)</span>
                      <strong className="text-amber-300">{rackKw} kW/rack</strong>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="140"
                      step="5"
                      value={rackKw}
                      onChange={(e) => setRackKw(Number(e.target.value))}
                      className="w-full accent-amber-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-slate-300">Receita Colocation (US$/kW/mês)</span>
                      <strong className="text-emerald-400">US$ {coloUsdKw}/kW</strong>
                    </div>
                    <input
                      type="range"
                      min="115"
                      max="240"
                      step="2"
                      value={coloUsdKw}
                      onChange={(e) => setColoUsdKw(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-slate-400 block font-bold uppercase text-[11px]">Tecnologia de Refrigeração:</span>
                    {COOLING_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCoolingId(opt.id)}
                        className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between ${
                          coolingId === opt.id
                            ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-200'
                            : 'bg-slate-950 border-slate-800 text-slate-300'
                        }`}
                      >
                        <span className="font-bold">{opt.name}</span>
                        <span className="font-mono text-[11px]">até {opt.maxKw} kW/rack</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <span className="text-xs font-bold text-emerald-400">{activeEnergyReg.tariffLocal} • {activeEnergyReg.renewablePct}% Renovável</span>
                    <h3 className="text-lg font-extrabold text-white">
                      {activeEnergyReg.flag} {activeEnergyReg.name}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300">
                    Temp. Externa: {activeDcSim.tempC}°C
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">PUE Dinâmico</span>
                    <strong className="text-base text-cyan-300">{activeDcSim.pue}</strong>
                    <span className="text-[10px] text-slate-500 block">Potência Total: {activeDcSim.totalMw} MW</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">CAPEX Estimado</span>
                    <strong className="text-base text-white">US$ {activeDcSim.capexUsdMi} Mi</strong>
                    <span className="text-[10px] text-slate-500 block">Fila Grid: {activeEnergyReg.queueMonths}</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Custo Energia Anual</span>
                    <strong className="text-base text-amber-300">US$ {activeDcSim.annualEnergyUsdMi} Mi</strong>
                    <span className="text-[10px] text-slate-500 block">8.760h/ano</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">EBITDA Anual Est.</span>
                    <strong className="text-base text-emerald-400">US$ {activeDcSim.ebitdaUsdMi} Mi</strong>
                    <span className="text-[10px] text-slate-500 block">Receita: US$ {activeDcSim.annualRevUsdMi} Mi</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Yield on Cost (YoC)</span>
                    <strong className="text-base text-emerald-400">{activeDcSim.yocPct}% a.a.</strong>
                    <span className="text-[10px] text-slate-500 block">Retorno s/ CAPEX</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Payback Simples</span>
                    <strong className="text-base text-cyan-300">{activeDcSim.paybackYrs} anos</strong>
                    <span className="text-[10px] text-slate-500 block">Folga Grid: {activeEnergyReg.gridHeadroomMw} MW</span>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <h4 className="text-xs font-bold uppercase text-slate-400">Subestações de Alta Tensão Monitoradas:</h4>
                  {activeEnergyReg.substations.map((sub) => {
                    const liveAvail = Number((sub.availableMw + (substationDelta[sub.id] || 0)).toFixed(1));
                    return (
                      <div key={sub.id} className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                        <div>
                          <div className="font-bold text-white">{sub.name}</div>
                          <div className="text-[11px] text-slate-400">{sub.operator} • Prazo Acesso: {sub.accessMonths} meses</div>
                        </div>
                        <div className="font-mono text-right">
                          <span className="text-emerald-400 font-bold block">{liveAvail} MW livres</span>
                          <span className="text-[10px] text-slate-500">{sub.contractedMw} MW contratados</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/20 text-xs text-slate-300">
                  <strong className="text-emerald-300">Vantagem Competitiva do Polo:</strong> {activeEnergyReg.edgeNote}
                </div>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    Cronograma Gantt & Supply Chain de Construção Data Center IA ({dcMw} MW • {activeEnergyReg.shortName})
                  </h3>
                  <p className="text-xs text-slate-400">
                    Simule atrasos globais na entrega de transformadores 230/500kV, disjuntores GIS e chillers e calcule o impacto no Ready for Service (RFS) e juros sobre obra (IDC).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                  <div>
                    <div className="flex justify-between font-mono gap-3 mb-1">
                      <span className="text-slate-400">Atraso Supply Chain:</span>
                      <strong className={supplyDelayMonths > 4 ? 'text-rose-400' : 'text-amber-300'}>
                        +{supplyDelayMonths} meses
                      </strong>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="14"
                      step="1"
                      value={supplyDelayMonths}
                      onChange={(e) => setSupplyDelayMonths(Number(e.target.value))}
                      className="w-40 accent-amber-400"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between font-mono gap-3 mb-1">
                      <span className="text-slate-400">Custo Capital (IDC):</span>
                      <strong className="text-cyan-300">{idcRatePct.toFixed(1)}% a.a.</strong>
                    </div>
                    <input
                      type="range"
                      min="6"
                      max="16"
                      step="0.5"
                      value={idcRatePct}
                      onChange={(e) => setIdcRatePct(Number(e.target.value))}
                      className="w-36 accent-cyan-400"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {ganttAnalysis.phases.map((ph) => {
                  const maxHorizon = Math.max(24, ganttAnalysis.totalRfsMonths + 2);
                  const leftPct = Math.min(90, (ph.startMonth / maxHorizon) * 100);
                  const widthPct = Math.max(8, (ph.durationMonth / maxHorizon) * 100);
                  const isCritical = ph.id === 'substation' || ph.id === 'cooling';
                  return (
                    <div key={ph.id} className="bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-800 font-mono font-bold text-cyan-400">{ph.code}</span>
                          <strong className="text-white">{ph.name}</strong>
                          {isCritical && (
                            <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/40 font-mono text-[10px]">
                              CAMINHO CRÍTICO
                            </span>
                          )}
                        </div>
                        <div className="font-mono text-[11px] text-slate-300">
                          Mês {ph.startMonth} → Mês {ph.endMonth} ({ph.durationMonth}m) •{' '}
                          <strong className="text-emerald-400">US$ {ph.phaseCapexUsdMi} Mi</strong>
                        </div>
                      </div>

                      <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden relative border border-slate-800/80">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isCritical
                              ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                              : 'bg-gradient-to-r from-cyan-500 to-emerald-400'
                          }`}
                          style={{ marginLeft: `${leftPct}%`, width: `${widthPct}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-slate-400">{ph.deliverable}</div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs pt-1">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Prazo RFS (Energização)</span>
                  <strong className="text-base text-white">{ganttAnalysis.totalRfsMonths} meses</strong>
                  <span className="text-[10px] text-amber-300 block">
                    {ganttAnalysis.extraMonths > 0 ? `+${ganttAnalysis.extraMonths}m vs base (19m)` : 'Dentro do cronograma base'}
                  </span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Juros s/ Obra (IDC Extra)</span>
                  <strong className="text-base text-rose-400">+US$ {ganttAnalysis.idcPenaltyUsdMi} Mi</strong>
                  <span className="text-[10px] text-slate-500 block">CAPEX Final: US$ {ganttAnalysis.stressedCapexUsdMi} Mi</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Receita Postergada</span>
                  <strong className="text-base text-amber-300">US$ {ganttAnalysis.lostRevUsdMi} Mi</strong>
                  <span className="text-[10px] text-slate-500 block">Custo de oportunidade</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">YoC & Payback Ajustados</span>
                  <strong className="text-base text-emerald-400">
                    {ganttAnalysis.stressedYocPct}% • {ganttAnalysis.stressedPaybackYrs}a
                  </strong>
                  <span className="text-[10px] text-slate-500 block">Pós-delay supply chain</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 9: TRIBUTAÇÃO & RETORNO LÍQUIDO (BRASIL) ================= */}
        {activeTab === 'tributacao' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-white">
                Planejamento Tributário & Calculadora de Retorno Líquido (Regras Brasil)
              </h2>
              <p className="text-xs text-slate-400">
                Compare exatamente quanto sobra líquido no seu bolso após IR Regressivo, IOF (dias 1 a 29), isenção de LCI/LCA/CRI/CRA/FIIs, faixa de R$ 20 mil em Ações B3, Come-Cotas e Lei 14.754 (Exterior).
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                <h3 className="text-base font-extrabold text-white">Parâmetros da Aplicação</h3>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-slate-300">Capital Investido</span>
                      <strong className="text-cyan-300">
                        {taxInvestAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                      </strong>
                    </div>
                    <input
                      type="range"
                      min="10000"
                      max="2000000"
                      step="10000"
                      value={taxInvestAmount}
                      onChange={(e) => setTaxInvestAmount(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-slate-300">Prazo de Permanência</span>
                      <strong className="text-emerald-400">
                        {taxDays} dias ({(taxDays / 365).toFixed(1)} anos)
                      </strong>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="1825"
                      step="5"
                      value={taxDays}
                      onChange={(e) => setTaxDays(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                      <span>IOF: {taxComparison.iofPct}%</span>
                      <span>Tabela IR RF: {taxComparison.irRegPct}%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-slate-300">Rentabilidade Bruta Anual</span>
                      <strong className="text-amber-300">{taxGrossAnnualPct.toFixed(1)}% a.a.</strong>
                    </div>
                    <input
                      type="range"
                      min="6"
                      max="24"
                      step="0.2"
                      value={taxGrossAnnualPct}
                      onChange={(e) => setTaxGrossAnnualPct(Number(e.target.value))}
                      className="w-full accent-amber-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-slate-300">Vendas Mensais Ações B3</span>
                      <strong className={taxComparison.isStockExempt ? 'text-emerald-400' : 'text-rose-400'}>
                        R$ {taxMonthlyStockSales.toLocaleString('pt-BR')}/mês
                      </strong>
                    </div>
                    <input
                      type="range"
                      min="5000"
                      max="100000"
                      step="2500"
                      value={taxMonthlyStockSales}
                      onChange={(e) => setTaxMonthlyStockSales(Number(e.target.value))}
                      className="w-full accent-violet-400"
                    />
                  </div>

                  <label className="flex items-center gap-2 pt-1 text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={taxDayTradeMode}
                      onChange={(e) => setTaxDayTradeMode(e.target.checked)}
                      className="accent-rose-500"
                    />
                    <span>Operação Day Trade em Ações/Futuros (IR 20%)</span>
                  </label>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-1 font-mono text-xs">
                  <span className="text-emerald-300 font-bold block">Economia Tributária Máxima:</span>
                  <strong className="text-lg text-white">
                    {taxComparison.maxTaxSavings.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                  </strong>
                  <span className="text-[11px] text-slate-400 block">
                    Gross-Up: Isento a {taxGrossAnnualPct.toFixed(1)}% = CDB a {taxComparison.grossUpEquivalentPct}% a.a.
                  </span>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                {taxComparison.vehicles.map((v, idx) => (
                  <div
                    key={v.id}
                    className={`bg-slate-900/90 border rounded-2xl p-4 flex flex-col justify-between space-y-3 ${
                      idx === 0 ? 'border-emerald-500/50 shadow-lg' : 'border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-extrabold text-sm text-white">{v.name}</span>
                        <span
                          className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                            v.effTaxPct === 0
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : 'bg-slate-950 text-amber-300 border border-slate-700'
                          }`}
                        >
                          Alíquota Efetiva: {v.effTaxPct}%
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">{v.rule}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 font-mono text-xs">
                      <div>
                        <span className="text-slate-500 block text-[10px]">Imposto</span>
                        <strong className="text-rose-400">
                          -{v.taxPaid.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">Lucro Líquido</span>
                        <strong className="text-emerald-400">
                          {v.netProfit.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">Taxa Líq.</span>
                        <strong className="text-cyan-300">{v.netAnnualPct}% a.a.</strong>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-300 bg-slate-950/60 px-3 py-2 rounded-xl border border-slate-800/70">
                      {v.highlight}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 10: ALERTAS INTELIGENTES & GATILHOS ================= */}
        {activeTab === 'alerts' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-white">Alertas Inteligentes & Gatilhos Automáticos (2s)</h2>
              <p className="text-xs text-slate-400">
                Disparo em tempo real com notificações visuais e alerta sonoro Web Audio API para preços, RSI e subestações elétricas.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                <h3 className="text-base font-extrabold text-white">Criar Novo Gatilho</h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-slate-400 block mb-1">Ativo Alvo</label>
                    <select
                      value={newAlertTicker}
                      onChange={(e) => setNewAlertTicker(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                    >
                      {assets.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.ticker} — {a.name} ({a.currency} {a.price.toFixed(2)})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Condição de Disparo</label>
                    <select
                      value={newAlertMetric}
                      onChange={(e) => setNewAlertMetric(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                    >
                      <option value="price_above">Preço Romper Acima de (≥)</option>
                      <option value="price_below">Preço Recuar Abaixo de (≤)</option>
                      <option value="rsi_below">RSI (14) Sobrevenda Abaixo de (≤)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Valor Limite (Threshold)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={newAlertThreshold}
                      onChange={(e) => setNewAlertThreshold(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const target = assets.find((a) => a.id === newAlertTicker);
                      const val = safeNum(newAlertThreshold, 0);
                      if (!target || val <= 0) return;
                      const rule = {
                        id: `rule-${Date.now()}`,
                        name: `${target.ticker} ${newAlertMetric === 'rsi_below' ? 'RSI ≤' : newAlertMetric === 'price_below' ? '≤' : '≥'} ${val}`,
                        domain: newAlertMetric === 'rsi_below' ? 'technical' : 'price',
                        targetId: target.id,
                        metric: newAlertMetric,
                        threshold: val,
                        severity: 'opportunity',
                        active: true,
                        triggeredCount: 0,
                        lastTriggeredAt: null
                      };
                      setAlertRules((prev) => [rule, ...prev]);
                    }}
                    className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold"
                  >
                    Ativar Regra de Monitoramento
                  </button>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-bold uppercase text-slate-400">Regras Ativas ({alertRules.length})</h4>
                  {alertRules.map((r) => (
                    <div key={r.id} className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                      <div>
                        <div className="font-bold text-white">{r.name}</div>
                        <div className="text-[11px] font-mono text-slate-400">
                          Disparos: {r.triggeredCount} {r.lastTriggeredAt ? `• Último: ${r.lastTriggeredAt}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setAlertRules((prev) => prev.map((x) => (x.id === r.id ? { ...x, active: !x.active } : x)))
                        }
                        className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold ${
                          r.active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {r.active ? 'ATIVO' : 'PAUSADO'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-white">Feed de Disparos ao Vivo ({alertLogs.length})</h3>
                  {alertLogs.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setAlertLogs([])}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      Limpar Histórico
                    </button>
                  )}
                </div>
                {alertLogs.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-400 bg-slate-950/60 rounded-xl border border-slate-800">
                    Monitorando cotações, RSI e infraestrutura a cada 2 segundos. Assim que um gatilho for atingido, o alerta aparecerá aqui automaticamente.
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[460px] overflow-y-auto">
                    {alertLogs.map((log) => (
                      <div key={log.id} className="bg-slate-950 p-3.5 rounded-xl border border-cyan-500/30 text-xs">
                        <div className="flex justify-between font-mono text-[11px] text-cyan-400">
                          <span>{log.title}</span>
                          <span>{log.time}</span>
                        </div>
                        <p className="text-slate-200 mt-1">{log.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 11: COMPARADOR & CORRELAÇÃO DE PEARSON ================= */}
        {activeTab === 'compare' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-white">Comparador Multi-Ativos & Matriz de Correlação de Pearson</h2>
              <p className="text-xs text-slate-400">
                Selecione até 4 ativos para comparar retorno normalizado (Base 100), fundamentos e correlação estatística em tempo real.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {assets.slice(0, 18).map((a) => {
                const active = compareIds.includes(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      setCompareIds((prev) => {
                        if (prev.includes(a.id)) return prev.length > 2 ? prev.filter((x) => x !== a.id) : prev;
                        return prev.length >= 4 ? [...prev.slice(1), a.id] : [...prev, a.id];
                      });
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border ${
                      active
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-900 text-slate-300 border-slate-800'
                    }`}
                  >
                    {a.ticker}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                <h3 className="text-base font-extrabold text-white">Comparativo Fundamentalista</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {compareIds.map((id) => {
                    const a = assets.find((x) => x.id === id);
                    if (!a) return null;
                    return (
                      <div key={id} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5 text-xs">
                        <div className="flex justify-between font-mono">
                          <strong className="text-cyan-400">{a.ticker}</strong>
                          <span className={a.changePct >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                            {a.changePct >= 0 ? '+' : ''}
                            {a.changePct.toFixed(2)}%
                          </span>
                        </div>
                        <div className="text-slate-300 truncate">{a.name}</div>
                        <div className="font-mono font-extrabold text-sm text-white">
                          {a.currency} {a.price.toFixed(2)}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          Retorno 12m: <strong className="text-emerald-400">+{a.yield12m}%</strong> • Sentimento: {a.sentiment}/100
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                <h3 className="text-base font-extrabold text-white">Matriz de Correlação de Pearson (-1,00 a +1,00)</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-center font-mono text-xs border-collapse">
                    <thead>
                      <tr>
                        <th className="p-2 text-slate-400">Ativo</th>
                        {compareIds.map((id) => (
                          <th key={id} className="p-2 text-cyan-300">
                            {id}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {compareIds.map((rowId) => (
                        <tr key={rowId} className="border-t border-slate-800">
                          <td className="p-2 font-bold text-cyan-300">{rowId}</td>
                          {compareIds.map((colId) => {
                            const corr = rowId === colId ? 1 : computePearson(seriesMap[rowId] || [], seriesMap[colId] || []);
                            return (
                              <td
                                key={colId}
                                className={`p-2 font-bold ${
                                  corr > 0.5 ? 'text-emerald-400' : corr < -0.2 ? 'text-rose-400' : 'text-slate-300'
                                }`}
                              >
                                {corr.toFixed(2)}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 12: WATCHLIST & RELATÓRIOS EXECUTIVOS ================= */}
        {activeTab === 'watchlist' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-white">Watchlist & Gerador de Relatórios Executivos</h2>
              <p className="text-xs text-slate-400">Gerencie seus preços-alvo e exporte relatórios analíticos em Markdown para reuniões de comitê.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                <h3 className="text-base font-extrabold text-white">Ativos Favoritados ({watchlist.length})</h3>
                <div className="space-y-2.5">
                  {watchlist.map((w) => {
                    const a = assets.find((x) => x.id === w.assetId);
                    if (!a) return null;
                    const upside = a.price > 0 ? (((w.targetPrice - a.price) / a.price) * 100).toFixed(1) : '0.0';
                    return (
                      <div key={w.assetId} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <div>
                            <strong className="font-mono text-cyan-400 mr-2">{a.ticker}</strong>
                            <span className="text-white font-semibold">{a.name}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleToggleWatchlist(w.assetId)}
                            className="text-rose-400 hover:text-rose-300 text-[11px]"
                          >
                            Remover
                          </button>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                          <span>
                            Atual: <strong className="text-white">{a.currency} {a.price.toFixed(2)}</strong>
                          </span>
                          <span className="flex items-center gap-1">
                            Alvo:
                            <input
                              type="number"
                              step="0.1"
                              value={w.targetPrice}
                              onChange={(e) => {
                                const v = safeNum(e.target.value, w.targetPrice);
                                setWatchlist((prev) =>
                                  prev.map((x) => (x.assetId === w.assetId ? { ...x, targetPrice: v } : x))
                                );
                              }}
                              className="w-24 px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300"
                            />
                          </span>
                          <span className={Number(upside) >= 0 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                            Upside: {upside}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-extrabold text-white">Pré-visualização do Relatório Executivo</h3>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.clipboard) navigator.clipboard.writeText(executiveReportText);
                        setCopyFeedback(true);
                        setTimeout(() => setCopyFeedback(false), 2000);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-cyan-300"
                    >
                      {copyFeedback ? 'Copiado!' : 'Copiar Markdown'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const blob = new Blob([executiveReportText], { type: 'text/markdown;charset=utf-8' });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement('a');
                        link.href = url;
                        link.download = `Relatorio_Nexus_Global_${new Date().toISOString().slice(0, 10)}.md`;
                        link.click();
                        URL.revokeObjectURL(url);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs font-extrabold text-slate-950 inline-flex items-center gap-1"
                    >
                      <Icons.Download size={13} />
                      <span>Baixar .MD</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 text-xs">
                  {[
                    ['macro', 'Panorama Macro'],
                    ['watchlist', 'Watchlist'],
                    ['telecom', 'Telecom & Cabos'],
                    ['energia', 'Energia & DC']
                  ].map(([key, label]) => (
                    <label key={key} className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={reportSections[key]}
                        onChange={(e) => setReportSections((prev) => ({ ...prev, [key]: e.target.checked }))}
                        className="accent-cyan-400"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>

                <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 whitespace-pre-wrap max-h-80 overflow-y-auto">
                  {executiveReportText}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA 13: CONSULTOR & RADAR IA ================= */}
        {activeTab === 'advisor' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-white">Consultor Quantitativo & Radar de Oportunidades IA</h2>
              <p className="text-xs text-slate-400">Síntese estratégica combinando juros reais, infraestrutura de data centers e liquidez global.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  badge: 'RENDA FIXA REAL',
                  title: 'Travamento IPCA+ 2035 (6,84% real)',
                  desc: 'Juro real próximo ao teto histórico permite dobrar o poder de compra em ~10,5 anos com baixo risco soberano.'
                },
                {
                  badge: 'INFRAESTRUTURA IA',
                  title: 'Energia & Liquid Cooling (CEG, VRT, EQIX)',
                  desc: 'Gargalos nas subestações elétricas tornam ativos com energia contratada e refrigeração líquida essenciais para IA.'
                },
                {
                  badge: 'HUB NORDESTE BRASIL',
                  title: 'Fortaleza / Pecém (Cabos + 94% Renovável)',
                  desc: 'Menor latência da América do Sul para Europa/África e tarifa de US$ 51/MWh atraem projetos hyperscale.'
                }
              ].map((card, i) => (
                <div key={i} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-2">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-mono text-[10px] font-bold">
                    {card.badge}
                  </span>
                  <h3 className="text-base font-extrabold text-white">{card.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-extrabold text-white">Gerador de Tese & Alocação Personalizada</h3>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={advisorPrompt}
                  onChange={(e) => setAdvisorPrompt(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() =>
                    setAdvisorReply(
                      `Análise Estratégica (${new Date().toLocaleTimeString('pt-BR')}): Para "${advisorPrompt}", recomendamos núcleo defensivo em Tesouro IPCA+ 2035 (6,84% real) e KNCR11 (CDI + 2,35%), somado a vetores seculares de crescimento em NVDA, EQIX, CEG e exposição cambial via Ouro/USD (R$ ${macroData.ptax.toFixed(2)}).`
                    )
                  }
                  className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs shrink-0"
                >
                  Gerar Recomendação
                </button>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30 text-xs sm:text-sm text-slate-200 leading-relaxed">
                {advisorReply}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ================= MODAL DE STATUS DAS APIS & CHAVES ================= */}
      {isApiModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-extrabold text-white">Diagnóstico de APIs Reais & Provedores (2s)</h3>
              <button type="button" onClick={() => setIsApiModalOpen(false)} className="text-slate-400 hover:text-white">
                <Icons.Close size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
              {[
                ['Binance WS / REST (Cripto)', wsConnected ? 'WS AO VIVO' : providerStatus.binance],
                ['AwesomeAPI (Câmbio USD/BRL)', providerStatus.awesome],
                ['Banco Central BCB (SGS)', providerStatus.bcb],
                ['Brapi / Yahoo (Ações & FIIs)', providerStatus.equities],
                ['Open-Meteo (Clima Polos DC)', providerStatus.meteo],
                ['Último Ciclo Sincronizado', lastSyncAt || 'Iniciando...']
              ].map(([label, st], idx) => (
                <div key={idx} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">{label}</span>
                  <strong className="text-emerald-400 uppercase">{st}</strong>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Token Brapi (Opcional • B3 sem limite de rate)</label>
                <input
                  type="text"
                  value={brapiToken}
                  onChange={(e) => {
                    setBrapiToken(e.target.value);
                    safeWriteStorage(STORAGE_KEYS.BRAPI_TOKEN, e.target.value);
                  }}
                  placeholder="Cole seu token brapi.dev (opcional)"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Chave Alpha Vantage (Opcional)</label>
                <input
                  type="text"
                  value={avToken}
                  onChange={(e) => {
                    setAvToken(e.target.value);
                    safeWriteStorage(STORAGE_KEYS.AV_TOKEN, e.target.value);
                  }}
                  placeholder="Cole sua chave Alpha Vantage (opcional)"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  syncAllRealApis();
                  setIsApiModalOpen(false);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs"
              >
                Salvar & Forçar Sincronização
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= GAVETA LATERAL DO COPILOTO IA ================= */}
      {isCopilotOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end">
          <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full flex flex-col justify-between p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Icons.Bot size={18} className="text-cyan-400" />
                <h3 className="font-extrabold text-sm text-white">Copiloto Financeiro & Infra IA</h3>
              </div>
              <button type="button" onClick={() => setIsCopilotOpen(false)} className="text-slate-400 hover:text-white">
                <Icons.Close size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 py-4">
              {copilotMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-cyan-500/20 border border-cyan-500/40 text-white ml-8'
                      : 'bg-slate-950 border border-slate-800 text-slate-200 mr-6'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-slate-800 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {['Analisar ativo atual', 'Cabos Fortaleza', 'Energia Pecém'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleSendCopilot(chip)}
                    className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-cyan-300 hover:border-cyan-500/50"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={copilotInput}
                  onChange={(e) => setCopilotInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendCopilot()}
                  placeholder="Pergunte sobre ativos, juros ou data centers..."
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => handleSendCopilot()}
                  className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold"
                >
                  <Icons.Send size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <NexusGlobalTerminal />
    </AppErrorBoundary>
  );
}
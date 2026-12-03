/**
 * Estado de la partida: puntuación, archivos desbloqueados y registro.
 *
 * Se guarda en el navegador (localStorage). No hay servidor ni base de datos:
 * es una web estática que funciona sola.
 *
 * Si abres /control y /marcador en dos pestañas del mismo navegador, se
 * sincronizan solas mediante BroadcastChannel.
 */

import { CONFIG } from '../data/contenido';

export type Cambio = {
  hora: string;
  delta: number;
  total: number;
  nota?: string;
};

export type Estado = {
  espiritu: number;
  desbloqueados: string[];
  registro: Cambio[];
};

const CLAVE = 'refugio122:estado';
const CANAL = 'refugio122';

let bus: BroadcastChannel | null | undefined;

function obtenerCanal(): BroadcastChannel | null {
  if (bus !== undefined) return bus;
  bus = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CANAL) : null;
  return bus;
}

export function estadoInicial(): Estado {
  return {
    espiritu: CONFIG.espirituInicial,
    desbloqueados: [],
    registro: [],
  };
}

function normalizar(valor: Partial<Estado> | null): Estado {
  const base = estadoInicial();
  if (!valor) return base;

  const espiritu = Number(valor.espiritu);
  return {
    espiritu: Number.isFinite(espiritu) ? Math.min(100, Math.max(0, espiritu)) : base.espiritu,
    desbloqueados: Array.isArray(valor.desbloqueados)
      ? [...new Set(valor.desbloqueados.filter((id) => typeof id === 'string'))]
      : [],
    registro: Array.isArray(valor.registro) ? valor.registro.slice(-12) : [],
  };
}

export function leerEstado(): Estado {
  if (typeof localStorage === 'undefined') return estadoInicial();
  try {
    return normalizar(JSON.parse(localStorage.getItem(CLAVE) ?? 'null'));
  } catch {
    return estadoInicial();
  }
}

function guardar(estado: Estado): Estado {
  const limpio = normalizar(estado);
  localStorage.setItem(CLAVE, JSON.stringify(limpio));
  obtenerCanal()?.postMessage(limpio);
  return limpio;
}

function hora(): string {
  return new Date().toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function anotar(estado: Estado, delta: number, total: number, nota?: string): Estado {
  const cambio: Cambio = { hora: hora(), delta, total, nota };
  return {
    ...estado,
    espiritu: total,
    registro: [...estado.registro, cambio].slice(-12),
  };
}

export function ajustarEspiritu(delta: number, nota?: string): Estado {
  const estado = leerEstado();
  const total = Math.min(100, Math.max(0, estado.espiritu + delta));
  if (total === estado.espiritu) return estado;
  return guardar(anotar(estado, total - estado.espiritu, total, nota));
}

export function fijarEspiritu(valor: number, nota?: string): Estado {
  const estado = leerEstado();
  const total = Math.min(100, Math.max(0, Math.round(valor)));
  if (total === estado.espiritu) return estado;
  return guardar(anotar(estado, total - estado.espiritu, total, nota));
}

export function desbloquear(id: string): Estado {
  const estado = leerEstado();
  if (estado.desbloqueados.includes(id)) return estado;
  return guardar({ ...estado, desbloqueados: [...estado.desbloqueados, id] });
}

export function bloquear(id: string): Estado {
  const estado = leerEstado();
  return guardar({
    ...estado,
    desbloqueados: estado.desbloqueados.filter((archivo) => archivo !== id),
  });
}

export function reiniciarPuntuacion(): Estado {
  const estado = leerEstado();
  return guardar({ ...estado, espiritu: CONFIG.espirituInicial, registro: [] });
}

export function borrarTodo(): Estado {
  localStorage.removeItem(CLAVE);
  const estado = estadoInicial();
  obtenerCanal()?.postMessage(estado);
  return estado;
}

/**
 * Escucha cambios de otras pestañas. Devuelve una función para dejar de
 * escuchar cuando la página se descarga.
 */
export function suscribir(alCambiar: (estado: Estado) => void): () => void {
  const alGuardar = (evento: StorageEvent) => {
    if (evento.key === CLAVE) alCambiar(leerEstado());
  };

  const canal = obtenerCanal();
  const alMensaje = (evento: MessageEvent) => alCambiar(normalizar(evento.data));

  window.addEventListener('storage', alGuardar);
  canal?.addEventListener('message', alMensaje);

  return () => {
    window.removeEventListener('storage', alGuardar);
    canal?.removeEventListener('message', alMensaje);
  };
}

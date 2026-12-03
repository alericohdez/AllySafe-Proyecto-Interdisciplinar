import { Trash2, PackageOpen } from 'lucide-react';

const crearIconoSvg = (bg, fg, texto) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
      <rect width="40" height="40" rx="10" fill="${bg}"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="${fg}">${texto}</text>
    </svg>`
  )}`;

const IMAGENES_CATEGORIA = {
  lacteos: crearIconoSvg('#DBEAFE', '#1D4ED8', 'LA'),
  cereales: crearIconoSvg('#FEF3C7', '#B45309', 'CE'),
  panaderia: crearIconoSvg('#fef8c7', '#f19248', 'PA'),
  frutas: crearIconoSvg('#DCFCE7', '#15803D', 'FR'),
  verduras: crearIconoSvg('#D1FAE5', '#047857', 'VE'),
  carnes: crearIconoSvg('#FEE2E2', '#B91C1C', 'CA'),
  pescados: crearIconoSvg('#E0F2FE', '#0369A1', 'PE'),
  bebidas: crearIconoSvg('#EDE9FE', '#6D28D9', 'BE'),
  default: crearIconoSvg('#f0eae2', '#5a3b00', 'GA'),
};

function obtenerImagenPorCategoria(nombreCategoria = '') {
  const normalizado = nombreCategoria
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const clave = Object.keys(IMAGENES_CATEGORIA).find((k) => normalizado.includes(k));
  return IMAGENES_CATEGORIA[clave || 'default'];
}

export default function FoodResults({
  filtered = [],
  selectedId = null,
  onToggle,
  usuarioLogueado,
  onEliminar,
  onRestablecerFiltros
}) {
  return (
    <div className="flex flex-col gap-3 w-full font-inter text-left">
      <div className="flex justify-between items-center px-1">
        <h2 className="text-base font-semibold text-slate-900 dark:text-[#F8F8FF]">
          Resultados
        </h2>
        <span className="text-xs font-semibold text-[#1D4ED8] dark:text-[#C5D3FF]">
          {filtered.length} {filtered.length === 1 ? 'alimento' : 'alimentos'}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#142146] border border-slate-200 dark:border-[#142146] p-6 text-center space-y-2.5">
          <PackageOpen className="w-8 h-8 mx-auto text-slate-400 dark:text-[#C5D3FF]" />
          <p className="text-sm font-bold text-slate-900 dark:text-[#F8F8FF]">
            No hay alimentos que coincidan con tu búsqueda
          </p>
          <p className="text-xs text-slate-500 dark:text-[#C5D3FF]">
            Prueba a quitar alguno de los filtros activos o revisa si hay errores tipográficos.
          </p>
          {onRestablecerFiltros && (
            <button
              type="button"
              onClick={onRestablecerFiltros}
              className="px-4 py-2 rounded-xl bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Mostrar todos los alimentos
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((item) => {
            const isOpen = item.idAlimento === selectedId;
            return (
              <div key={item.idAlimento} className="space-y-2">
                <ItemCard
                  item={item}
                  isOpen={isOpen}
                  onToggle={() => onToggle && onToggle(item.idAlimento)}
                />
                {isOpen && (
                  <ItemDetail
                    item={item}
                    esPropietario={
                      usuarioLogueado && item.usuario?.idUsuario === usuarioLogueado.idUsuario
                    }
                    onEliminar={onEliminar}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ItemCard({ item, isOpen, onToggle }) {
  const categoriaNombre = item.categoria?.nombre || 'Alimento';

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white dark:bg-[#142146] border text-left transition-all cursor-pointer ${
        isOpen
          ? 'border-[#1D4ED8] ring-2 ring-blue-100 dark:ring-blue-900/40'
          : 'border-slate-200 dark:border-[#142146]'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <img
          src={obtenerImagenPorCategoria(categoriaNombre)}
          alt={`Categoría ${categoriaNombre}`}
          width="40"
          height="40"
          loading="lazy"
          className="w-10 h-10 rounded-xl shrink-0"
        />
        <div className="space-y-0.5 min-w-0">
          <p className="text-sm font-semibold text-slate-900 dark:text-[#F8F8FF] truncate">
            {item.nombre}
          </p>
          <p className="text-xs text-slate-500 dark:text-[#C5D3FF] truncate">
            {item.marca || 'Marca genérica'} · {categoriaNombre}
            {item.calorias != null ? ` · ${item.calorias} kcal` : ''}
          </p>
        </div>
      </div>

      <span
        className={`text-[#1D4ED8] dark:text-[#C5D3FF] text-xs font-bold transition-transform shrink-0 ${
          isOpen ? 'rotate-180' : ''
        }`}
      >
        ▼
      </span>
    </button>
  );
}

function ItemDetail({ item, esPropietario, onEliminar }) {
  return (
    <div className="rounded-2xl bg-white dark:bg-[#142146] border border-slate-200 dark:border-[#142146] p-4 space-y-3 shadow-xs">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase text-[#1D4ED8] dark:text-[#C5D3FF] tracking-wider">
            {item.categoria?.nombre || 'Alimento'}
          </span>
          <h3 className="text-lg font-bold text-slate-900 dark:text-[#F8F8FF] leading-tight">
            {item.nombre}
          </h3>
          <p className="text-xs text-slate-500 dark:text-[#C5D3FF]">
            {item.marca || 'Sin marca'} {item.calorias != null && `· ${item.calorias} kcal`}
          </p>
        </div>

        {esPropietario && onEliminar && (
          <button
            type="button"
            onClick={() => onEliminar(item.idAlimento)}
            aria-label={`Eliminar ${item.nombre}`}
            className="p-2 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-black transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="space-y-2 border-t border-slate-100 dark:border-black pt-2.5 text-xs">
        <div>
          <span className="text-slate-500 dark:text-[#C5D3FF] font-semibold block mb-1">
            Ingredientes
          </span>
          <p className="text-slate-800 dark:text-[#F8F8FF]">
            {item.ingredientes || 'No se han especificado ingredientes para este producto.'}
          </p>
        </div>

        {item.codigoBarras && (
          <p className="text-[11px] text-slate-400 dark:text-[#C5D3FF]/70">
            Código de barras: {item.codigoBarras}
          </p>
        )}
      </div>
    </div>
  );
}
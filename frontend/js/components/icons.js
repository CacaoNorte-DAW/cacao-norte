// Iconos SVG en línea. Heredan el color del texto (currentColor).

const trazos = {
  buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  usuario: '<circle cx="12" cy="8" r="4"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/>',
  bolsa: '<path d="M5 8h14v13H5zM9 8V6a3 3 0 0 1 6 0v2"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  envio: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  ubicacion: '<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  telefono: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  correo: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 8 9 6 9-6"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  aviso: '<path d="M12 4 2.5 20h19zM12 10v4M12 17v.01"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};

export function icono(nombre) {
  return `<svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${trazos[nombre]}</svg>`;
}

// Brújula con el grano de cacao en el norte.
export function logo() {
  return `
    <svg class="logo-simbolo" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="23" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M6 24l16-1.4h4L42 24l-16 1.4L24 44l-2-18.6z" fill="currentColor"/>
      <ellipse class="logo-grano" cx="23.6" cy="13.5" rx="5.6" ry="9"/>
      <path d="M24.5 6.5c-2 3 1 5 0 8.5-.5 2-1 4-.5 8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
    </svg>
    <span class="logo-texto">
      <span class="logo-nombre">Cacao Norte</span>
      <span class="logo-lema">Bean to bar · Toledo</span>
    </span>`;
}

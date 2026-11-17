export type Project = {
  n: string
  name: string
  short: string
  category: string
  tags: string[]
  description: string
  specs: [string, string][]
  url: string
  href: string
  shot: string
  theme: 'dark' | 'blue'
}

export const projects: Project[] = [
  {
    n: '01',
    name: 'C3PO',
    short: 'Consola web para operar un robot humanoide con voz, chat y realidad virtual.',
    category: 'Robótica / VR',
    tags: ['Voz + chat', 'VR'],
    description:
      'Consola web para operar un robot humanoide Unitree G1 con voz o chat en español. Telemetría en vivo, cámara, navegación autónoma y control por VR. PARAR queda siempre a un toque.',
    specs: [
      ['Robot', 'Unitree G1'],
      ['Control', 'Voz · Chat · VR Quest 3'],
      ['Seguridad', 'Parar en todas las pantallas'],
      ['Mi rol', 'La web'],
    ],
    url: 'c3po-web.vercel.app',
    href: 'https://c3po-web.vercel.app',
    shot: 'Captura — consola C3PO (a cargar)',
    theme: 'dark',
  },
  {
    n: '02',
    name: 'Restoman',
    short: 'Sistema para restaurantes: carta por QR, pagos con Mercado Pago y panel de ventas.',
    category: 'SaaS / Restaurantes',
    tags: ['QR', 'Mercado Pago'],
    description:
      'Un solo sistema para todo el restaurante: carta por QR en cada mesa, pedidos pagados con Mercado Pago, cocina y panel de ventas por día y local. Con endpoint MCP para consultar los datos desde una IA.',
    specs: [
      ['Pagos', 'Mercado Pago'],
      ['Carta', 'QR por mesa'],
      ['Panel', 'Ventas · Ticket promedio · CSV'],
      ['Mi rol', 'Diseño + marketing'],
    ],
    url: 'restoman.com.ar',
    href: 'https://restoman.com.ar',
    shot: 'Captura — panel Restoman (a cargar)',
    theme: 'blue',
  },
]

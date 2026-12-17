export type SpecialtyId = 'construccion' | 'electricidad' | 'plomeria';
export type SectorId = 'casas' | 'edificios' | 'locales';

export interface SpecialtyItem {
  id: SpecialtyId;
  title: string;
  badgeText: string;
  standardCode: string;
  shortDescription: string;
  mobileDescription: string;
  imageUrl: string;
  imageAlt: string;
  responseTime: string;
  warranty: string;
  whatsappNumber: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  scopeItems: string[];
  commonUrgencies: string[];
}

export interface SectorItem {
  id: SectorId;
  title: string;
  shortDescription: string;
  mobileDescription: string;
  imageUrl: string;
  imageAlt: string;
  highlights: string[];
  recommendedSpecialty: SpecialtyId;
}

export const WHATSAPP_LINES = {
  obraElectricidad: {
    label: 'Obra y Electricidad',
    phoneDisplay: '2254 41-5162',
    phoneHref: 'tel:+5492254415162',
    whatsappNumber: '5492254415162',
    whatsappHref: 'https://wa.me/5492254415162',
  },
  gasPlomeria: {
    label: 'Plomería y Gas',
    phoneDisplay: '2254 41-5221',
    phoneHref: 'tel:+5492254415221',
    whatsappNumber: '5492254415221',
    whatsappHref: 'https://wa.me/5492254415221',
  },
};

export const CONTACT_INFO = {
  phoneDisplay: WHATSAPP_LINES.obraElectricidad.phoneDisplay,
  phoneHref: WHATSAPP_LINES.obraElectricidad.phoneHref,
  gasPhoneDisplay: WHATSAPP_LINES.gasPlomeria.phoneDisplay,
  gasPhoneHref: WHATSAPP_LINES.gasPlomeria.phoneHref,
  licensesLine: 'MAT. 4821-E · 3190-P',
  regionLine: 'PINAMAR · CARILÓ · OSTENDE · VALERIA',
  footerLine: 'MAT. 4821-E · 3190-P · PINAMAR, BS. AS.',
};

export const HERO_IMAGE = {
  url: '/src/assets/images/hero_pinamar_daylight_1797526519573.jpg',
  alt: 'Residencia moderna iluminada por el sol entre pinos frente al mar en Pinamar',
};

export const EXPERIENCE_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrCRAqFUOFU0rLQLe6ETwLfZ24KFbUZd0WTDeMJmfJim0xl-5F0ooHh-5mbW3gdY41bfoGf3xybGwIChohbEW3f-k34749kFPBv9lRxwxvk0rmLAPfcgRt2UOu2FRe8uwFrDEqjEElE5FKAllJKU1A_mRu_l9CuJz1mlQVFM_5zF_6CYGi8zwHE_MmYQr8vzYeJGdblYu4vddxOo_i20x1tB2kiO2qpYE0m8BzsmcgmyoKuwfJeOtf5QX8kC9N0U',
  alt: 'Técnico matriculado de CostaPro realizando medición con multímetro en obra costera',
};

function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'construccion',
    title: 'Construcción y reformas',
    badgeText: '+25 AÑOS',
    standardCode: 'OBRA',
    shortDescription:
      'Obra nueva, ampliaciones, albañilería estructural y refacciones integrales resistentes al clima marino.',
    mobileDescription: 'Obra nueva, ampliaciones, albañilería y refacciones integrales.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDKA4n3lL44rJzOddsEaKmpfZ78db3ag3aGocvE3p01f_vOBreS3AoESzbWw6yfv27EVsZUzQ81NVagEHjzDGCWbD0CZEvmXHpxFRfTZilQkyg8A2mFI5qLAlunvL1ZMRDNHKrAJC6zrBAIzW4MYyMUGjOZfR4o1-q81tzhvVS552t2agyeNkD2iwlgIOen1h4N6Nr3viXeVuGJhwJ7no8X2qkLCVpJT7Nb7rK9cAIrK-ctTjlgoeX-AvsjmIty',
    imageAlt: 'Reforma y obra residencial en hormigón y madera en Pinamar',
    responseTime: 'Visita técnica en 24–48 hs',
    warranty: 'Garantía escrita de obra y materiales aptos para salinidad marina',
    whatsappNumber: WHATSAPP_LINES.obraElectricidad.whatsappNumber,
    phoneDisplay: WHATSAPP_LINES.obraElectricidad.phoneDisplay,
    phoneHref: WHATSAPP_LINES.obraElectricidad.phoneHref,
    whatsappHref: buildWhatsAppUrl(
      WHATSAPP_LINES.obraElectricidad.whatsappNumber,
      'Hola CostaPro, quiero consultar por Construcción y reformas.',
    ),
    scopeItems: [
      'Albañilería estructural, losas, encadenados y ampliaciones',
      'Impermeabilización de cubiertas, terrazas y muros expuestos al viento sur',
      'Refacciones integrales de baños, cocinas y quinchos de temporada',
      'Revestimientos, carpetas, nivelación y terminaciones en hormigón visto o madera',
    ],
    commonUrgencies: [
      'Filtraciones de techo o muros en temporal',
      'Reparación estructural de rajaduras y humedad ascendente',
      'Acondicionamiento completo pre-temporada',
    ],
  },
  {
    id: 'electricidad',
    title: 'Electricidad',
    badgeText: 'MAT. 4821-E',
    standardCode: 'AEA 90364',
    shortDescription:
      'Tableros generales, puesta a tierra, iluminación exterior y grupos electrógenos.',
    mobileDescription: 'Tableros, puesta a tierra, iluminación exterior y grupos electrógenos.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCP8OSz8Ay5T1PM2p4NCzPoRnXQwZbph78sQS1E7PcF8MxehGIIrcz4gv3HzcJ2UKuYKl7EEzIlkPIK01ZyEg8aVpdKyqRBKMuZNoK0qVK3PaWjrcjni2qqR_y2KMSwhqH0XHwLdh46dbGPowQJacz5jvUuMEztKPWnPx-YZY8-wBIKiQuW5UzlTWOhAz2DiVTn-l1FeP-1c45KQ3oXkCZv_nyjjrIw9ALoB2Dhg-F3nIlohBTHmiM364g7',
    imageAlt: 'Tablero eléctrico residencial armado con cableado prolijo y protecciones térmicas',
    responseTime: 'Guardia de urgencia 24 hs (< 60 min en Pinamar)',
    warranty: 'Certificación y medición bajo normativa AEA con protocolo firmado',
    whatsappNumber: WHATSAPP_LINES.obraElectricidad.whatsappNumber,
    phoneDisplay: WHATSAPP_LINES.obraElectricidad.phoneDisplay,
    phoneHref: WHATSAPP_LINES.obraElectricidad.phoneHref,
    whatsappHref: buildWhatsAppUrl(
      WHATSAPP_LINES.obraElectricidad.whatsappNumber,
      'Hola CostaPro, quiero consultar por servicios de Electricidad.',
    ),
    scopeItems: [
      'Armado y recambio de tableros seccionales con térmicas y disyuntores diferenciales',
      'Puesta a tierra con medición de jabalina certificada para altas de medidor',
      'Iluminación arquitectónica de parques, decks y fachadas con protección IP65+',
      'Instalación y automatización de grupos electrógenos con tablero de transferencia',
    ],
    commonUrgencies: [
      'Disparo reiterado de disyuntor o corte parcial de fases',
      'Cortocircuitos por humedad en luminarias o bombas de pileta',
      'Recalentamiento en tablero principal o llaves térmicas',
    ],
  },
  {
    id: 'plomeria',
    title: 'Plomería y gas',
    badgeText: 'MAT. 3190-P',
    standardCode: 'COPA / NAG',
    shortDescription:
      'Bombas presurizadoras, termofusión, detección de pérdidas y cañerías habilitadas.',
    mobileDescription: 'Bombas presurizadoras, termofusión, pérdidas y cañerías habilitadas.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrChVko-K6EjT6fVZUTok7PTU9ctsO8PJMYN2VHT9xEYPv8EevTdEAbYYOu1hmVJQ0Y1sm8muCPIgSZf_tljBlJ0UDuxHrkG3tSWf6dXWzXZ1Hf7c9LHFREln5_OrFxtWE7n2Kv_CE_qgkmQpp6N09iwlfwDcs1RCqBWkeaOJxoC4w9HbC1yBEOw6mnmqBWHiQ-l_tvi3pwVYuwE-S3lwZackxkCInE7qYbsb3rLdmeDxQVMhpTigZYrwY8',
    imageAlt: 'Instalación de plomería con colectores de cobre, manómetros y bomba presurizadora',
    responseTime: 'Guardia de urgencia 24 hs (< 60 min en Pinamar)',
    warranty: 'Pruebas de hermeticidad con manómetro y habilitación matriculada',
    whatsappNumber: WHATSAPP_LINES.gasPlomeria.whatsappNumber,
    phoneDisplay: WHATSAPP_LINES.gasPlomeria.phoneDisplay,
    phoneHref: WHATSAPP_LINES.gasPlomeria.phoneHref,
    whatsappHref: buildWhatsAppUrl(
      WHATSAPP_LINES.gasPlomeria.whatsappNumber,
      'Hola CostaPro, quiero consultar por Plomería y gas.',
    ),
    scopeItems: [
      'Instalación y mantenimiento de bombas presurizadoras, elevadoras y cisternas',
      'Tendido completo en termofusión para agua fría, caliente y calefacción',
      'Detección de pérdidas ocultas, reparación de colectores y llaves de paso',
      'Cañerías de gas aprobadas, calibración de artefactos y habilitaciones',
    ],
    commonUrgencies: [
      'Pérdida de presión o falla de bomba presurizadora',
      'Rotura de cañería enterrada o pérdida en tanque cisterna',
      'Olor a gas o corte preventivo de suministro',
    ],
  },
];

export const SECTORS: SectorItem[] = [
  {
    id: 'casas',
    title: 'Casas y chalets',
    shortDescription: 'Reparaciones rápidas y puesta a punto de temporada.',
    mobileDescription: 'Reparaciones rápidas y puesta a punto.',
    imageUrl: HERO_IMAGE.url,
    imageAlt: 'Casa residencial en zona de pinos en Pinamar',
    highlights: [
      'Revisión integral antes del ingreso de verano o alquileres',
      'Solución rápida de bombas, tableros y filtraciones sin intermediarios',
      'Atención directa con el dueño aunque no estés en Pinamar',
    ],
    recommendedSpecialty: 'construccion',
  },
  {
    id: 'edificios',
    title: 'Edificios y consorcios',
    shortDescription: 'Abonos de mantenimiento para bombas y tableros comunes.',
    mobileDescription: 'Abonos para bombas y tableros comunes.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAf1ZMVPERF6dYoenNJNaCEX4iTB07DoyL1iImhYe_jg-wGMkSPTMJ9MZtAsCnUNgZcXHgZo_88ykZE44f8NHXcMppuMp01MCwM12YYi5dbqw43XH1dayAxIxLrVU8B0GQ8bnzCPP6ZhjG2b9GHqkDh0TrbjhTgSLAAWXaCrS9U_l9d38yewnL5bIxZgVy17dTWp1kakTRTEk-pyulExSOcJOQrNcIODV4Os1JPDOHrZjbiNE-W54SJPJQ',
    imageAlt: 'Edificio de departamentos en Pinamar',
    highlights: [
      'Mantenimiento mensual programado de salas de máquinas y cisternas',
      'Control preventivo de tableros de servicios comunes y luces de emergencia',
      'Guardia prioritaria 24 hs para administradores de consorcios',
    ],
    recommendedSpecialty: 'plomeria',
  },
  {
    id: 'locales',
    title: 'Locales y obras nuevas',
    shortDescription: 'Instalación integral de principio a fin bajo plano.',
    mobileDescription: 'Instalación integral bajo plano.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAIaJ8tVAPBU2XH9AjHHXF_4QTV7xOjktL5WK-o1Y_w96ZIr0CGFoood7Zv72cX0lo0jdY2DTwQyT9EQ_mdLYt9rGpXDXvn9law3GmiA1QxlePGQjJYq-c2pD4kIxQHyliGBX140OcKp9Bj19TwVT_QXRuKPnBZSW7YKe_ZxJS7uNVwVzj1hxmqVMihklnk8zZZRXMiXABbpTGoPaHpIXN3-v-VKfA7Xqmn2Q-nMVc2AAI8JfGly3BaTng',
    imageAlt: 'Local comercial y obra nueva en la costa',
    highlights: [
      'Coordinación completa de obra civil, electricidad trifásica y sanitaria',
      'Ejecución fiel bajo plano junto a arquitectos y estudios de obra',
      'Documentación y firmas matriculadas listas para habilitación municipal',
    ],
    recommendedSpecialty: 'electricidad',
  },
];

export const TRACK_RECORD_METRICS = [
  { value: '+25', desktopLabel: 'Años en Pinamar', mobileLabel: 'Años' },
  { value: '24/7', desktopLabel: 'Guardia de urgencias', mobileLabel: 'Guardia' },
  { value: '100%', desktopLabel: 'Firmado y matriculado', mobileLabel: 'Matriculado' },
];

export type Condition = "nuevo" | "usado";

export type Category =
  | "CPUs"
  | "GPUs"
  | "RAM"
  | "Almacenamiento"
  | "Monitores"
  | "Periféricos"
  | "Cooling"
  | "Motherboards";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  images: string[];
  condition: Condition;
  category: Category;
  description: string;
  specs: ProductSpec[];
  stock: number;
  rating: number;
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "AMD Ryzen 9 7950X",
    price: 680000,
    image:
      "https://images.unsplash.com/photo-1591799265444-d66432b91588?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1591799265444-d66432b91588?w=600&q=80",
      "https://images.unsplash.com/photo-1555617981-dac3772e5fe7?w=600&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    ],
    condition: "nuevo",
    category: "CPUs",
    description:
      "El procesador más potente de AMD para entusiastas. 16 núcleos y 32 hilos con arquitectura Zen 4 para máximo rendimiento en gaming y productividad.",
    specs: [
      { label: "Núcleos", value: "16" },
      { label: "Hilos", value: "32" },
      { label: "Frecuencia Base", value: "4.5 GHz" },
      { label: "Frecuencia Boost", value: "5.7 GHz" },
      { label: "TDP", value: "170W" },
      { label: "Socket", value: "AM5" },
      { label: "Caché L3", value: "64 MB" },
      { label: "Proceso", value: "5nm TSMC" },
    ],
    stock: 5,
    rating: 4.9,
  },
  {
    id: "2",
    title: "NVIDIA RTX 4090 24GB",
    price: 1850000,
    image:
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&q=80",
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=80",
    ],
    condition: "nuevo",
    category: "GPUs",
    description:
      "La GPU más potente del mercado. Rinde en 4K ultra con ray tracing activado y DLSS 3 Frame Generation para una experiencia de gaming sin igual.",
    specs: [
      { label: "VRAM", value: "24 GB GDDR6X" },
      { label: "CUDA Cores", value: "16,384" },
      { label: "Boost Clock", value: "2.52 GHz" },
      { label: "TDP", value: "450W" },
      { label: "Bus", value: "384-bit" },
      { label: "Conectores", value: "3x DisplayPort, 1x HDMI" },
      { label: "PCIe", value: "4.0 x16" },
    ],
    stock: 2,
    rating: 5.0,
  },
  {
    id: "3",
    title: "Kingston Fury Beast 32GB DDR5",
    price: 185000,
    image:
      "https://images.unsplash.com/photo-1562976540-1502c2145851?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1562976540-1502c2145851?w=600&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    ],
    condition: "nuevo",
    category: "RAM",
    description:
      "Kit de 32GB (2x16GB) DDR5-6000 con XMP 3.0 y RGB integrado. Perfecto para sistemas de última generación con AM5 o Intel 13ª gen.",
    specs: [
      { label: "Capacidad", value: "32 GB (2x16 GB)" },
      { label: "Tipo", value: "DDR5" },
      { label: "Velocidad", value: "6000 MT/s" },
      { label: "CL", value: "CL36" },
      { label: "Voltaje", value: "1.35V" },
      { label: "RGB", value: "Sí" },
      { label: "XMP", value: "3.0" },
    ],
    stock: 12,
    rating: 4.7,
  },
  {
    id: "4",
    title: "Samsung 980 Pro 2TB NVMe",
    price: 245000,
    image:
      "https://images.unsplash.com/photo-1597733336794-12d05021d510?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1597733336794-12d05021d510?w=600&q=80",
      "https://images.unsplash.com/photo-1583863788434-e58a8cec9c93?w=600&q=80",
    ],
    condition: "nuevo",
    category: "Almacenamiento",
    description:
      "SSD NVMe M.2 PCIe 4.0 con velocidades de hasta 7,000 MB/s en lectura. Incluye disipador térmico integrado para máxima estabilidad bajo carga.",
    specs: [
      { label: "Capacidad", value: "2 TB" },
      { label: "Interfaz", value: "PCIe 4.0 x4 NVMe" },
      { label: "Factor de Forma", value: "M.2 2280" },
      { label: "Lectura Seq.", value: "7,000 MB/s" },
      { label: "Escritura Seq.", value: "6,500 MB/s" },
      { label: "NAND", value: "V-NAND MLC" },
      { label: "DRAM Cache", value: "Sí" },
    ],
    stock: 8,
    rating: 4.8,
  },
  {
    id: "5",
    title: 'LG UltraGear 27" 4K 144Hz',
    price: 420000,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80",
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80",
    ],
    condition: "nuevo",
    category: "Monitores",
    description:
      'Monitor gaming 4K IPS de 27 pulgadas con 144Hz, 1ms GTG y G-Sync Compatible. Ideal para setup profesional y gaming de alto rendimiento.',
    specs: [
      { label: "Tamaño", value: '27"' },
      { label: "Resolución", value: "3840 x 2160 (4K)" },
      { label: "Panel", value: "IPS" },
      { label: "Frecuencia", value: "144 Hz" },
      { label: "Tiempo Respuesta", value: "1 ms GTG" },
      { label: "HDR", value: "HDR600" },
      { label: "Sync", value: "G-Sync Compatible" },
    ],
    stock: 4,
    rating: 4.6,
  },
  {
    id: "6",
    title: "Logitech G Pro X Superlight 2",
    price: 95000,
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&q=80",
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80",
    ],
    condition: "nuevo",
    category: "Periféricos",
    description:
      "Mouse gaming inalámbrico ultra liviano de 60g con sensor HERO 2 de 32.000 DPI. Sin lag inalámbrico LIGHTSPEED y batería de 70 horas.",
    specs: [
      { label: "Sensor", value: "HERO 2 (32,000 DPI)" },
      { label: "Peso", value: "60 g" },
      { label: "Conexión", value: "LIGHTSPEED Inalámbrico" },
      { label: "Botones", value: "5" },
      { label: "Batería", value: "70 horas" },
      { label: "USB Polling", value: "2000 Hz" },
    ],
    stock: 15,
    rating: 4.9,
  },
  {
    id: "7",
    title: "Noctua NH-D15 Cromax.black",
    price: 78000,
    image:
      "https://images.unsplash.com/photo-1555617981-dac3772e5fe7?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1555617981-dac3772e5fe7?w=600&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    ],
    condition: "usado",
    category: "Cooling",
    description:
      "Cooler air cooler top de gama en version all-black. Dual torre con 2 fans NF-A15 y soporte para todos los sockets actuales incluyendo AM5 e Intel 14ª gen.",
    specs: [
      { label: "Tipo", value: "Torre Dual" },
      { label: "Fans", value: "2x NF-A15 PWM" },
      { label: "Velocidad", value: "300-1500 RPM" },
      { label: "Ruido", value: "24.6 dB(A)" },
      { label: "TDP Soporte", value: "250W" },
      { label: "Altura", value: "165 mm" },
      { label: "Sockets", value: "AM4, AM5, LGA1700, LGA1851" },
    ],
    stock: 3,
    rating: 4.8,
  },
  {
    id: "8",
    title: "ASUS ROG Strix X670E-E",
    price: 520000,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
      "https://images.unsplash.com/photo-1591799265444-d66432b91588?w=600&q=80",
    ],
    condition: "nuevo",
    category: "Motherboards",
    description:
      "Motherboard flagship AM5 con Wi-Fi 6E, PCIe 5.0 x16 y DDR5. Diseño premium con ROG Armor, puertos USB4 y overclocking profesional.",
    specs: [
      { label: "Socket", value: "AM5" },
      { label: "Chipset", value: "AMD X670E" },
      { label: "Memoria", value: "4x DDR5 hasta 128GB" },
      { label: "PCIe", value: "5.0 x16" },
      { label: "M.2", value: "4x slots" },
      { label: "Wi-Fi", value: "6E (802.11ax)" },
      { label: "USB4", value: "Sí (40Gbps)" },
    ],
    stock: 6,
    rating: 4.7,
  },
  {
    id: "9",
    title: "Corsair Vengeance 16GB DDR4 Usado",
    price: 42000,
    image:
      "https://images.unsplash.com/photo-1562976540-1502c2145851?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1562976540-1502c2145851?w=600&q=80",
    ],
    condition: "usado",
    category: "RAM",
    description:
      "Kit 16GB DDR4-3200 en perfecto estado. Testados y funcionando al 100%. Ideal para upgrade económico de sistemas DDR4.",
    specs: [
      { label: "Capacidad", value: "16 GB (2x8 GB)" },
      { label: "Tipo", value: "DDR4" },
      { label: "Velocidad", value: "3200 MT/s" },
      { label: "CL", value: "CL16" },
      { label: "Estado", value: "Usado - excelente" },
    ],
    stock: 1,
    rating: 4.3,
  },
  {
    id: "10",
    title: "Intel Core i9-13900K",
    price: 590000,
    image:
      "https://images.unsplash.com/photo-1591799265444-d66432b91588?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1591799265444-d66432b91588?w=600&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    ],
    condition: "nuevo",
    category: "CPUs",
    description:
      "El CPU Intel más rápido para gaming. Arquitectura híbrida P+E con 24 núcleos (8P+16E) y boost de hasta 5.8 GHz. Compatible con DDR4 y DDR5.",
    specs: [
      { label: "Núcleos", value: "24 (8P + 16E)" },
      { label: "Hilos", value: "32" },
      { label: "Frecuencia P-Core", value: "3.0/5.8 GHz" },
      { label: "TDP Base", value: "125W" },
      { label: "Socket", value: "LGA1700" },
      { label: "Caché L3", value: "36 MB" },
      { label: "Proceso", value: "Intel 7 (10nm)" },
    ],
    stock: 7,
    rating: 4.8,
  },
];

export const CATEGORIES: Category[] = [
  "CPUs",
  "GPUs",
  "RAM",
  "Almacenamiento",
  "Monitores",
  "Periféricos",
  "Cooling",
  "Motherboards",
];

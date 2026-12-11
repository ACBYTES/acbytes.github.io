/**
 * Owning the hardware instead of paying a provider per request. Approximate Canadian prices,
 * checked December 10, 2026, before tax. Graphics card and memory prices are unusually volatile
 * because of a global memory shortage. Ranges reflect the spread between Canadian retailers.
 */

export const HARDWARE_PRICES_CHECKED = "December 10, 2026"
export const USD_TO_CAD = 1.42

export interface Part {
  name: string
  /** CAD, before tax. */
  min: number
  max: number
  /** Where to buy or see the item. */
  link: { label: string; href: string }
  /** Set when the range is a general estimate rather than a retailer listing. */
  estimate?: boolean
}

export interface HardwareTier {
  id: "one-gpu" | "four-gpu" | "frontier"
  name: string
  summary: string
  runs: string
  capacity: string
  parts: Part[]
  /** CAD a month, electricity only. */
  power: { min: number; max: number; note: string }
  notes: string[]
}

const RTX_PRO_6000 = { label: "Newegg.ca", href: "https://www.newegg.ca/nvidia-blackwell-rtx-pro-6000-96gb-graphic-card/p/N82E16814132106" }

export const HARDWARE_TIERS: HardwareTier[] = [
  {
    id: "one-gpu",
    name: "One-GPU AI server",
    summary: "A single workstation-class server in your office or server room.",
    runs: "Open models of about 100 billion parameters, such as OpenAI's gpt-oss-120b.",
    capacity: "Comfortably serves a few thousand people at typical usage.",
    parts: [
      { name: "Graphics card: NVIDIA RTX PRO 6000 Blackwell, 96 GB", min: 24000, max: 24400, link: RTX_PRO_6000 },
      {
        name: "Processor: AMD Ryzen Threadripper PRO 9975WX",
        min: 5700,
        max: 6000,
        link: { label: "Newegg.ca", href: "https://www.newegg.ca/amd-ryzen-threadripper-pro-9975wx-shimada-peak-socket-str5-processor/p/N82E16819113911" },
      },
      {
        name: "Motherboard: ASUS Pro WS WRX90E-SAGE SE",
        min: 1800,
        max: 2000,
        link: { label: "Newegg.ca", href: "https://www.newegg.ca/asus-pro-ws-wrx90e-sage-se-eeb-motherboard-amd-wrx90-str5/p/N82E16813119667" },
      },
      { name: "Memory: 128 GB DDR5 ECC (2 x 64 GB)", min: 5200, max: 8300, link: { label: "Newegg.ca", href: "https://www.newegg.ca/p/pl?d=ddr5+ecc+64gb" } },
      {
        name: "Storage: 2 x 4 TB NVMe SSD (Samsung 990 Pro)",
        min: 1100,
        max: 1400,
        link: {
          label: "Canada Computers",
          href: "https://www.canadacomputers.com/en/desktop-laptop-internal-ssds/246630/samsung-990-pro-4tb-m-2-nvme-pcie-4-0-solid-state-drive-mz-v9p4t0b-am.html",
        },
      },
      {
        name: "Power supply: 1600 W, 80 Plus Titanium",
        min: 450,
        max: 800,
        link: { label: "Canada Computers", href: "https://www.canadacomputers.com/en/power-supplies/250501/seasonic-prime-tx-atx-3-0-1600w-80-titanium-power-supply-ssr-1600tr2.html" },
      },
      { name: "Case and CPU cooling", min: 500, max: 900, link: { label: "Newegg.ca", href: "https://www.newegg.ca/p/pl?d=eeb+workstation+case" }, estimate: true },
      { name: "Battery backup (UPS), 1500 VA", min: 800, max: 1500, link: { label: "Newegg.ca", href: "https://www.newegg.ca/p/pl?d=1500va+ups" }, estimate: true },
    ],
    power: { min: 50, max: 150, note: "about 0.5 to 1 kW under load" },
    notes: ["Prebuilt workstations with these parts are also sold in Canada, for example by GamerTech."],
  },
  {
    id: "four-gpu",
    name: "Four-GPU AI server",
    summary: "A rack server with four graphics cards and 384 GB of GPU memory.",
    runs: "Larger open models of a few hundred billion parameters, compressed to fit.",
    capacity: "Serves several thousand people, with room for heavier requests.",
    parts: [
      { name: "Graphics cards: 4 x NVIDIA RTX PRO 6000 Blackwell (Max-Q), 96 GB each", min: 96000, max: 97600, link: RTX_PRO_6000 },
      {
        name: "Processor: AMD Ryzen Threadripper PRO 9975WX",
        min: 5700,
        max: 6000,
        link: { label: "Newegg.ca", href: "https://www.newegg.ca/amd-ryzen-threadripper-pro-9975wx-shimada-peak-socket-str5-processor/p/N82E16819113911" },
      },
      {
        name: "Motherboard: ASUS Pro WS WRX90E-SAGE SE",
        min: 1800,
        max: 2000,
        link: { label: "Newegg.ca", href: "https://www.newegg.ca/asus-pro-ws-wrx90e-sage-se-eeb-motherboard-amd-wrx90-str5/p/N82E16813119667" },
      },
      { name: "Memory: 256 GB DDR5 ECC (4 x 64 GB)", min: 10400, max: 16600, link: { label: "Newegg.ca", href: "https://www.newegg.ca/p/pl?d=ddr5+ecc+64gb" } },
      {
        name: "Storage: 2 x 4 TB NVMe SSD (Samsung 990 Pro)",
        min: 1100,
        max: 1400,
        link: {
          label: "Canada Computers",
          href: "https://www.canadacomputers.com/en/desktop-laptop-internal-ssds/246630/samsung-990-pro-4tb-m-2-nvme-pcie-4-0-solid-state-drive-mz-v9p4t0b-am.html",
        },
      },
      { name: "Rack chassis with redundant power supplies", min: 3000, max: 6000, link: { label: "Newegg.ca", href: "https://www.newegg.ca/p/pl?d=4u+gpu+server+chassis" }, estimate: true },
      { name: "Rack battery backup (UPS), 3000 VA", min: 2000, max: 3500, link: { label: "Newegg.ca", href: "https://www.newegg.ca/p/pl?d=3000va+rack+ups" }, estimate: true },
    ],
    power: { min: 150, max: 400, note: "about 2 to 2.5 kW under load; usually needs a dedicated 240 V circuit" },
    notes: [],
  },
  {
    id: "frontier",
    name: "Frontier open model (e.g. Amazon Ergo)",
    summary: "A data-centre server with eight NVIDIA B200 or B300 GPUs, the minimum for the largest open models.",
    runs: "Frontier open-weight models of about 1 trillion parameters, such as Amazon Ergo (its smallest download is 626 GB).",
    capacity: "Built for very large organizations; far more than most teams need.",
    parts: [
      {
        name: "8-GPU server, NVIDIA HGX B200 or B300 (US$360,000 to US$650,000)",
        min: Math.round(360000 * USD_TO_CAD),
        max: Math.round(650000 * USD_TO_CAD),
        link: { label: "NVIDIA HGX", href: "https://www.nvidia.com/en-us/data-center/hgx/" },
      },
    ],
    power: { min: 1500, max: 2500, note: "about 14 kW; needs data-centre power, cooling and space" },
    notes: ["Model weights: huggingface.co/amazon-fmr/ergo. Hosted on Amazon Bedrock it costs US$1 in and US$3 out per million tokens instead."],
  },
]

export function tierTotal(tier: HardwareTier): { min: number; max: number } {
  return tier.parts.reduce((t, p) => ({ min: t.min + p.min, max: t.max + p.max }), { min: 0, max: 0 })
}

const cad = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 })

/**
 * "CA$24,000 to $24,400". Totals use `coarse` rounding (to the nearest thousand from CA$10,000);
 * single parts keep finer steps so a narrow range still reads as a range.
 */
export function caRange(min: number, max: number, coarse = false): string {
  const step = (n: number) => (n >= 100000 ? 1000 : n >= 10000 ? (coarse ? 1000 : 100) : 50)
  const r = (n: number) => Math.round(n / step(n)) * step(n)
  return r(min) === r(max) ? `about CA${cad.format(r(min))}` : `CA${cad.format(r(min))} to ${cad.format(r(max))}`
}

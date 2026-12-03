/* eslint-disable @next/next/no-img-element */

type Client = {
  name: string;
  logo: string;
  // wide tiles span two columns: logo beside the name instead of above it
  wide?: boolean;
};

// Static bento of client marks (public/logos; Brickanta uses its product icon).
// 4 columns: three wide tiles + ten squares fill four even rows.
const CLIENTS: Client[] = [
  { name: "Brickanta", logo: "/brickanta.png", wide: true },
  { name: "Matters", logo: "/logos/matters.png", wide: true },
  { name: "Depict", logo: "/logos/depict.png", wide: true },
  { name: "Validio", logo: "/logos/validio.png" },
  { name: "iZettle", logo: "/logos/zettle.png" },
  { name: "PayPal", logo: "/logos/paypal.png" },
  { name: "Curb", logo: "/logos/curb.png" },
  { name: "Ikea", logo: "/logos/ikea.png" },
  { name: "Microsoft", logo: "/logos/microsoft.png" },
  { name: "ABB", logo: "/logos/abb.png" },
  { name: "Renault", logo: "/logos/renault.png" },
  { name: "Canal+", logo: "/logos/canalplus.png" },
  { name: "Ericsson", logo: "/logos/ericsson.png" },
];

function Logo({ client, size }: { client: Client; size: string }) {
  return (
    <img
      src={client.logo}
      alt=""
      aria-hidden
      className={`${size} rounded-[10px] object-cover flex-shrink-0`}
      style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.06)" }}
    />
  );
}

export function ClientGrid() {
  return (
    <ul className="grid grid-cols-4 gap-2" aria-label="Clients">
      {CLIENTS.map((client) => (
        <li
          key={client.name}
          className={`fade-unit rounded-2xl ${
            client.wide
              ? "col-span-2 flex items-center gap-3 px-4"
              : "flex flex-col items-center justify-center gap-2 px-1"
          }`}
          style={{ backgroundColor: "rgba(255,255,255,0.04)", minHeight: "96px" }}
        >
          <Logo client={client} size={client.wide ? "w-10 h-10" : "w-9 h-9"} />
          <span
            className={`whitespace-nowrap ${
              client.wide ? "text-[15px] font-medium text-white/90" : "text-[13px] text-white/60"
            }`}
          >
            {client.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

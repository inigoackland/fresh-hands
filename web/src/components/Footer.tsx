export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-10">
        <div>
          <div className="font-display text-2xl tracking-[0.25em]">AURA</div>
          <p className="mt-4 max-w-xs text-sm text-ink/60">
            An enclosed handwashing apparatus for a water-scarce world. Based on
            US 2024/0026663 A1.
          </p>
        </div>
        <FooterCol
          title="Product"
          items={[
            { label: "Overview", href: "#product" },
            { label: "Technology", href: "#technology" },
            { label: "Impact", href: "#impact" },
          ]}
        />
        <FooterCol
          title="Company"
          items={[
            { label: "About", href: "#" },
            { label: "Press", href: "#" },
            { label: "Careers", href: "#" },
          ]}
        />
        <FooterCol
          title="Contact"
          items={[
            { label: "Enquire", href: "#specs" },
            { label: "Support", href: "#" },
            { label: "Media", href: "#" },
          ]}
        />
      </div>
      <div className="border-t border-ink/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-ink/50 lg:px-10">
          <span>© {new Date().getFullYear()} AURA / Inigo Ackland. All rights reserved.</span>
          <span>Patent pending — US 2024/0026663 A1</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.2em] text-ink/50">{title}</div>
      <ul className="mt-4 space-y-2">
        {items.map((i) => (
          <li key={i.label}>
            <a href={i.href} className="text-sm text-ink/80 transition hover:text-ink">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

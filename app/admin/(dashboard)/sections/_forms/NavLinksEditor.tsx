"use client";

type NavLink = { label: string; href: string };

export default function NavLinksEditor({
  data,
  set,
}: {
  data: Record<string, unknown>;
  set: (key: string, value: unknown) => void;
}) {
  const navLinks = ((data.navLinks as NavLink[]) ?? []) as NavLink[];

  return (
    <div>
      <p className="text-sm font-medium text-gray-700">Menu Navigasi</p>
      <div className="mt-2 space-y-2">
        {navLinks.map((link, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              value={link.label}
              placeholder="Label"
              onChange={(e) => {
                const next = [...navLinks];
                next[i] = { ...next[i], label: e.target.value };
                set("navLinks", next);
              }}
              className="block w-1/2 rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={link.href}
              placeholder="#anchor"
              onChange={(e) => {
                const next = [...navLinks];
                next[i] = { ...next[i], href: e.target.value };
                set("navLinks", next);
              }}
              className="block w-1/2 rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

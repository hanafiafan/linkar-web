import { getSection } from "@/lib/content";
import LandingPage from "@/app/site/landing-page";

type ThemeData = {
  colors: Record<string, string>;
  fontKey: string;
};

const FONT_VAR: Record<string, string> = {
  montserrat: "var(--font-montserrat)",
  inter: "var(--font-inter)",
  jakarta: "var(--font-jakarta)",
};

export default async function PreviewPage() {
  const theme = getSection<ThemeData>("theme", true);
  const c = theme.colors;

  return (
    <div>
      <div className="sticky top-0 z-[60] bg-amber-400 px-4 py-2 text-center text-xs font-semibold text-amber-950">
        Mode Preview — menampilkan draft yang belum di-publish
      </div>
      <div
        style={
          {
            "--color-brand-red": c.brandRed,
            "--color-brand-orange": c.brandOrange,
            "--color-brand-cream": c.brandCream,
            "--color-brand-olive": c.brandOlive,
            "--color-brand-dark": c.brandDark,
            "--color-brand-gray": c.brandGray,
            "--color-divider": c.divider,
            "--font-sans": `${FONT_VAR[theme.fontKey] ?? FONT_VAR.montserrat}, ui-sans-serif, system-ui, sans-serif`,
          } as React.CSSProperties
        }
      >
        <LandingPage preview />
      </div>
    </div>
  );
}

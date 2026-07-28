import { notFound } from "next/navigation";
import { SECTION_KEYS, getSection, getSectionStatus, type SectionKey } from "@/lib/content";
import { SECTION_FIELDS, SECTION_LABELS } from "@/lib/section-fields";
import { listMedia } from "@/lib/media";
import StatusBadge from "../../_components/StatusBadge";
import SectionForm from "../_forms/SectionForm";
import ThemeForm from "../_forms/ThemeForm";
import { saveSection } from "./actions";

export default async function SectionPage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;
  if (!(SECTION_KEYS as readonly string[]).includes(key)) notFound();
  const sectionKey = key as SectionKey;

  const data = getSection(sectionKey, true);
  const status = getSectionStatus(sectionKey);
  const boundSave = saveSection.bind(null, sectionKey);

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <h1 className="text-xl font-semibold text-gray-900">{SECTION_LABELS[sectionKey]}</h1>
        <StatusBadge status={status} />
      </div>

      {sectionKey === "theme" ? (
        <ThemeForm
          initialData={data as never}
          onSave={boundSave as (d: Record<string, unknown>) => Promise<void>}
        />
      ) : (
        <SectionForm
          sectionKey={sectionKey}
          fields={SECTION_FIELDS[sectionKey] ?? []}
          initialData={data as Record<string, unknown>}
          media={listMedia()}
          onSave={boundSave}
        />
      )}
    </div>
  );
}

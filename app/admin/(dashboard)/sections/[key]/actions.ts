"use server";

import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/dal";
import { SECTION_KEYS, saveSectionDraft, type SectionKey } from "@/lib/content";

export async function saveSection(key: string, data: Record<string, unknown>) {
  await verifyAdminSession();
  if (!(SECTION_KEYS as readonly string[]).includes(key)) {
    throw new Error(`Unknown section: ${key}`);
  }
  saveSectionDraft(key as SectionKey, data);
  revalidatePath("/");
  revalidatePath(`/sections/${key}`);
}

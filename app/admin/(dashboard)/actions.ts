"use server";

import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/dal";
import { publishAll } from "@/lib/content";

export async function publishSite() {
  await verifyAdminSession();
  publishAll();
  revalidatePath("/", "layout");
  revalidatePath("/");
}

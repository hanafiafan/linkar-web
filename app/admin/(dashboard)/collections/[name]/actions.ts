"use server";

import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/dal";
import {
  COLLECTION_NAMES,
  createCollectionItem,
  deleteCollectionItemDraft,
  moveCollectionItem,
  restoreCollectionItemDraft,
  updateCollectionItemDraft,
  type CollectionName,
} from "@/lib/content";

function assertCollection(name: string): asserts name is CollectionName {
  if (!(COLLECTION_NAMES as readonly string[]).includes(name)) {
    throw new Error(`Unknown collection: ${name}`);
  }
}

// No redirect() here on purpose: its client-side "push" navigation
// bypasses proxy.ts's host-based rewrite (see login/actions.ts for the
// same issue). The caller (NewCollectionItemPage) does a hard
// window.location navigation once this resolves.
export async function createItem(name: string, data: Record<string, unknown>) {
  await verifyAdminSession();
  assertCollection(name);
  createCollectionItem(name, data);
  revalidatePath(`/collections/${name}`);
}

export async function updateItem(name: string, id: number, data: Record<string, unknown>) {
  await verifyAdminSession();
  assertCollection(name);
  updateCollectionItemDraft(id, data);
  revalidatePath(`/collections/${name}`);
}

export async function deleteItem(name: string, id: number) {
  await verifyAdminSession();
  assertCollection(name);
  deleteCollectionItemDraft(id);
  revalidatePath(`/collections/${name}`);
}

export async function restoreItem(name: string, id: number) {
  await verifyAdminSession();
  assertCollection(name);
  restoreCollectionItemDraft(id);
  revalidatePath(`/collections/${name}`);
}

export async function moveItem(name: string, id: number, direction: "up" | "down") {
  await verifyAdminSession();
  assertCollection(name);
  moveCollectionItem(name, id, direction);
  revalidatePath(`/collections/${name}`);
}

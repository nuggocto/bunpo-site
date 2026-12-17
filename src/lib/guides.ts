import { getCollection } from "astro:content";

export async function getOrderedGuides<T extends "guides" | "ci">(collection: T) {
	const entries = await getCollection(collection);
	return entries.sort((a, b) => a.data.order - b.data.order);
}

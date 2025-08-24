import { Highlight, HighlightWithSummary } from "../types";

const STORAGE_KEY = "website_highlights";

export const saveHighlight = async (highlight: Highlight): Promise<void> => {
	try {
		const result = await chrome.storage.local.get([STORAGE_KEY]);
		const highlights: Highlight[] = result[STORAGE_KEY] || [];
		highlights.unshift(highlight);

		// Keep only the last 100 highlights to prevent storage bloat
		if (highlights.length > 100) {
			highlights.splice(100);
		}

		await chrome.storage.local.set({ [STORAGE_KEY]: highlights });
	} catch (error) {
		console.error("Error saving highlight:", error);
	}
};

export const getHighlights = async (): Promise<HighlightWithSummary[]> => {
	try {
		const result = await chrome.storage.local.get([STORAGE_KEY]);
		return result[STORAGE_KEY] || [];
	} catch (error) {
		console.error("Error getting highlights:", error);
		return [];
	}
};

export const deleteHighlight = async (id: string): Promise<void> => {
	try {
		const result = await chrome.storage.local.get([STORAGE_KEY]);
		const highlights: Highlight[] = result[STORAGE_KEY] || [];
		const filteredHighlights = highlights.filter((h) => h.id !== id);
		await chrome.storage.local.set({ [STORAGE_KEY]: filteredHighlights });
	} catch (error) {
		console.error("Error deleting highlight:", error);
	}
};

export const updateHighlight = async (
	id: string,
	updates: Partial<HighlightWithSummary>
): Promise<void> => {
	try {
		const result = await chrome.storage.local.get([STORAGE_KEY]);
		const highlights: HighlightWithSummary[] = result[STORAGE_KEY] || [];
		const updatedHighlights = highlights.map((h) =>
			h.id === id ? { ...h, ...updates } : h
		);
		await chrome.storage.local.set({ [STORAGE_KEY]: updatedHighlights });
	} catch (error) {
		console.error("Error updating highlight:", error);
	}
};

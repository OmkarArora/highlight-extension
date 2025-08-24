import {
	Highlight,
	HighlightWithSummary,
	ExcludedWebsite,
	WebsiteExclusionSettings,
} from "../types";

const STORAGE_KEY = "website_highlights";
const EXCLUSION_SETTINGS_KEY = "website_exclusion_settings";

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

export const getExclusionSettings =
	async (): Promise<WebsiteExclusionSettings> => {
		try {
			const result = await chrome.storage.local.get([EXCLUSION_SETTINGS_KEY]);
			return (
				result[EXCLUSION_SETTINGS_KEY] || {
					excludedWebsites: [],
					isEnabled: true,
				}
			);
		} catch (error) {
			console.error("Error getting exclusion settings:", error);
			return { excludedWebsites: [], isEnabled: true };
		}
	};

export const saveExclusionSettings = async (
	settings: WebsiteExclusionSettings
): Promise<void> => {
	try {
		await chrome.storage.local.set({ [EXCLUSION_SETTINGS_KEY]: settings });
	} catch (error) {
		console.error("Error saving exclusion settings:", error);
	}
};

export const addExcludedWebsite = async (
	website: Omit<ExcludedWebsite, "id" | "addedAt">
): Promise<void> => {
	try {
		const settings = await getExclusionSettings();
		const newExcludedWebsite: ExcludedWebsite = {
			...website,
			id: crypto.randomUUID(),
			addedAt: Date.now(),
		};

		settings.excludedWebsites.push(newExcludedWebsite);
		await saveExclusionSettings(settings);
	} catch (error) {
		console.error("Error adding excluded website:", error);
	}
};

export const removeExcludedWebsite = async (id: string): Promise<void> => {
	try {
		const settings = await getExclusionSettings();
		settings.excludedWebsites = settings.excludedWebsites.filter(
			(w) => w.id !== id
		);
		await saveExclusionSettings(settings);
	} catch (error) {
		console.error("Error removing excluded website:", error);
	}
};

export const updateExclusionSettings = async (
	updates: Partial<WebsiteExclusionSettings>
): Promise<void> => {
	try {
		const settings = await getExclusionSettings();
		const updatedSettings = { ...settings, ...updates };
		await saveExclusionSettings(updatedSettings);
	} catch (error) {
		console.error("Error updating exclusion settings:", error);
	}
};

export const isWebsiteExcluded = async (url: string): Promise<boolean> => {
	try {
		const settings = await getExclusionSettings();
		console.log("Exclusion settings:", settings);

		if (!settings.isEnabled) {
			console.log("Exclusions disabled, returning false");
			return false;
		}

		const domain = new URL(url).hostname.toLowerCase();
		console.log("Checking domain:", domain);
		console.log("Excluded websites:", settings.excludedWebsites);

		const isExcluded = settings.excludedWebsites.some((website) => {
			// Check if domain matches exactly
			if (website.domain.toLowerCase() === domain) {
				console.log(`Exact match found: ${website.domain} === ${domain}`);
				return true;
			}

			// Check if domain matches pattern (for wildcards like *.example.com)
			if (website.pattern && website.pattern.includes("*")) {
				const pattern = website.pattern.toLowerCase().replace(/\*/g, ".*");
				const regex = new RegExp(`^${pattern}$`);
				const matches = regex.test(domain);
				console.log(
					`Pattern check: ${website.pattern} (${pattern}) matches ${domain}: ${matches}`
				);
				return matches;
			}

			return false;
		});

		console.log(`Final exclusion result for ${domain}:`, isExcluded);
		return isExcluded;
	} catch (error) {
		console.error("Error checking if website is excluded:", error);
		return false;
	}
};

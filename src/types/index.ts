export interface Highlight {
	id: string;
	text: string;
	url: string;
	title: string;
	timestamp: number;
	pageTitle: string;
	selection?: string;
}

export interface HighlightWithSummary extends Highlight {
	summary?: string;
	isSummarizing?: boolean;
}

export interface PopupPosition {
	x: number;
	y: number;
}

export interface OpenAIResponse {
	choices: Array<{
		message: {
			content: string;
		};
	}>;
}

export interface ExcludedWebsite {
	id: string;
	domain: string;
	pattern: string;
	description?: string;
	addedAt: number;
}

export interface WebsiteExclusionSettings {
	excludedWebsites: ExcludedWebsite[];
	isEnabled: boolean;
}

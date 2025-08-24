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

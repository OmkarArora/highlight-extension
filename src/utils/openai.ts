export const summarizeText = async (
	text: string,
	apiKey: string
): Promise<string> => {
	try {
		const response = await fetch("https://api.openai.com/v1/chat/completions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`,
			},
			body: JSON.stringify({
				model: "gpt-3.5-turbo",
				messages: [
					{
						role: "system",
						content:
							"You are a helpful assistant that provides concise, insightful summaries of highlighted text. Keep summaries under 100 words and focus on the key points.",
					},
					{
						role: "user",
						content: `Please provide a brief summary of this highlighted text: "${text}"`,
					},
				],
				max_tokens: 150,
				temperature: 0.7,
			}),
		});

		if (!response.ok) {
			throw new Error(`OpenAI API error: ${response.status}`);
		}

		const data = await response.json();
		return data.choices[0]?.message?.content || "Unable to generate summary";
	} catch (error) {
		console.error("Error calling OpenAI API:", error);
		throw new Error(
			"Failed to generate summary. Please check your API key and try again."
		);
	}
};

export const getApiKey = async (): Promise<string | null> => {
	try {
		const result = await chrome.storage.local.get(["openai_api_key"]);
		return result.openai_api_key || null;
	} catch (error) {
		console.error("Error getting API key:", error);
		return null;
	}
};

export const saveApiKey = async (apiKey: string): Promise<void> => {
	try {
		await chrome.storage.local.set({ openai_api_key: apiKey });
	} catch (error) {
		console.error("Error saving API key:", error);
	}
};

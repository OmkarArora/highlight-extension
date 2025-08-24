import React, { useState, useEffect } from "react";
import { HighlightWithSummary } from "../types";
import {
	getHighlights,
	deleteHighlight,
	updateHighlight,
} from "../utils/storage";
import { getApiKey } from "../utils/openai";
import { initializeTheme } from "../utils/theme";
import { FullViewPage } from "./FullViewPage";

export const FullViewApp: React.FC = () => {
	const [highlights, setHighlights] = useState<HighlightWithSummary[]>([]);
	const [loading, setLoading] = useState(true);
	const [apiKey, setApiKey] = useState<string>("");

	useEffect(() => {
		loadHighlights();
		loadApiKey();
		initializeTheme();
	}, []);

	const loadHighlights = async () => {
		try {
			const data = await getHighlights();
			setHighlights(data);
		} catch (error) {
			console.error("Error loading highlights:", error);
		} finally {
			setLoading(false);
		}
	};

	const loadApiKey = async () => {
		const key = await getApiKey();
		setApiKey(key || "");
	};

	const handleDeleteHighlight = async (id: string) => {
		try {
			await deleteHighlight(id);
			setHighlights(highlights.filter((h) => h.id !== id));
		} catch (error) {
			console.error("Error deleting highlight:", error);
		}
	};

	const handleUpdateHighlight = async (
		id: string,
		updates: Partial<HighlightWithSummary>
	) => {
		try {
			await updateHighlight(id, updates);
			setHighlights(
				highlights.map((h) => (h.id === id ? { ...h, ...updates } : h))
			);
		} catch (error) {
			console.error("Error updating highlight:", error);
		}
	};

	if (loading) {
		return (
			<div className="loading-container">
				<div className="loading">
					<div className="spinner"></div>
					<p>Loading highlights...</p>
				</div>
			</div>
		);
	}

	return (
		<FullViewPage
			highlights={highlights}
			onDelete={handleDeleteHighlight}
			onUpdate={handleUpdateHighlight}
			apiKey={apiKey}
		/>
	);
};

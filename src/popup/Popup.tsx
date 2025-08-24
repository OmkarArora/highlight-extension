import React, { useState, useEffect } from "react";
import { HighlightWithSummary } from "../types";
import {
	getHighlights,
	deleteHighlight,
	updateHighlight,
} from "../utils/storage";
import { getApiKey, saveApiKey } from "../utils/openai";
import { HighlightItem } from "./HighlightItem";
import { Settings } from "./Settings";
import { WebsiteExclusions } from "../components/WebsiteExclusions";

export const Popup: React.FC = () => {
	const [highlights, setHighlights] = useState<HighlightWithSummary[]>([]);
	const [loading, setLoading] = useState(true);
	const [showSettings, setShowSettings] = useState(false);
	const [showExclusions, setShowExclusions] = useState(false);
	const [apiKey, setApiKey] = useState<string>("");

	useEffect(() => {
		loadHighlights();
		loadApiKey();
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

	const handleSaveApiKey = async (key: string) => {
		try {
			await saveApiKey(key);
			setApiKey(key);
			setShowSettings(false);
		} catch (error) {
			console.error("Error saving API key:", error);
		}
	};

	const handleOpenFullView = () => {
		chrome.tabs.create({ url: chrome.runtime.getURL("fullview.html") });
	};

	if (showExclusions) {
		return <WebsiteExclusions onBack={() => setShowExclusions(false)} />;
	}

	if (showSettings) {
		return (
			<Settings
				apiKey={apiKey}
				onSave={handleSaveApiKey}
				onBack={() => setShowSettings(false)}
				onShowExclusions={() => setShowExclusions(true)}
			/>
		);
	}

	return (
		<div className="popup-container">
			<div className="popup-header">
				<h1>Highlights</h1>
				<div className="header-actions">
					<button
						className="full-view-btn"
						onClick={handleOpenFullView}
						title="Open Full View in New Tab"
					>
						🔍
					</button>
					<button
						className="settings-btn"
						onClick={() => setShowSettings(true)}
						title="Settings"
					>
						⚙️
					</button>
				</div>
			</div>

			{loading ? (
				<div className="loading">
					<div className="spinner"></div>
					<p>Loading highlights...</p>
				</div>
			) : highlights.length === 0 ? (
				<div className="empty-state">
					<div className="empty-icon">📝</div>
					<h3>No highlights yet</h3>
					<p>Select text on any webpage to save highlights</p>
				</div>
			) : (
				<div className="highlights-list">
					{highlights.map((highlight) => (
						<HighlightItem
							key={highlight.id}
							highlight={highlight}
							onDelete={handleDeleteHighlight}
							onUpdate={handleUpdateHighlight}
							apiKey={apiKey}
						/>
					))}
				</div>
			)}
		</div>
	);
};

import React, { useState } from "react";
import { HighlightWithSummary } from "../types";
import { summarizeText } from "../utils/openai";
import { ThemeToggle } from "../components/ThemeToggle";

interface FullViewPageProps {
	highlights: HighlightWithSummary[];
	onDelete: (id: string) => void;
	onUpdate: (id: string, updates: Partial<HighlightWithSummary>) => void;
	apiKey: string;
}

export const FullViewPage: React.FC<FullViewPageProps> = ({
	highlights,
	onDelete,
	onUpdate,
	apiKey,
}) => {
	const [searchTerm, setSearchTerm] = useState("");
	const [sortBy, setSortBy] = useState<"date" | "title" | "length">("date");
	const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

	// Filter highlights based on search term
	const filteredHighlights = highlights.filter(
		(highlight) =>
			highlight.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
			highlight.pageTitle.toLowerCase().includes(searchTerm.toLowerCase())
	);

	// Sort highlights
	const sortedHighlights = [...filteredHighlights].sort((a, b) => {
		switch (sortBy) {
			case "date":
				return b.timestamp - a.timestamp;
			case "title":
				return a.pageTitle.localeCompare(b.pageTitle);
			case "length":
				return b.text.length - a.text.length;
			default:
				return 0;
		}
	});

	const formatDate = (timestamp: number) => {
		const date = new Date(timestamp);
		return date.toLocaleDateString() + " " + date.toLocaleTimeString();
	};

	const truncateText = (text: string, maxLength: number = 300) => {
		if (text.length <= maxLength) return text;
		return text.substring(0, maxLength) + "...";
	};

	const handleSummarize = async (highlight: HighlightWithSummary) => {
		if (!apiKey) {
			alert("Please add your OpenAI API key in the popup settings first.");
			return;
		}

		if (highlight.summary) {
			return; // Already has summary
		}

		try {
			onUpdate(highlight.id, { isSummarizing: true });
			const summary = await summarizeText(highlight.text, apiKey);
			onUpdate(highlight.id, { summary, isSummarizing: false });
		} catch (error) {
			alert(
				error instanceof Error ? error.message : "Failed to generate summary"
			);
			onUpdate(highlight.id, { isSummarizing: false });
		}
	};

	const handleExportAll = () => {
		const dataStr = JSON.stringify(highlights, null, 2);
		const dataBlob = new Blob([dataStr], { type: "application/json" });
		const url = URL.createObjectURL(dataBlob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `highlights-${new Date().toISOString().split("T")[0]}.json`;
		link.click();
		URL.revokeObjectURL(url);
	};

	return (
		<div className="fullview-page">
			<div className="fullview-header">
				<div className="header-content">
					<div className="header-left">
						<h1>📝 Website Highlight Saver</h1>
						<div className="header-stats">
							{highlights.length} total highlights • {filteredHighlights.length}{" "}
							shown
						</div>
					</div>
					<div className="header-right">
						<ThemeToggle size="medium" />
						<button className="export-btn" onClick={handleExportAll}>
							📤 Export All
						</button>
					</div>
				</div>
			</div>

			<div className="fullview-controls">
				<div className="controls-row">
					<div className="search-section">
						<input
							type="text"
							placeholder="🔍 Search highlights..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="search-input"
						/>
					</div>

					<div className="control-group">
						<select
							value={sortBy}
							onChange={(e) =>
								setSortBy(e.target.value as "date" | "title" | "length")
							}
							className="sort-select"
						>
							<option value="date">📅 Sort by Date</option>
							<option value="title">📄 Sort by Title</option>
							<option value="length">📏 Sort by Length</option>
						</select>

						<div className="view-toggle">
							<button
								className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
								onClick={() => setViewMode("grid")}
								title="Grid view"
							>
								⊞
							</button>
							<button
								className={`view-btn ${viewMode === "list" ? "active" : ""}`}
								onClick={() => setViewMode("list")}
								title="List view"
							>
								☰
							</button>
						</div>
					</div>
				</div>
			</div>

			<div className="fullview-content">
				{filteredHighlights.length === 0 ? (
					<div className="no-results">
						<div className="no-results-icon">🔍</div>
						<h3>No highlights found</h3>
						<p>
							{searchTerm
								? `No highlights match "${searchTerm}"`
								: "No highlights saved yet. Start by selecting text on any webpage!"}
						</p>
					</div>
				) : (
					<div className={`highlights-container ${viewMode}`}>
						{sortedHighlights.map((highlight) => (
							<div key={highlight.id} className="highlight-card">
								<div className="highlight-card-header">
									<div className="highlight-meta">
										<div className="highlight-title">{highlight.pageTitle}</div>
										<div className="highlight-time">
											{formatDate(highlight.timestamp)}
										</div>
									</div>
									<div className="highlight-actions">
										<button
											className="action-btn summarize-btn"
											onClick={() => handleSummarize(highlight)}
											disabled={highlight.isSummarizing}
											title="Generate AI summary"
										>
											{highlight.isSummarizing ? "⏳" : "🤖"}
										</button>
										<button
											className="action-btn delete-btn"
											onClick={() => onDelete(highlight.id)}
											title="Delete highlight"
										>
											🗑️
										</button>
									</div>
								</div>

								<div className="highlight-card-content">
									<div className="highlight-text">
										{viewMode === "list"
											? truncateText(highlight.text, 200)
											: highlight.text}
									</div>

									{highlight.summary && (
										<div className="highlight-summary">
											<div className="summary-header">
												<span className="summary-icon">💡</span>
												<span className="summary-title">AI Summary</span>
											</div>
											<div className="summary-text">{highlight.summary}</div>
										</div>
									)}
								</div>

								<div className="highlight-card-footer">
									<a
										href={highlight.url}
										target="_blank"
										rel="noopener noreferrer"
										className="highlight-link"
									>
										🔗 View page
									</a>
									<span className="highlight-length">
										{highlight.text.length} characters
									</span>
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
};

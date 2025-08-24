import React, { useState } from "react";
import { HighlightWithSummary } from "../types";

interface FullViewProps {
	highlights: HighlightWithSummary[];
	onDelete: (id: string) => void;
	onUpdate: (id: string, updates: Partial<HighlightWithSummary>) => void;
	apiKey: string;
	onBack: () => void;
}

export const FullView: React.FC<FullViewProps> = ({
	highlights,
	onDelete,
	onUpdate,
	apiKey,
	onBack,
}) => {
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedCategory, setSelectedCategory] = useState<string>("all");
	const [sortBy, setSortBy] = useState<"date" | "title" | "length">("date");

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

	const truncateText = (text: string, maxLength: number = 200) => {
		if (text.length <= maxLength) return text;
		return text.substring(0, maxLength) + "...";
	};

	return (
		<div className="full-view-container">
			<div className="full-view-header">
				<button className="back-btn" onClick={onBack}>
					← Back to Popup
				</button>
				<h1>All Highlights</h1>
				<div className="header-stats">
					<span>{highlights.length} total highlights</span>
				</div>
			</div>

			<div className="full-view-controls">
				<div className="search-section">
					<input
						type="text"
						placeholder="Search highlights..."
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						className="search-input"
					/>
				</div>

				<div className="filter-section">
					<select
						value={sortBy}
						onChange={(e) =>
							setSortBy(e.target.value as "date" | "title" | "length")
						}
						className="sort-select"
					>
						<option value="date">Sort by Date</option>
						<option value="title">Sort by Title</option>
						<option value="length">Sort by Length</option>
					</select>
				</div>
			</div>

			<div className="full-view-content">
				{filteredHighlights.length === 0 ? (
					<div className="no-results">
						<div className="no-results-icon">🔍</div>
						<h3>No highlights found</h3>
						<p>
							{searchTerm
								? `No highlights match "${searchTerm}"`
								: "No highlights saved yet"}
						</p>
					</div>
				) : (
					<div className="highlights-grid">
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
										{truncateText(highlight.text)}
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

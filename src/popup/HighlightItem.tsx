import React, { useState } from "react";
import { HighlightWithSummary } from "../types";
import { summarizeText } from "../utils/openai";

interface HighlightItemProps {
	highlight: HighlightWithSummary;
	onDelete: (id: string) => void;
	onUpdate: (id: string, updates: Partial<HighlightWithSummary>) => void;
	apiKey: string;
}

export const HighlightItem: React.FC<HighlightItemProps> = ({
	highlight,
	onDelete,
	onUpdate,
	apiKey,
}) => {
	const [expanded, setExpanded] = useState(false);
	const [showSummary, setShowSummary] = useState(false);

	const handleSummarize = async () => {
		if (!apiKey) {
			alert("Please add your OpenAI API key in settings first.");
			return;
		}

		if (highlight.summary) {
			setShowSummary(!showSummary);
			return;
		}

		try {
			onUpdate(highlight.id, { isSummarizing: true });
			const summary = await summarizeText(highlight.text, apiKey);
			onUpdate(highlight.id, { summary, isSummarizing: false });
			setShowSummary(true);
		} catch (error) {
			alert(
				error instanceof Error ? error.message : "Failed to generate summary"
			);
			onUpdate(highlight.id, { isSummarizing: false });
		}
	};

	const formatDate = (timestamp: number) => {
		const date = new Date(timestamp);
		const now = new Date();
		const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

		if (diffInHours < 1) {
			return "Just now";
		} else if (diffInHours < 24) {
			return `${Math.floor(diffInHours)}h ago`;
		} else {
			return date.toLocaleDateString();
		}
	};

	const truncateText = (text: string, maxLength: number = 150) => {
		if (text.length <= maxLength) return text;
		return text.substring(0, maxLength) + "...";
	};

	return (
		<div className={`highlight-item ${expanded ? "expanded" : ""}`}>
			<div className="highlight-header" onClick={() => setExpanded(!expanded)}>
				<div className="highlight-meta">
					<div className="highlight-title">{highlight.pageTitle}</div>
					<div className="highlight-time">
						{formatDate(highlight.timestamp)}
					</div>
				</div>
				<div className="highlight-actions">
					<button
						className="action-btn summarize-btn"
						onClick={(e) => {
							e.stopPropagation();
							handleSummarize();
						}}
						disabled={highlight.isSummarizing}
						title="Generate AI summary"
					>
						{highlight.isSummarizing ? "⏳" : "🤖"}
					</button>
					<button
						className="action-btn delete-btn"
						onClick={(e) => {
							e.stopPropagation();
							onDelete(highlight.id);
						}}
						title="Delete highlight"
					>
						🗑️
					</button>
				</div>
			</div>

			<div className="highlight-content">
				<div className="highlight-text">
					{expanded ? highlight.text : truncateText(highlight.text)}
				</div>

				{highlight.summary && showSummary && (
					<div className="highlight-summary">
						<div className="summary-header">
							<span className="summary-icon">💡</span>
							<span className="summary-title">AI Summary</span>
						</div>
						<div className="summary-text">{highlight.summary}</div>
					</div>
				)}

				<div className="highlight-footer">
					<a
						href={highlight.url}
						target="_blank"
						rel="noopener noreferrer"
						className="highlight-link"
						onClick={(e) => e.stopPropagation()}
					>
						🔗 View page
					</a>
					{!expanded && (
						<button
							className="expand-btn"
							onClick={(e) => {
								e.stopPropagation();
								setExpanded(true);
							}}
						>
							Show more
						</button>
					)}
				</div>
			</div>
		</div>
	);
};

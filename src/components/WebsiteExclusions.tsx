import React, { useState, useEffect } from "react";
import { ExcludedWebsite, WebsiteExclusionSettings } from "../types";
import {
	getExclusionSettings,
	addExcludedWebsite,
	removeExcludedWebsite,
	updateExclusionSettings,
} from "../utils/storage";

interface WebsiteExclusionsProps {
	onBack: () => void;
}

export const WebsiteExclusions: React.FC<WebsiteExclusionsProps> = ({
	onBack,
}) => {
	const [settings, setSettings] = useState<WebsiteExclusionSettings>({
		excludedWebsites: [],
		isEnabled: true,
	});
	const [newWebsite, setNewWebsite] = useState({
		domain: "",
		pattern: "",
		description: "",
	});
	const [isAdding, setIsAdding] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		loadSettings();
	}, []);

	const loadSettings = async () => {
		const currentSettings = await getExclusionSettings();
		setSettings(currentSettings);
	};

	const handleAddWebsite = async () => {
		if (!newWebsite.domain.trim() && !newWebsite.pattern.trim()) {
			setError("Please enter either a domain or pattern");
			return;
		}

		try {
			await addExcludedWebsite({
				domain: newWebsite.domain.trim(),
				pattern: newWebsite.pattern.trim(),
				description: newWebsite.description.trim() || undefined,
			});

			setNewWebsite({ domain: "", pattern: "", description: "" });
			setError("");
			setIsAdding(false);
			await loadSettings();
		} catch (error) {
			setError("Failed to add website");
		}
	};

	const handleRemoveWebsite = async (id: string) => {
		try {
			await removeExcludedWebsite(id);
			await loadSettings();
		} catch (error) {
			setError("Failed to remove website");
		}
	};

	const handleToggleEnabled = async () => {
		try {
			await updateExclusionSettings({ isEnabled: !settings.isEnabled });
			setSettings((prev) => ({ ...prev, isEnabled: !prev.isEnabled }));
		} catch (error) {
			setError("Failed to update settings");
		}
	};

	const getDomainDisplay = (website: ExcludedWebsite) => {
		if (website.pattern) {
			return website.pattern;
		}
		return website.domain;
	};

	return (
		<div className="website-exclusions-container">
			<div className="exclusions-header">
				<button className="back-btn" onClick={onBack}>
					← Back
				</button>
				<h2>Website Exclusions</h2>
			</div>

			<div className="exclusions-content">
				<div className="exclusions-description">
					<p>
						Exclude specific websites from the highlight extension. The
						extension will not show the "Save Highlight?" popup on excluded
						websites.
					</p>
				</div>

				<div className="exclusions-toggle">
					<label className="toggle-label">
						<input
							type="checkbox"
							checked={settings.isEnabled}
							onChange={handleToggleEnabled}
						/>
						<span className="toggle-text">Enable website exclusions</span>
					</label>
				</div>

				{settings.isEnabled && (
					<>
						<div className="add-website-section">
							<button
								className="add-website-btn"
								onClick={() => setIsAdding(!isAdding)}
							>
								{isAdding ? "Cancel" : "+ Add Excluded Website"}
							</button>

							{isAdding && (
								<div className="add-website-form">
									<div className="form-group">
										<label htmlFor="domain">Domain (e.g., example.com)</label>
										<input
											id="domain"
											type="text"
											value={newWebsite.domain}
											onChange={(e) =>
												setNewWebsite((prev) => ({
													...prev,
													domain: e.target.value,
												}))
											}
											placeholder="example.com"
											className="form-input"
										/>
									</div>

									<div className="form-group">
										<label htmlFor="pattern">
											Pattern (e.g., *.example.com)
										</label>
										<input
											id="pattern"
											type="text"
											value={newWebsite.pattern}
											onChange={(e) =>
												setNewWebsite((prev) => ({
													...prev,
													pattern: e.target.value,
												}))
											}
											placeholder="*.example.com"
											className="form-input"
										/>
									</div>

									<div className="form-group">
										<label htmlFor="description">Description (optional)</label>
										<input
											id="description"
											type="text"
											value={newWebsite.description}
											onChange={(e) =>
												setNewWebsite((prev) => ({
													...prev,
													description: e.target.value,
												}))
											}
											placeholder="Why is this excluded?"
											className="form-input"
										/>
									</div>

									{error && <div className="error-message">{error}</div>}

									<div className="form-actions">
										<button
											className="save-btn primary"
											onClick={handleAddWebsite}
											disabled={
												!newWebsite.domain.trim() && !newWebsite.pattern.trim()
											}
										>
											Add Website
										</button>
									</div>
								</div>
							)}
						</div>

						<div className="excluded-websites-list">
							<h3>Excluded Websites ({settings.excludedWebsites.length})</h3>

							{settings.excludedWebsites.length === 0 ? (
								<div className="empty-state">
									<p>No websites are currently excluded.</p>
								</div>
							) : (
								<div className="excluded-websites">
									{settings.excludedWebsites.map((website) => (
										<div key={website.id} className="excluded-website-item">
											<div className="website-info">
												<div className="website-domain">
													{getDomainDisplay(website)}
												</div>
												{website.description && (
													<div className="website-description">
														{website.description}
													</div>
												)}
												<div className="website-added">
													Added {new Date(website.addedAt).toLocaleDateString()}
												</div>
											</div>
											<button
												className="remove-btn"
												onClick={() => handleRemoveWebsite(website.id)}
												title="Remove from exclusions"
											>
												🗑️
											</button>
										</div>
									))}
								</div>
							)}
						</div>
					</>
				)}

				{!settings.isEnabled && (
					<div className="disabled-state">
						<p>
							Website exclusions are currently disabled. Enable the toggle above
							to start excluding websites.
						</p>
					</div>
				)}
			</div>
		</div>
	);
};

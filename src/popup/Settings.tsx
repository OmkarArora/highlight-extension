import React, { useState } from "react";

interface SettingsProps {
	apiKey: string;
	onSave: (apiKey: string) => void;
	onBack: () => void;
	onShowExclusions: () => void;
}

export const Settings: React.FC<SettingsProps> = ({
	apiKey,
	onSave,
	onBack,
	onShowExclusions,
}) => {
	const [inputApiKey, setInputApiKey] = useState(apiKey);
	const [showKey, setShowKey] = useState(false);

	const handleSave = () => {
		if (inputApiKey.trim()) {
			onSave(inputApiKey.trim());
		}
	};

	return (
		<div className="settings-container">
			<div className="settings-header">
				<button className="back-btn" onClick={onBack}>
					← Back
				</button>
				<h2>Settings</h2>
			</div>

			<div className="settings-content">
				<div className="setting-group">
					<label htmlFor="api-key" className="setting-label">
						OpenAI API Key
					</label>
					<div className="api-key-input">
						<input
							id="api-key"
							type={showKey ? "text" : "password"}
							value={inputApiKey}
							onChange={(e) => setInputApiKey(e.target.value)}
							placeholder="sk-..."
							className="setting-input"
						/>
						<button
							className="toggle-key-btn"
							onClick={() => setShowKey(!showKey)}
							type="button"
						>
							{showKey ? "👁️" : "👁️‍🗨️"}
						</button>
					</div>
					<p className="setting-description">
						Add your OpenAI API key to enable AI-powered summaries of your
						highlights.
						<br />
						<a
							href="https://platform.openai.com/api-keys"
							target="_blank"
							rel="noopener noreferrer"
							className="help-link"
						>
							Get your API key here
						</a>
					</p>
				</div>

				<div className="setting-group">
					<label className="setting-label">Website Exclusions</label>
					<p className="setting-description">
						Manage which websites should be excluded from the highlight
						extension.
					</p>
					<button className="exclusions-btn" onClick={onShowExclusions}>
						Manage Exclusions
					</button>
				</div>

				<div className="settings-actions">
					<button
						className="save-btn primary"
						onClick={handleSave}
						disabled={!inputApiKey.trim()}
					>
						Save
					</button>
					<button className="cancel-btn" onClick={onBack}>
						Cancel
					</button>
				</div>
			</div>
		</div>
	);
};

import React, { useState, useEffect } from "react";
import { Theme, getTheme, toggleTheme } from "../utils/theme";

interface ThemeToggleProps {
	className?: string;
	size?: "small" | "medium" | "large";
	showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
	className = "",
	size = "medium",
	showLabel = false,
}) => {
	const [theme, setTheme] = useState<Theme>("light");
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		loadCurrentTheme();
	}, []);

	const loadCurrentTheme = async () => {
		const currentTheme = await getTheme();
		setTheme(currentTheme);
	};

	const handleToggle = async () => {
		setIsLoading(true);
		try {
			const newTheme = await toggleTheme();
			setTheme(newTheme);
		} catch (error) {
			console.error("Error toggling theme:", error);
		} finally {
			setIsLoading(false);
		}
	};

	const getIcon = () => {
		if (isLoading) return "⏳";
		return theme === "light" ? "🌙" : "☀️";
	};

	const getLabel = () => {
		if (isLoading) return "Loading...";
		return theme === "light" ? "Dark Mode" : "Light Mode";
	};

	const sizeClasses = {
		small: "w-8 h-8 text-sm",
		medium: "w-10 h-10 text-base",
		large: "w-12 h-12 text-lg",
	};

	return (
		<div className={`theme-toggle ${className}`}>
			<button
				onClick={handleToggle}
				disabled={isLoading}
				className={`theme-toggle-btn ${sizeClasses[size]} ${
					isLoading ? "loading" : ""
				}`}
				title={getLabel()}
				aria-label={getLabel()}
			>
				<span className="theme-icon">{getIcon()}</span>
			</button>
			{showLabel && <span className="theme-label">{getLabel()}</span>}
		</div>
	);
};

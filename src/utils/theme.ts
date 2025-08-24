export type Theme = "light" | "dark";

export interface ThemeColors {
	// Background colors
	"--bg-primary": string;
	"--bg-secondary": string;
	"--bg-tertiary": string;
	"--bg-overlay": string;

	// Text colors
	"--text-primary": string;
	"--text-secondary": string;
	"--text-muted": string;
	"--text-inverse": string;

	// Border colors
	"--border-primary": string;
	"--border-secondary": string;
	"--border-focus": string;

	// Accent colors
	"--accent-primary": string;
	"--accent-secondary": string;
	"--accent-success": string;
	"--accent-warning": string;
	"--accent-error": string;

	// Shadow colors
	"--shadow-light": string;
	"--shadow-medium": string;
	"--shadow-heavy": string;

	// Gradient colors
	"--gradient-start": string;
	"--gradient-end": string;

	// Additional shadcn-style colors
	"--card": string;
	"--card-foreground": string;
	"--popover": string;
	"--popover-foreground": string;
	"--primary": string;
	"--primary-foreground": string;
	"--secondary": string;
	"--secondary-foreground": string;
	"--muted": string;
	"--muted-foreground": string;
	"--accent": string;
	"--accent-foreground": string;
	"--destructive": string;
	"--input": string;
	"--ring": string;
}

export const lightTheme: ThemeColors = {
	// Background colors
	"--bg-primary": "oklch(1 0 0)", // --background
	"--bg-secondary": "oklch(0.985 0 0)", // --sidebar
	"--bg-tertiary": "oklch(0.97 0 0)", // --secondary
	"--bg-overlay": "rgba(0, 0, 0, 0.1)",

	// Text colors
	"--text-primary": "oklch(0.145 0 0)", // --foreground
	"--text-secondary": "oklch(0.205 0 0)", // --primary
	"--text-muted": "oklch(0.556 0 0)", // --muted-foreground
	"--text-inverse": "oklch(0.985 0 0)", // --primary-foreground

	// Border colors
	"--border-primary": "oklch(0.922 0 0)", // --border
	"--border-secondary": "oklch(0.97 0 0)", // --secondary
	"--border-focus": "oklch(0.708 0 0)", // --ring

	// Accent colors
	"--accent-primary": "oklch(0.205 0 0)", // --primary
	"--accent-secondary": "oklch(0.97 0 0)", // --secondary
	"--accent-success": "oklch(0.646 0.222 41.116)", // --chart-1
	"--accent-warning": "oklch(0.828 0.189 84.429)", // --chart-4
	"--accent-error": "oklch(0.577 0.245 27.325)", // --destructive

	// Shadow colors
	"--shadow-light": "rgba(0, 0, 0, 0.05)",
	"--shadow-medium": "rgba(0, 0, 0, 0.1)",
	"--shadow-heavy": "rgba(0, 0, 0, 0.15)",

	// Gradient colors
	"--gradient-start": "oklch(0.205 0 0)", // --primary
	"--gradient-end": "oklch(0.556 0 0)", // --muted-foreground

	// Additional shadcn-style colors
	"--card": "oklch(1 0 0)", // --card
	"--card-foreground": "oklch(0.145 0 0)", // --card-foreground
	"--popover": "oklch(1 0 0)", // --popover
	"--popover-foreground": "oklch(0.145 0 0)", // --popover-foreground
	"--primary": "oklch(0.205 0 0)", // --primary
	"--primary-foreground": "oklch(0.985 0 0)", // --primary-foreground
	"--secondary": "oklch(0.97 0 0)", // --secondary
	"--secondary-foreground": "oklch(0.205 0 0)", // --secondary-foreground
	"--muted": "oklch(0.97 0 0)", // --muted
	"--muted-foreground": "oklch(0.556 0 0)", // --muted-foreground
	"--accent": "oklch(0.97 0 0)", // --accent
	"--accent-foreground": "oklch(0.205 0 0)", // --accent-foreground
	"--destructive": "oklch(0.577 0.245 27.325)", // --destructive
	"--input": "oklch(0.922 0 0)", // --input
	"--ring": "oklch(0.708 0 0)", // --ring
};

export const darkTheme: ThemeColors = {
	// Background colors
	"--bg-primary": "oklch(0.145 0 0)", // --background
	"--bg-secondary": "oklch(0.205 0 0)", // --sidebar
	"--bg-tertiary": "oklch(0.269 0 0)", // --secondary
	"--bg-overlay": "rgba(255, 255, 255, 0.1)",

	// Text colors
	"--text-primary": "oklch(0.985 0 0)", // --foreground
	"--text-secondary": "oklch(0.922 0 0)", // --primary
	"--text-muted": "oklch(0.708 0 0)", // --muted-foreground
	"--text-inverse": "oklch(0.205 0 0)", // --primary-foreground

	// Border colors
	"--border-primary": "oklch(1 0 0 / 10%)", // --border
	"--border-secondary": "oklch(0.269 0 0)", // --secondary
	"--border-focus": "oklch(0.556 0 0)", // --ring

	// Accent colors
	"--accent-primary": "oklch(0.922 0 0)", // --primary
	"--accent-secondary": "oklch(0.269 0 0)", // --secondary
	"--accent-success": "oklch(0.488 0.243 264.376)", // --chart-1
	"--accent-warning": "oklch(0.627 0.265 303.9)", // --chart-4
	"--accent-error": "oklch(0.704 0.191 22.216)", // --destructive

	// Shadow colors
	"--shadow-light": "rgba(0, 0, 0, 0.2)",
	"--shadow-medium": "rgba(0, 0, 0, 0.3)",
	"--shadow-heavy": "rgba(0, 0, 0, 0.4)",

	// Gradient colors
	"--gradient-start": "oklch(0.922 0 0)", // --primary
	"--gradient-end": "oklch(0.708 0 0)", // --muted-foreground

	// Additional shadcn-style colors
	"--card": "oklch(0.205 0 0)", // --card
	"--card-foreground": "oklch(0.985 0 0)", // --card-foreground
	"--popover": "oklch(0.205 0 0)", // --popover
	"--popover-foreground": "oklch(0.985 0 0)", // --popover-foreground
	"--primary": "oklch(0.922 0 0)", // --primary
	"--primary-foreground": "oklch(0.205 0 0)", // --primary-foreground
	"--secondary": "oklch(0.269 0 0)", // --secondary
	"--secondary-foreground": "oklch(0.985 0 0)", // --secondary-foreground
	"--muted": "oklch(0.269 0 0)", // --muted
	"--muted-foreground": "oklch(0.708 0 0)", // --muted-foreground
	"--accent": "oklch(0.269 0 0)", // --accent
	"--accent-foreground": "oklch(0.985 0 0)", // --accent-foreground
	"--destructive": "oklch(0.704 0.191 22.216)", // --destructive
	"--input": "oklch(1 0 0 / 15%)", // --input
	"--ring": "oklch(0.556 0 0)", // --ring
};

export const getTheme = async (): Promise<Theme> => {
	try {
		const result = await chrome.storage.local.get(["theme"]);
		return (result.theme as Theme) || "light";
	} catch (error) {
		console.error("Error getting theme:", error);
		return "light";
	}
};

export const setTheme = async (theme: Theme): Promise<void> => {
	try {
		await chrome.storage.local.set({ theme });
	} catch (error) {
		console.error("Error setting theme:", error);
	}
};

export const applyTheme = (theme: Theme): void => {
	const colors = theme === "dark" ? darkTheme : lightTheme;
	const root = document.documentElement;

	// Apply CSS variables
	Object.entries(colors).forEach(([property, value]) => {
		root.style.setProperty(property, value);
	});

	// Add theme class for additional styling
	root.classList.remove("theme-light", "theme-dark");
	root.classList.add(`theme-${theme}`);

	// Update meta theme-color for mobile browsers
	const metaThemeColor = document.querySelector('meta[name="theme-color"]');
	if (metaThemeColor) {
		metaThemeColor.setAttribute("content", colors["--bg-primary"]);
	}
};

export const toggleTheme = async (): Promise<Theme> => {
	const currentTheme = await getTheme();
	const newTheme: Theme = currentTheme === "light" ? "dark" : "light";

	await setTheme(newTheme);
	applyTheme(newTheme);

	return newTheme;
};

export const initializeTheme = async (): Promise<void> => {
	const theme = await getTheme();
	applyTheme(theme);
};

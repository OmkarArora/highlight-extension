import { Highlight } from "../types";
import { saveHighlight, isWebsiteExcluded } from "../utils/storage";

class HighlightManager {
	private popup: HTMLDivElement | null = null;
	private selectedText = "";
	private debounceTimer: number | null = null;
	private isCancelled: boolean = false;
	private isExcluded: boolean = false;
	private isInitialized: boolean = false;

	constructor() {
		// Start initialization immediately
		this.init();
	}

	private async init(): Promise<void> {
		try {
			// Check if current website is excluded
			await this.checkWebsiteExclusion();

			// Only add event listeners if website is not excluded
			if (!this.isExcluded) {
				this.addEventListeners();
			}

			this.isInitialized = true;

			// Log for debugging
			console.log(
				`Highlight Saver: Website ${
					this.isExcluded ? "EXCLUDED" : "ENABLED"
				} - ${window.location.hostname}`
			);
		} catch (error) {
			console.error("Error initializing HighlightManager:", error);
			// Fallback: add event listeners if initialization fails
			this.addEventListeners();
			this.isInitialized = true;
		}
	}

	private addEventListeners(): void {
		// Use mouseup for immediate text selection detection
		document.addEventListener("mouseup", this.handleTextSelection.bind(this));
		// Use selectionchange for more reliable text selection detection
		document.addEventListener(
			"selectionchange",
			this.handleSelectionChange.bind(this)
		);
		// Keep keyup for keyboard-based selections
		document.addEventListener("keyup", this.handleTextSelection.bind(this));
		document.addEventListener("scroll", this.hidePopup.bind(this));
		document.addEventListener("click", this.handleClickOutside.bind(this));
	}

	private async checkWebsiteExclusion(): Promise<void> {
		try {
			this.isExcluded = await isWebsiteExcluded(window.location.href);
			console.log(
				`Exclusion check result for ${window.location.hostname}:`,
				this.isExcluded
			);
		} catch (error) {
			console.error("Error checking website exclusion:", error);
			this.isExcluded = false;
		}
	}

	private handleTextSelection(event: Event): void {
		// Clear any pending debounce timer for immediate mouse response
		if (this.debounceTimer) {
			clearTimeout(this.debounceTimer);
			this.debounceTimer = null;
		}

		// Add a small delay to ensure text selection is complete
		setTimeout(() => {
			this.checkAndShowPopup();
		}, 10);
	}

	private handleSelectionChange(): void {
		// Clear any existing debounce timer
		if (this.debounceTimer) {
			clearTimeout(this.debounceTimer);
		}

		// Set a new debounce timer - only show popup after selection is stable
		this.debounceTimer = window.setTimeout(() => {
			this.checkAndShowPopup();
			this.debounceTimer = null;
		}, 300); // 300ms delay for smooth selection experience
	}

	private checkAndShowPopup(): void {
		// Don't show popup if user just cancelled
		if (this.isCancelled) {
			return;
		}

		// Double-check if website is excluded (safety check)
		if (this.isExcluded) {
			return;
		}

		const selection = window.getSelection();
		if (!selection || selection.toString().trim().length === 0) {
			this.hidePopup();
			return;
		}

		this.selectedText = selection.toString().trim();

		if (this.selectedText.length < 3) {
			this.hidePopup();
			return;
		}

		const range = selection.getRangeAt(0);
		const rect = range.getBoundingClientRect();

		// Only show popup if we have a valid selection with dimensions
		if (
			rect.width > 0 &&
			rect.height > 0 &&
			this.selectedText.trim().length > 0
		) {
			this.showPopup(rect);
		}
	}

	private showPopup(rect: DOMRect): void {
		this.hidePopup();

		this.popup = document.createElement("div");
		this.popup.className = "highlight-saver-popup";
		this.popup.innerHTML = `
      <div class="popup-content">
        <div class="popup-text">Save Highlight?</div>
        <div class="popup-actions">
          <button class="save-btn">Save</button>
          <button class="cancel-btn">Cancel</button>
        </div>
      </div>
    `;

		// Position the popup near the selection
		const popupRect = this.popup.getBoundingClientRect();
		const top = Math.max(0, rect.bottom + window.scrollY + 10);
		const left = Math.max(0, rect.left + window.scrollX);

		this.popup.style.position = "absolute";
		this.popup.style.top = `${top}px`;
		this.popup.style.left = `${left}px`;
		this.popup.style.zIndex = "10000";

		document.body.appendChild(this.popup);

		// Add event listeners
		this.popup
			.querySelector(".save-btn")
			?.addEventListener("click", this.saveHighlight.bind(this));
		this.popup
			.querySelector(".cancel-btn")
			?.addEventListener("click", this.hidePopupAndCancel.bind(this));
	}

	private hidePopup(): void {
		// Clear any pending debounce timer when hiding popup
		if (this.debounceTimer) {
			clearTimeout(this.debounceTimer);
			this.debounceTimer = null;
		}

		if (this.popup) {
			this.popup.remove();
			this.popup = null;
		}
	}

	private hidePopupAndCancel(): void {
		this.isCancelled = true;
		this.hidePopup();

		// Reset cancelled flag after a delay to allow for new selections
		setTimeout(() => {
			this.isCancelled = false;
		}, 1000); // 1 second delay before allowing new popups
	}

	private handleClickOutside(event: Event): void {
		if (this.popup && !this.popup.contains(event.target as Node)) {
			this.hidePopup();
		}
	}

	private async saveHighlight(): Promise<void> {
		if (!this.selectedText) return;

		const highlight: Highlight = {
			id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
			text: this.selectedText,
			url: window.location.href,
			title: window.location.pathname,
			timestamp: Date.now(),
			pageTitle: document.title,
		};

		try {
			await saveHighlight(highlight);
			this.showSuccessMessage();
			this.hidePopup();

			// Clear the selection
			window.getSelection()?.removeAllRanges();
		} catch (error) {
			console.error("Error saving highlight:", error);
			this.showErrorMessage();
		}
	}

	private showSuccessMessage(): void {
		const message = document.createElement("div");
		message.className = "highlight-saver-message success";
		message.textContent = "Highlight saved!";
		message.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #4CAF50;
      color: white;
      padding: 12px 20px;
      border-radius: 6px;
      z-index: 10001;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;

		document.body.appendChild(message);
		setTimeout(() => message.remove(), 3000);
	}

	private showErrorMessage(): void {
		const message = document.createElement("div");
		message.className = "highlight-saver-message error";
		message.textContent = "Failed to save highlight";
		message.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #f44336;
      color: white;
      padding: 12px 20px;
      border-radius: 6px;
      z-index: 10001;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;

		document.body.appendChild(message);
		setTimeout(() => message.remove(), 3000);
	}
}

// Initialize the highlight manager
new HighlightManager();

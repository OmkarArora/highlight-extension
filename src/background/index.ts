// Background service worker for Website Highlight Saver
// This script runs in the background and handles extension lifecycle events

chrome.runtime.onInstalled.addListener(() => {
	console.log("Website Highlight Saver extension installed");
});

// Handle extension icon click (optional - can be used for future features)
chrome.action.onClicked.addListener((tab) => {
	// This will only trigger if no popup is defined in manifest
	// Since we have a popup, this won't be called
	console.log("Extension icon clicked on tab:", tab.id);
});

// Listen for messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
	if (request.type === "GET_TAB_INFO") {
		// Get current tab information
		chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
			if (tabs[0]) {
				sendResponse({
					url: tabs[0].url,
					title: tabs[0].title,
					id: tabs[0].id,
				});
			}
		});
		return true; // Keep message channel open for async response
	}
});

// Note: chrome.commands functionality removed to avoid compatibility issues
// Can be added back later if keyboard shortcuts are needed

// Debug script for website exclusions
// Run this in the Chrome DevTools console on any page

console.log("=== Website Exclusion Debug Script ===");

// Function to check current exclusion status
async function debugExclusions() {
	try {
		console.log("Current page info:");
		console.log("URL:", window.location.href);
		console.log("Hostname:", window.location.hostname);
		console.log("Domain:", window.location.hostname.replace(/^www\./, ""));

		// Check if we can access Chrome storage
		if (
			typeof chrome !== "undefined" &&
			chrome.storage &&
			chrome.storage.local
		) {
			console.log("Chrome storage available ✅");

			// Try to get exclusion settings
			const result = await chrome.storage.local.get([
				"website_exclusion_settings",
			]);
			console.log("Raw storage result:", result);

			const settings = result.website_exclusion_settings || {
				excludedWebsites: [],
				isEnabled: true,
			};
			console.log("Parsed exclusion settings:", settings);

			if (settings.isEnabled) {
				console.log("Exclusions are ENABLED");
				console.log(
					"Number of excluded websites:",
					settings.excludedWebsites.length
				);

				if (settings.excludedWebsites.length > 0) {
					console.log("Excluded websites:");
					settings.excludedWebsites.forEach((site, index) => {
						console.log(
							`  ${index + 1}. Domain: "${site.domain}", Pattern: "${
								site.pattern
							}", Description: "${site.description}"`
						);
					});
				}

				// Check if current domain matches any exclusions
				const currentDomain = window.location.hostname.toLowerCase();
				console.log("Checking current domain:", currentDomain);

				const isExcluded = settings.excludedWebsites.some((website) => {
					// Check exact domain match
					if (website.domain.toLowerCase() === currentDomain) {
						console.log(
							`  ✅ Exact match found: "${website.domain}" === "${currentDomain}"`
						);
						return true;
					}

					// Check pattern match
					if (website.pattern && website.pattern.includes("*")) {
						const pattern = website.pattern.toLowerCase().replace(/\*/g, ".*");
						const regex = new RegExp(`^${pattern}$`);
						const matches = regex.test(currentDomain);
						console.log(
							`  Pattern check: "${website.pattern}" (${pattern}) matches "${currentDomain}": ${matches}`
						);
						return matches;
					}

					return false;
				});

				console.log(
					`Final result: Current page is ${
						isExcluded ? "EXCLUDED" : "NOT EXCLUDED"
					}`
				);
			} else {
				console.log("Exclusions are DISABLED");
			}
		} else {
			console.log("❌ Chrome storage not available");
			console.log("This script must be run in a Chrome extension context");
		}
	} catch (error) {
		console.error("Error debugging exclusions:", error);
	}
}

// Function to manually test exclusion logic
function testExclusionLogic(domain, excludedWebsites) {
	console.log(`\n=== Testing Exclusion Logic for "${domain}" ===`);

	excludedWebsites.forEach((website, index) => {
		console.log(`\nWebsite ${index + 1}:`);
		console.log(`  Domain: "${website.domain}"`);
		console.log(`  Pattern: "${website.pattern}"`);

		// Test exact match
		if (website.domain.toLowerCase() === domain.toLowerCase()) {
			console.log(`  ✅ Exact match: "${website.domain}" === "${domain}"`);
		} else {
			console.log(`  ❌ No exact match: "${website.domain}" !== "${domain}"`);
		}

		// Test pattern match
		if (website.pattern && website.pattern.includes("*")) {
			const pattern = website.pattern.toLowerCase().replace(/\*/g, ".*");
			const regex = new RegExp(`^${pattern}$`);
			const matches = regex.test(domain.toLowerCase());
			console.log(
				`  Pattern "${website.pattern}" (${pattern}) matches "${domain}": ${
					matches ? "✅" : "❌"
				}`
			);
		}
	});
}

// Run the debug function
debugExclusions();

// Instructions
console.log("\n=== Debug Instructions ===");
console.log("1. Check the console output above for exclusion status");
console.log('2. If you see "EXCLUDED", the popup should NOT appear');
console.log('3. If you see "NOT EXCLUDED", the popup SHOULD appear');
console.log("4. Look for any error messages or unexpected values");
console.log("5. Verify the excluded websites list matches what you expect");
console.log("6. Check if the domain matching logic is working correctly");

// Export functions for manual testing
window.debugExclusions = debugExclusions;
window.testExclusionLogic = testExclusionLogic;

# Website Highlight Saver Chrome Extension

A beautiful, minimal Chrome extension that allows users to highlight text on any webpage and save highlights locally with optional AI-powered summaries.

## Features

- **Text Selection**: Select any text on any webpage to save as a highlight
- **Smart Popup**: Beautiful "Save Highlight?" popup appears near your selection
- **Local Storage**: All highlights are saved locally in your browser
- **Beautiful UI**: Clean, modern popup interface to manage your highlights
- **AI Summaries**: Optional OpenAI integration for intelligent text summaries
- **Easy Management**: View, expand, and delete highlights with a clean interface
- **Page Links**: Direct links back to the original pages where highlights were made
- **Website Exclusions**: Exclude specific websites from the highlight extension
- **Full Page View**: Open a dedicated page for better highlight management
- **Theme Support**: Light and dark mode themes for better user experience

## Installation

### Development Setup

1. **Clone or download** this repository
2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Build the extension**:

   ```bash
   npm run build
   ```

4. **Load in Chrome**:
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `dist` folder from this project

### Production Installation

1. Download the built extension from the `dist` folder
2. Follow the same Chrome loading steps as above

## Usage

### Saving Highlights

1. **Navigate** to any webpage
2. **Select text** by clicking and dragging over the text you want to save
3. **Click "Save"** in the popup that appears
4. **View your highlights** by clicking the extension icon in your Chrome toolbar

### Managing Highlights

- **View all highlights** in the extension popup
- **Expand highlights** by clicking on them to see full text
- **Delete highlights** using the trash icon
- **Generate AI summaries** using the robot icon (requires OpenAI API key)
- **Open full view** using the magnifying glass icon for better management

### Website Exclusions

The extension allows you to exclude specific websites from the highlight functionality:

1. **Open settings** by clicking the gear icon in the extension popup
2. **Click "Manage Exclusions"** to open the website exclusions panel
3. **Add websites** by domain (e.g., "example.com") or pattern (e.g., "\*.example.com")
4. **Optional descriptions** to note why a website is excluded
5. **Enable/disable** the entire exclusion system

**Exclusion Examples:**

- `google.com` - Excludes only Google search
- `*.google.com` - Excludes all Google services and subdomains
- `facebook.com` - Excludes Facebook
- `*.corp.com` - Excludes all corporate subdomains

### OpenAI Integration (Optional)

1. **Get an API key** from [OpenAI Platform](https://platform.openai.com/api-keys)
2. **Click the settings gear** in the extension popup
3. **Enter your API key** and save
4. **Use the robot icon** on any highlight to generate an AI summary

### Themes

The extension supports both light and dark themes:

- **Theme toggle** is available in the popup header
- **Automatic persistence** of your theme preference
- **Consistent theming** across popup, content script, and full page view

## Development

### Project Structure

```
src/
├── background/          # Service worker
├── content/            # Content script for webpage interaction
├── popup/              # Extension popup UI
├── fullview/           # Full page view for highlights
├── components/         # Reusable React components
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

### Available Scripts

- `npm run build` - Build the extension for production
- `npm run dev` - Build and watch for development
- `npm run type-check` - Check TypeScript types

### Building

The extension uses Webpack to bundle TypeScript and React components. The build process:

1. Compiles TypeScript to JavaScript
2. Bundles React components
3. Processes CSS
4. Outputs to the `dist` folder

### Customization

- **Styling**: Modify `src/popup/popup.css` and `src/content/content.css`
- **Functionality**: Edit the React components in `src/popup/` and `src/fullview/`
- **Content Script**: Modify `src/content/index.ts` for webpage interaction
- **Background**: Update `src/background/index.ts` for background tasks
- **Themes**: Customize colors in `src/utils/theme.ts`

## Demo

- **Basic Demo**: Open `demo.html` to test the highlighting functionality
- **Exclusions Demo**: Open `demo-exclusions.html` to learn about website exclusions

## Technical Details

- **Manifest V3**: Uses the latest Chrome extension manifest
- **TypeScript**: Full type safety and modern JavaScript features
- **React**: Modern UI components with hooks
- **Chrome Storage API**: Local storage for highlights
- **Content Scripts**: Runs on all webpages for text selection
- **Service Worker**: Background processing and extension lifecycle

## Browser Compatibility

- Chrome 88+ (Manifest V3 support)
- Edge 88+ (Chromium-based)
- Other Chromium-based browsers

## Security

- **Local Storage**: All data is stored locally in your browser
- **No Tracking**: No data is sent to external servers (except OpenAI API calls)
- **Minimal Permissions**: Only requests necessary permissions for functionality
- **Content Script Isolation**: Runs in isolated context on webpages

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues or questions:

1. Check the README and code comments
2. Review Chrome extension documentation
3. Open an issue in the repository

---

**Note**: This extension requires manual installation in developer mode. For distribution on the Chrome Web Store, additional steps and review processes apply.

#!/bin/bash

echo "🚀 Building Website Highlight Saver Chrome Extension..."

# Clean and build
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "📁 Extension files are ready in the 'dist' folder"
    echo ""
    echo "📋 To install in Chrome:"
    echo "1. Open Chrome and go to chrome://extensions/"
    echo "2. Enable 'Developer mode' (toggle in top right)"
    echo "3. Click 'Load unpacked'"
    echo "4. Select the 'dist' folder from this project"
    echo ""
    echo "🎯 Test the extension by opening demo.html in your browser"
else
    echo "❌ Build failed! Please check the error messages above."
    exit 1
fi

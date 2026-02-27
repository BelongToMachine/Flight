# AI Flight Search Tracker

🔗 **[Live Demo](https://flight-delta-liart.vercel.app)**

A React-based web application designed to help users specify, record, and compare flight search results leveraging an AI assistant (like ChatGPT, Claude, etc.).

## 🚀 Features

- **Dashboard**: Get an overview of all your recorded flight search runs in one place. Export and import runs as JSON to back them up or share.
- **Record New Form**: Step-by-step workflow to get the best from your AI flight planner.
  1. **Search Setup**: Set your starting city, destinations, travel dates, passenger counts, budget, and specific preferences (like airlines or class).
  2. **Prompt Generation**: The app generates a highly structured prompt to paste directly into your favorite AI assistant.
  3. **Import Results**: A form to log the AI's findings, automatically saving the run with a unique ID and timestamp.
- **Comparison Grid**: Compare all your flight searches side-by-side to easily identify the best overall option.
- **Detailed View**: Take a closer look at a specific run to investigate flight options and potential pitfalls.
- **Persistent Storage**: All runs are safely stored in your browser's `localStorage` so you don't lose data.

## 🛠 Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Vanilla CSS (Glassmorphism & modern UI patterns)
- **Deployment**: Ready for any static hosting (Vercel, Netlify, GitHub Pages)

## 📦 Getting Started

### Prerequisites

Ensure you have Node.js and npm installed.

### Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and go to `http://localhost:5173/` (or the port specified by Vite).

## 💡 How to Use

1. Go to the **Record New** tab.
2. Fill your travel requirements in the setup form.
3. Automatically generate an AI prompt and copy it.
4. Paste the prompt into an AI assistant (e.g., ChatGPT or Claude).
5. Let the AI generate flight details.
6. Enter the best options back into the **Import Results** form.
7. Use the **Comparison** tab to make your final decision!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

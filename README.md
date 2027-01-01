# DevRel Copilot

DevRel Copilot is an AI-powered command center designed specifically for Developer Relations professionals. It streamlines the creation of content strategies, event plans, and technical demo concepts using the power of Google's Gemini 3.1 Pro model.

### Screenshots

<img width="1840" height="1213" alt="Screenshot at Mar 18 22-45-38" src="https://github.com/user-attachments/assets/11231aa0-77d8-4e8c-8d41-a1c393099406" />
<img width="1840" height="1210" alt="Screenshot at Mar 18 22-45-45" src="https://github.com/user-attachments/assets/1e22790b-60d7-4788-b567-f1fe42086861" />
<img width="1842" height="1265" alt="Screenshot at Mar 18 22-45-54" src="https://github.com/user-attachments/assets/13d9c072-1a2e-440e-9e9e-2b08c10bc9c8" />
<img width="1833" height="1210" alt="Screenshot at Mar 18 22-46-54" src="https://github.com/user-attachments/assets/2b90f710-c99f-43e8-8d1a-21f3aaf406fb" />
<img width="1830" height="1211" alt="Screenshot at Mar 18 22-47-03" src="https://github.com/user-attachments/assets/bc7eec49-ad23-492f-b428-e2b011adcf14" />
<img width="1840" height="1206" alt="Screenshot at Mar 18 22-47-15" src="https://github.com/user-attachments/assets/0fbe981e-750d-41f5-be36-337921572a8a" />
<img width="1828" height="1214" alt="Screenshot at Mar 18 22-48-23" src="https://github.com/user-attachments/assets/074b3812-7d63-4cab-b824-61cd2dfe525f" />
<img width="1831" height="1212" alt="Screenshot at Mar 18 22-48-31" src="https://github.com/user-attachments/assets/31434188-9cbb-4669-95dd-4c3c8bbef66e" />
<img width="1840" height="1208" alt="Screenshot at Mar 18 22-48-42" src="https://github.com/user-attachments/assets/6af466e8-4b62-4d8b-abfc-9406b89f4151" />

## Features

- **Content Engine**: Generate comprehensive content plans, Twitter threads, LinkedIn posts, blog outlines, and YouTube scripts.
- **Event Planner**: Strategize your next developer event with detailed ideas, talk outlines, and engagement plans (before, during, and after).
- **Demo Generator**: Brainstorm demo concepts, complete with tech stacks, architecture descriptions, user flows, and build prompts.
- **Multi-Provider Support**: Use Google Gemini, OpenAI, OpenRouter, or Ollama (local).
- **Custom API Keys**: Use your own API keys for any provider, with a fallback to the system Gemini key.
- **Smart Regeneration**: Regenerate specific sections of any strategy without losing the rest of your progress.

## Tech Stack

- **Frontend**: [React 19](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **AI Model**: Support for Google Gemini, OpenAI, OpenRouter, and Ollama.
- **Components**: Custom ShadCN-inspired UI components

## Architecture

```mermaid
graph TD
    User[User Interface] -->|Inputs| App[React App State]
    App -->|Module & Context| GeminiLib[Gemini Library]
    GeminiLib -->|Prompt + Schema| GeminiAPI[Google Gemini API]
    GeminiAPI -->|Structured JSON| GeminiLib
    GeminiLib -->|Parsed Data| App
    App -->|Render| OutputPanel[Output Panel]
    OutputPanel -->|Regenerate Section| GeminiLib
```

The application follows a clean, modular architecture:
- **`src/lib/gemini.ts`**: Handles all AI interactions, prompt engineering, and structured output schema definitions.
- **`src/components/`**: Modular UI components for sidebar, input forms, and dynamic output displays.
- **`src/App.tsx`**: Central state management for inputs, results, and UI transitions.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- A Google Gemini API Key (Get one at [Google AI Studio](https://aistudio.google.com/))

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/harishkotra/devrel-copilot.git
   cd devrel-copilot
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Contributing

We welcome contributions! To contribute:

1. **Fork** the repository.
2. **Create a branch** for your feature: `git checkout -b feature/amazing-feature`.
3. **Commit** your changes: `git commit -m 'Add some amazing feature'`.
4. **Push** to the branch: `git push origin feature/amazing-feature`.
5. **Open a Pull Request**.

### Ideas for New Features

- **Multi-model support**: Allow users to choose between different Gemini models (Flash vs. Pro).
- **History/Persistence**: Save generated strategies to local storage or a database.
- **Direct Publishing**: Integrate with Twitter/LinkedIn APIs to post content directly.
- **Custom Modules**: Allow users to define their own output schemas for specialized tasks.
- **Collaboration**: Real-time multi-user editing for DevRel teams.

## License

MITNC-1.1: MIT-style terms plus a No Capture clause.

Use, copy, modify, merge, publish, distribute and sell this freely, commercial use included.

It is not OSI open source. A lab that trains on public knowledge and then restricts public
research, or VIP-gates frontier models to a hand-picked few, is excluded from the license
until that conduct has been cured publicly for 30 consecutive days.

See [LICENSE](LICENSE) for the full text.

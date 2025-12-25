# Contributing to Marjahan's Heritage Vault

Thank you for helping us preserve Dhaka's jewelry heritage through code. This project is optimized for the **Antigravity IDE** and leverages **Google Gemini AI** for its core intelligence.

## 🤖 AI Guidelines
If you are an AI agent assisting in development:
1.  **Purity First**: Adhere to the `22K Gold` standard of code quality—clean, commented, and performance-optimized.
2.  **Anti-gravity Design**: Ensure all UI components follow the "Zero-G" philosophy—floating animations, glassmorphism, and responsive interactions.
3.  **Heritage Persona**: When updating the chatbot instructions in `geminiService.ts`, always maintain the "Hospitable Dhaka Heritage" tone.
4.  **Local Context**: Assume the environment uses ES6 modules and imports via `esm.sh` as configured in `index.html`.

## 🧑‍💻 Human Guidelines
1.  **Feature Requests**: Check the `PROJECT_BOARD.md` before starting new features to avoid duplication.
2.  **Model Usage**: 
    - Use `gemini-3-flash-preview` for real-time text/search tasks.
    - Use `gemini-3-pro-preview` for dashbaords and complex logic.
    - Use `gemini-2.5-flash-image` for visual generations.
3.  **State Management**: Use the `CartContext` for all global commerce states. Do not introduce Redux unless the scope expands significantly.

## 🛠 Setup & Testing
- Use a local server that supports ES6 modules.
- Ensure your `process.env.API_KEY` is injected for AI features to function.
- Test responsive layouts specifically for mobile users in Bangladesh.

## 📜 Documentation
Always update `DEVELOPMENT_MAP.md` when introducing new services or modifying the data flow.

# Contributing to Marjahan's Heritage Vault

Thank you for helping us preserve Dhaka's jewelry heritage through code. This project is optimized for the **Antigravity IDE** and leverages **Google Gemini AI** for its core intelligence. We're committed to achieving 10/10 across all domains—see README.md for the roadmap.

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
4.  **Code Standards**: Follow ESLint/Prettier rules. Use JSDoc for documentation. Keep files <100 lines.
5.  **Testing**: Write tests for all new features. Aim for >80% coverage. Run `npm test` before commits.
6.  **Security**: Never expose secrets. Validate all inputs. Use HTTPS in production.
7.  **Performance**: Optimize images, lazy load components. Monitor Lighthouse scores.
8.  **Accessibility**: Ensure WCAG AA compliance. Add alt texts, ARIA labels.
9.  **Commits**: Use conventional commits (e.g., "feat: add lazy loading"). Keep PRs small.

## 🛠 Setup & Development
- **Prerequisites**: Node.js 18+, npm.
- **Install**: `npm install`.
- **Dev Server**: `npm run dev`.
- **Build**: `npm run build`.
- **Lint**: `npm run lint` (add to package.json).
- **Test**: `npm test`.
- Ensure `process.env.GEMINI_API_KEY` is set for AI features.
- Test responsive layouts on mobile (Bangladesh focus).

## 📜 Documentation & Tracking
- Update `DEVELOPMENT_MAP.md` for technical changes.
- Track tasks in `PROJECT_BOARD.md`.
- Use GitHub Issues for bugs/features.
- PRs require review and passing CI.

## 🚀 Roadmap Alignment
Contribute to tasks in the roadmap to hit 10/10. High-priority: Security, Testing, Performance. See README.md for details.

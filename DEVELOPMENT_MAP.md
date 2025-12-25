# Technical Development Map

## 🧠 AI Agent Protocols
The application utilizes three distinct AI personas:

1. **Heritage Concierge (Chatbot)**:
   - **Model**: `gemini-3-flash-preview`
   - **Protocol**: `chatWithAssistant` service.
   - **Capabilities**: Google Search grounding, product recommendation extraction.

2. **Bespoke Artisan (Studio)**:
   - **Model**: `gemini-2.5-flash-image`
   - **Protocol**: `generateBespokeDesign` service.
   - **Capabilities**: Translates vision into 22K gold visual archetypes.

3. **Anti-gravity Agent Manager (Internal)**:
   - **Model**: `gemini-3-pro-preview`
   - **Protocol**: `getAgentInsights` service.
   - **Input**: `StoreMetrics` interface.
   - **Output**: `AgentInsights` JSON structure.

## 📊 Data & State
- **Product Store**: `constants.tsx` (Single source of truth for the heritage catalog). [Future: Migrate to backend API]
- **Persistence**: 
  - `marjahan_cart`: Cart storage. [Future: IndexedDB or backend]
  - `marjahan_wishlist`: User desires.
  - `marjahan_orders`: Historic acquisition logs.
  - `marjahan_user_profile`: Personal collector data.

## 🎨 Design System (Antigravity Std)
- **Glassmorphism**: 
  - `.glass-noir`: Blur 24px, Opacity 0.85 (Main panels).
  - `.glass-dark`: Blur 12px, Opacity 0.60 (Sub-widgets).
- **Animations**: Powered by `framer-motion` with `easeOut` or custom cubic-beziers for "floating" feel. [Optimize for performance]
- **Micro-interactions**: The custom cursor in `index.html` uses a lerp (Linear Interpolation) animation for smooth tracking.

## 🛰 Security & Logic
- **VAT**: Fixed at 5% (Bangladesh standard for gold jewelry).
- **Insured Shipping**: Calculated in `CartContext` based on value thresholds.
- **Security Enhancements**: Backend proxy for API calls, input validation with Zod, CSP headers.

## 🔧 Technical Roadmap to 10/10

### Code Quality/Structure
- **Tools**: ESLint (@typescript-eslint), Prettier, Husky.
- **Patterns**: Custom hooks (useLocalStorage), component composition.
- **Plan**: Enable strict TS, refactor large files, extract utilities.

### Readability/Maintainability
- **Tools**: JSDoc, Storybook.
- **Patterns**: Named exports, constants files.
- **Plan**: Document all functions, break down components.

### Performance/Scalability
- **Tools**: React.lazy, React Query, vite-bundle-analyzer.
- **Patterns**: Code splitting, lazy loading images.
- **Plan**: Add backend (Node/Express), service worker.

### Security
- **Tools**: Zod for validation, Helmet for headers.
- **Patterns**: Backend proxy, rate limiting.
- **Plan**: Move API to server, add auth if needed.

### Testing/Reliability
- **Tools**: Jest + RTL, Playwright, GitHub Actions.
- **Patterns**: Unit/integration/E2E tests.
- **Plan**: 80% coverage, CI pipeline.

### Architecture/Modularity
- **Tools**: Zustand (future), feature folders.
- **Patterns**: Dependency injection, microservices.
- **Plan**: Split contexts, backend migration.

### Compliance
- **Tools**: Axe-core, Stripe for payments.
- **Patterns**: WCAG AA, GDPR compliance.
- **Plan**: Accessibility audit, legal docs.

### Team Collaboration
- **Tools**: GitHub Actions, PR templates.
- **Patterns**: Conventional commits, code reviews.
- **Plan**: CI/CD, branch protection.

### Business Alignment
- **Tools**: Google Analytics, Hotjar.
- **Patterns**: A/B testing, feature flags.
- **Plan**: Track KPIs, user feedback.

### Implementation Timeline
- **Short-term (1-2 weeks)**: Linting, basic tests, analytics.
- **Medium-term (1-3 months)**: Backend, E2E, compliance.
- **Long-term (3-6 months)**: Full optimization, advanced features.

For task tracking, see PROJECT_BOARD.md.

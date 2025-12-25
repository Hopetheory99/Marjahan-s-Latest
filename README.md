# Marjahan's Jewelry Heritage: The Digital Vault

A high-end e-commerce platform specializing in handcrafted 22K gold jewelry from Dhaka, Bangladesh. This project blends traditional heritage with futuristic "Anti-gravity" UI/UX and Google Gemini AI integration.

## 💎 Brand Identity
- **Slogan**: "Where Luxury Meets Affordability"
- **Heritage**: Established 1994, Old Dhaka.
- **Visual Language**: Emerald Green (#052c22), Marjahan Gold (#D4AF37), and Deep Onyx.
- **Theme**: Anti-gravity/Neural Luxury (Floating elements, glassmorphism, gold dust particles).

## 🚀 Tech Stack
- **Frontend**: React (ES6 Modules)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Intelligence**: Google Gemini API (@google/genai)
  - `gemini-3-flash-preview`: Customer Chatbot & Grounding
  - `gemini-3-pro-preview`: Anti-gravity Agent Manager (Market Analysis)
  - `gemini-2.5-flash-image`: Bespoke Design Generation

## 🛠 Project Structure
- `/components`: Reusable UI modules (Navbar, Chatbot, Cards).
- `/pages`: View-level components (Archives, Story, Agent Manager).
- `/services`: API logic and external integrations.
- `/contexts`: Global state management (Cart & Wishlist).

## 🛰 Anti-gravity Integration
This project is optimized for the **Antigravity IDE** environment. The UI utilizes floating physics-based animations to reflect the "Zero-G" management philosophy of the brand.

## 📈 Roadmap to Excellence: Achieving 10/10 Across All Domains

Based on a comprehensive audit, we've identified gaps and created a meticulous plan to elevate the codebase to industry-leading standards. The plan is structured by domain with prioritized tasks, timelines, and tracking.

### Current State Overview
- **Code Quality/Structure**: 6/10 - Basic React patterns but lacks standards and modularity.
- **Readability/Maintainability**: 5/10 - Readable but monolithic files and sparse docs.
- **Performance/Scalability**: 4/10 - Functional but no optimizations or backend.
- **Security**: 7/10 - API keys handled but no validation or auth.
- **Testing/Reliability**: 1/10 - Zero tests or CI/CD.
- **Architecture/Modularity**: 5/10 - Simple but tightly coupled.
- **Compliance**: 6/10 - Basic but no accessibility or legal compliance.
- **Team Collaboration**: 4/10 - Basic docs but no automation.
- **Business Alignment**: 7/10 - Good UX but no analytics or feedback loops.

### Task Management System
Tasks are tracked in a Kanban-style board (see PROJECT_BOARD.md for details). Priorities: 🔥 High (critical for production), 🟡 Medium (improves quality), 🟢 Low (nice-to-have). Timelines: Short (1-2 weeks), Medium (1-3 months), Long (3-6 months). Status: Backlog, In Progress, Done.

#### 1. Code Quality/Structure (Target: 10/10)
- 🔥 Short: Install ESLint/Prettier, configure rules, fix critical issues.
- 🟡 Medium: Enable strict TypeScript, refactor large components.
- 🟢 Long: Implement compound components.

#### 2. Readability/Maintainability (Target: 10/10)
- 🔥 Short: Add JSDoc to functions, extract constants.
- 🟡 Medium: Break down components, add Storybook.
- 🟢 Long: Auto-generated API docs.

#### 3. Performance/Scalability (Target: 10/10)
- 🔥 Short: Add lazy loading to routes, optimize images.
- 🟡 Medium: Implement React Query, add backend.
- 🟢 Long: Service worker, pagination.

#### 4. Security (Target: 10/10)
- 🔥 Short: Backend proxy for API, input validation.
- 🟡 Medium: HTTPS, CSP headers.
- 🟢 Long: Rate limiting, vulnerability audits.

#### 5. Testing/Reliability (Target: 10/10)
- 🔥 Short: Set up Jest, test utilities.
- 🟡 Medium: E2E tests, CI pipeline.
- 🟢 Long: 80% coverage, visual regression.

#### 6. Architecture/Modularity (Target: 10/10)
- 🔥 Short: Refactor contexts, feature folders.
- 🟡 Medium: Backend migration.
- 🟢 Long: Microservices if needed.

#### 7. Compliance (Target: 10/10)
- 🔥 Short: Accessibility basics, cookie banner.
- 🟡 Medium: Payment gateway, GDPR audit.
- 🟢 Long: Full compliance.

#### 8. Team Collaboration (Target: 10/10)
- 🔥 Short: PR templates, branch protection.
- 🟡 Medium: CI/CD setup.
- 🟢 Long: Trunk-based development.

#### 9. Business Alignment (Target: 10/10)
- 🔥 Short: Google Analytics.
- 🟡 Medium: User feedback, A/B testing.
- 🟢 Long: Data-driven roadmap.

### Metrics & Success Criteria
- Lighthouse Score: >90
- Test Coverage: >80%
- Security Audit: 100% pass
- Compliance: WCAG AA, GDPR
- Team Efficiency: PR review <24h
- Business: Conversion >5%, Retention >70%

### Getting Started
1. Clone the repo.
2. Run `npm install`.
3. Follow CONTRIBUTING.md for development guidelines.
4. Check PROJECT_BOARD.md for current tasks.

For detailed technical plans, see DEVELOPMENT_MAP.md.

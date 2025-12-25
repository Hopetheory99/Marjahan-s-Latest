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
- **Product Store**: `constants.tsx` (Single source of truth for the heritage catalog).
- **Persistence**: 
  - `marjahan_cart`: Cart storage.
  - `marjahan_wishlist`: User desires.
  - `marjahan_orders`: Historic acquisition logs.
  - `marjahan_user_profile`: Personal collector data.

## 🎨 Design System (Antigravity Std)
- **Glassmorphism**: 
  - `.glass-noir`: Blur 24px, Opacity 0.85 (Main panels).
  - `.glass-dark`: Blur 12px, Opacity 0.60 (Sub-widgets).
- **Animations**: Powered by `framer-motion` with `easeOut` or custom cubic-beziers for "floating" feel.
- **Micro-interactions**: The custom cursor in `index.html` uses a lerp (Linear Interpolation) animation for smooth tracking.

## 🛰 Security & Logic
- **VAT**: Fixed at 5% (Bangladesh standard for gold jewelry).
- **Insured Shipping**: Calculated in `CartContext` based on value thresholds.

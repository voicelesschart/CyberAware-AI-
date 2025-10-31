# **App Name**: CyberGuard AI

## Core Features:

- Malicious Link Detection: Scans URLs against the Google Safe Browsing API to detect malicious or phishing links. This process is handled via Firebase Cloud Functions.
- Cybersecurity Education Videos: Provides a curated list of YouTube videos on cybersecurity topics. Each video is displayed in a glowing card.
- Scanned URLs History: Logs all scanned URLs and their safety results, and the ID of the user performing the scan, in Firestore for tracking and reporting.
- Admin Dashboard: An admin-only dashboard to monitor suspicious link reports and user analytics using Firestore data. Allows admins to manage entries and verify safe links.
- User Authentication: Utilizes Firebase Authentication for user login and signup with email/password, storing user data in Firestore.
- AI Cyber Guide Chatbot: An AI-powered chatbot tool that answers user questions about cybersecurity via Firebase Functions + Gemini API.
- Safe Browsing Feedback: Provides a way for users to feedback if they found that a url result from Safe Browsing does not match reality. This is passed on to administrators. LLM analyses this feedback, acting as a tool that determines when administrators must manually review the feedback. Feedback is retained in Firestore.

## Style Guidelines:

- Primary color: Neon blue (#00e5ff) to evoke a futuristic, digital feel.
- Background color: Dark navy (#060913) to enhance the neon glow.
- Accent color: Electric purple (#8a7dff) for highlights and interactive elements.
- Headline font: 'Orbitron', a sans-serif font, for titles, providing a tech-centric aesthetic. Note: currently only Google Fonts are supported.
- Body font: 'Inter', a sans-serif font, for readability and a modern feel. Note: currently only Google Fonts are supported.
- Use neon-style icons to represent different cybersecurity topics and actions.
- Create a glowing UI with elements that stand out against the dark background.
- Incorporate glowing hover effects and gradient animations for a dynamic user experience.
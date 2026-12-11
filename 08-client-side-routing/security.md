# Security Review – Green Plate Restaurant

## Project Overview
Green Plate Restaurant is a React-based restaurant website built with Vite. It allows users to browse menu items and submit table reservation requests.

## Security Measures

### 1. Content Security Policy (CSP)
A Content Security Policy meta tag has been added to `index.html`.

- Restricts JavaScript to trusted same-origin sources.
- Blocks inline JavaScript.
- Restricts images, fonts and network connections.
- Blocks embedded objects using `object-src 'none'`.

### 2. Input Validation
- Reservation form fields use HTML validation.
- Required fields prevent empty form submissions.
- Email input uses the email input type.
- Server-side validation should be added when a backend is connected.

### 3. HTTPS Recommendation
- The website should always be deployed using HTTPS.
- HTTPS encrypts data transferred between the browser and server.
- Avoid submitting sensitive information over unsecured connections.

### 4. Safe Content Rendering
- React JSX automatically escapes text values during rendering.
- Avoid using `dangerouslySetInnerHTML` with untrusted content.
- Validate and sanitize user input before storing or displaying it on a backend.

## Security Limitations

- The current reservation form displays a confirmation message but does not store reservations on a server.
- Client-side validation alone is not sufficient for a production application.
- Server-side validation and appropriate access controls are recommended when a backend is introduced.

## Quality Review

- Lighthouse performance optimization has been performed.
- Accessibility improvements are part of the quality checks.
- Best Practices are checked using Lighthouse.
- The production build should be tested before deployment.

## Conclusion

The project includes basic browser-level security measures, including CSP and form validation. HTTPS and server-side validation are recommended for production deployment.
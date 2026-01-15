# Testing Breakdown for Main Branch Stability

## Project Overview
The project is a static website built using Astro, with infrastructure managed via Terraform for deployment on Cloudflare Pages. The web application includes:
- Astro framework for static site generation
- React integration for UI components
- Keystatic for content management
- Markdoc for content formatting
- Tailwind CSS for styling
- Vitest for unit testing
- Playwright for end-to-end testing

## Critical Components for Testing

### 1. Infrastructure (Terraform)
**Files:**
- `infrastructure/main.tf`
- `infrastructure/variables.tf`
- `infrastructure/providers.tf`

**Dependencies:**
- Cloudflare Pages API
- GitHub repository integration

**Testing Requirements:**
- Validate Terraform configuration for syntax and logical errors
- Ensure Cloudflare Pages project settings are correctly defined
- Verify GitHub integration settings (e.g., production branch, PR comments)

### 2. Web Application (Astro)
**Files:**
- `web/astro.config.mjs`
- `web/src/pages/*.astro`
- `web/src/components/*.astro`

**Dependencies:**
- Astro framework
- React
- Keystatic
- Markdoc
- Tailwind CSS

**Testing Requirements:**
- Ensure Astro configuration is valid and buildable
- Test all Astro pages for rendering and static generation
- Validate React components integration
- Verify Keystatic and Markdoc content management

### 3. Unit Testing (Vitest)
**Files:**
- `web/src/tests/keystatic.test.ts`

**Dependencies:**
- Vitest
- Keystatic configuration

**Testing Requirements:**
- Run unit tests to validate Keystatic configuration
- Ensure all unit tests pass before merging to main

### 4. End-to-End Testing (Playwright)
**Files:**
- `web/tests/example.spec.ts`

**Dependencies:**
- Playwright
- Web application build

**Testing Requirements:**
- Run Playwright tests to validate UI and functionality
- Ensure all E2E tests pass before merging to main

### 5. Build Process
**Files:**
- `web/package.json` (scripts: `build`, `test`)

**Dependencies:**
- Node.js
- npm
- Astro CLI

**Testing Requirements:**
- Ensure `npm run build` completes without errors
- Validate `npm run test` passes all tests

## Dependency Graph

```mermaid
graph TD
    A[Terraform] --> B[Cloudflare Pages]
    A --> C[GitHub Repository]
    D[Astro] --> E[React]
    D --> F[Keystatic]
    D --> G[Markdoc]
    D --> H[Tailwind CSS]
    I[Vitest] --> F
    J[Playwright] --> D
```

## Testing Strategy

### Pre-Merge Checks
1. **Terraform Validation:** Run `terraform validate` to ensure configuration is syntactically correct.
2. **Unit Tests:** Execute `npm run test` to run Vitest unit tests.
3. **Build Process:** Run `npm run build` to ensure the application builds successfully.
4. **E2E Tests:** Execute Playwright tests to validate UI and functionality.

### CI/CD Pipeline
- Integrate Terraform validation, unit tests, build process, and E2E tests into the CI/CD pipeline.
- Ensure all checks pass before allowing merges to the main branch.

### Monitoring
- Monitor Cloudflare Pages deployments for build failures.
- Track test coverage and ensure it meets the project's standards.

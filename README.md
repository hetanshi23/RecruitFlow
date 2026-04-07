# Recruitflow Automation Testing Framework

## Overview
This framework uses Playwright with JavaScript/TypeScript and follows the Page Object Model (POM) design pattern for scalable and maintainable automation testing.

## Technology Stack
- Framework: Playwright
- Language: JavaScript / TypeScript
- Design Pattern: Page Object Model (POM)

## Folder Structure

- **tests/**: Contains test files organized by type
  - **ui/**: UI-specific tests
  - **api/**: API tests
  - **e2e/**: End-to-end tests
  - **regression/**: Regression tests

- **pages/**: Page Object Model classes
  - **common/**: Shared page objects
  - **modules/**: Module-specific page objects

- **components/**: Reusable UI components
  - **common/**: Common components
  - **widgets/**: Widget components

- **fixtures/**: Test fixtures and setup

- **utils/**: Utility functions

- **helpers/**: Helper functions

- **services/**: Service layer for API interactions

- **test-data/**: Test data files
  - **static/**: Static test data
  - **dynamic/**: Dynamic test data

- **constants/**: Constant values

- **config/**: Configuration files
  - **env/**: Environment configurations
  - **playwright/**: Playwright-specific configs

- **reports/**: Test reports

- **screenshots/**: Screenshots from tests

- **logs/**: Log files

- **resources/**: Additional resources

- **global-setup/**: Global setup scripts

- **global-teardown/**: Global teardown scripts

- **.github/workflows/**: CI/CD workflows

This structure ensures clear separation of concerns, scalability, and support for UI, API, and E2E testing with cross-browser and parallel execution capabilities.
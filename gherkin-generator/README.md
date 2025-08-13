# Gherkin Story Generator

A modern Svelte web application that converts natural language requirements into well-structured Gherkin user stories for Behavior-Driven Development (BDD).

## Features

- **Smart Natural Language Parsing**: Automatically extracts actors, actions, and goals from free-form text
- **Gherkin Format Generation**: Creates properly formatted scenarios with Given-When-Then structure
- **Multiple Scenario Types**: Generates both happy path and error case scenarios
- **Copy & Export**: Copy individual stories or export all as .feature files
- **Example Templates**: Pre-built examples for common user story patterns
- **Modern UI**: Clean, responsive interface with syntax highlighting

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`

## Usage

### Basic Usage

1. Enter a natural language description of your user story in the text area
2. Click "Generate Gherkin Stories" 
3. View the formatted Gherkin output
4. Copy individual stories or download all as a .feature file

### Example Inputs

The application works well with various input formats:

- **User Story Format**: "As a customer, I want to login to my account so that I can view my order history"
- **Natural Language**: "A user should be able to search for products by name and category"
- **Action-Oriented**: "Users need to update their profile information and save changes"

### Advanced Features

- **Multiple Scenarios**: Check the "Generate multiple scenarios" option to create both success and error cases
- **Smart Context Detection**: The parser automatically identifies user roles, actions, and goals
- **Template Matching**: Common patterns (login, purchase, search) use optimized templates

## Supported Patterns

The generator recognizes these common patterns:

- **Authentication**: login, sign in, authenticate
- **E-commerce**: buy, purchase, checkout, order
- **Search**: search, find, look for, discover
- **CRUD Operations**: create, add, update, edit, delete, remove

## Output Format

Generated stories follow standard Gherkin syntax:

```gherkin
Feature: User Authentication

  Scenario: Customer login to view order history
    Given I am on the login page
    And I have valid credentials
    When I enter my username and password
    And I click the login button
    Then I should be redirected to the dashboard
    And I should see a welcome message
```

## Project Structure

```
src/
├── lib/
│   └── gherkin-generator.ts    # Core generation logic
├── routes/
│   ├── +layout.svelte          # Main layout
│   └── +page.svelte           # Main application page
├── app.css                     # Global styles
└── app.html                   # HTML template
```

## Technology Stack

- **Svelte 5**: Modern reactive framework
- **SvelteKit**: Full-stack framework with file-based routing
- **TypeScript**: Type-safe development
- **Lucide Svelte**: Beautiful icons
- **Custom CSS**: Tailwind-inspired utility classes

## API Reference

### GherkinGenerator Class

#### `parseNaturalLanguage(input: string): ParsedInput`
Parses natural language input and extracts structured information.

#### `generateGherkinStory(input: string): GherkinStory`
Generates a single Gherkin story from natural language input.

#### `generateMultipleExamples(input: string): GherkinStory[]`
Generates multiple scenarios including happy path and error cases.

#### `formatGherkinOutput(story: GherkinStory): string`
Formats a story object into proper Gherkin syntax.

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run check` - Run type checking
- `npm run lint` - Run linting
- `npm run format` - Format code

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Built with [Svelte](https://svelte.dev/)
- Icons by [Lucide](https://lucide.dev/)
- Inspired by Behavior-Driven Development practices

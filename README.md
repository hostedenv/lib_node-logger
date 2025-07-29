# lib_node-logger

[![generate-pre-release](https://github.com/hostedenv/lib_node-logger/actions/workflows/generate-pre-release.yml/badge.svg)](https://github.com/hostedenv/lib_node-logger/actions/workflows/generate-pre-release.yml)
[![generate-release](https://github.com/hostedenv/lib_node-logger/actions/workflows/generate-release.yml/badge.svg)](https://github.com/hostedenv/lib_node-logger/actions/workflows/generate-release.yml)

Hostedenv lib for logging implementation for NodeJs applications. A simple, flexible, and structured logging library for Node.js applications.

## Features

- 📊 **Structured Logging**: Support for structured log data with metadata
- 🔍 **Log Level Control**: Filter logs by severity level
- 🔌 **Pluggable Transports**: Easily add or create custom log destinations
- 🎨 **Customizable Formatters**: Format logs as text or JSON
- 🏗️ **Clean Architecture**: Well-organized code following clean architecture principles
- 🧩 **Interface Segregation**: Clear separation of concerns with focused interfaces

## Installation

```bash
pnpm add @hostedenv/lib_node-logger
```

## Quick Start

```typescript
import { LoggerFactory, LogLevel } from '@hostedenv/lib_node-logger';

// Create a simple console logger
const logger = LoggerFactory.createConsoleLogger(LogLevel.DEBUG);

// Log messages at different levels
logger.debug('This is a debug message');
logger.info('This is an info message');
logger.warn('This is a warning message');
logger.error('This is an error message', error, { errorCode: 500 });

// Don't forget to close the logger when done
await logger.close();
```

## Structured Logging

Add structured data to your logs for better analysis:

```typescript
logger.info('User logged in', { 
  userId: 'user123', 
  loginTime: new Date().toISOString(),
  ipAddress: '192.168.1.1'
});
```

## JSON Logging

For machine-readable logs, use the JSON logger:

```typescript
const jsonLogger = LoggerFactory.createJsonConsoleLogger();

jsonLogger.info('API request received', {
  method: 'GET',
  path: '/api/users',
  duration: 45,
  statusCode: 200
});
```

## Custom Configuration

Create a logger with custom transports and formatters:

```typescript
import { 
  Logger, 
  ConsoleTransport, 
  TextFormatter, 
  JsonFormatter, 
  LogLevel 
} from '@hostedenv/lib_node-logger';

// Create transports
const consoleTransport = new ConsoleTransport(LogLevel.INFO, new TextFormatter());
const debugConsoleTransport = new ConsoleTransport(LogLevel.DEBUG, new JsonFormatter());

// Create a logger with multiple transports
const logger = new Logger(LogLevel.DEBUG, [consoleTransport, debugConsoleTransport]);

// Use the logger
logger.info('Application started');
logger.debug('Debug information', { config: { port: 3000 } });
```

## Log Levels

The library supports the following log levels, in order of increasing severity:

- `TRACE`: Detailed information, typically of interest only when diagnosing problems
- `DEBUG`: Debugging information, useful during development
- `INFO`: Informational messages highlighting the progress of the application
- `WARN`: Warning messages indicating potential issues
- `ERROR`: Error messages indicating failures that might still allow the application to continue
- `FATAL`: Critical errors causing the application to abort

## Creating Custom Transports

Implement the `ILogTransport` interface to create custom transports:

```typescript
import { ILogTransport, LogMessage, LogLevel } from '@hostedenv/lib_node-logger';

class MyCustomTransport implements ILogTransport {
  public minLevel: LogLevel;

  constructor(minLevel: LogLevel = LogLevel.INFO) {
    this.minLevel = minLevel;
  }

  public async write(logMessage: LogMessage): Promise<void> {
    // Custom logic to write the log message
    // e.g., send to a remote service, database, etc.
  }

  public async close(): Promise<void> {
    // Clean up resources
  }
}

// Use the custom transport
const customTransport = new MyCustomTransport(LogLevel.WARN);
const logger = new Logger(LogLevel.DEBUG, [customTransport]);
```

## Creating Custom Formatters

Implement the `ILogFormatter` interface to create custom formatters:

```typescript
import { ILogFormatter, LogMessage } from '@hostedenv/lib_node-logger';

class MyCustomFormatter implements ILogFormatter {
  public format(logMessage: LogMessage): string {
    // Custom formatting logic
    return `Custom format: ${logMessage.levelName} - ${logMessage.message}`;
  }
}

// Use the custom formatter
const consoleTransport = new ConsoleTransport(LogLevel.INFO, new MyCustomFormatter());
const logger = new Logger(LogLevel.INFO, [consoleTransport]);
```

## Development

### Code Quality Tools

This project uses ESLint and Prettier to ensure code quality and consistent formatting:

#### ESLint

ESLint is configured with TypeScript-specific rules to catch common errors and enforce best practices:

```bash
# Run ESLint to check for issues
pnpm run lint

# Run ESLint and automatically fix issues where possible
pnpm run lint:fix
```

#### Prettier

Prettier is used for consistent code formatting:

```bash
# Format all TypeScript files
pnpm run format

# Check if all files are properly formatted
pnpm run format:check
```

#### Pre-commit Workflow

For the best development experience, it's recommended to:

1. Run `pnpm run format` to format your code
2. Run `pnpm run lint:fix` to fix any linting issues
3. Run tests with `pnpm run test` to ensure everything works correctly

### CI/CD Pipeline

This project uses GitHub Actions for continuous integration and deployment. The CI/CD process is defined in two main workflow files:

- [generate-pre-release.yml](.github/workflows/generate-pre-release.yml): Runs on pull requests to the `main` branch
- [generate-release.yml](.github/workflows/generate-release.yml): Runs when pull requests to the `main` branch are merged

#### Pull Request Pipeline (Pre-Release)

When you create a pull request to the `main` branch, the `generate-pre-release.yml` workflow automatically:

1. **Setup & Install**: Sets up Node.js, pnpm, and installs dependencies
2. **Quality Checks**:
   - Runs linting with ESLint
   - Checks formatting with Prettier
3. **Testing**:
   - Executes tests with Jest
   - Reports code coverage (added as a comment to your PR)
4. **Build**: Compiles the TypeScript code
5. **Version Management**:
   - Analyzes commit messages to determine the next semantic version
   - Generates a prerelease version with format `{next_version}-pre.{short_SHA}`
   - Updates the version in package.json
6. **Publishing**:
   - Publishes the prerelease to GitHub Packages with a `prerelease` tag

This allows you to test the prerelease version directly from GitHub Packages as soon as the PR is created. You can install the prerelease version in your project using:

```bash
pnpm add @hostedenv/lib_node-logger@prerelease
```

#### Release Pipeline

When a pull request is closed and merged to the `main` branch, the `generate-release.yml` workflow automatically:

1. **Setup & Install**: Sets up Node.js, pnpm, and installs dependencies
2. **Testing**:
   - Executes tests with Jest
   - Generates a coverage badge
3. **Build**: Compiles the TypeScript code
4. **Version Management**:
   - Analyzes commit messages to determine the appropriate semantic version bump:
     - **Major version** (`X.0.0`): Breaking changes (commits with `BREAKING CHANGE` in the message or with `!` after the type)
     - **Minor version** (`0.X.0`): New features (commits starting with `feat`)
     - **Patch version** (`0.0.X`): Bug fixes and other changes (commits starting with `fix` or other types)
   - Updates the version in package.json according to semantic versioning rules
5. **Publishing**:
   - Publishes the release version to GitHub Packages
   - Creates a GitHub Release with auto-generated release notes

This ensures that every merged PR results in a new release with an appropriate version number based on the changes introduced, without manual intervention.

#### Workflow Diagram

```
Pull Request Created → Pre-Release Pipeline → Prerelease Published to GitHub Packages
                     ↓
PR Merged to Main → Release Pipeline → Release Published to GitHub Packages + GitHub Release Created
```

#### Commit Message Guidelines

This project uses [Conventional Commits](https://www.conventionalcommits.org/) for semantic versioning. All commit messages must follow this format:

```
<type>(<scope>): <subject>
```

Where `type` is one of:

- `feat`: A new feature (increments the minor version)
- `fix`: A bug fix (increments the patch version)
- `docs`: Documentation only changes
- `style`: Changes that do not affect the meaning of the code
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `build`: Changes that affect the build system or external dependencies
- `ci`: Changes to our CI configuration files and scripts
- `chore`: Other changes that don't modify src or test files

For breaking changes, add an exclamation mark after the type/scope or include "BREAKING CHANGE:" in the commit body. This will increment the major version.

Examples:
```
feat(logger): add ability to set custom log levels
fix(transport): resolve issue with console transport not showing colors
feat!: completely redesign API
fix(core): correct handling of error messages

BREAKING CHANGE: error message format has changed
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for more details on commit message guidelines.

## License

Proprietary - This software is the confidential and proprietary information of Hostedenv Software. See the [LICENSE](./LICENSE) file for details.

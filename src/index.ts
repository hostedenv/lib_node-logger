// Export public API

// Domain
export { LogLevel, LogLevelNames, isLevelEnabled } from './domain/entities/LogLevel';
export { LogMessage } from './domain/entities/LogMessage';
export { ILogger } from './domain/interfaces/ILogger';
export { ILogFormatter } from './domain/interfaces/ILogFormatter';
export { ILogTransport } from './domain/interfaces/ILogTransport';

// Application
export { Logger } from './application/Logger';

// Infrastructure
export { TextFormatter } from './infrastructure/formatters/TextFormatter';
export { JsonFormatter } from './infrastructure/formatters/JsonFormatter';
export { ConsoleTransport } from './infrastructure/transports/ConsoleTransport';

// Presentation
export { LoggerFactory } from './presentation/LoggerFactory';

// Default export for convenience
import { LoggerFactory } from './presentation/LoggerFactory';
export default LoggerFactory;

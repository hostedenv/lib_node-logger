import { Logger } from '../application/Logger';
import { ILogger } from '../domain/interfaces/ILogger';
import { LogLevel } from '../domain/entities/LogLevel';
import { ConsoleTransport } from '../infrastructure/transports/ConsoleTransport';
import { TextFormatter } from '../infrastructure/formatters/TextFormatter';
import { JsonFormatter } from '../infrastructure/formatters/JsonFormatter';
import { ILogTransport } from '../domain/interfaces/ILogTransport';

/**
 * Factory for creating loggers with common configurations.
 */
export class LoggerFactory {
  /**
   * Create a simple console logger with text formatting.
   * @param minLevel The minimum log level (defaults to INFO)
   * @returns A new logger instance
   */
  public static createConsoleLogger(minLevel: LogLevel = LogLevel.INFO): ILogger {
    const transport = new ConsoleTransport(minLevel, new TextFormatter());
    return new Logger(minLevel, [transport]);
  }

  /**
   * Create a JSON console logger for structured logging.
   * @param minLevel The minimum log level (defaults to INFO)
   * @returns A new logger instance
   */
  public static createJsonConsoleLogger(minLevel: LogLevel = LogLevel.INFO): ILogger {
    const transport = new ConsoleTransport(minLevel, new JsonFormatter());
    return new Logger(minLevel, [transport]);
  }

  /**
   * Create a custom logger with the specified transports.
   * @param minLevel The minimum log level (defaults to INFO)
   * @param transports The transports to use
   * @returns A new logger instance
   */
  public static createCustomLogger(
    minLevel: LogLevel = LogLevel.INFO,
    transports: ILogTransport[],
  ): ILogger {
    return new Logger(minLevel, transports);
  }
}

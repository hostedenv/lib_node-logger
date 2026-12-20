import { ILogger } from '../domain/interfaces/ILogger';
import { LogMessage } from '../domain/entities/LogMessage';
import { ILogTransport } from '../domain/interfaces/ILogTransport';
import { isLevelEnabled, LogLevel, LogLevelNames } from '../domain/entities/LogLevel';

/**
 * The main logger implementation.
 */
export class Logger implements ILogger {
  private metadata: Record<string, unknown>;
  /**
   * The minimum log level that this logger will process.
   */
  private minLevel: LogLevel;

  /**
   * The transports to write log messages to.
   */
  private readonly transports: ILogTransport[];

  /**
   * Create a new logger.
   * @param minLevel The minimum log level that this logger will process
   * @param transports The transports to write log messages to
   */
  constructor(minLevel: LogLevel = LogLevel.INFO, transports: ILogTransport[] = []) {
    this.minLevel = minLevel;
    this.transports = transports;
    this.metadata = {};
  }

  public withMetadata(metadata: Record<string, unknown>): ILogger {
    this.metadata = metadata;
    return this;
  }

  /**
   * Log a message at the TRACE level.
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  public trace(message: string, metadata?: Record<string, unknown>): void {
    this.log(LogLevel.TRACE, message, { ...this.metadata, ...metadata });
  }

  /**
   * Log a message at the DEBUG level.
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  public debug(message: string, metadata?: Record<string, unknown>): void {
    this.log(LogLevel.DEBUG, message, { ...this.metadata, ...metadata });
  }

  /**
   * Log a message at the INFO level.
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  public info(message: string, metadata?: Record<string, unknown>): void {
    this.log(LogLevel.INFO, message, { ...this.metadata, ...metadata });
  }

  /**
   * Log a message at the WARN level.
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  public warn(message: string, metadata?: Record<string, unknown>): void {
    this.log(LogLevel.WARN, message, { ...this.metadata, ...metadata });
  }

  /**
   * Log a message at the ERROR level.
   * @param message The message to log
   * @param error The raw error
   * @param metadata Optional metadata to include with the log message
   */
  public error(message: string, error: unknown, metadata?: Record<string, unknown>): void {
    const err = error instanceof Error ? error : new Error(String(error));
    this.log(LogLevel.ERROR, message, {
      ...this.metadata,
      name: err.name,
      message: err.message,
      stack: err.stack,
      ...metadata,
    });
  }

  /**
   * Log a message at the FATAL level.
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  public fatal(message: string, metadata?: Record<string, unknown>): void {
    this.log(LogLevel.FATAL, message, { ...this.metadata, ...metadata });
  }

  /**
   * Log a message at the specified level.
   * @param level The level to log at
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  public log(level: LogLevel, message: string, metadata?: Record<string, unknown>): void {
    // Check if the log level is enabled
    if (!this.isLevelEnabled(level)) {
      return;
    }

    // Create the log message
    const logMessage: LogMessage = {
      level,
      levelName: LogLevelNames[level],
      message,
      timestamp: new Date(),
      metadata,
    };

    // Write to all transports
    for (const transport of this.transports) {
      transport.write(logMessage).catch((err: Error) => {
        // Using a more specific type for the error to avoid unsafe member access
        this.handleTransportError(err);
      });
    }
  }

  /**
   * Check if a given log level is enabled for this logger.
   * @param level The log level to check
   * @returns True if the log level is enabled, false otherwise
   */
  public isLevelEnabled(level: LogLevel): boolean {
    return isLevelEnabled(level, this.minLevel);
  }

  /**
   * Add transport to this logger.
   * @param transport The transport to add
   */
  public addTransport(transport: ILogTransport): void {
    this.transports.push(transport);
  }

  /**
   * Set the minimum log level for this logger.
   * @param level The minimum log level
   */
  public setMinLevel(level: LogLevel): void {
    this.minLevel = level;
  }

  /**
   * Close the logger, releasing any resources it may be using.
   * @returns A promise that resolves when the logger has been closed
   */
  public async close(): Promise<void> {
    // Close all transports
    const closePromises = this.transports.map(transport => transport.close());
    await Promise.all(closePromises);
  }

  /**
   * Handle errors that occur when writing to transports.
   * @param err The error that occurred
   */
  private handleTransportError(err: Error): void {
    console.error(`Error writing to transport: ${err.message}`);
  }
}

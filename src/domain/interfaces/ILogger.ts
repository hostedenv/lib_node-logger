import { LogLevel } from '../entities/LogLevel';

/**
 * Interface for loggers.
 * This is the main interface that clients will use to log messages.
 */
export interface ILogger {
  withMetadata(metadata: Record<string, unknown>): ILogger;
  /**
   * Log a message at the TRACE level.
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  trace(message: string, metadata?: Record<string, unknown>): void;

  /**
   * Log a message at the DEBUG level.
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  debug(message: string, metadata?: Record<string, unknown>): void;

  /**
   * Log a message at the INFO level.
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  info(message: string, metadata?: Record<string, unknown>): void;

  /**
   * Log a message at the WARN level.
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  warn(message: string, metadata?: Record<string, unknown>): void;

  /**
   * Log a message at the ERROR level.
   * @param message The message to log
   * @param error The raw error
   * @param metadata Optional metadata to include with the log message
   */
  error(message: string, error: unknown, metadata?: Record<string, unknown>): void;

  /**
   * Log a message at the FATAL level.
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  fatal(message: string, metadata?: Record<string, unknown>): void;

  /**
   * Log a message at the specified level.
   * @param level The level to log at
   * @param message The message to log
   * @param metadata Optional metadata to include with the log message
   */
  log(level: LogLevel, message: string, metadata?: Record<string, unknown>): void;

  /**
   * Check if a given log level is enabled for this logger.
   * @param level The log level to check
   * @returns True if the log level is enabled, false otherwise
   */
  isLevelEnabled(level: LogLevel): boolean;

  /**
   * Close the logger, releasing any resources it may be using.
   * @returns A promise that resolves when the logger has been closed
   */
  close(): Promise<void>;
}

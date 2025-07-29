import { LogMessage } from '../entities/LogMessage';

/**
 * Interface for log formatters.
 * Formatters are responsible for converting LogMessage objects into strings
 * or other formats suitable for output.
 */
export interface ILogFormatter {
  /**
   * Format a log message into a string or other format suitable for output.
   * @param logMessage The log message to format
   * @returns The formatted log message
   */
  format(logMessage: LogMessage): string;
}

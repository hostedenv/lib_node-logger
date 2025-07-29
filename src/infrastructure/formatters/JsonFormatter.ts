import { ILogFormatter } from '../../domain/interfaces/ILogFormatter';
import { LogMessage } from '../../domain/entities/LogMessage';

/**
 * A formatter that converts log messages to JSON format.
 * This is useful for structured logging and machine processing.
 */
export class JsonFormatter implements ILogFormatter {
  /**
   * Format a log message into a JSON string.
   * @param logMessage The log message to format
   * @returns The formatted log message as a JSON string
   */
  public format(logMessage: LogMessage): string {
    const { timestamp, levelName, message, metadata } = logMessage;

    // Create a base object with the log information
    const logObject: Record<string, unknown> = {
      timestamp: timestamp.toISOString(),
      level: levelName,
      message,
    };

    // Add metadata if present
    if (metadata && Object.keys(metadata).length > 0) {
      logObject.metadata = metadata;
    }

    // Convert to JSON string
    return JSON.stringify(logObject);
  }
}

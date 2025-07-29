import { ILogFormatter } from '../../domain/interfaces/ILogFormatter';
import { LogMessage } from '../../domain/entities/LogMessage';

/**
 * A formatter that converts log messages to a human-readable text.
 */
export class TextFormatter implements ILogFormatter {
  /**
   * Format a log message into a human-readable string.
   * @param logMessage The log message to format
   * @returns The formatted log message as a string
   */
  public format(logMessage: LogMessage): string {
    const { timestamp, levelName, message, metadata } = logMessage;

    // Format the timestamp
    const formattedTime = timestamp.toISOString();

    // Start with the basic log information
    let formattedMessage = `[${formattedTime}] [${levelName}] ${message}`;

    // Add metadata if present
    if (metadata && Object.keys(metadata).length > 0) {
      const metadataStr = Object.entries(metadata)
        .map(([key, value]) => {
          // Handle different types of values
          const formattedValue = typeof value === 'object' ? JSON.stringify(value) : String(value);

          return `${key}=${formattedValue}`;
        })
        .join(' ');

      formattedMessage += ` - ${metadataStr}`;
    }

    return formattedMessage;
  }
}

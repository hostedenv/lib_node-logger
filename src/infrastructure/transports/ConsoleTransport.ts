import { ILogTransport } from '../../domain/interfaces/ILogTransport';
import { ILogFormatter } from '../../domain/interfaces/ILogFormatter';
import { LogMessage } from '../../domain/entities/LogMessage';
import { LogLevel, isLevelEnabled } from '../../domain/entities/LogLevel';
import { TextFormatter } from '../formatters/TextFormatter';

/**
 * Transport that writes log messages to the console.
 */
export class ConsoleTransport implements ILogTransport {
  /**
   * The minimum log level that this transport will process.
   */
  public minLevel: LogLevel;

  /**
   * The formatter to use for formatting log messages.
   */
  private formatter: ILogFormatter;

  /**
   * Create a new console transport.
   * @param minLevel The minimum log level that this transport will process
   * @param formatter The formatter to use for formatting log messages
   */
  constructor(minLevel: LogLevel = LogLevel.INFO, formatter: ILogFormatter = new TextFormatter()) {
    this.minLevel = minLevel;
    this.formatter = formatter;
  }

  /**
   * Write a log message to the console.
   * @param logMessage The log message to write
   * @returns A promise that resolves when the message has been written
   */
  public async write(logMessage: LogMessage): Promise<void> {
    // Check if the log level is enabled
    if (!isLevelEnabled(logMessage.level, this.minLevel)) {
      return;
    }

    // Format the message
    const formattedMessage = this.formatter.format(logMessage);

    // Write to the appropriate console method based on the log level
    switch (logMessage.level) {
      case LogLevel.TRACE:
      case LogLevel.DEBUG:
        console.debug(formattedMessage);
        break;
      case LogLevel.INFO:
        console.info(formattedMessage);
        break;
      case LogLevel.WARN:
        console.warn(formattedMessage);
        break;
      case LogLevel.ERROR:
      case LogLevel.FATAL:
        console.error(formattedMessage);
        break;
      default:
        console.log(formattedMessage);
    }
  }

  /**
   * Close the transport.
   * For the console transport, this is a no-op.
   * @returns A promise that resolves immediately
   */
  public async close(): Promise<void> {
    // No resources to release for console transport
    return Promise.resolve();
  }
}

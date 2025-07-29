import { LogMessage } from '../entities/LogMessage';
import { LogLevel } from '../entities/LogLevel';

/**
 * Interface for log transports.
 * Transports are responsible for delivering log messages to their destination
 * (e.g., console, file, remote service).
 */
export interface ILogTransport {
  /**
   * The minimum log level that this transport will process.
   * Messages with a level lower than this will be ignored.
   */
  minLevel: LogLevel;

  /**
   * Write a log message to the transport's destination.
   * @param logMessage The log message to write
   * @returns A promise that resolves when the message has been written
   */
  write(logMessage: LogMessage): Promise<void>;

  /**
   * Close the transport, releasing any resources it may be using.
   * @returns A promise that resolves when the transport has been closed
   */
  close(): Promise<void>;
}

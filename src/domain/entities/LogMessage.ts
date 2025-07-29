/**
 * Interface representing a structured log message.
 * This is the core data structure that will be passed through the logging pipeline.
 */
export interface LogMessage {
  /**
   * The numeric log level of the message
   */
  level: number;

  /**
   * The string representation of the log level
   */
  levelName: string;

  /**
   * The main message to be logged
   */
  message: string;

  /**
   * Timestamp when the log message was created
   */
  timestamp: Date;

  /**
   * Optional metadata to be included with the log message
   * This allows for structured logging by attaching additional context
   */
  metadata?: Record<string, unknown>;
}

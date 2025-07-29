/**
 * Enum representing the different log levels.
 * The levels are ordered by severity, with TRACE being the least severe
 * and FATAL being the most severe.
 */
export enum LogLevel {
  TRACE = 0,
  DEBUG = 1,
  INFO = 2,
  WARN = 3,
  ERROR = 4,
  FATAL = 5,
}

/**
 * Maps log level enum values to their string representations.
 */
export const LogLevelNames: Record<LogLevel, string> = {
  [LogLevel.TRACE]: 'TRACE',
  [LogLevel.DEBUG]: 'DEBUG',
  [LogLevel.INFO]: 'INFO',
  [LogLevel.WARN]: 'WARN',
  [LogLevel.ERROR]: 'ERROR',
  [LogLevel.FATAL]: 'FATAL',
};

/**
 * Returns log level value from their string representations or INFO as default.
 */
export const LogLevelFromString = (str: string | undefined): LogLevel => {
  switch (str?.toUpperCase() || '') {
    case 'TRACE':
      return LogLevel.TRACE;
    case 'DEBUG':
      return LogLevel.DEBUG;
    case 'INFO':
      return LogLevel.INFO;
    case 'WARN':
      return LogLevel.WARN;
    case 'ERROR':
      return LogLevel.ERROR;
    case 'FATAL':
      return LogLevel.FATAL;
    default:
      return LogLevel.INFO;
  }
};

/**
 * Checks if a given log level is enabled based on the minimum log level.
 * @param level The log level to check
 * @param minLevel The minimum log level that is enabled
 * @returns True if the log level is enabled, false otherwise
 */
export function isLevelEnabled(level: LogLevel, minLevel: LogLevel): boolean {
  return level >= minLevel;
}

/**
 * Basic usage example for lib_node-logger
 * 
 * This example demonstrates how to use the logger in a simple Node.js application.
 */

import { LoggerFactory, LogLevel } from '../src';

async function main() {
  // Create a simple console logger with the INFO level
  const logger = LoggerFactory.createConsoleLogger(LogLevel.INFO);
  
  logger.info('Application started');
  
  // Log messages at different levels
  logger.trace('This is a trace message - it will not be displayed because the minimum level is INFO');
  logger.debug('This is a debug message - it will not be displayed because the minimum level is INFO');
  logger.info('This is an info message');
  logger.warn('This is a warning message');
  logger.error('This is an error message', new Error('This is an error message'));
  logger.fatal('This is a fatal message');
  
  // Log with metadata (structured logging)
  logger.info('User logged in', {
    userId: 'user123',
    loginTime: new Date().toISOString(),
    ipAddress: '192.168.1.1'
  });
  
  // Simulate an error with stack trace in metadata
  try {
    throw new Error('Something went wrong');
  } catch (error) {
    logger.error('An error occurred', error as Error);
  }
  
  logger.info('Application shutting down');
  
  // Close the logger when done
  await logger.close();
}

// Run the example
main().catch(error => {
  console.error('Unhandled error:', error);
  process.exit(1);
});
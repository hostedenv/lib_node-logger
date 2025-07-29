/**
 * Advanced usage example for lib_node-logger
 * 
 * This example demonstrates more complex features of the library,
 * such as using multiple transports, custom formatters, and dynamic log level changes.
 */

import { 
  Logger, 
  LogLevel, 
  ConsoleTransport, 
  TextFormatter, 
  JsonFormatter,
  ILogFormatter,
  LogMessage
} from '../src';

// Create a custom formatter that adds a timestamp prefix
class CustomFormatter implements ILogFormatter {
  format(logMessage: LogMessage): string {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}][${logMessage.levelName}]`;
    
    // Format metadata if present
    let metadataStr = '';
    if (logMessage.metadata && Object.keys(logMessage.metadata).length > 0) {
      metadataStr = ` - ${JSON.stringify(logMessage.metadata)}`;
    }
    
    return `${prefix} ${logMessage.message}${metadataStr}`;
  }
}

async function main() {
  // Create multiple transports with different configurations
  const infoTransport = new ConsoleTransport(LogLevel.INFO, new TextFormatter());
  const debugTransport = new ConsoleTransport(LogLevel.DEBUG, new JsonFormatter());
  const customTransport = new ConsoleTransport(LogLevel.WARN, new CustomFormatter());
  
  // Create a logger with multiple transports
  const logger = new Logger(LogLevel.DEBUG, [
    infoTransport,   // Will only show INFO and above
    debugTransport,  // Will show DEBUG and above in JSON format
    customTransport  // Will only show WARN and above with a custom format
  ]);
  
  console.log('=== Starting advanced logger example ===');
  
  // Log at different levels to demonstrate transport filtering
  logger.debug('This debug message will only appear in JSON format');
  logger.info('This info message will appear in both text and JSON formats');
  logger.warn('This warning will appear in all three formats');
  logger.error('This error will appear in all three formats', new Error());
  
  // Demonstrate structured logging
  logger.info('Processing request', {
    requestId: 'req-123',
    method: 'GET',
    path: '/api/users',
    params: { limit: 10, offset: 0 }
  });
  
  // Demonstrate changing log levels dynamically
  console.log('\n=== Changing minimum log level to ERROR ===');
  logger.setMinLevel(LogLevel.ERROR);
  
  logger.debug('This debug message will not appear anywhere');
  logger.info('This info message will not appear anywhere');
  logger.warn('This warning will not appear anywhere');
  logger.error('This error will still appear in all three formats', new Error());
  
  // Demonstrate adding new transport at runtime
  console.log('\n=== Adding a new transport ===');
  const newTransport = new ConsoleTransport(LogLevel.INFO, new TextFormatter());
  logger.addTransport(newTransport);
  
  // Reset the logger's minimum level
  logger.setMinLevel(LogLevel.INFO);
  
  logger.info('This info message will now appear in text format from the new transport');
  
  // Close the logger when done
  await logger.close();
  
  console.log('=== Advanced logger example completed ===');
}

// Run the example
main().catch(error => {
  console.error('Unhandled error:', error);
  process.exit(1);
});
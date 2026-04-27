/**
 * Logger utility for structured logging
 */

enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

class Logger {
  private static readonly LOG_LEVEL = process.env.LOG_LEVEL || 'INFO';

  private static isLevelEnabled(level: LogLevel): boolean {
    const levels = [LogLevel.DEBUG, LogLevel.INFO, LogLevel.WARN, LogLevel.ERROR];
    const configuredLevel = levels.indexOf(LogLevel[this.LOG_LEVEL as keyof typeof LogLevel]);
    const currentLevel = levels.indexOf(level);
    return currentLevel >= configuredLevel;
  }

  private static formatMessage(level: LogLevel, message: string, data?: unknown): string {
    const timestamp = new Date().toISOString();
    const dataStr = data ? ` | ${JSON.stringify(data)}` : '';
    return `[${timestamp}] [${level}] ${message}${dataStr}`;
  }

  static debug(message: string, data?: unknown) {
    if (this.isLevelEnabled(LogLevel.DEBUG)) {
      console.log(this.formatMessage(LogLevel.DEBUG, message, data));
    }
  }

  static info(message: string, data?: unknown) {
    if (this.isLevelEnabled(LogLevel.INFO)) {
      console.log(this.formatMessage(LogLevel.INFO, message, data));
    }
  }

  static warn(message: string, data?: unknown) {
    if (this.isLevelEnabled(LogLevel.WARN)) {
      console.warn(this.formatMessage(LogLevel.WARN, message, data));
    }
  }

  static error(message: string, error?: unknown) {
    if (this.isLevelEnabled(LogLevel.ERROR)) {
      const errorData = error instanceof Error ? error.message : error;
      console.error(this.formatMessage(LogLevel.ERROR, message, errorData));
    }
  }

  static testStart(testName: string) {
    this.info(`🧪 Test started: ${testName}`);
  }

  static testEnd(testName: string, passed: boolean = true) {
    const icon = passed ? '✅' : '❌';
    this.info(`${icon} Test ended: ${testName}`);
  }
}

export default Logger;

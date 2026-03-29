export class AppError extends Error {
  public code: string;
  public statusCode: number;
  public details?: unknown;

  constructor(code: string, message: string, statusCode = 500, additionalInfo?: { cause?: unknown; details?: unknown }) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    
    if (additionalInfo?.cause) {
      if (additionalInfo.cause instanceof Error) {
        this.cause = additionalInfo.cause;
      } else {
        this.cause = String(additionalInfo.cause);
      }
    }
    
    if (additionalInfo?.details) {
      this.details = additionalInfo.details;
    }
  }
}

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { registerWaitlist } from '../../src/services/waitlist.service';
import * as sheetsPort from '../../src/ports/sheets.port';
import * as emailPort from '../../src/ports/email.port';

// Mocks
vi.mock('../../src/ports/sheets.port', () => ({
  findByEmail: vi.fn(),
  addToWaitlist: vi.fn(),
}));

vi.mock('../../src/ports/email.port', () => ({
  sendWaitlistConfirmation: vi.fn(),
}));

vi.mock('../../src/lib/logger', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  }
}));

describe('Waitlist Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('Happy Path: email submitted -> sheets row added -> Resend fires', async () => {
    // Arrange: User does NOT exist
    vi.mocked(sheetsPort.findByEmail).mockResolvedValue(false);
    vi.mocked(sheetsPort.addToWaitlist).mockResolvedValue(true);
    vi.mocked(emailPort.sendWaitlistConfirmation).mockResolvedValue(true);

    const email = 'test@example.com';
    const requestId = 'req-123';

    // Act
    const result = await registerWaitlist(email, 'test-source', requestId);

    // Assert
    expect(result).toEqual({ success: true });
    expect(sheetsPort.findByEmail).toHaveBeenCalledWith(email);
    expect(sheetsPort.addToWaitlist).toHaveBeenCalledWith(email, 'test-source');
    expect(emailPort.sendWaitlistConfirmation).toHaveBeenCalledWith(email);
  });

  it('Idempotency Path: duplicate email -> silently returns success, no double send', async () => {
    // Arrange: User ALREADY exists
    vi.mocked(sheetsPort.findByEmail).mockResolvedValue(true);

    const email = 'duplicate@example.com';
    const requestId = 'req-456';

    // Act
    const result = await registerWaitlist(email, 'test-source', requestId);

    // Assert
    expect(result).toEqual({ success: true, alreadyRegistered: true });
    expect(sheetsPort.findByEmail).toHaveBeenCalledWith(email);
    
    // Core constraint: MUST NOT proceed to add or send
    expect(sheetsPort.addToWaitlist).not.toHaveBeenCalled();
    expect(emailPort.sendWaitlistConfirmation).not.toHaveBeenCalled();
  });
});

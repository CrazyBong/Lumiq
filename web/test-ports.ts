import { config } from 'dotenv';
config({ path: '.env.local' });

import { findByEmail, addToWaitlist } from './src/ports/sheets.port';
import { sendWaitlistConfirmation } from './src/ports/email.port';

async function test() {
  const email = 'desktop_test4@lumiq.ai';
  console.log('Testing Sheets findByEmail...');
  try {
    const exists = await findByEmail(email);
    console.log('findByEmail Result:', exists);
  } catch (e) {
    console.error('findByEmail Error:', e);
  }

  console.log('Testing Sheets addToWaitlist...');
  try {
    const added = await addToWaitlist(email, 'test-ports');
    console.log('addToWaitlist Result:', added);
  } catch (e) {
    console.error('addToWaitlist Error:', e);
  }

  console.log('Testing Resend sendWaitlistConfirmation...');
  try {
    const sent = await sendWaitlistConfirmation(email);
    console.log('sendWaitlistConfirmation Result:', sent);
  } catch (e) {
    console.error('sendWaitlistConfirmation Error:', e);
  }
}

test();

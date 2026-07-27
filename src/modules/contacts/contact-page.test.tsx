import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';

import { createPublicCustomerLead } from '@/modules/customer-leads/api/customer-lead.api';
import { getLocalizedAddress } from '@/shared/utils/localized-field';

import { getPublicContact } from './api/contact.api';
import { ContactMap } from './components/contact-section';
import {
  buildContactLeadPayload,
  type ContactFormValues,
  type ContactValidationMessages,
  validateContactForm,
} from './utils/contact-form';
import { getSafeGoogleMapEmbedUrl } from './utils/google-map';

const validationMessages: ContactValidationMessages = {
  fullNameRequired: 'full name required',
  fullNameLength: 'full name too long',
  phoneRequired: 'phone required',
  phoneLength: 'phone too long',
  emailRequired: 'email required',
  emailInvalid: 'email invalid',
  messageRequired: 'message required',
  messageLength: 'message too long',
  consentRequired: 'consent required',
};

const validValues: ContactFormValues = {
  fullName: '  Nguyen Van A  ',
  phoneNumber: '  0900000000  ',
  email: '  customer@example.com  ',
  message: '  Please contact me.  ',
  consentAccepted: true,
  promotionConsentAccepted: false,
};

test('requests only the public Contact content endpoint', async () => {
  const originalFetch = globalThis.fetch;
  const requestedUrls: string[] = [];
  globalThis.fetch = (async (input) => {
    requestedUrls.push(String(input));
    return new Response('null', {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  try {
    assert.equal(await getPublicContact(), null);
    assert.deepEqual(requestedUrls, ['http://localhost:3000/contacts/public']);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('resolves the localized Contact address with a cross-locale fallback', () => {
  const contact = {
    addressEn: '52 Thanh Thai Street',
    addressVi: '',
  };

  assert.equal(getLocalizedAddress(contact, 'en'), '52 Thanh Thai Street');
  assert.equal(getLocalizedAddress(contact, 'vi'), '');
  assert.equal(
    getLocalizedAddress({ ...contact, addressVi: null }, 'vi'),
    '52 Thanh Thai Street',
  );
});

test('validates every required Contact form field and privacy consent', () => {
  assert.deepEqual(
    validateContactForm(
      {
        fullName: ' ',
        phoneNumber: '',
        email: 'not-an-email',
        message: '\n',
        consentAccepted: false,
        promotionConsentAccepted: false,
      },
      validationMessages,
    ),
    {
      fullName: 'full name required',
      phoneNumber: 'phone required',
      email: 'email invalid',
      message: 'message required',
      consentAccepted: 'consent required',
    },
  );
  assert.deepEqual(validateContactForm(validValues, validationMessages), {});
});

test('builds and submits the canonical customer-lead Contact payload', async () => {
  const originalFetch = globalThis.fetch;
  const requests: Array<{ url: string; body: string | null }> = [];
  globalThis.fetch = (async (input, init) => {
    requests.push({
      url: String(input),
      body: typeof init?.body === 'string' ? init.body : null,
    });
    return new Response(
      JSON.stringify({
        id: 'lead-1',
        bmiValue: null,
        bmiCategory: null,
        status: 'new',
      }),
      {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  }) as typeof fetch;

  const payload = buildContactLeadPayload(validValues);

  try {
    await createPublicCustomerLead(payload);
    assert.deepEqual(payload, {
      fullName: 'Nguyen Van A',
      phoneNumber: '0900000000',
      email: 'customer@example.com',
      message: 'Please contact me.',
      source: 'contact_form',
      consentAccepted: true,
      promotionConsentAccepted: false,
    });
    assert.deepEqual(requests, [
      {
        url: 'http://localhost:3000/customer-leads/public',
        body: JSON.stringify(payload),
      },
    ]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('renders a neutral fallback instead of an unsafe or unavailable map', () => {
  const markup = renderToStaticMarkup(
    <ContactMap
      embedUrl="https://example.com/not-google"
      title="Location map"
      unavailableText="Map unavailable"
    />,
  );

  assert.match(markup, /Map unavailable/);
  assert.doesNotMatch(markup, /<iframe/);
  assert.equal(
    getSafeGoogleMapEmbedUrl('https://www.google.com/maps/embed?pb=test'),
    'https://www.google.com/maps/embed?pb=test',
  );
  assert.equal(getSafeGoogleMapEmbedUrl('<iframe>unsafe</iframe>'), null);
});

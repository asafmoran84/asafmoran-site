/**
 * asafmoran.co.il — Site Configuration
 * Centralized feature flags and business settings.
 */

(function () {
  'use strict';

  // Feature flag: Certification status (false = training/studies phase, true = certified active clinic)
  // Default: false. When set to true:
  // - Enables clinic packages, pricing, and fit calls
  // - Displays the "תעודות והסמכות" button after the story in the "עליי" section
  window.IS_CERTIFIED = false;

  // Feature flag: Mentoring for Self-Confidence expansion & Services selection page
  // Default: false. When set to true, enables "שירותים שאני מציע" button,
  // the gold certified mentor sticker badge on hero, and track switching in "איך זה עובד" and "שאלות ותשובות".
  window.IS_MENTOR_ALSO = false;

  // Feature flag: Social media links (Facebook & Instagram) in Contact section
  // Default: false. When set to true, displays Facebook & Instagram buttons in Contact.
  window.IS_SOCIALS_WORKS = true;

  // Social URLs (to be populated when links are provided)
  window.SOCIAL_LINKS = {
    facebook: 'https://www.facebook.com/profile.php?id=61596001993730',
    instagram: 'https://www.instagram.com/asafmoran.official/'
  };

  // Business info
  window.ASAF_CONFIG = {
    phone: '054-4601984',
    whatsapp: '972544601984',
    email: 'asafmoran84@gmail.com'
  };
})();

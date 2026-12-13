/**
 * Kshamtalaya Foundation — Protected Direct QR Portal & Compliance Viewer
 *
 * Security controls implemented client-side (paired with strict CSP in vercel.json):
 * 1. Pinned Foundation identity constants (Payee Name, Mobile, PAN, CSR-1, 80G URN, Official Email).
 * 2. Web Crypto SHA-256 verification of /assets/payment/kshamtalaya-qr.jpg before Blob rendering.
 * 3. Live DOM MutationObserver tamper detection on QR image, merchant details, and GiveIndia URL.
 * 4. Accessible 3D Flip Card state management (QR Scanner <-> Verified Institutional & Bank Details).
 * 5. Externalized CSR-1 / 80G / 12A Certificate Modal viewer (zero inline scripts or event handlers).
 */

const OFFICIAL_EMAIL = 'mail_us@kshamtalaya.org';
const GIVEINDIA_URL = 'https://give.do/fundraisers/idiscover-fellowship-a-9-year-grassroots-educational-leadership-program';
const PINNED_QR_PATH = '/assets/payment/kshamtalaya-qr.jpg';
const PINNED_QR_SHA256 = '0a214632c594b880166ab704fc77dfe322ec2df6da8f3ff3fb08f86492487385';
const PINNED_MERCHANT_NAME = 'KSHAMTALAYA FOUNDATION';
const PINNED_MERCHANT_MOBILE = '9672988844';
const PINNED_ENTITY_PAN = 'AAGCK2341H';
const PINNED_CSR_NUMBER = 'CSR00002738';
const PINNED_80G_URN = 'AAGCK2341H25JP02';

async function computeSha256Hex(buffer) {
  if (!window.crypto || !window.crypto.subtle) {
    return null;
  }
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function triggerTamperLock(reason) {
  const alertEl = document.getElementById('securityTamperBanner');
  if (alertEl) {
    alertEl.textContent = `Security Lock Engaged: ${reason} Please reload the page or contact ${OFFICIAL_EMAIL}.`;
    alertEl.style.display = 'block';
  }
  const qrFrame = document.getElementById('qrCodeContainer');
  if (qrFrame) {
    qrFrame.innerHTML = '';
    const msg = document.createElement('p');
    msg.style.color = '#b91c1c';
    msg.style.fontWeight = '700';
    msg.style.padding = '1.5rem';
    msg.textContent = 'Payment QR blocked due to integrity verification mismatch.';
    qrFrame.appendChild(msg);
  }
  const qrStatus = document.getElementById('qrIntegrityBadge');
  if (qrStatus) {
    qrStatus.textContent = 'Verification Blocked';
    qrStatus.classList.remove('is-verified');
  }
}

function installLinkIntegrityGuard() {
  const giveIndiaLinks = document.querySelectorAll('[data-giveindia-link]');
  giveIndiaLinks.forEach((link) => {
    link.href = GIVEINDIA_URL;
    const obs = new MutationObserver(() => {
      if (link.href !== GIVEINDIA_URL) {
        link.href = GIVEINDIA_URL;
        triggerTamperLock('Unauthorized modification detected on GiveIndia redirect link.');
      }
    });
    obs.observe(link, { attributes: true, attributeFilter: ['href'] });
  });

  // Protect verified back-card institutional fields and official email links against runtime DOM tampering
  const pinnedTextFields = [
    { id: 'backMerchantName', expected: PINNED_MERCHANT_NAME, label: 'Beneficiary legal name' },
    { id: 'backMerchantMobile', expected: PINNED_MERCHANT_MOBILE, label: 'Registered mobile' },
    { id: 'backEntityPan', expected: PINNED_ENTITY_PAN, label: 'Entity PAN' },
    { id: 'backCsrNumber', expected: PINNED_CSR_NUMBER, label: 'CSR-1 number' },
    { id: 'back80gUrn', expected: PINNED_80G_URN, label: '80G URN' },
  ];

  pinnedTextFields.forEach(({ id, expected, label }) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = expected;
    const obs = new MutationObserver(() => {
      if (el.textContent.trim() !== expected) {
        el.textContent = expected;
        triggerTamperLock(`${label} tampering detected.`);
      }
    });
    obs.observe(el, { childList: true, characterData: true, subtree: true });
  });

  const donateSection = document.getElementById('donate');
  if (donateSection) {
    donateSection.querySelectorAll('a[href^="mailto:"]').forEach((mailLink) => {
      const expectedPrefix = `mailto:${OFFICIAL_EMAIL}`;
      if (!mailLink.getAttribute('href')?.toLowerCase().startsWith(expectedPrefix)) {
        triggerTamperLock('Unauthorized modification detected on Foundation email link.');
        return;
      }
      const obs = new MutationObserver(() => {
        const currentHref = (mailLink.getAttribute('href') || '').toLowerCase();
        if (!currentHref.startsWith(expectedPrefix)) {
          mailLink.setAttribute('href', expectedPrefix);
          triggerTamperLock('Foundation contact email link tampering detected.');
        }
      });
      obs.observe(mailLink, { attributes: true, attributeFilter: ['href'] });
    });
  }
}

let activeQrBlobUrl = null;
let qrGuardObserver = null;

async function verifyAndRenderOfficialQr(serverQrConfig) {
  const expectedPath = serverQrConfig?.imagePath || PINNED_QR_PATH;
  const expectedHash = (serverQrConfig?.sha256 || PINNED_QR_SHA256).toLowerCase();
  const merchantName = serverQrConfig?.merchantName || PINNED_MERCHANT_NAME;
  const merchantMobile = serverQrConfig?.mobile || PINNED_MERCHANT_MOBILE;

  if (expectedPath !== PINNED_QR_PATH || expectedHash !== PINNED_QR_SHA256) {
    triggerTamperLock('QR configuration mismatch.');
    return false;
  }

  const qrImg = document.getElementById('qrCodeImage');
  const qrStatus = document.getElementById('qrIntegrityBadge');
  const merchantEl = document.getElementById('qrMerchantName');
  const mobileEl = document.getElementById('qrMerchantMobile');

  if (merchantEl) merchantEl.textContent = merchantName;
  if (mobileEl) mobileEl.textContent = merchantMobile;

  try {
    const res = await fetch(PINNED_QR_PATH, {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const buffer = await res.arrayBuffer();
    const actualHash = await computeSha256Hex(buffer);

    if (actualHash && actualHash !== expectedHash) {
      triggerTamperLock('QR image SHA-256 fingerprint mismatch detected.');
      return false;
    }

    const blob = new Blob([buffer], { type: 'image/jpeg' });
    if (activeQrBlobUrl) {
      URL.revokeObjectURL(activeQrBlobUrl);
    }
    activeQrBlobUrl = URL.createObjectURL(blob);

    if (qrGuardObserver) {
      qrGuardObserver.disconnect();
    }

    if (qrImg) {
      qrImg.src = activeQrBlobUrl;
      qrImg.style.display = 'block';

      qrGuardObserver = new MutationObserver(() => {
        if (qrImg.src !== activeQrBlobUrl) {
          qrGuardObserver.disconnect();
          triggerTamperLock('QR image element tampering detected.');
        }
        if (merchantEl && merchantEl.textContent.trim() !== PINNED_MERCHANT_NAME) {
          merchantEl.textContent = PINNED_MERCHANT_NAME;
          triggerTamperLock('Merchant name tampering detected.');
        }
        if (mobileEl && mobileEl.textContent.trim() !== PINNED_MERCHANT_MOBILE) {
          mobileEl.textContent = PINNED_MERCHANT_MOBILE;
          triggerTamperLock('Merchant mobile number tampering detected.');
        }
      });

      qrGuardObserver.observe(qrImg, { attributes: true, attributeFilter: ['src'] });
      if (merchantEl) qrGuardObserver.observe(merchantEl, { childList: true, characterData: true, subtree: true });
      if (mobileEl) qrGuardObserver.observe(mobileEl, { childList: true, characterData: true, subtree: true });
    }

    if (qrStatus) {
      qrStatus.textContent = 'Official Merchant QR Verified ✓';
      qrStatus.classList.add('is-verified');
    }

    return true;
  } catch {
    triggerTamperLock('Could not verify official QR image checksum.');
    return false;
  }
}

/* ==========================================================================
   3D FLIP CARD INTERACTION (DIRECT QR <-> VERIFIED BANK DETAILS)
   ========================================================================== */

function initQrFlipCard() {
  const flipCard = document.getElementById('qrFlipCard');
  const frontFace = document.getElementById('qrFlipFront');
  const backFace = document.getElementById('qrFlipBack');
  if (!flipCard || !frontFace || !backFace) return;

  function setFlipped(toBank, restoreFocus = false) {
    flipCard.classList.toggle('is-flipped', toBank);
    frontFace.setAttribute('aria-hidden', toBank ? 'true' : 'false');
    backFace.setAttribute('aria-hidden', toBank ? 'false' : 'true');

    if ('inert' in frontFace) {
      frontFace.inert = toBank;
      backFace.inert = !toBank;
    }

    if (restoreFocus) {
      const targetBtn = toBank
        ? document.getElementById('flipToQrBtn')
        : document.getElementById('flipToBankBtn');
      if (targetBtn) {
        setTimeout(() => targetBtn.focus({ preventScroll: true }), 120);
      }
    }
  }

  // Initialize non-flipped state properly
  setFlipped(false, false);

  flipCard.querySelectorAll('[data-flip-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const action = btn.getAttribute('data-flip-action');
      setFlipped(action === 'to-bank', e.detail === 0);
    });
  });
}

/* ==========================================================================
   COMPLIANCE CERTIFICATE VIEWER MODAL
   ========================================================================== */

function initCertificateViewer() {
  const CERTIFICATES_DATA = {
    csr1: {
      id: 'csr1',
      title: 'Approval Letter for Form CSR-1',
      badge: 'MCA Approved • Form CSR-1',
      authority: 'Ministry of Corporate Affairs (RoC - Jaipur)',
      ref: 'CSR00002738 (SRN: T14918551)',
      pdfUrl: '/certificates/csr-registration.pdf',
      filename: 'CSR-1_Registration_Kshamtalaya.pdf',
    },
    '80g': {
      id: '80g',
      title: '80G Tax Exemption Certificate',
      badge: '50% Tax Relief • Section 80G',
      authority: 'Income Tax Department, Govt of India (ITBA)',
      ref: 'ITBA/EXM/F/EXM44/2025-26/1087166745(1)',
      pdfUrl: '/certificates/80g-certificate.pdf',
      filename: '80G_Certificate_Kshamtalaya.pdf',
    },
    '12a': {
      id: '12a',
      title: '12A Income Tax Registration',
      badge: 'Charitable Trust • Section 12A / 12AA',
      authority: 'Income Tax Department, Govt of India (ITBA)',
      ref: 'ITBA/EXM/F/EXM44/2025-26/1087166735(1)',
      pdfUrl: '/certificates/12aa-certificate.pdf',
      filename: '12AA_Certificate_Kshamtalaya.pdf',
    },
  };

  const certModal = document.getElementById('certModal');
  if (!certModal) return;

  const certModalBackdrop = document.getElementById('certModalBackdrop');
  const certModalClose = document.getElementById('certModalClose');
  const certModalBadge = document.getElementById('certModalBadge');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalAuthority = document.getElementById('certModalAuthority');
  const certModalRef = document.getElementById('certModalRef');
  const certModalIframe = document.getElementById('certModalIframe');
  const certModalLoader = document.getElementById('certModalLoader');
  const certModalNewTab = document.getElementById('certModalNewTab');
  const certModalDownload = document.getElementById('certModalDownload');
  const certTabs = document.querySelectorAll('[data-switch-cert]');

  let loaderTimeout = null;

  function updateModal(certId) {
    const data = CERTIFICATES_DATA[certId];
    if (!data) return;

    if (certModalBadge) certModalBadge.textContent = data.badge;
    if (certModalTitle) certModalTitle.textContent = data.title;
    if (certModalAuthority) certModalAuthority.textContent = data.authority;
    if (certModalRef) certModalRef.textContent = data.ref;
    if (certModalNewTab) certModalNewTab.href = data.pdfUrl;
    if (certModalDownload) {
      certModalDownload.href = data.pdfUrl;
      certModalDownload.setAttribute('download', data.filename);
    }

    certTabs.forEach((tab) => {
      const isSelected = tab.getAttribute('data-switch-cert') === certId;
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    if (certModalLoader) certModalLoader.classList.remove('hidden');
    if (certModalIframe) certModalIframe.src = data.pdfUrl;

    clearTimeout(loaderTimeout);
    loaderTimeout = setTimeout(() => {
      if (certModalLoader) certModalLoader.classList.add('hidden');
    }, 3500);
  }

  function openModal(certId) {
    updateModal(certId || 'csr1');
    certModal.classList.add('active');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    certModal.classList.remove('active');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    clearTimeout(loaderTimeout);
    if (certModalIframe) certModalIframe.src = '';
  }

  if (certModalIframe && certModalLoader) {
    certModalIframe.addEventListener('load', () => {
      if (certModalIframe.src && certModalIframe.src !== 'about:blank' && !certModalIframe.src.endsWith('/')) {
        certModalLoader.classList.add('hidden');
      }
    });
  }

  document.querySelectorAll('[data-open-cert]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.getAttribute('data-open-cert'));
    });
  });

  certTabs.forEach((tab) => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      updateModal(tab.getAttribute('data-switch-cert'));
    });
  });

  if (certModalClose) certModalClose.addEventListener('click', closeModal);
  if (certModalBackdrop) certModalBackdrop.addEventListener('click', closeModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal.classList.contains('active')) {
      closeModal();
    }
  });

  const urlParams = new URLSearchParams(window.location.search);
  const certParam = urlParams.get('cert') || (window.location.hash ? window.location.hash.replace('#', '') : null);
  if (certParam && CERTIFICATES_DATA[certParam]) {
    setTimeout(() => openModal(certParam), 300);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  installLinkIntegrityGuard();
  verifyAndRenderOfficialQr({
    imagePath: PINNED_QR_PATH,
    sha256: PINNED_QR_SHA256,
    merchantName: PINNED_MERCHANT_NAME,
    mobile: PINNED_MERCHANT_MOBILE,
  });
  initQrFlipCard();
  initCertificateViewer();
});

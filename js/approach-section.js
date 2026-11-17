/**
 * ==============================================================================
 * KSHAMTALAYA — Approach Section Interactive Controller
 * Connects Philosophy Foundations (01 Learning, 02 Well-being, 03 Governance)
 * with the Three Strategy Architecture Pillars (01, 02, 03).
 * ==============================================================================
 */

export function initApproachSection() {
  const section = document.getElementById('approach');
  if (!section) return;

  const foundationPills = section.querySelectorAll('.foundation-pill');
  const pillars = section.querySelectorAll('.strategy-pillar');
  const connectorNodes = section.querySelectorAll('.connector-node');

  if (!foundationPills.length || !pillars.length) return;

  // Map foundation indexes to pillar indexes
  const foundationToPillar = {
    'learning': '01',
    'wellbeing': '02',
    'governance': '03'
  };

  function activateFoundation(foundationKey) {
    // Update pills
    foundationPills.forEach(pill => {
      const isMatch = pill.dataset.foundation === foundationKey;
      pill.classList.toggle('active', isMatch);
      pill.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    const targetPillarId = foundationToPillar[foundationKey];

    // Highlight pillar
    pillars.forEach(pillar => {
      const isMatch = pillar.dataset.pillar === targetPillarId;
      if (isMatch) {
        pillar.classList.add('pillar--focused');
        pillar.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease';
        pillar.style.transform = 'translateY(-6px)';
      } else {
        pillar.classList.remove('pillar--focused');
        pillar.style.transform = '';
      }
    });

    // Highlight connector node
    connectorNodes.forEach((node, idx) => {
      const nodeNum = (idx + 1).toString().padStart(2, '0');
      if (nodeNum === targetPillarId) {
        node.style.transform = 'scale(1.5)';
      } else {
        node.style.transform = '';
      }
    });
  }

  // Click on foundation pills
  foundationPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const foundation = pill.dataset.foundation;
      activateFoundation(foundation);
    });
  });

  // Hover over pillars to sync with philosophy card
  pillars.forEach(pillar => {
    pillar.addEventListener('mouseenter', () => {
      const pillarId = pillar.dataset.pillar;
      let matchingFoundation = 'learning';
      if (pillarId === '02') matchingFoundation = 'wellbeing';
      if (pillarId === '03') matchingFoundation = 'governance';
      activateFoundation(matchingFoundation);
    });

    pillar.addEventListener('mouseleave', () => {
      pillar.style.transform = '';
    });
  });
}

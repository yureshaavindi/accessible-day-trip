const { listDestinations } = require('./destinationService');

const ACCESSIBILITY_FIELDS = {
  'step-free': 'stepFreeAccess',
  wheelchair: 'wheelchairAccess',
  'accessible-toilets': 'accessibleToilets'
};

function normaliseAccessibilityNeeds(value) {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

function recommend({ budget, accessibilityNeeds = [], interests = [], limit = 10 }) {
  const needs = normaliseAccessibilityNeeds(accessibilityNeeds);
  const uniqueInterests = [...new Set(interests)];
  const candidates = listDestinations({ budget });

  return candidates
    .filter((destination) => needs.every((need) => {
      const field = ACCESSIBILITY_FIELDS[need];
      return field && destination.accessibility[field] === 'yes';
    }))
    .map((destination) => {
      const matchedInterests = uniqueInterests.filter((interest) => destination.categories.includes(interest));
      const budgetMatch = destination.budgetLevel === budget;
      const score = Math.min(100, Math.max(0, (budgetMatch ? 50 : 0) + matchedInterests.length * 25));
      const explanations = [];

      if (budgetMatch) explanations.push(`Matches the ${budget} budget.`);
      if (matchedInterests.length) explanations.push(`Matches interests: ${matchedInterests.join(', ')}.`);
      if (needs.length) explanations.push('Meets all requested accessibility requirements based on the available data.');

      return {
        destination,
        matchScore: score,
        explanation: explanations.length ? explanations.join(' ') : 'No preference match was recorded; verify details before travel.'
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore || a.destination.name.localeCompare(b.destination.name))
    .slice(0, limit);
}

module.exports = { ACCESSIBILITY_FIELDS, recommend };

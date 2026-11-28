const destinations = require('../data/destinations.json');

function listDestinations(filters = {}) {
  return destinations.filter((destination) => {
    if (filters.budget && destination.budgetLevel !== filters.budget) {
      return false;
    }
    if (filters.category && !destination.categories.includes(filters.category)) {
      return false;
    }
    return true;
  });
}

function findDestination(id) {
  return destinations.find((destination) => destination.id === id);
}

module.exports = { listDestinations, findDestination };

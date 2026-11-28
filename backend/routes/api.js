const express = require('express');
const { listDestinations, findDestination } = require('../services/destinationService');
const { ACCESSIBILITY_FIELDS, recommend } = require('../services/recommendationService');

const router = express.Router();
const BUDGETS = new Set(['low', 'medium', 'high']);
const CATEGORIES = new Set(['beach', 'surfing', 'nature', 'scenic', 'hiking', 'heritage', 'culture', 'coast', 'history', 'wildlife']);
const ACCESSIBILITY = new Set(Object.keys(ACCESSIBILITY_FIELDS));

function validationError(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

function validateBudget(value) {
  if (value !== undefined && !BUDGETS.has(value)) throw validationError('budget must be one of: low, medium, high');
}

function validateRecommendationInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw validationError('request body must be a JSON object');
  validateBudget(body.budget);
  const needs = body.accessibilityNeeds === undefined ? [] : (Array.isArray(body.accessibilityNeeds) ? body.accessibilityNeeds : [body.accessibilityNeeds]);
  if (needs.some((need) => !ACCESSIBILITY.has(need))) throw validationError('accessibilityNeeds contains an unsupported value');
  const interests = body.interests === undefined ? [] : body.interests;
  if (!Array.isArray(interests) || interests.some((interest) => !CATEGORIES.has(interest))) throw validationError('interests must be an array of supported categories');
  const limit = body.limit === undefined ? 10 : body.limit;
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) throw validationError('limit must be an integer from 1 to 50');
  return { budget: body.budget, accessibilityNeeds: needs, interests, limit };
}

router.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'travelease-lk-backend' });
});

router.get('/destinations', (req, res, next) => {
  try {
    validateBudget(req.query.budget);
    if (req.query.category && !CATEGORIES.has(req.query.category)) throw validationError('category is unsupported');
    res.json({ data: listDestinations({ budget: req.query.budget, category: req.query.category }) });
  } catch (error) {
    next(error);
  }
});

router.get('/destinations/:id', (req, res) => {
  const destination = findDestination(req.params.id);
  if (!destination) return res.status(404).json({ error: 'Destination not found' });
  return res.json({ data: destination });
});

router.post('/recommendations', (req, res, next) => {
  try {
    const input = validateRecommendationInput(req.body);
    const recommendations = recommend(input);
    res.json({ data: recommendations, meta: { count: recommendations.length } });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

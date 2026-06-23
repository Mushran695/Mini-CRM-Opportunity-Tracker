const express = require('express');
const { body, query, param } = require('express-validator');
const {
  getOpportunities,
  createOpportunity,
  getOpportunityById,
  updateOpportunity,
  deleteOpportunity,
} = require('../controllers/opportunityController');
const { validateRequest } = require('../middleware/validateMiddleware');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get(
  '/',
  [
    query('stage').optional({ checkFalsy: true }).isIn(['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost']),
    query('priority').optional({ checkFalsy: true }).isIn(['Low', 'Medium', 'High']),
    query('page').optional({ checkFalsy: true }).isInt({ min: 1 }).toInt(),
    query('limit').optional({ checkFalsy: true }).isInt({ min: 1, max: 100 }).toInt(),
    query('sortBy').optional({ checkFalsy: true }).isString(),
  ],
  validateRequest,
  getOpportunities
);

router.post(
  '/',
  [
    body('customerName').trim().notEmpty().withMessage('Customer name is required'),
    body('requirement').trim().notEmpty().withMessage('Requirement is required'),
    body('contactEmail').optional({ checkFalsy: true }).isEmail().withMessage('Valid contact email is required'),
    body('estimatedValue').optional().isFloat({ min: 0 }).withMessage('Estimated value must be 0 or greater'),
    body('stage').optional().isIn(['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost']),
    body('priority').optional().isIn(['Low', 'Medium', 'High']),
    body('nextFollowUpDate').optional().isISO8601().toDate().withMessage('Follow up date must be a valid date'),
  ],
  validateRequest,
  createOpportunity
);

router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Valid opportunity ID is required')],
  validateRequest,
  getOpportunityById
);

router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Valid opportunity ID is required'),
    body('customerName').optional().trim().notEmpty().withMessage('Customer name cannot be empty'),
    body('requirement').optional().trim().notEmpty().withMessage('Requirement cannot be empty'),
    body('contactEmail').optional({ checkFalsy: true }).isEmail().withMessage('Valid contact email is required'),
    body('estimatedValue').optional().isFloat({ min: 0 }).withMessage('Estimated value must be 0 or greater'),
    body('stage').optional().isIn(['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost']),
    body('priority').optional().isIn(['Low', 'Medium', 'High']),
    body('nextFollowUpDate').optional().isISO8601().toDate().withMessage('Follow up date must be a valid date'),
  ],
  validateRequest,
  updateOpportunity
);

router.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Valid opportunity ID is required')],
  validateRequest,
  deleteOpportunity
);

module.exports = router;

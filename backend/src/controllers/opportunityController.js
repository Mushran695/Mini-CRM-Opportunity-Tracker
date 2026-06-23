const Opportunity = require('../models/Opportunity');
const asyncHandler = require('../utils/asyncHandler');

const getOpportunities = asyncHandler(async (req, res) => {
  const { stage, priority, page = 1, limit = 20, sortBy = 'createdAt' } = req.query;
  const query = {};

  if (stage) query.stage = stage;
  if (priority) query.priority = priority;

  const sortOrder = sortBy.startsWith('-') ? { [sortBy.slice(1)]: -1 } : { [sortBy]: 1 };
  const skip = (Number(page) - 1) * Number(limit);

  const opportunities = await Opportunity.find(query)
    .populate('owner', 'name')
    .sort(sortOrder)
    .skip(skip)
    .limit(Number(limit));

  res.status(200).json({ success: true, data: { opportunities } });
});

const createOpportunity = asyncHandler(async (req, res) => {
  const {
    customerName,
    contactName,
    contactEmail,
    contactPhone,
    requirement,
    estimatedValue,
    stage,
    priority,
    nextFollowUpDate,
    notes,
  } = req.body;

  const opportunity = await Opportunity.create({
    owner: req.user.id,
    customerName,
    contactName,
    contactEmail,
    contactPhone,
    requirement,
    estimatedValue,
    stage,
    priority,
    nextFollowUpDate,
    notes,
  });

  const created = await opportunity.populate('owner', 'name');

  res.status(201).json({ success: true, data: created });
});

const getOpportunityById = asyncHandler(async (req, res) => {
  const opportunity = await Opportunity.findById(req.params.id).populate('owner', 'name');
  if (!opportunity) {
    return res.status(404).json({ success: false, message: 'Opportunity not found' });
  }
  res.status(200).json({ success: true, data: opportunity });
});

const updateOpportunity = asyncHandler(async (req, res) => {
  const opportunity = await Opportunity.findById(req.params.id);
  if (!opportunity) {
    return res.status(404).json({ success: false, message: 'Opportunity not found' });
  }

  if (opportunity.owner.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: 'Forbidden: not owner' });
  }

  const fieldsToUpdate = [
    'customerName',
    'contactName',
    'contactEmail',
    'contactPhone',
    'requirement',
    'estimatedValue',
    'stage',
    'priority',
    'nextFollowUpDate',
    'notes',
  ];

  fieldsToUpdate.forEach((field) => {
    if (req.body[field] !== undefined) {
      opportunity[field] = req.body[field];
    }
  });

  const updated = await opportunity.save();
  const populated = await updated.populate('owner', 'name');

  res.status(200).json({ success: true, data: populated });
});

const deleteOpportunity = asyncHandler(async (req, res) => {
  const opportunity = await Opportunity.findById(req.params.id);
  if (!opportunity) {
    return res.status(404).json({ success: false, message: 'Opportunity not found' });
  }

  if (opportunity.owner.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: 'Forbidden: not owner' });
  }

  await opportunity.deleteOne();

  res.status(200).json({ success: true, data: { message: 'Opportunity deleted successfully' } });
});

module.exports = {
  getOpportunities,
  createOpportunity,
  getOpportunityById,
  updateOpportunity,
  deleteOpportunity,
};

const mongoose = require('mongoose');
const FinancialRecord = require('../models/FinancialRecord');
const ApiError = require('../utils/ApiError');

function buildRecordFilter(query) {
  const filter = { deletedAt: null };
  if (query.type) filter.type = query.type;
  if (query.category) filter.category = new RegExp(`^${escapeRegex(query.category)}$`, 'i');
  if (query.dateFrom || query.dateTo) {
    filter.date = {};
    if (query.dateFrom) filter.date.$gte = new Date(query.dateFrom);
    if (query.dateTo) filter.date.$lte = new Date(query.dateTo);
  }
  return filter;
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function listRecords(query) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 20));
  const skip = (page - 1) * limit;
  const filter = buildRecordFilter(query);

  const [items, total] = await Promise.all([
    FinancialRecord.find(filter)
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('createdBy', 'email fullName')
      .lean(),
    FinancialRecord.countDocuments(filter),
  ]);

  return {
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
  };
}

async function getRecordById(id) {
  const doc = await FinancialRecord.findOne({ _id: id, deletedAt: null })
    .populate('createdBy', 'email fullName')
    .lean();
  if (!doc) throw new ApiError(404, 'Record not found');
  return doc;
}

async function createRecord(payload, createdById) {
  const doc = await FinancialRecord.create({
    amount: payload.amount,
    type: payload.type,
    category: payload.category,
    date: new Date(payload.date),
    notes: payload.notes || '',
    createdBy: createdById,
  });
  return doc.populate('createdBy', 'email fullName');
}

async function updateRecord(id, updates) {
  const doc = await FinancialRecord.findOne({ _id: id, deletedAt: null });
  if (!doc) throw new ApiError(404, 'Record not found');
  if (updates.amount !== undefined) doc.amount = updates.amount;
  if (updates.type) doc.type = updates.type;
  if (updates.category) doc.category = updates.category;
  if (updates.date) doc.date = new Date(updates.date);
  if (updates.notes !== undefined) doc.notes = updates.notes;
  await doc.save();
  return FinancialRecord.findById(doc._id).populate('createdBy', 'email fullName').lean();
}

async function softDeleteRecord(id) {
  if (!mongoose.isValidObjectId(id)) throw new ApiError(400, 'Invalid record id');
  const doc = await FinancialRecord.findOne({ _id: id, deletedAt: null });
  if (!doc) throw new ApiError(404, 'Record not found');
  await doc.softDelete();
  return { id: doc._id, deleted: true };
}

module.exports = {
  listRecords,
  getRecordById,
  createRecord,
  updateRecord,
  softDeleteRecord,
  buildRecordFilter,
};

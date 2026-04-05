const recordService = require('../services/record.service');
const asyncHandler = require('../utils/asyncHandler');

const list = asyncHandler(async (req, res) => {
  const result = await recordService.listRecords(req.query);
  res.json(result);
});

const getById = asyncHandler(async (req, res) => {
  const doc = await recordService.getRecordById(req.params.id);
  res.json(doc);
});

const create = asyncHandler(async (req, res) => {
  const doc = await recordService.createRecord(req.body, req.user._id);
  res.status(201).json(doc);
});

const update = asyncHandler(async (req, res) => {
  const doc = await recordService.updateRecord(req.params.id, req.body);
  res.json(doc);
});

const remove = asyncHandler(async (req, res) => {
  const result = await recordService.softDeleteRecord(req.params.id);
  res.json(result);
});

module.exports = { list, getById, create, update, remove };

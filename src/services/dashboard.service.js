const FinancialRecord = require('../models/FinancialRecord');

const MS_DAY = 24 * 60 * 60 * 1000;

async function summary(query) {
  const match = { deletedAt: null };
  if (query.dateFrom || query.dateTo) {
    match.date = {};
    if (query.dateFrom) match.date.$gte = new Date(query.dateFrom);
    if (query.dateTo) match.date.$lte = new Date(query.dateTo);
  }

  const [totals, byCategory] = await Promise.all([
    FinancialRecord.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
        },
      },
    ]),
    FinancialRecord.aggregate([
      { $match: match },
      {
        $group: {
          _id: { category: '$category', type: '$type' },
          total: { $sum: '$amount' },
        },
      },
      { $sort: { total: -1 } },
    ]),
  ]);

  let totalIncome = 0;
  let totalExpense = 0;
  for (const row of totals) {
    if (row._id === 'income') totalIncome = row.total;
    if (row._id === 'expense') totalExpense = row.total;
  }

  const categoryTotals = byCategory.map((c) => ({
    category: c._id.category,
    type: c._id.type,
    total: c.total,
  }));

  return {
    totalIncome,
    totalExpenses: totalExpense,
    netBalance: totalIncome - totalExpense,
    categoryTotals,
    period: {
      dateFrom: query.dateFrom || null,
      dateTo: query.dateTo || null,
    },
  };
}

async function recent(limit = 10) {
  const n = Math.min(50, Math.max(1, parseInt(limit, 10) || 10));
  return FinancialRecord.find({ deletedAt: null })
    .sort({ date: -1, createdAt: -1 })
    .limit(n)
    .populate('createdBy', 'email fullName')
    .lean();
}

function startOfWeek(d) {
  const x = new Date(d);
  const day = x.getDay();
  const diff = (day + 6) % 7;
  x.setDate(x.getDate() - diff);
  x.setHours(0, 0, 0, 0);
  return x;
}

function startOfMonth(d) {
  const x = new Date(d);
  x.setDate(1);
  x.setHours(0, 0, 0, 0);
  return x;
}

async function trends(granularity, query) {
  const g = granularity === 'week' ? 'week' : 'month';
  const now = new Date();
  const rangeStart =
    g === 'week'
      ? new Date(now.getTime() - 12 * 7 * MS_DAY)
      : new Date(now.getFullYear(), now.getMonth() - 11, 1);

  const fromRaw = query.dateFrom ? new Date(query.dateFrom) : null;
  const toRaw = query.dateTo ? new Date(query.dateTo) : null;
  const from = fromRaw && !Number.isNaN(fromRaw.getTime()) ? fromRaw : rangeStart;
  const match = { deletedAt: null, date: { $gte: from } };
  if (toRaw && !Number.isNaN(toRaw.getTime())) {
    match.date.$lte = toRaw;
  }

  const rows = await FinancialRecord.find(match).select('amount type date').lean();

  const buckets = new Map();

  for (const r of rows) {
    const d = new Date(r.date);
    let key;
    if (g === 'week') {
      const s = startOfWeek(d);
      key = s.toISOString().slice(0, 10);
    } else {
      const s = startOfMonth(d);
      key = `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, '0')}`;
    }
    if (!buckets.has(key)) {
      buckets.set(key, { period: key, income: 0, expense: 0 });
    }
    const b = buckets.get(key);
    if (r.type === 'income') b.income += r.amount;
    else b.expense += r.amount;
  }

  const series = Array.from(buckets.values()).sort((a, b) => a.period.localeCompare(b.period));
  for (const b of series) {
    b.net = b.income - b.expense;
  }

  return { granularity: g, series };
}

module.exports = { summary, recent, trends };

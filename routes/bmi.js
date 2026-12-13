const express = require('express');
const { calculateBMI, getCategory } = require('../utils/bmi');
const router = express.Router();
router.get('/', (req, res) => {
  res.render('index', { result: null, error: null });
});
router.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);
  if (!(weight > 0 && Number.isFinite(weight) && height > 0 && height <= 3)) {
    return res.status(400).render('index', {
      result: null,
      error: 'Enter a positive weight (kg) and a height in meters (3 or less).'
    });
  }
  const bmi = calculateBMI(weight, height);
  res.render('index', { result: { bmi, ...getCategory(bmi) }, error: null });
});
module.exports = router;
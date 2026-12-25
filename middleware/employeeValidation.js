const validateEmployee = (req, res, next) => {
  const { name, email, department, status } = req.body || {};
  if (!name || !email || !department) {
    return res.status(400).json({ message: 'name, email, and department are required' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'invalid email format' });
  }
  const allowedStatus = ['Active', 'Inactive'];
  if (status !== undefined && !allowedStatus.includes(status)) {
    return res.status(400).json({ message: `invalid status. Allowed: ${allowedStatus.join(', ')}` });
  }
  next();
};

const validateSupportAgent = (req, res, next) => {
  const { name, email, expertise, availabilityStatus } = req.body || {};
  if (!name || !email || !expertise) {
    return res.status(400).json({ message: 'name, email, and expertise are required' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'invalid email format' });
  }
  const allowedAvailability = ['Available', 'Busy', 'Offline'];
  if (availabilityStatus !== undefined && !allowedAvailability.includes(availabilityStatus)) {
    return res.status(400).json({ message: `invalid availabilityStatus. Allowed: ${allowedAvailability.join(', ')}` });
  }
  next();
};

module.exports = {
  validateEmployee,
  validateSupportAgent
};


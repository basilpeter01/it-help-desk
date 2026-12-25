const fs = require('fs').promises;
const path = require('path');

const filepath = path.join(__dirname, '../data/supportAgents.json');

let supportAgents = [];
let nextId = 1;

async function saveSupportAgents() {
  await fs.writeFile(filepath, JSON.stringify(supportAgents, null, 2));
}

async function loadSupportAgents() {
  try {
    const data = await fs.readFile(filepath, 'utf8');
    supportAgents = data.trim() ? JSON.parse(data) : [];
  } catch (error) {
    if (error.code === 'ENOENT') {
      supportAgents = [];
      await saveSupportAgents();
    } else {
      throw error;
    }
  }

  supportAgents.forEach((a) => {
    const num = Number(String(a.agentId || '').slice(3));
    if (!Number.isNaN(num) && num >= nextId) {
      nextId = num + 1;
    }
  });
}

const createSupportAgent = async (req, res) => {
  try {
    const { name, email, expertise, availabilityStatus = 'Available' } = req.body;
    const duplicate = supportAgents.find((a) => a.email.toLowerCase() === email.toLowerCase());
    if (duplicate) {
      return res.status(409).json({ message: 'support agent with this email already exists' });
    }

    const agent = {
      agentId: 'AGT' + String(nextId++).padStart(3, '0'),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      expertise: Array.isArray(expertise) ? expertise : String(expertise).trim(),
      availabilityStatus
    };

    supportAgents.push(agent);
    await saveSupportAgents();

    return res.status(201).json({
      message: 'support agent registered successfully',
      data: agent
    });
  } catch (error) {
    return res.status(500).json({ message: 'error registering support agent', error: error.message });
  }
};

const getSupportAgents = (req, res) => {
  const { status } = req.query;
  if (status !== undefined) {
    const allowed = ['Available', 'Busy', 'Offline'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: `invalid status filter. Allowed: ${allowed.join(', ')}` });
    }
    return res.json(supportAgents.filter((a) => a.availabilityStatus === status));
  }
  return res.json(supportAgents);
};

module.exports = {
  loadSupportAgents,
  createSupportAgent,
  getSupportAgents
};


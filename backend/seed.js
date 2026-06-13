const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Lead = require('./models/Lead');

dotenv.config();

const sampleLeads = [
  {
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '555-0101',
    source: 'Website',
    status: 'new',
    message: 'Interested in your premium consulting package. Please send more details.',
    notes: [
      { text: 'Initial inquiry received via website contact form.' }
    ]
  },
  {
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '555-0102',
    source: 'Referral',
    status: 'contacted',
    message: 'Referred by Mike from TechCorp. Looking for business automation solutions.',
    notes: [
      { text: 'Called client - interested in demo next week.' },
      { text: 'Follow-up email sent with pricing details.' }
    ]
  },
  {
    name: 'Michael Chen',
    email: 'mchen@email.com',
    phone: '555-0103',
    source: 'Social Media',
    status: 'converted',
    message: 'Saw your ad on LinkedIn. Need CRM implementation for my startup.',
    notes: [
      { text: 'Had a great discovery call.' },
      { text: 'Contract signed - onboarding next Monday.' }
    ]
  },
  {
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '555-0104',
    source: 'Advertisement',
    status: 'new',
    message: 'Found you through Google Ads. Need a quote for small business package.',
    notes: []
  },
  {
    name: 'Robert Wilson',
    email: 'rwilson@email.com',
    phone: '555-0105',
    source: 'Other',
    status: 'contacted',
    message: 'Attended your webinar last week. Following up on the offer discussed.',
    notes: [
      { text: 'Sent webinar follow-up materials.' },
      { text: 'Scheduled product demo for Friday.' }
    ]
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding');

    await Lead.deleteMany({});
    console.log('Cleared existing leads');

    const leads = await Lead.insertMany(sampleLeads);
    console.log(`Seeded ${leads.length} sample leads successfully`);

    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err.message);
    process.exit(1);
  }
}

seed();
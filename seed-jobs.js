const { MongoClient } = require('mongodb');
const { v4: uuidv4 } = require('uuid');

const uri = process.env.MONGO_URL || 'mongodb://localhost:27017';
const dbName = process.env.DB_NAME || 'careers_db';

const sampleJobs = [
  {
    jobId: uuidv4(),
    title: 'Senior Software Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'Full-time',
    description: 'We are looking for a talented Senior Software Engineer to join our growing team. You will work on cutting-edge technologies and build scalable solutions that impact millions of users.',
    responsibilities: [
      'Design and develop scalable web applications',
      'Collaborate with cross-functional teams to define and implement new features',
      'Write clean, maintainable, and efficient code',
      'Mentor junior developers and conduct code reviews',
      'Participate in architectural decisions and technical planning'
    ],
    requirements: [
      '5+ years of experience in software development',
      'Strong proficiency in JavaScript, React, and Node.js',
      'Experience with cloud platforms (AWS, GCP, or Azure)',
      'Excellent problem-solving and communication skills',
      'Bachelor\'s degree in Computer Science or related field'
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    jobId: uuidv4(),
    title: 'Product Manager',
    department: 'Product',
    location: 'New York, NY',
    type: 'Full-time',
    description: 'Join our product team to help shape the future of our products. You will work closely with engineering, design, and business teams to deliver exceptional user experiences.',
    responsibilities: [
      'Define product strategy and roadmap',
      'Gather and prioritize product requirements',
      'Work with engineering and design teams to deliver products',
      'Analyze market trends and competitor products',
      'Define success metrics and track product performance'
    ],
    requirements: [
      '3+ years of product management experience',
      'Strong analytical and problem-solving skills',
      'Excellent communication and leadership abilities',
      'Experience with agile development methodologies',
      'Technical background is a plus'
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    jobId: uuidv4(),
    title: 'UX Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description: 'We\'re seeking a creative UX Designer to craft beautiful and intuitive user experiences. You will collaborate with product and engineering teams to create designs that delight our users.',
    responsibilities: [
      'Create user-centered designs through research and feedback',
      'Develop wireframes, prototypes, and high-fidelity mockups',
      'Collaborate with product managers and engineers',
      'Conduct user research and usability testing',
      'Maintain and evolve our design system'
    ],
    requirements: [
      '3+ years of UX/UI design experience',
      'Proficiency in design tools (Figma, Sketch, Adobe XD)',
      'Strong portfolio demonstrating design process',
      'Understanding of web and mobile design principles',
      'Excellent communication and presentation skills'
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    jobId: uuidv4(),
    title: 'Data Scientist',
    department: 'Data & Analytics',
    location: 'Boston, MA',
    type: 'Full-time',
    description: 'Join our data science team to extract insights from large datasets and build predictive models. You will work on challenging problems and help drive data-driven decision making.',
    responsibilities: [
      'Analyze large datasets to identify trends and patterns',
      'Build and deploy machine learning models',
      'Collaborate with product and engineering teams',
      'Communicate findings to stakeholders',
      'Develop data pipelines and automation tools'
    ],
    requirements: [
      'Master\'s or PhD in a quantitative field',
      '3+ years of data science experience',
      'Strong programming skills in Python or R',
      'Experience with ML frameworks (TensorFlow, PyTorch)',
      'Excellent analytical and problem-solving skills'
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    jobId: uuidv4(),
    title: 'Marketing Manager',
    department: 'Marketing',
    location: 'Los Angeles, CA',
    type: 'Full-time',
    description: 'We\'re looking for an experienced Marketing Manager to lead our marketing initiatives. You will develop and execute marketing strategies to drive brand awareness and customer acquisition.',
    responsibilities: [
      'Develop and implement marketing strategies',
      'Manage digital marketing campaigns',
      'Analyze campaign performance and optimize ROI',
      'Collaborate with sales and product teams',
      'Manage marketing budget and resources'
    ],
    requirements: [
      '5+ years of marketing experience',
      'Strong knowledge of digital marketing channels',
      'Experience with marketing automation tools',
      'Excellent analytical and communication skills',
      'Bachelor\'s degree in Marketing or related field'
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    jobId: uuidv4(),
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Seattle, WA',
    type: 'Full-time',
    description: 'Join our infrastructure team to build and maintain scalable cloud infrastructure. You will work on automation, monitoring, and continuous integration/deployment pipelines.',
    responsibilities: [
      'Design and maintain cloud infrastructure',
      'Implement CI/CD pipelines',
      'Monitor system performance and reliability',
      'Automate deployment and scaling processes',
      'Ensure security and compliance'
    ],
    requirements: [
      '3+ years of DevOps experience',
      'Strong knowledge of AWS, Docker, and Kubernetes',
      'Experience with infrastructure as code (Terraform, CloudFormation)',
      'Proficiency in scripting languages (Python, Bash)',
      'Understanding of security best practices'
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

async function seedJobs() {
  let client;
  try {
    client = new MongoClient(uri);
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db(dbName);
    const jobsCollection = db.collection('jobs');

    // Clear existing jobs
    await jobsCollection.deleteMany({});
    console.log('Cleared existing jobs');

    // Insert sample jobs
    const result = await jobsCollection.insertMany(sampleJobs);
    console.log(`Successfully inserted ${result.insertedCount} jobs`);

    // Display inserted jobs
    const jobs = await jobsCollection.find({}).toArray();
    console.log('\nInserted jobs:');
    jobs.forEach((job, index) => {
      console.log(`${index + 1}. ${job.title} - ${job.department} (${job.location})`);
    });

  } catch (error) {
    console.error('Error seeding jobs:', error);
  } finally {
    if (client) {
      await client.close();
      console.log('\nDatabase connection closed');
    }
  }
}

seedJobs();

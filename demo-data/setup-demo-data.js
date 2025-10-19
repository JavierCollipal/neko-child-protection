#!/usr/bin/env node

/**
 * Demo Data Setup for Neko Child Protection Platform
 *
 * This script creates safe DEMO data for testing and demonstration.
 * NO real intelligence data, NO real victim information!
 */

require('dotenv').config();
const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI not set!');
  console.error('');
  console.error('Please create a .env file with:');
  console.error('MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/');
  console.error('');
  console.error('See README.md for MongoDB Atlas free tier setup guide.');
  process.exit(1);
}

async function setupDemoData() {
  console.log('🐾 Neko Child Protection Platform - Demo Data Setup');
  console.log('═══════════════════════════════════════════════════════');
  console.log('');

  const client = new MongoClient(MONGODB_URI);

  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db('neko-child-protection');

    // Clear existing demo data
    await db.collection('threat-actors').deleteMany({ is_demo: true });
    await db.collection('dina-agents').deleteMany({ is_demo: true });

    // Insert demo threat actors
    const demoThreatActors = [
      {
        _id: 'demo_actor_1',
        name: 'Demo Threat Actor Alpha',
        alias: ['DemoAlpha', 'TestActor1'],
        threat_level: 'LOW',
        origin: { country: 'Demo Country' },
        categories: ['Demo', 'Testing'],
        description: 'Example threat actor for demonstration purposes only',
        is_demo: true,
        created_at: new Date()
      },
      {
        _id: 'demo_actor_2',
        name: 'Demo Threat Actor Beta',
        alias: ['DemoBeta'],
        threat_level: 'MEDIUM',
        origin: { country: 'Test Nation' },
        categories: ['Demo', 'Example'],
        description: 'Another example for testing the platform',
        is_demo: true,
        created_at: new Date()
      },
      {
        _id: 'demo_actor_3',
        name: 'Demo Threat Actor Gamma',
        alias: ['DemoGamma', 'SampleActor'],
        threat_level: 'HIGH',
        origin: { country: 'Example Land' },
        categories: ['Demo', 'Sample'],
        description: 'High-level demo threat actor for UI testing',
        is_demo: true,
        created_at: new Date()
      }
    ];

    await db.collection('threat-actors').insertMany(demoThreatActors);
    console.log(`✅ Created ${demoThreatActors.length} demo threat actors`);

    // Insert demo DINA agents (generic examples, NO real intelligence!)
    const demoDinaAgents = [
      {
        _id: 'demo_agent_1',
        name: 'Demo Agent One',
        role: 'Example Role',
        unit: 'Demo Unit',
        description: 'Example agent for demonstration purposes',
        is_demo: true,
        created_at: new Date()
      },
      {
        _id: 'demo_agent_2',
        name: 'Demo Agent Two',
        role: 'Sample Role',
        unit: 'Test Unit',
        description: 'Another example for testing',
        is_demo: true,
        created_at: new Date()
      }
    ];

    await db.collection('dina-agents').insertMany(demoDinaAgents);
    console.log(`✅ Created ${demoDinaAgents.length} demo DINA agents`);

    console.log('');
    console.log('🎉 Demo data setup complete!');
    console.log('');
    console.log('Next steps:');
    console.log('1. npm install');
    console.log('2. npm run dev');
    console.log('3. Open http://localhost:3000');
    console.log('');
    console.log('🐾 Start protecting children! 💖');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
  } finally {
    await client.close();
  }
}

setupDemoData();

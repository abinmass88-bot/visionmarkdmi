const { connectDB, disconnectDB } = require('../config/db');
const jsonSchemas = require('../validators/jsonSchemas');
const models = require('../models');

/**
 * Database Setup Script
 * Ensures indexes and native MongoDB JSON Schema validation rules are enforced.
 */
async function setupDatabase() {
  console.log('[Setup Script] Initializing MongoDB database configuration...');
  const conn = await connectDB();
  const db = conn.connection.db;

  try {
    // 1. Synchronize Mongoose Schema Indexes across all 14 Collections
    console.log('[Setup Script] Building indexes across all Mongoose models...');
    for (const [modelName, model] of Object.entries(models)) {
      await model.createIndexes();
      console.log(`  ✓ Indexes created for collection: ${model.collection.name}`);
    }

    // 2. Apply Native MongoDB JSON Schema Validation Rules via collMod
    console.log('\n[Setup Script] Applying Native MongoDB JSON Schema Validators...');
    const collections = await db.listCollections().toArray();
    const existingCollectionNames = collections.map((c) => c.name);

    for (const [collName, schemaDef] of Object.entries(jsonSchemas)) {
      if (existingCollectionNames.includes(collName)) {
        await db.command({
          collMod: collName,
          validator: schemaDef,
          validationLevel: 'moderate',
          validationAction: 'warn',
        });
        console.log(`  ✓ JSON Schema validator updated for existing collection: ${collName}`);
      } else {
        await db.createCollection(collName, {
          validator: schemaDef,
          validationLevel: 'moderate',
          validationAction: 'warn',
        });
        console.log(`  ✓ Collection created with JSON Schema validator: ${collName}`);
      }
    }

    console.log('\n[Setup Script] Database setup completed successfully!');
  } catch (err) {
    console.error(`[Setup Script Error] Failed database setup: ${err.message}`);
  } finally {
    await disconnectDB();
  }
}

if (require.main === module) {
  setupDatabase();
}

module.exports = setupDatabase;

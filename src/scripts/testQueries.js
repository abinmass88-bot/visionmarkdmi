const { connectDB, disconnectDB } = require('../config/db');
const models = require('../models');
const { getGlobalTopVolunteersPipeline } = require('../queries/leaderboards');
const { getEconomicImpactPipeline } = require('../queries/analytics');
const { getComprehensiveEventAuditPipeline, getGeospatialEventCoveragePipeline } = require('../queries/eventReports');

/**
 * Aggregation Pipeline Execution & Performance Tester
 */
async function testQueries() {
  console.log('[Test Runner] Connecting to database...');
  await connectDB();

  try {
    console.log('\n==================================================');
    console.log('1. TESTING GLOBAL VOLUNTEER LEADERBOARD PIPELINE');
    console.log('==================================================');
    const leaderboardPipeline = getGlobalTopVolunteersPipeline(5);
    const startTime1 = Date.now();
    const leaderboardResults = await models.VolunteerHours.aggregate(leaderboardPipeline);
    const duration1 = Date.now() - startTime1;

    console.log(`[Leaderboard Results (${duration1}ms)]:`);
    console.table(leaderboardResults);

    console.log('\n==================================================');
    console.log('2. TESTING ECONOMIC IMPACT ANALYTICS PIPELINE');
    console.log('==================================================');
    const economicPipeline = getEconomicImpactPipeline();
    const startTime2 = Date.now();
    const economicResults = await models.VolunteerHours.aggregate(economicPipeline);
    const duration2 = Date.now() - startTime2;

    console.log(`[Economic Impact (${duration2}ms)]:`);
    console.table(economicResults);

    console.log('\n==================================================');
    console.log('3. TESTING COMPREHENSIVE EVENT AUDIT PIPELINE');
    console.log('==================================================');
    const sampleEvent = await models.Event.findOne({ title: /Disaster/i });
    if (sampleEvent) {
      const eventAuditPipeline = getComprehensiveEventAuditPipeline(sampleEvent._id);
      const startTime3 = Date.now();
      const eventAuditResults = await models.Event.aggregate(eventAuditPipeline);
      const duration3 = Date.now() - startTime3;

      console.log(`[Event Audit Results for "${sampleEvent.title}" (${duration3}ms)]:`);
      console.log(JSON.stringify(eventAuditResults, null, 2));
    } else {
      console.log('Sample event not found.');
    }

    console.log('\n==================================================');
    console.log('4. TESTING GEOSPATIAL EVENT COVERAGE PIPELINE');
    console.log('==================================================');
    const geoPipeline = getGeospatialEventCoveragePipeline(-122.4194, 37.7749, 50000);
    const geoResults = await models.Event.aggregate(geoPipeline);
    console.log('[Geospatial Nearby Events]:');
    console.table(geoResults);

    console.log('\n==================================================');
    console.log('5. TESTING MONGOOSE REFERENCE POPULATION');
    console.log('==================================================');
    const populatedUser = await models.User.findOne({ email: 'alice.smith@volunteer360.org' })
      .populate('applications')
      .populate('certificates')
      .populate('resume')
      .populate('portfolio');

    console.log(`User: ${populatedUser.firstName} ${populatedUser.lastName}`);
    console.log(`  - Applications Count: ${populatedUser.applications.length}`);
    console.log(`  - Certificates Count: ${populatedUser.certificates.length}`);
    console.log(`  - Has Resume: ${!!populatedUser.resume}`);
    console.log(`  - Has Portfolio: ${!!populatedUser.portfolio}`);

    console.log('\n==================================================');
    console.log('ALL AGGREGATION & REFERENCE POPULATION TESTS COMPLETED SUCCESSFULLY!');
    console.log('==================================================\n');
  } catch (err) {
    console.error(`[Test Runner Error] Query execution failed: ${err.message}`);
    console.error(err.stack);
  } finally {
    await disconnectDB();
  }
}

if (require.main === module) {
  testQueries();
}

module.exports = testQueries;

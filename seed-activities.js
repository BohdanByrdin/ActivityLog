/* Puts sample activities on one user so the Dashboard has data to show.
   Usage:  node seed-activities.js <userid>
   The user's existing activities are replaced by these four. */
require('./app_api/models/db');
const mongoose = require('mongoose');
const User = mongoose.model('User');

const userId = process.argv[2];

const activities = [
  { type: 'Swimming', date: new Date('2026-04-01'), duration: 75, notes: '100 metres distance swim.' },
  { type: 'Running',  date: new Date('2026-03-31'), duration: 45, notes: 'Morning 5K run in the park.' },
  { type: 'Gym',      date: new Date('2026-03-30'), duration: 60, notes: 'Upper-body strength workout.' },
  { type: 'Cycling',  date: new Date('2026-03-29'), duration: 90, notes: 'Evening ride along the river.' }
];

if (!userId || !mongoose.isValidObjectId(userId)) {
  console.log('Usage: node seed-activities.js <userid>');
  process.exit(1);
}

mongoose.connection.once('open', async () => {
  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: { activities } },
      { new: true, runValidators: true }
    );
    if (!user) {
      console.log('No user with id', userId);
    } else {
      console.log(`Saved ${user.activities.length} activities for ${user.name} (${user.email})`);
    }
  } catch (err) {
    console.log('Error saving activities:', err.message);
  } finally {
    await mongoose.disconnect();
  }
});

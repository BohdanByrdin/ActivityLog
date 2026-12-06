/* Puts sample activities on one user so the Dashboard has data to show.
   Usage:  node seed-activities.js <email or userid>
   The user's existing activities are replaced by these four. */
require('./app_api/models/db');
const mongoose = require('mongoose');
const User = mongoose.model('User');

const who = process.argv[2];

const activities = [
  { type: 'Swimming', date: new Date('2026-04-01'), duration: 75, notes: '100 metres distance swim.' },
  { type: 'Running',  date: new Date('2026-03-31'), duration: 45, notes: 'Morning 5K run in the park.' },
  { type: 'Gym',      date: new Date('2026-03-30'), duration: 60, notes: 'Upper-body strength workout.' },
  { type: 'Cycling',  date: new Date('2026-03-29'), duration: 90, notes: 'Evening ride along the river.' }
];

if (!who) {
  console.log('Usage: node seed-activities.js <email or userid>');
  process.exit(1);
}
const query = who.includes('@') ? { email: who.toLowerCase() } : { _id: who };

mongoose.connection.once('open', async () => {
  try {
    const user = await User.findOneAndUpdate(
      query,
      { $set: { activities } },
      { new: true, runValidators: true }
    );
    if (!user) {
      console.log('No user found for', who);
    } else {
      console.log(`Saved ${user.activities.length} activities for ${user.name} (${user.email})`);
    }
  } catch (err) {
    console.log('Error saving activities:', err.message);
  } finally {
    await mongoose.disconnect();
  }
});

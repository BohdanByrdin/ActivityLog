const mongoose = require('mongoose');
// passport-local-mongoose is written in TypeScript; in CommonJS the plugin
// can be the module itself or its default export
const plm = require('passport-local-mongoose');
const passportLocalMongoose = plm.default || plm;

/* One activity (Running / Gym / Cycling / Swimming) - stored inside the user,
   the same way reviews are stored inside a location in Loc8r */
const activitySchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['Running', 'Gym', 'Cycling', 'Swimming']
  },
  date: {
    type: Date,
    required: true
  },
  duration: {          // minutes
    type: Number,
    required: true,
    min: 1,
    max: 1440
  },
  notes: {
    type: String,
    maxlength: 500
  },
  createdOn: {
    type: Date,
    'default': Date.now
  }
});

/* User account - data sent by the Register and Login pages.
   The password itself is never stored: passport-local-mongoose saves a
   hash and a salt instead (fields added by the plugin below).
   confirmPassword is only checked in the form, it is not stored either. */
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  createdOn: {
    type: Date,
    'default': Date.now
  },
  activities: [activitySchema]
});

/* Passport: users log in with their email address.
   The plugin adds hash + salt, register(), authenticate(),
   createStrategy(), serializeUser() and deserializeUser(). */
userSchema.plugin(passportLocalMongoose, {
  usernameField: 'email',
  usernameLowerCase: true
});

mongoose.model('User', userSchema);
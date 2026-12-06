const passport = require('passport');
const mongoose = require('mongoose');
const User = mongoose.model('User');

/* Data for the Registration page; values keeps what the user typed */
const registerPage = function (error, values = {}) {
  return {
    title: 'Register - ActivityLog',
    hideNav: true,
    error,
    pageHeader: {
      title: 'ActivityLog',
      strapline: 'Create your developer account'
    },
    form: {
      action: '/register',
      button: 'Register',
      fields: [
        { id: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe', value: values.name },
        { id: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com', value: values.email },
        { id: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
        { id: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: '••••••••' }
      ]
    },
    footerLink: {
      text: 'Already have an account?',
      linkText: 'Login',
      href: '/login'
    }
  };
};

/* Data for the Login page */
const loginPage = function (error) {
  return {
    title: 'Login - ActivityLog',
    hideNav: true,
    error,
    pageHeader: {
      title: 'ActivityLog',
      strapline: 'Welcome back! Please login.'
    },
    form: {
      action: '/login',
      button: 'Login',
      fields: [
        { id: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
        { id: 'password', label: 'Password', type: 'password', placeholder: '••••••••' }
      ]
    },
    footerLink: {
      text: "Don't have an account?",
      linkText: 'Register',
      href: '/register'
    }
  };
};

/* GET registration page */
const register = function (req, res) {
  res.render('auth-form', registerPage());
};

/* POST registration form: create the user with passport-local-mongoose,
   then log them in and go to the Dashboard */
const doRegister = async function (req, res, next) {
  const { name, email, password, confirmPassword } = req.body;

  if (!name || !email || !password) {
    return res.render('auth-form', registerPage('All fields are required.', req.body));
  }
  if (password !== confirmPassword) {
    return res.render('auth-form', registerPage('Passwords do not match.', req.body));
  }

  try {
    const user = await User.register(new User({ name, email }), password);
    req.login(user, function (err) {
      if (err) { return next(err); }
      res.redirect('/dashboard');
    });
  } catch (err) {
    const message = err.name === 'UserExistsError'
        ? 'An account with this email already exists.'
        : 'Could not create the account. Please check your details.';
    res.render('auth-form', registerPage(message, req.body));
  }
};

/* GET login page (shows the error from a failed login, if any) */
const login = function (req, res) {
  const error = req.flash('error')[0];
  res.render('auth-form', loginPage(error));
};

/* POST login form: Passport checks the email and password */
const doLogin = passport.authenticate('local', {
  successRedirect: '/dashboard',
  failureRedirect: '/login',
  failureFlash: 'Incorrect email or password.'
});

/* GET logout */
const logout = function (req, res, next) {
  req.logout(function (err) {
    if (err) { return next(err); }
    res.redirect('/login');
  });
};

/* Middleware: only logged-in users can open a page */
const requireLogin = function (req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
};

module.exports = {
  register,
  login,
  doRegister,
  doLogin,
  logout,
  requireLogin
};
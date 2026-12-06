/* GET dashboard page
   The list of activities is rendered by the Angular activity-list
   component, which gets the data from GET /api/users/:userid/activities */
const dashboard = function (req, res) {
  res.render('dashboard', {
    title: 'Dashboard - ActivityLog',
    pageHeader: {
      title: 'Dashboard',
      strapline: 'Recent Activities'
    }
  });
};

module.exports = {
  dashboard
};

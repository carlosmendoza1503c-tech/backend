const app = require('./app');

const PORT = process.env.PORT || 4000;

require('./database');

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});




let dbConnected = false;

const setDbConnected = (value) => {
  dbConnected = value;
};

const isDbConnected = () => dbConnected;

module.exports = { setDbConnected, isDbConnected };

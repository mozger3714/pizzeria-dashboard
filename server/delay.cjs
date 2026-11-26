// Simulates a "real" backend: every response takes a random 100-900ms.
// Because the delay is random, responses can come back in a different order than requests were sent.
module.exports = (req, res, next) => {
  const delay = 100 + Math.floor(Math.random() * 800);
  setTimeout(next, delay);
};

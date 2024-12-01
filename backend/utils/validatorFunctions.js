const fs = require('fs')

const conditions = ["new", "like new", "used", "worn", "broken", "-"]
function isCondition(condition) {
  if (conditions.includes(condition))
    return true;
  else
    return false;
}

module.exports = { 
  isCondition, 
};

const {makePellora}=require('./logic.js');const a=require('assert');
let r=makePellora('Moon','The Moon orbits Earth and sunlight lights half of the Moon during the month. A full moon happens when the lit side faces Earth completely.');a.ok(r.questions.length>=3);a.ok(r.keywords.includes('moon'));
r=makePellora('','');a.equal(r.questions.length,0);
console.log('Pellora tests: 2/2 passed');

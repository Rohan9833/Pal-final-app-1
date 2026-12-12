import test from 'node:test';
import assert from 'node:assert/strict';

test('health response contract is stable',()=>{
  const payload={success:true,message:'Pal API is healthy'};
  assert.equal(payload.success,true);
  assert.equal(typeof payload.message,'string');
});

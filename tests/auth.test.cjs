const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function createHarness() {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const script = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)]
    .map(match => match[1]).find(source => source.trim());
  const elements = new Map();
  const storage = new Map();
  function element(id) {
    if (!elements.has(id)) {
      elements.set(id, {
        value: '', disabled: false, handlers: {},
        classList: { add() {}, remove() {}, toggle() {} },
        addEventListener(type, handler) { this.handlers[type] = handler; }
      });
    }
    return elements.get(id);
  }
  const context = vm.createContext({
    document: { getElementById: element, querySelectorAll: () => [] },
    window: { crypto: globalThis.crypto, addEventListener() {} },
    crypto: globalThis.crypto, TextEncoder, Uint8Array,
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: key => storage.delete(key)
    }
  });
  vm.runInContext(script, context);
  // Exercise the form logic without rendering the dashboard.
  vm.runInContext('loadUser = () => {};', context);
  return {
    element, storage,
    mode: mode => vm.runInContext(`setMode('${mode}')`, context),
    submit: () => element('auth-form').handlers.submit({ preventDefault() {} })
  };
}

test('registration stores a salted hash and validates login', async () => {
  const app = createHarness();
  app.mode('register');
  app.element('username').value = 'tester';
  app.element('password').value = 'demo-password-123';
  await app.submit();
  const user = JSON.parse(app.storage.get('greenblocks_users')).tester;
  assert.ok(user.passwordRecord.hash);
  assert.ok(user.passwordRecord.salt);
  assert.equal(user.password, undefined);
  app.storage.delete('greenblocks_session');
  app.mode('login');
  app.element('password').value = 'incorrect';
  await app.submit();
  assert.equal(app.storage.has('greenblocks_session'), false);
  app.element('password').value = 'demo-password-123';
  await app.submit();
  assert.equal(app.storage.get('greenblocks_session'), 'tester');
});

test('legacy passwords are upgraded on successful login', async () => {
  const app = createHarness();
  app.storage.set('greenblocks_users', JSON.stringify({
    legacy: { password: 'old-password', profile: {} }
  }));
  app.mode('login');
  app.element('username').value = 'legacy';
  app.element('password').value = 'old-password';
  await app.submit();
  const user = JSON.parse(app.storage.get('greenblocks_users')).legacy;
  assert.ok(user.passwordRecord.hash);
  assert.equal(user.password, undefined);
});

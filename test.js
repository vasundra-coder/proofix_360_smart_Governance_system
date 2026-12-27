// Run: node test.js  (uses a temporary database)
const assert = require('node:assert'), { spawn } = require('node:child_process'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pfx-'));
const srv = spawn(process.execPath, ['server.js'], { cwd: __dirname, env: { ...process.env, PORT: '0', DATA_DIR: dir, ANTHROPIC_API_KEY: '' } });
srv.stdout.once('data', async d => {
  const base = /http\S+/.exec(d)[0];
  const call = async (url, cookie, body) => { const r = await fetch(base + url, { headers: { cookie: cookie || '', 'content-type': 'application/json' }, method: body ? 'POST' : 'GET', body: body && JSON.stringify(body) }); return { s: r.status, j: await r.json(), c: r.headers.get('set-cookie')?.split(';')[0] }; };
  const login = async e => (await call('/api/login', '', { email: e + '@demo.in', password: 'Demo@1234' })).c;
  try {
    const [cit, off, rev] = [await login('citizen'), await login('works'), await login('reviewer')];
    const photo = n => 'data:image/png;base64,' + Buffer.from('\x89PNG' + n, 'latin1').toString('base64');
    assert.equal((await call('/api/data')).s, 401);
    const { id } = (await call('/api/complaints', cit, { title: 'Road pothole', descr: 'Big one', ward: 'Ward 07', lat: '13.1', lng: '80.2', photo: photo(1) })).j;
    const url = '/api/complaints/' + id;
    assert.equal((await call(url, off, { action: 'approve' })).s, 403);
    for (const action of ['accept', 'start']) assert.equal((await call(url, off, { action })).s, 200);
    assert.equal((await call(url, off, { action: 'resolve', photo: photo(2) })).s, 200);
    assert.equal((await call(url, rev, { action: 'approve' })).s, 200);
    assert.equal((await call(url, cit, { action: 'close', note: '5' })).s, 200);
    assert.equal((await call('/api/data', cit)).j.complaints.find(c => c.id === id).status, 'CLOSED');
    console.log('PASS: sign-in, permissions and full complaint workflow');
  } catch (e) { console.error(e); process.exitCode = 1; }
  srv.kill();
});

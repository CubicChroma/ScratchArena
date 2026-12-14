// For a separate static frontend, set this before building.
const DEFAULT_SERVER = '';
function friends() {
  panel(
    'friends',
    'Play with Friends',
    `<div class=row><b id=status>${live ? 'Connected' : 'Online server required'}</b><button onclick="settings()">Settings</button></div>
 <div class="stack block"><h3>Private room</h3><div class="row spread"><button class=primary onclick="connect({a:'new',n:2})">Create 1v1</button><button class=primary onclick="connect({a:'new',n:4})">Create 2v2</button></div></div>
 <div class="stack block"><input placeholder="Room code" maxlength=6 id=joinCode><div class="row spread"><button class=sea onclick="joinRoom('join')">Join</button><button onclick="joinRoom('watch')">Spectate</button></div></div>
 <button onclick="connect({a:'load'})">${remote ? 'Edit online deck' : 'Connect & edit online deck'}</button>
 <p>Online stats and decks are saved by the server for this browser. Practice has its own save.</p>`,
  );
  $('joinCode').value = invite.slice(0, 6);
}
function onlineMenu() {
  panel(
    'online',
    'Public matchmaking',
    `<p id=status>Real players only. Everyone must ready up. Win for +25 trophies, lose for −12.</p><button class=primary onclick="connect({a:'queue',n:2})">Find 1v1</button><button class=sea onclick="connect({a:'queue',n:4})">Find 2v2</button><button onclick="connect({a:'load'})">Online deck</button>`,
  );
}
function joinRoom(a) {
  let code = $('joinCode').value.trim().toUpperCase();
  if (!/^[A-F0-9]{6}$/.test(code))
    return toast('Enter the six-character room code.');
  connect({ a, code });
}
function send(m) {
  if (sock?.readyState === 1) sock.send(JSON.stringify(m));
  else toast('Server disconnected');
}
function disconnect() {
  clearTimeout(retry);
  clearInterval(pulse);
  if (sock) {
    sock.onclose = null;
    sock.close();
  }
  sock = null;
  live = false;
  room = null;
  remote = null;
  pending = null;
}
function connect(m) {
  if (live) {
    if (m.a === 'load') deck();
    else send(m);
    return;
  }
  pending = m;
  if (sock?.readyState === 0) return;
  let url =
    prefs.url ||
    DEFAULT_SERVER ||
    (location.host
      ? (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host
      : '');
  if (!url)
    return toast(
      'Set your server address in Settings or open the game on the Node host.',
    );
  if ($('status')) $('status').textContent = 'Connecting…';
  try {
    sock = new WebSocket(url);
  } catch {
    return toast('Check the server address.');
  }
  let token = read('key' + url, null);
  if (!token) {
    token = Array.from(crypto.getRandomValues(new Uint8Array(32)), (x) =>
      x.toString(16).padStart(2, '0'),
    ).join('');
    write('key' + url, token);
  }
  let ws = sock;
  ws.onopen = () => {
    if (ws === sock) send({ token, name: prefs.name });
  };
  ws.onmessage = (e) => {
    if (ws !== sock) return;
    let m;
    try {
      m = JSON.parse(e.data);
    } catch {
      return;
    }
    if (m.profile) {
      const lastProfile = remote;
      remote = m.profile;
      refresh();
      if (lastProfile && screenName === 'deck') showCopies(lastProfile);
    }
    if (m.hello) {
      live = true;
      clearInterval(pulse);
      pulse = setInterval(() => send({ a: 'ping', time: Date.now() }), 2500);
      if (room && !m.resumed) {
        room = null;
        stop();
        home();
        toast('Room expired.');
      } else if (pending?.a === 'load') deck();
      else if (pending) send(pending);
      pending = null;
    }
    if (m.signal && state && !state.end) {
      events.push({
        k: m.from === seat ? 'Here!' : 'Ally!',
        time: performance.now() / 1000,
        life: 1.75,
        x: m.signal,
        y: 14,
      });
      sound('ping');
    }
    if (m.pong) latency = Date.now() - m.pong;
    if (m.error) {
      toast(m.error);
      if ($('status')) $('status').textContent = m.error;
    }
    if (m.left) {
      room = null;
      stop();
      home();
    }
    if (m.room) {
      if (m.active) overlay.hidden = true;
      room = m;
      if (!m.active && !state) lobby();
      else if (m.active && state?.end) stop();
    }
    if (m.state) {
      if (!state) begin(m.me);
      receive(m);
    }
  };
  ws.onclose = (e) => {
    live = false;
    clearInterval(pulse);
    if (room && e.code !== 4001) {
      toast('Reconnecting…');
      retry = setTimeout(() => connect(null), 1300);
    } else {
      disconnect();
      if (state && !game) stop();
      if ($('status'))
        $('status').textContent = 'Server unavailable. Check Settings.';
      else home();
      toast(
        e.code === 4001 ? 'Account opened elsewhere' : 'Server disconnected',
      );
    }
  };
}
function lobby() {
  if (!room) return home();
  let r = room;
  panel(
    'room',
    r.rank ? 'Public match' : 'Private room',
    `<div class=row><b id=code>${r.room}</b><button onclick="share()">${r.rank ? 'Spectator link' : 'Copy invite'}</button></div>
 <small>${r.size / 2}v${r.size / 2} · ${r.spectators} watching · ${live ? 'Connected' : 'Reconnecting'}</small>
 ${Array.from({ length: r.size }, (_, i) => {
   let u = r.list[i];
   return `<div class="row block"><span style="color:${i % 2 ? '#ff8976' : '#70c8ff'}">${i % 2 ? 'Red' : 'Blue'} · ${u ? u.name : 'Waiting…'} ${i === r.me ? '(you)' : ''}</span>${r.me === 0 && !r.rank && r.size === 4 && r.list.length === 4 && [1, 3].includes(i) ? `<button onclick="send({a:'partner',index:${i}})">Team up</button>` : ''}<small>${u ? (!u.on ? 'Offline' : u.ready ? 'Ready' : 'Choosing') : ''}</small></div>`;
 }).join('')}
 ${r.me < 0 ? '<p>Spectating · The field opens when everyone is ready.</p>' : `<button class=primary onclick="send({a:'ready'})">${r.list[r.me]?.ready ? 'Cancel ready' : 'Ready up'}</button>`}`,
    'leaveRoom()',
  );
}
function leaveRoom() {
  if (live) send({ a: 'leave' });
  disconnect();
  stop();
  home();
}
async function share() {
  let link = location.href.split(/[?#]/)[0] + '?room=' + room.room;
  try {
    await navigator.clipboard.writeText(link);
    toast('Invite copied');
  } catch {
    prompt('Share this link', link);
  }
}

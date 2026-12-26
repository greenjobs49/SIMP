import { useCallback, useEffect, useState } from 'react';

async function api(path, method = 'GET', body) {
  try {
    const res = await fetch(`/api/${path}`, {
      method, headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    });
    return { ok: res.ok, data: await res.json() };
  } catch {
    return { ok: false, data: { message: 'Could not reach the server.' } };
  }
}

const blank = { email: '', password: '', role: 'editor' };

export default function Admin() {
  const [me, setMe] = useState(null);
  const [users, setUsers] = useState([]);
  const [login, setLogin] = useState({ email: '', password: '' });
  const [person, setPerson] = useState(blank);
  const [pass, setPass] = useState({ current: '', next: '' });
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    const who = await api('users/me/');
    setMe(who.ok ? who.data : null);
    if (who.ok && who.data.role === 'superadmin') {
      const list = await api('users/');
      if (list.ok) setUsers(list.data);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const field = (state, set, name, type, label) => (
    <input type={type} aria-label={label} placeholder={label} value={state[name]}
      onChange={e => set({ ...state, [name]: e.target.value })} />
  );

  async function run(path, method, body, after) {
    const { ok, data } = await api(path, method, body);
    setMessage(data.message || '');
    if (ok) { after?.(); await load(); }
  }

  if (!me) return (
    <>
      <h1>Admin sign in</h1>
      {field(login, setLogin, 'email', 'email', 'Email')}
      {field(login, setLogin, 'password', 'password', 'Password')}
      <button onClick={() => run('auth/login/', 'POST', login, () => setLogin({ email: '', password: '' }))}>Sign in</button>
      <p role="status">{message}</p>
    </>
  );

  return (
    <>
      <h1>Admin</h1>
      <p>Signed in as {me.email} ({me.role === 'superadmin' ? 'Super Admin' : 'Blog Editor'})</p>
      <button onClick={() => run('auth/logout/', 'POST', null, () => setUsers([]))}>Sign out</button>
      <p role="status">{message}</p>

      {me.role === 'superadmin' && (
        <section>
          <h2>Team</h2>
          {field(person, setPerson, 'email', 'email', 'Email')}
          {field(person, setPerson, 'password', 'password', 'Temporary password')}
          <select aria-label="Role" value={person.role} onChange={e => setPerson({ ...person, role: e.target.value })}>
            <option value="editor">Blog Editor</option>
            <option value="superadmin">Super Admin</option>
          </select>{' '}
          <button onClick={() => run('users/', 'POST', person, () => setPerson(blank))}>Add person</button>
          <ul className="posts">
            {users.map(u => (
              <li key={u._id}>
                {u.email} ({u.role === 'superadmin' ? 'Super Admin' : 'Blog Editor'}){' '}
                {u.email !== me.email && (
                  <button onClick={() => window.confirm(`Remove ${u.email}?`) && run(`users/${u._id}/`, 'DELETE')}>Remove</button>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2>Change your password</h2>
        {field(pass, setPass, 'current', 'password', 'Current password')}
        {field(pass, setPass, 'next', 'password', 'New password')}
        <button onClick={() => run('users/me/password/', 'PUT', pass, () => setPass({ current: '', next: '' }))}>Change password</button>
      </section>
    </>
  );
}

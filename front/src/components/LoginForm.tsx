import React, { useState } from 'react';
import axios from 'axios';


export default function LoginForm({ onLogin }: { onLogin: (token: string) => void }) {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);


async function handleSubmit(e: React.FormEvent) {
e.preventDefault();
setLoading(true); setError(null);
try {
const res = await axios.post('http://localhost:4000/api/auth/login', { email, password });
onLogin(res.data.token);
} catch (err: any) {
setError(err?.response?.data?.message || 'Error en login');
} finally { setLoading(false); }
}


return (
<form onSubmit={handleSubmit} className="card p-3 mt-3">
<h4>Iniciar sesión</h4>
{error && <div className="alert alert-danger">{error}</div>}
<div className="mb-2">
<label>Correo</label>
<input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} />
</div>
<div className="mb-2">
<label>Contraseña</label>
<input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} />
</div>
<button className="btn btn-primary" disabled={loading}>{loading ? '...' : 'Entrar'}</button>
</form>
);
}
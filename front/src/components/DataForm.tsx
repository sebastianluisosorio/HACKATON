import React, { useState } from 'react';
import axios from 'axios';


export default function DataForm({ token }: { token: string }) {
const [title, setTitle] = useState('');
const [desc, setDesc] = useState('');
const [resp, setResp] = useState<any>(null);


async function submit(e: React.FormEvent) {
e.preventDefault();
try {
const res = await axios.post('http://localhost:4000/api/data', { title, desc }, {
headers: { Authorization: `Bearer ${token}` }
});
setResp(res.data);
} catch (err:any) {
setResp({ error: err.message });
}
}


return (
<form onSubmit={submit} className="card p-3 mt-3">
<h5>Formulario de ingreso</h5>
<input className="form-control mb-2" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Título" />
<textarea className="form-control mb-2" value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Descripción" />
<button className="btn btn-success">Enviar</button>
{resp && <pre className="mt-2">{JSON.stringify(resp, null, 2)}</pre>}
</form>
);
}
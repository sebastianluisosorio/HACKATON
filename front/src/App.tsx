import { useState } from 'react';
import Header from './components/Header';
import Slider from './components/Slider';
import Footer from './components/Footer';
import LoginForm from './components/LoginForm';
import DataForm from './components/DataForm';


export default function App() {
const [token, setToken] = useState<string | null>(null);
return (
<div>
<Header />
<main className="container mt-4">
<Slider />
{!token ? (
<LoginForm onLogin={(t) => setToken(t)} />
) : (
<>
<h3>Bienvenido — accesos concedidos</h3>
<DataForm token={token} />
</>
)}
</main>
<Footer />
</div>
);
}
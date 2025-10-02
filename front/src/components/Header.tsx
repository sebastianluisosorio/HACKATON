
export default function Header(){
return (
<nav className="navbar navbar-expand-lg navbar-dark bg-dark">
<div className="container">
<a className="navbar-brand" href="#">Líneas de profundización</a>
<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
<span className="navbar-toggler-icon" />
</button>
<div className="collapse navbar-collapse" id="nav">
<ul className="navbar-nav ms-auto">
<li className="nav-item"><a className="nav-link" href="#">Inicio</a></li>
<li className="nav-item"><a className="nav-link" href="#">Líneas</a></li>
<li className="nav-item"><a className="nav-link" href="/LoginForm" >Loggin</a></li>
</ul>
</div>
</div>
</nav>
);
}
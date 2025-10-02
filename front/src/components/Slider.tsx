export default function Slider(){
return (
<div id="carouselExample" className="carousel slide mt-3" data-bs-ride="carousel">
<div className="carousel-inner">
<div className="carousel-item active">
<img src="https://static.vecteezy.com/system/resources/previews/013/210/929/non_2x/internet-cloud-software-technology-poster-vector.jpg" className="d-block w-100" alt="..." />
</div>
<div className="carousel-item">
<img src="https://wallpapers.com/images/hd/data-science-conceptual-artwork-egm69qnw98ohlpeu.jpg" className="d-block w-100" alt="..." />
</div>
<div className="carousel-item">
<img src="https://media.istockphoto.com/id/980272768/es/foto/concepto-de-la-gesti%C3%B3n-de-proyectos-trazar-con-palabras-clave-y-los-iconos.jpg?s=612x612&w=0&k=20&c=w1bdl-mFHD4Yj4dbQOzesM6n5pN7iVF7DtucFl_YDTE=" className="d-block w-100" alt="..." />
</div>
</div>
<button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
<span className="carousel-control-prev-icon" aria-hidden="true"></span>
</button>
<button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
<span className="carousel-control-next-icon" aria-hidden="true"></span>
</button>
</div>
);
}
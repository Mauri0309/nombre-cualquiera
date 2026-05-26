const titulo = document.createElement("h1");
titulo.innerText = "🚀 Bienvenidos al mundo de la programación web";

const contenedor = document.getElementById("root");
contenedor.appendChild(titulo);


const titulo = React.createElement("h1", null, "Hola desde React sin JSX");

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(titulo);

export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#12002b",
      color: "white",
      fontFamily: "Arial",
      padding: 20
    }}>
      <h1>Escuela Negocio Ultimate</h1>

      <div style={{
        marginTop: 20,
        background: "#241046",
        padding: 20,
        borderRadius: 20
      }}>
        <h2>Funciones añadidas</h2>

        <ul>
          <li>Sistema de socios</li>
          <li>Rangos: Jefe, Socio y Trabajador</li>
          <li>Porcentajes automáticos</li>
          <li>Grupos / escuelas</li>
          <li>Lector de código de barras</li>
          <li>PWA instalable</li>
          <li>Offline</li>
        </ul>
      </div>
    </div>
  );
}

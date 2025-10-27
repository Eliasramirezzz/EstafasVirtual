// src/components/Header.tsx

function Header() {
    return (
        // 1. Contenedor del Encabezado
        <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-8 shadow-2xl border-b-4 border-yellow-400">
            <h1 className="text-5xl font-extrabold text-center tracking-tight">
                🛡️ Concienciación sobre Estafas Virtuales
            </h1>
            <p className="text-center text-xl mt-3 opacity-90 font-light">
                Información y prevención para protegerte en la era digital.
            </p>
        </header>
    );
}

export default Header;
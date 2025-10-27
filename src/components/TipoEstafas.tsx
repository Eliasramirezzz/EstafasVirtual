// Definimos las props para un tipo de estafa
interface TipoEstafaProps {
    titulo: string;
    descripcion: string;
    linkPrevencion?: string; // El link es opcional
    linkTexto?: string;     // El texto del link también es opcional
}

function TipoEstafa({ titulo, descripcion, linkPrevencion, linkTexto }: TipoEstafaProps) {
    return (
        // 1. Tarjeta individual de estafa
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6 hover:shadow-xl transition-shadow duration-300 border-t-4 border-red-400">
            <h3 className="text-2xl font-extrabold text-blue-700 mb-2 border-b pb-2">{titulo}</h3>
            <p className="text-gray-700 leading-relaxed mb-4">{descripcion}</p>
            {linkPrevencion && linkTexto && (
                // 2. Estilos del Enlace
                <a
                    href={linkPrevencion}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-red-600 hover:text-red-800 font-semibold transition-colors"
                >
                    {linkTexto}
                    {/* Ícono de flecha de Tailwind (necesitas la librería Heroicons si la vas a usar, pero por ahora solo es un símbolo) */}
                    <span className="ml-1">→</span>
                </a>
            )}
        </div>
    );
}

export default TipoEstafa;
// src/components/VideoEmbed.tsx

// Definimos las props que aceptará este componente
interface VideoEmbedProps {
    videoId: string; // El ID del video de YouTube (ej: 'dQw4w9WgXcQ')
    title: string;   // Un título descriptivo para el iframe (accesibilidad)
}

function VideoEmbed({ videoId, title }: VideoEmbedProps) {
    return (
        <div className="relative w-full overflow-hidden" style={{ paddingTop: '56.25%' }}> {/* 16:9 Aspect Ratio */}
            <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg shadow-xl"
                src={`https://www.youtube.com/embed/${videoId}`}

                title={title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
        </div>
    );
}

export default VideoEmbed;
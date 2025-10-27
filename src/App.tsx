// src/App.tsx

import Header from './components/Header';
import VideoEmbed from './components/VideoEmbed';
import TipoEstafa from './components/TipoEstafas';
import Footer from './components/Footer';


function App() {

  return (
    // 1. Contenedor de la aplicación
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />

      {/* 2. Contenedor principal del cuerpo */}
      <main className="container mx-auto p-6 mt-12 bg-white rounded-xl shadow-xl">

        {/* Sección de introducción */}
        <section className="mb-10 text-gray-800 border-b pb-8 border-gray-200">
          <h2 className="text-3xl font-extrabold mb-4 text-blue-800 border-l-4 border-red-500 pl-3"
          >¿Qué son las Estafas Virtuales?
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            Las estafas virtuales son engaños que utilizan las tecnologías digitales para manipular a las personas y obtener información confidencial o dinero. Con el auge de internet y las redes sociales, estas prácticas se han vuelto cada vez más sofisticadas y difíciles de identificar. Es crucial estar informado y tomar precauciones para no caer en sus trampas.
          </p>

          <p className="text-lg leading-relaxed">
            Desde correos electrónicos falsos hasta mensajes de texto fraudulentos, los estafadores buscan explotar la confianza y la falta de conocimiento. Aquí te presentamos los tipos más comunes y cómo puedes protegerte.
          </p>
        </section>

        {/* 3. Contenido principal: Tipos de Estafas y Video */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Columna de Tipos de Estafas (2/3 del ancho en pantallas grandes) */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Tipos de Estafas (Las Más Usadas)</h2>

            <TipoEstafa
              titulo="Phishing"
              descripcion="Los estafadores se hacen pasar por entidades legítimas (bancos, empresas, gobierno) para que reveles información personal como contraseñas o datos de tarjetas de crédito. Usualmente, lo hacen a través de correos electrónicos, mensajes de texto o llamadas falsas."
              linkPrevencion="https://www.osi.es/es/phishing"
              linkTexto="Cómo prevenir el Phishing"
            />
            <TipoEstafa
              titulo="Robo por WhatsApp / Sim Swapping"
              descripcion="Aquí te roban la cuenta de WhatsApp o replican tu tarjeta SIM para acceder a tus contactos y suplantar tu identidad, pidiendo dinero o información a tus conocidos."
              linkPrevencion="https://www.whatsapp.com/safety/articles/how-to-keep-your-account-secure?lang=es"
              linkTexto="Protege tu cuenta de WhatsApp"
            />
            <TipoEstafa
              titulo="Fraudes de Soporte Técnico"
              descripcion="Recibes una llamada o un mensaje emergente falso de un supuesto soporte técnico (Microsoft, Apple, etc.) que te advierte de un virus ficticio en tu computadora, intentando que les des acceso remoto o pagues por un servicio innecesario."
              linkPrevencion="https://www.microsoft.com/es-es/us-france/fraud-support"
              linkTexto="Reconoce el fraude de soporte técnico"
            />
            <TipoEstafa
              titulo="Falsas Ofertas de Empleo"
              descripcion="Se ofrecen trabajos muy atractivos con altos salarios y pocos requisitos, pero te piden un pago inicial por 'materiales', 'formación' o 'verificación de antecedentes' que nunca se materializan."
              linkPrevencion="https://www.osi.es/es/falsas-ofertas-de-empleo"
              linkTexto="Consejos contra ofertas falsas"
            />
          </div>

          {/* Columna del Video (1/3 del ancho en pantallas grandes) */}
          <div className="lg:col-span-1 flex flex-col items-center sticky top-5 h-fit">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Video: Cómo Prevenir Estafas Virtuales</h2>
            {/* Reemplaza con un ID de video de YouTube real si tienes uno */}
            <VideoEmbed
              videoId="oGqDl_y7UnI" // ID de un video de ejemplo sobre seguridad en YouTube
              title="Video sobre cómo prevenir estafas virtuales"
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>


  );
}

export default App;

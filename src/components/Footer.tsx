// src/components/Footer.tsx

function Footer() {
    return (
        <footer className="bg-gray-800 text-white p-6 mt-10 shadow-inner">
            <div className="container mx-auto flex flex-col items-center">
                <div className="flex items-center mb-4 md:mb-0">
                    {<img
                        src="../public/LogoERH.png"
                        alt="Logo"
                        className="h-8 mr-3" />}
                    <span className="text-lg font-semibold">Ramirez Elias</span>
                </div>
                <p className="text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} Concienciación sobre Estafas. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
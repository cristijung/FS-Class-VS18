
export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white py-6">
            <div className="container mx-auto px-4">
                <p className="text-center text-sm text-slate-500">
                    &copy; {new Date().getFullYear()} Minha Loja. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
}

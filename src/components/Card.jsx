import { useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function Card({ onEdit }) {
    // constantes
    const navigate = useNavigate();

    //llanada a useFetch
    const { data: products = [], loading, error } = useFetch("https://api-funval-g6.onrender.com/products/?skip=0&category=gaming%20table");

    function salir() {
        localStorage.clear();
        navigate("/Login");
    }

    if (loading) {
        return <p>cargando...</p>;
    }

    if (error) {
        return <p>error en la solicitud: {error}</p>;
    }
    return (
        <div className="px-6 py-8 max-w-6xl mx-auto">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">Productos</h2>
                <p className="text-slate-400 text-sm mt-1">{products.length} Pruductos encontrados</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-600 hover:shadow-lg hover:shadow-black/30 transition-all duration-200 cursor-pointer">
                        <p className=" font-bold text-2xl pb-5 text-slate-400">{item.name}</p>
                        <div className="">
                            <img
                                className="rounded-lg w-full"
                                src={item.image_url || "https://via.placeholder.com/300x200?text=Sin+Imagen"}
                                alt={item.name}
                            />
                        </div>

                        <p className="truncate text-slate-400 text-lg pt-5">{item.description}</p>
                        <div className="mt-auto pt-4 flex justify-end items-end text-2xl">
                            <p className="font-bold">${item.price}</p>
                        </div>
                        <button
                            onClick={() => onEdit(item)}
                            className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-2 rounded-lg border border-slate-700 transition-colors">
                            ✏️ Editar
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

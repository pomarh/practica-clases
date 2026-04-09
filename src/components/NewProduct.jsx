import { useEffect, useState } from "react";
import useNewProduct from "../hooks/usePost";

export default function NewProduct({ cerrar, actualizarProducto = null }) {
    //llamada a useNewProduct
    const { loading, error, newProduct } = useNewProduct("https://api-funval-g6.onrender.com/products/");

    //estado de formulario
    const [dataForm, setDataForm] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        image_url: "",
    });

    useEffect(() => {
        if (actualizarProducto) {
            setDataForm(actualizarProducto);
        }
    }, [actualizarProducto]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDataForm({ ...dataForm, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const productSend = {
            ...dataForm,
            price: Number(dataForm.price),
            stock: Number(dataForm.stock),
        };

        const res = await newProduct(productSend, actualizarProducto?.id);
        if (res) {
            setDataForm({
                name: "",
                description: "",
                price: "",
                stock: "",
                category: "",
                image_url: "",
            });
            cerrar();
        }
    };

    const esEdicion = !!actualizarProducto;

    if (loading) {
        return <p>cargando nuevo producto...</p>;
    }

    if (error) {
        return <p>error al crear producto...</p>;
    }

    return (
        <>
            <section>
                <div className="min-h-screen bg-[#0a0f1d] flex items-center justify-center p-6 text-white">
                    <div className="w-full max-w-lg bg-[#161d2f] rounded-2xl border border-gray-800 p-8 shadow-2xl">
                        {/* Header similar a la imagen */}
                        <div className="flex flex-col items-center mb-8">
                            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)] mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-white">{esEdicion ? "Editar Producto" : "Nuevo Producto"}</h2>
                            <p className="text-gray-400 text-sm mt-1">
                                {esEdicion ? "Modifica los campos necesarios" : "Completa los detalles del artículo"}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Campo Nombre */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Nombre</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={dataForm.name}
                                    onChange={handleChange}
                                    placeholder="Ej. Monitor Gamer 24\"
                                    className="w-full bg-[#1e2638] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-gray-500"
                                    required
                                />
                            </div>

                            {/* Fila: Precio y Stock */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Precio</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={dataForm.price}
                                        onChange={handleChange}
                                        placeholder="0.00"
                                        className="w-full bg-[#1e2638] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Stock</label>
                                    <input
                                        type="number"
                                        name="stock"
                                        value={dataForm.stock}
                                        onChange={handleChange}
                                        placeholder="Cant."
                                        className="w-full bg-[#1e2638] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Categoría e Imagen */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Categoría</label>
                                    <input
                                        type="text"
                                        name="category"
                                        value={dataForm.category}
                                        onChange={handleChange}
                                        placeholder="Hardware"
                                        className="w-full bg-[#1e2638] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">URL Imagen</label>
                                    <input
                                        type="text"
                                        name="image_url"
                                        value={dataForm.image_url}
                                        onChange={handleChange}
                                        placeholder="https://..."
                                        className="w-full bg-[#1e2638] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Descripción */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Descripción</label>
                                <textarea
                                    name="description"
                                    value={dataForm.description}
                                    onChange={handleChange}
                                    rows="3"
                                    placeholder="Describe el producto..."
                                    className="w-full bg-[#1e2638] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all resize-none"
                                />
                            </div>

                            {/* Mensaje de Error */}
                            {error && (
                                <div className="bg-red-500/10 border border-red-500 text-red-500 text-sm p-3 rounded-xl text-center">⚠️ {error}</div>
                            )}

                            {/* Botón de envío con el estilo azul brillante */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 text-white font-bold py-3.5 rounded-xl shadow-[0_4px_20px_rgba(37,99,235,0.4)] transition-all transform active:scale-[0.98]">
                                {loading ? "Procesando..." : esEdicion ? "Actualizar Cambios" : "Crear Producto"}
                            </button>
                        </form>
                        <div>
                            <button onClick={cerrar}>cerrar</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

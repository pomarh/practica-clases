import { useState } from "react";

export default function useNewProduct(url) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    //los paramores para post y put
    const newProduct = async (productData, id = null) => {
        setLoading(true);
        setError(null);
        // parte del token
        const token = localStorage.getItem("token");

        //indetificador para un post o put
        const desicionUrl = id ? `${url}/${id}` : url;
        const method = id ? "PUT" : "POST";

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // 2. Agregamos el header de autorización
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(productData),
            });

            // Manejo específico para errores de permisos
            if (response.status === 401 || response.status === 403) {
                throw new Error("No tienes permisos de adminstrador");
            }

            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || `Error al ${id ? "actualizar" : "crear"} producto`);
            }

            return result;
        } catch (error) {
            setError(error.message);
            return null;
        } finally {
            setLoading(false);
        }
    };

    return { loading, error, newProduct };
}

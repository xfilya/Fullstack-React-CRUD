import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../services/productsApi";
import { Product } from "../types/product";

export function CatalogPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadProducts() {
            setIsLoading(true);
            setError("");

            try {
                const data = await getProducts();
                setProducts(data);
            } catch (loadError) {
                if (loadError instanceof Error) {
                    setError(loadError.message);
                } else {
                    setError("Не удалось загрузить товары.");
                }
            }

            setIsLoading(false);
        }

        loadProducts();
    }, []);

    return (
        <div className="container">
            <section className="section-card">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">Каталог</span>
                        <h1>Список одежды</h1>
                    </div>
                    <p className="status-pill success-pill">Данные из Supabase</p>
                </div>

                {isLoading ? <p>Загружаем товары...</p> : null}
                {error ? <p className="error-text">{error}</p> : null}
                {!isLoading && products.length === 0 ? <p>Товаров пока нет.</p> : null}

                <div className="products-grid">
                    {products.map((product) => (
                        <article key={product.id} className="product-card">
                            <img src={product.image_url} alt={product.title} className="product-image" />
                            <div className="product-card-body">
                                <span className="tag">{product.category}</span>
                                <h3>{product.title}</h3>
                                <p>{product.description}</p>
                                <div className="product-card-footer">
                                    <strong>{product.price.toLocaleString("ru-RU")} ₽</strong>
                                    <Link to={`/catalog/${product.id}`} className="text-link">
                                        Открыть
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}

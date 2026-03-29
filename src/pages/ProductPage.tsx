import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProducts } from "../services/productsApi";
import { Product } from "../types/product";

export function ProductPage() {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadProduct() {
            const products = await getProducts();
            const currentProduct = products.find((item) => item.id === id) || null;
            setProduct(currentProduct);
            setIsLoading(false);
        }

        loadProduct();
    }, [id]);

    return (
        <div className="container">
            <section className="section-card">
                <Link to="/catalog" className="text-link">
                    Вернуться в каталог
                </Link>

                {isLoading ? <p>Загружаем данные товара...</p> : null}

                {!isLoading && !product ? (
                    <div className="empty-state">
                        <h1>Товар не найден</h1>
                        <p>Проверьте id в адресе или вернитесь в каталог.</p>
                    </div>
                ) : null}

                {product ? (
                    <div className="product-details">
                        <img src={product.image_url} alt={product.title} className="product-details-image" />
                        <div className="product-details-copy">
                            <span className="tag">{product.category}</span>
                            <h1>{product.title}</h1>
                            <p className="product-price">{product.price.toLocaleString("ru-RU")} ₽</p>
                            <p>{product.description}</p>
                            <div className="meta-card">
                                <p>
                                    <strong>ID товара:</strong> {product.id}
                                </p>
                                <p>
                                    <strong>И здесь могут быть ещё разные данные о товаре!</strong>
                                </p>
                            </div>
                        </div>
                    </div>
                ) : null}
            </section>
        </div>
    );
}

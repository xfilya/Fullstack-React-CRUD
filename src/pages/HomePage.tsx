import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../services/productsApi";
import { Product } from "../types/product";
import { useAuth } from "../context/AuthContext";

export function HomePage() {
    const { isAuthenticated } = useAuth();
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        async function loadProducts() {
            const data = await getProducts();
            setProducts(data);
        }

        loadProducts();
    }, []);

    return (
        <div className="container">
            <section className="hero-card">
                <div className="hero-copy">
                    <span className="eyebrow">React + Supabase</span>
                    <h1>Абстрактный магазин одежды</h1>
                    <p>
                        Простой учебный проект с каталогом, страницей товара,
                        авторизацией и админ-панелью.
                    </p>
                    <div className="button-row">
                        <Link to="/catalog" className="primary-button">
                            Открыть каталог
                        </Link>

                        {!isAuthenticated ? (
                            <Link to="/login" className="ghost-button">
                                Войти в аккаунт
                            </Link>
                        ) : null}
                    </div>
                </div>

                <div className="hero-note">
                    <div>
                        <h2>Самый абстрактный магазин, который вы когда-либо видели!</h2>                       
                    </div>

                    <p className="status-pill success-pill">Supabase подключен</p>
                </div>
            </section>

            <section className="section-card">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">Каталог</span>
                        <h2>Наша одежда</h2>
                    </div>
                    <Link to="/catalog" className="text-link">
                        Смотреть все
                    </Link>
                </div>

                <div className="products-grid">
                    {products.slice(0, 3).map((product) => (
                        <article key={product.id} className="product-card">
                            <img src={product.image_url} alt={product.title} className="product-image" />
                            <div className="product-card-body">
                                <span className="tag">{product.category}</span>
                                <h3>{product.title}</h3>
                                <p>{product.description}</p>
                                <div className="product-card-footer">
                                    <strong>{product.price.toLocaleString("ru-RU")} ₽</strong>
                                    <Link to={`/catalog/${product.id}`} className="text-link">
                                        Подробнее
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

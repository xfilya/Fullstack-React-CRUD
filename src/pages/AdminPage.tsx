import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import {
    createProductRecord,
    deleteProductRecord,
    getProducts,
    updateProductRecord,
} from "../services/productsApi";
import { Product, ProductFormValues } from "../types/product";

const emptyForm: ProductFormValues = {
    title: "",
    category: "",
    price: "",
    image_url: "",
    description: "",
};

export function AdminPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [form, setForm] = useState<ProductFormValues>(emptyForm);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        loadProducts();
    }, []);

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

    function clearForm() {
        setForm(emptyForm);
        setEditingId(null);
    }

    function startEdit(product: Product) {
        setEditingId(product.id);
        setForm({
            title: product.title,
            category: product.category,
            price: String(product.price),
            image_url: product.image_url,
            description: product.description,
        });
    }

    async function handleSubmit(event: ChangeEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsSaving(true);
        setError("");

        try {
            if (editingId) {
                await updateProductRecord(editingId, form);
            } else {
                await createProductRecord(form);
            }

            clearForm();
            await loadProducts();
        } catch (saveError) {
            if (saveError instanceof Error) {
                setError(saveError.message);
            } else {
                setError("Не удалось сохранить товар.");
            }
        }

        setIsSaving(false);
    }

    async function handleDelete(id: string) {
        setError("");

        try {
            await deleteProductRecord(id);

            if (editingId === id) {
                clearForm();
            }

            await loadProducts();
        } catch (deleteError) {
            if (deleteError instanceof Error) {
                setError(deleteError.message);
            } else {
                setError("Не удалось удалить товар.");
            }
        }
    }

    return (
        <div className="container">
            <section className="section-card">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">Admin</span>
                        <h1>Админ-панель</h1>
                    </div>
                    <p className="status-pill success-pill">CRUD через Supabase</p>
                </div>

                <p>Здесь можно добавить, изменить и удалить товар.</p>

                <form className="admin-form" onSubmit={handleSubmit}>
                    <label className="field">
                        <span>Название</span>
                        <input
                            value={form.title}
                            onChange={(event) => setForm({ ...form, title: event.target.value })}
                            required
                        />
                    </label>

                    <label className="field">
                        <span>Категория</span>
                        <input
                            value={form.category}
                            onChange={(event) => setForm({ ...form, category: event.target.value })}
                            required
                        />
                    </label>

                    <label className="field">
                        <span>Цена</span>
                        <input
                            type="number"
                            min="0"
                            value={form.price}
                            onChange={(event) => setForm({ ...form, price: event.target.value })}
                            required
                        />
                    </label>

                    <label className="field">
                        <span>URL изображения</span>
                        <input
                            value={form.image_url}
                            onChange={(event) => setForm({ ...form, image_url: event.target.value })}
                            required
                        />
                    </label>

                    <label className="field field-wide">
                        <span>Описание</span>
                        <textarea
                            rows={4}
                            value={form.description}
                            onChange={(event) => setForm({ ...form, description: event.target.value })}
                            required
                        />
                    </label>

                    {error ? <p className="error-text field-wide">{error}</p> : null}

                    <div className="button-row field-wide">
                        <button type="submit" className="primary-button" disabled={isSaving}>
                            {isSaving ? "Сохраняем..." : editingId ? "Обновить товар" : "Добавить товар"}
                        </button>

                        {editingId ? (
                            <button type="button" className="ghost-button" onClick={clearForm}>
                                Отменить редактирование
                            </button>
                        ) : null}
                    </div>
                </form>
            </section>

            <section className="section-card">
                <h2>Текущие товары</h2>

                {isLoading ? <p>Загружаем товары...</p> : null}

                <div className="admin-products">
                    {products.map((product) => (
                        <article key={product.id} className="admin-product-card">
                            <img src={product.image_url} alt={product.title} className="admin-thumb" />
                            <div className="admin-product-copy">
                                <div>
                                    <span className="tag">{product.category}</span>
                                    <h3>{product.title}</h3>
                                    <p>{product.description}</p>
                                </div>
                                <strong>{product.price.toLocaleString("ru-RU")} ₽</strong>
                            </div>
                            <div className="admin-actions">
                                <button type="button" className="ghost-button" onClick={() => startEdit(product)}>
                                    Изменить
                                </button>
                                <button type="button" className="danger-button" onClick={() => handleDelete(product.id)}>
                                    Удалить
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}

export function AboutPage() {
    return (
        <div className="container">
            <section className="section-card prose-block">
                <span className="eyebrow">О проекте</span>
                <h1>О нас</h1>
                <p>
                    Это простой учебный проект. Много информации нет смысла писать.
                </p>
                <p>
                    На фронтенде есть страницы, маршруты, формы, авторизация и админ-панель.
                    В Supabase хранится база данных товаров и пользователи.
                </p>
                <p>
                    Работаем, друзья!
                </p>
            </section>
        </div>
    );
}

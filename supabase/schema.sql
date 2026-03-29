create extension if not exists "pgcrypto";

create table if not exists public.products (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    category text not null,
    price integer not null check (price >= 0),
    image_url text not null,
    description text not null,
    created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "Anyone can read products"
on public.products
for select
using (true);

create policy "Authenticated users can insert products"
on public.products
for insert
to authenticated
with check (true);

create policy "Authenticated users can update products"
on public.products
for update
to authenticated
using (true)
with check (true);

create policy "Authenticated users can delete products"
on public.products
for delete
to authenticated
using (true);

insert into public.products (title, category, price, image_url, description)
values
    (
        'Базовая футболка',
        'Футболки',
        1490,
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
        'Классная хлопковая футболка.'
    ),
    (
        'Светлые джинсы',
        'Джинсы',
        3290,
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80',
        'Очень светлые нерваные джинсы.'
    ),
    (
        'Легкая куртка',
        'Верхняя одежда',
        5190,
        'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
        'Курточка, стильная.'
    )
on conflict do nothing;

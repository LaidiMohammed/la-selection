-- La Sélection — Supabase setup (run once in the SQL editor of your project)
-- Creates the products table + RLS policies + seeds the 20-product catalog.

create table if not exists public.products (
  id text primary key,
  slug text not null unique,
  name text not null,
  brand text not null,
  model text not null,
  category text not null check (category in ('boots', 'kits', 'training', 'accessories')),
  price numeric not null check (price >= 0),
  compare_at_price numeric,
  is_new boolean not null default false,
  is_featured boolean not null default false,
  badge text,
  images text[] not null default '{}',
  description text not null default '',
  sizes text[] not null default '{}',
  rating numeric not null default 4.5,
  stock integer not null default 0,
  created_at timestamptz not null default now()
);

-- Public reads only. Writes go through the admin API using the server-side
-- service role key (never exposed to the browser).
alter table public.products enable row level security;

drop policy if exists "products_public_read" on public.products;
create policy "products_public_read"
  on public.products for select
  using (true);

-- Optional: search index used by future full-text search
create index if not exists products_slug_idx on public.products (slug);
create index if not exists products_category_idx on public.products (category);

-- Seed catalog (safe to run repeatedly — ON CONFLICT keeps existing rows,
-- and admin edits survive re-seeds).
insert into public.products (
  id, slug, name, brand, model, category, price, compare_at_price,
  is_new, is_featured, badge, images, description, sizes, rating, stock
) values
  ('p1', 'nike-mercurial-vapor-16-elite', 'Mercurial Vapor 16 Elite', 'Nike', 'Mercurial Vapor 16 Elite FG', 'boots', 45000, NULL, true, true, 'NEW', ARRAY['/images/boots-mercurial.jpg', '/images/category-boots.jpg', '/images/hero.jpg'], 'The lightest Mercurial yet. A sculpted Speed Cage wraps your foot for lockdown while the Aerotrack upper strikes clean through defenders. Built for players who only know one speed: maximum.', ARRAY['EU 40', 'EU 41', 'EU 42', 'EU 42.5', 'EU 43', 'EU 44'], 4.9, 14),
  ('p2', 'nike-phantom-gx-2-elite', 'Phantom GX 2 Elite', 'Nike', 'Phantom GX 2 Elite AG', 'boots', 38000, NULL, true, true, NULL, ARRAY['/images/boots-phantom.jpg', '/images/category-boots.jpg'], 'Precision meets control. The Phantom GX 2''s ghost-lace system frees up a pure strike zone, while the textured Tri-Radial studs bite into artificial turf for explosive turns.', ARRAY['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'], 4.7, 9),
  ('p3', 'adidas-predator-elite', 'Predator Elite', 'Adidas', 'Predator Elite FG', 'boots', 40000, NULL, true, true, NULL, ARRAY['/images/boots-predator.jpg', '/images/category-boots.jpg'], 'The return of the predator. HybridTouch leather with a high-res grip layer gives you swerve and dip on every shot. The control framework locks the midfoot for unshakeable stability.', ARRAY['EU 40', 'EU 41', 'EU 42', 'EU 42.5', 'EU 43', 'EU 44', 'EU 45'], 4.8, 21),
  ('p4', 'adidas-copa-pure-3', 'Copa Pure 3', 'Adidas', 'Copa Pure 3 FG', 'boots', 32000, 38000, false, true, 'SAVE 15%', ARRAY['/images/boots-copa.jpg', '/images/category-boots.jpg'], 'Pure touch, pure class. A seamless K-leather forefoot with an extended collar gives the Copa Pure 3 that first-touch feel the greats demand. Made for the elegant finisher.', ARRAY['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'], 4.6, 17),
  ('p5', 'puma-future-7-ultimate', 'Future 7 Ultimate', 'Puma', 'Future 7 Ultimate FG/AG', 'boots', 34000, NULL, true, false, NULL, ARRAY['/images/boots-future.jpg', '/images/category-boots.jpg'], 'Adaptive to the extreme. The PWRTAPE frame and FUZIONFIT360 upper mould to the shape of your foot for instant comfort — the Future 7 is made for creators who own the middle third.', ARRAY['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'], 4.5, 11),
  ('p6', 'new-balance-furon-v7', 'Furon v7', 'New Balance', 'Furon v7 FG', 'boots', 28000, 33000, false, false, 'SAVE 15%', ARRAY['/images/boots-furon.jpg', '/images/category-boots.jpg'], 'Engineered for explosive acceleration. The Hypoknit collar and low-profile carbon plate make the Furon v7 one of the sharpest-striking boots on the market. A pure sprinter''s weapon.', ARRAY['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'], 4.4, 6),
  ('p7', 'fc-barcelona-home-25-26-kit', 'Barcelona Home 25/26', 'Nike', 'FC Barcelona Home Jersey', 'kits', 15000, NULL, true, true, 'NEW', ARRAY['/images/kit-barca.jpg', '/images/category-kits.jpg'], 'Blaugrana, proud and loud. The new Barça home shirt pairs the club''s iconic stripes with Dri-FIT ADV fabric, engineered to keep you cool under the Camp Nou lights.', ARRAY['S', 'M', 'L', 'XL', 'XXL'], 4.9, 32),
  ('p8', 'real-madrid-home-25-26-kit', 'Real Madrid Home 25/26', 'Adidas', 'Real Madrid Home Jersey', 'kits', 15000, NULL, true, false, 'NEW', ARRAY['/images/kit-realmadrid.jpg', '/images/category-kits.jpg'], 'The iconic all-white. A reimagined collar and tonal crest detail pay homage to the club''s European dynasty, while HEAT.RDY technology keeps champions at peak temperature.', ARRAY['S', 'M', 'L', 'XL', 'XXL'], 4.8, 28),
  ('p9', 'psg-home-25-26-kit', 'PSG Home 25/26', 'Nike', 'Paris Saint-Germain Home Jersey', 'kits', 15000, NULL, true, false, NULL, ARRAY['/images/kit-psg.jpg', '/images/category-kits.jpg'], 'Paris is loud. The PSG home jersey mixes navy, red and the city''s energy in a design that''s unmistakably Parisian — made for nights at the Parc des Princes.', ARRAY['S', 'M', 'L', 'XL'], 4.7, 19),
  ('p10', 'arsenal-home-25-26-kit', 'Arsenal Home 25/26', 'Adidas', 'Arsenal Home Jersey', 'kits', 14000, 15000, false, false, 'SAVE 7%', ARRAY['/images/kit-arsenal.jpg', '/images/category-kits.jpg'], 'Red, white and unmistakable. The Arsenal home shirt keeps the classic gunners identity with a modern fabric story — AEROREADY wicking keeps you sharp for 90+ minutes.', ARRAY['S', 'M', 'L', 'XL', 'XXL'], 4.6, 15),
  ('p11', 'nike-pro-training-top', 'Nike Pro Training Top', 'Nike', 'Nike Pro Therma-FIT Top', 'training', 8500, NULL, true, false, NULL, ARRAY['/images/training-top.jpg', '/images/category-training.jpg'], 'Therma-FIT fleece keeps warmth in and distractions out. A slim, athletic cut with thumb loops locks the sleeves in place for clean sessions from first touch to final whistle.', ARRAY['S', 'M', 'L', 'XL'], 4.5, 40),
  ('p12', 'adidas-tiro-24-training-jersey', 'Tiro 24 Training Jersey', 'Adidas', 'Adidas Tiro 24 Jersey', 'training', 7500, 9000, false, false, 'SAVE 17%', ARRAY['/images/tiro-jersey.jpg', '/images/category-training.jpg'], 'The training ground staple. AEROREADY mesh breathes through high-intensity drills, and the clean Tiro cut layers perfectly under a match-day kit.', ARRAY['S', 'M', 'L', 'XL', 'XXL'], 4.3, 52),
  ('p13', 'nike-strike-training-ball', 'Strike Training Ball', 'Nike', 'Nike Strike FG Ball', 'training', 4500, 5500, false, false, 'SAVE 18%', ARRAY['/images/ball-strike.jpg', '/images/category-training.jpg'], 'Machine-stitched casing with a foam-backed carcass for a true, predictable flight. The Strike ball is built for daily reps — dead-ball drills, crossing practice and everything between.', ARRAY['Size 5'], 4.4, 60),
  ('p14', 'adidas-performance-match-ball', 'Performance Match Ball', 'Adidas', 'Adidas Performance FIFA Ball', 'accessories', 6500, NULL, false, true, 'FIFA QUALITY', ARRAY['/images/ball-match.jpg', '/images/category-accessories.jpg'], 'FIFA Quality certified with a seamless TPU casing and butyl bladder for optimal air retention. The game ball chosen for Sunday leagues with Saturday ambitions.', ARRAY['Size 5'], 4.7, 45),
  ('p15', 'nike-grip-socks', 'NikeGrip Socks', 'Nike', 'Nike Elite Grip Sock', 'accessories', 2500, NULL, true, false, NULL, ARRAY['/images/socks.jpg', '/images/category-accessories.jpg'], 'Zonal grip zones underfoot lock your foot inside the boot, cutting slippage on sharp cuts. A thick, cushioned sole absorbs impact from first step to full sprint.', ARRAY['S', 'M', 'L'], 4.6, 80),
  ('p16', 'nike-mercurial-gk-gloves', 'Mercurial GK Gloves', 'Nike', 'Mercurial Touch GK Gloves', 'accessories', 12000, NULL, true, false, 'GK', ARRAY['/images/gloves-nike-mercurial.jpg', '/images/category-accessories.jpg'], 'Pro-level grip for the last line of defence. The Mercurial Touch GK gloves pair a lightweight negative cut with a full latex palm for confident catches, even in the wet.', ARRAY['S', 'M', 'L', 'XL'], 4.7, 18),
  ('p17', 'adidas-predator-pro-gk-gloves', 'Predator Pro GK Gloves', 'Adidas', 'Predator Pro GK Gloves', 'accessories', 11000, NULL, true, false, 'GK', ARRAY['/images/gloves-adidas-predator.jpg', '/images/category-accessories.jpg'], 'Command your box. The Predator Pro GK gloves use an ergonomic cut and grippy latex palm with a strap closure for a locked-in feel on every dive and punch.', ARRAY['S', 'M', 'L', 'XL'], 4.6, 22),
  ('p18', 'puma-future-gk-gloves', 'Future GK Gloves', 'Puma', 'Future Ultimate GK Gloves', 'accessories', 9500, NULL, true, false, 'GK', ARRAY['/images/gloves-puma-future.jpg', '/images/category-accessories.jpg'], 'Modern keepers, covered. The Future GK gloves balance flexibility and protection with an elasticated cuff and soft latex palm — built for sweeper-keepers who play out.', ARRAY['S', 'M', 'L', 'XL'], 4.5, 25),
  ('p19', 'nike-mercurial-lite-shin-guards', 'Mercurial Lite Shin Guards', 'Nike', 'Mercurial Lite Sleeve Guards', 'accessories', 3500, NULL, false, false, 'PROTECTION', ARRAY['/images/shin-nike-mercurial.jpg', '/images/category-accessories.jpg'], 'Feather-light protection that disappears on the leg. The Mercurial Lite shin guards pair a low-profile plate with an anti-slip sleeve so you can forget you''re wearing them.', ARRAY['S', 'M', 'L'], 4.5, 55),
  ('p20', 'adidas-tiro-shin-guards', 'Tiro Shin Guards', 'Adidas', 'Tiro Performance Shin Guards', 'accessories', 3000, NULL, false, false, 'PROTECTION', ARRAY['/images/shin-adidas-tiro.jpg', '/images/category-accessories.jpg'], 'Hard shell, soft landing. The Tiro performance guards offer rigid frontal protection with breathable leg straps — a dependable companion for training and match day alike.', ARRAY['S', 'M', 'L'], 4.4, 48)
on conflict (id) do update set
  slug = excluded.slug,
  name = excluded.name,
  brand = excluded.brand,
  model = excluded.model,
  category = excluded.category,
  price = excluded.price,
  compare_at_price = excluded.compare_at_price,
  is_new = excluded.is_new,
  is_featured = excluded.is_featured,
  badge = excluded.badge,
  images = excluded.images,
  description = excluded.description,
  sizes = excluded.sizes,
  rating = excluded.rating,
  stock = excluded.stock;

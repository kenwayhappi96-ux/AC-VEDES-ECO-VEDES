-- ============================================================================
-- AC-VEDES & ECO VEDES — Schéma PostgreSQL Supabase (Production v2)
-- Tables : posts, site_settings, admin_profile + Storage bucket 'media'
-- Sécurité : Row Level Security (RLS) activé sur toutes les tables
-- ============================================================================

-- 1. TABLE DES ACTUALITÉS & PUBLICATIONS
create table if not exists public.posts (
  id text primary key,
  title text not null,
  category text not null check (
    category in (
      'ECO VEDES',
      'L.I.C JEUX',
      'Santé La Persévérance',
      'Sport & Loisirs',
      'Crèche Le Ciel Bleu',
      'Communauté'
    )
  ),
  published_date date not null default current_date,
  excerpt text not null,
  content text not null,
  image_url text not null,
  featured boolean not null default false,
  display_order integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_posts_date on public.posts (published_date desc, created_at desc);
create index if not exists idx_posts_display_order on public.posts (display_order asc);
create index if not exists idx_posts_category on public.posts (category);

alter table public.posts enable row level security;

drop policy if exists "Public can read posts" on public.posts;
create policy "Public can read posts"
  on public.posts
  for select
  to anon, authenticated
  using (true);

-- 2. TABLE DES INFORMATIONS & CHIFFRES CLÉS DU SITE (Singleton 'main')
create table if not exists public.site_settings (
  id text primary key default 'main',
  president_name text not null,
  president_role text not null,
  phone_eco text not null,
  phone_president text not null,
  email text not null,
  merchant_code text not null,
  slogan text not null,
  households_total text not null,
  households_paying text not null,
  agents_count text not null,
  greeting_config jsonb,
  creche_config jsonb,
  jobs_config jsonb,
  partners_config jsonb,
  projects_config jsonb,
  sante_config jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

drop policy if exists "Public can read site_settings" on public.site_settings;
create policy "Public can read site_settings"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

-- 3. TABLE DU PROFIL ADMINISTRATEUR (Privé, lecture/écriture serveur uniquement)
create table if not exists public.admin_profile (
  id text primary key default 'main',
  full_name text not null,
  role text not null,
  email text not null,
  phone text not null,
  avatar_url text not null,
  bio text not null,
  password_hash text,
  updated_at timestamptz not null default now()
);

alter table public.admin_profile enable row level security;
-- Aucune policy publique : accès strictement via service_role côté serveur (BFF)

-- 4. BUCKET STORAGE 'media' POUR LES AFFICHES & PHOTOS (Public lecture, 2 Mo max)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  2097152,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view media" on storage.objects;
create policy "Public can view media"
  on storage.objects
  for select
  to public
  using (bucket_id = 'media');

-- 5. DONNÉES INITIALES (Idempotent : n'écrase pas vos futures modifications)
insert into public.site_settings (
  id, president_name, president_role, phone_eco, phone_president,
  email, merchant_code, slogan, households_total, households_paying, agents_count
)
values (
  'main',
  'Mr NGASSAM TEGNA Ludovic Raymond',
  'Président exécutif et chef des projets',
  '+237 693 05 91 53',
  '+237 6 98 89 96 80 / +237 677 75 00 49',
  'acvedes@gmail.com',
  '913344',
  'Un environnement propre, une vie en bonne santé',
  '500 ménages',
  '350 ménages',
  '6 agents'
)
on conflict (id) do nothing;

insert into public.admin_profile (
  id, full_name, role, email, phone, avatar_url, bio
)
values (
  'main',
  'Mr NGASSAM TEGNA Ludovic Raymond',
  'Président exécutif et chef des projets',
  'acvedes@gmail.com',
  '+237 6 98 89 96 80',
  '/images/logo-acvedes.png',
  'Administration officielle du site web AC-VEDES & ECO VEDES — Douala, Cameroun.'
)
on conflict (id) do nothing;

insert into public.posts (id, title, category, published_date, excerpt, content, image_url, featured)
values
  (
    'message-fin-annee-2026-voeux-2027',
    'Message de fin d''année 2026 : Merci à tous, et Bonne Année 2027 !',
    'Communauté',
    '2026-12-31',
    'Toute la famille AC-VEDES, ECO VEDES et L.I.C remercie ses partenaires (CIELO, AFAM, MEU, EEC), la Mairie de Bangangté, les 500 ménages et toutes les familles pour cette belle année 2026.',
    E'Chers partenaires, chers clients, chers bienfaiteurs, chers amis,\n\nAlors que cette année 2026 s''achève, toute la famille AC-VEDES, avec ses départements ECO VEDES et Ludothèque itinérante Cameroun (L.I.C), vous dit merci du fond du cœur.\n\n• L.I.C : dans les écoles, paroisses (avec les moniteurs du culte d''enfants de l''EEC), familles, entreprises, festivals de rue et mairies — merci en particulier à la Mairie de Bangangté et son maire, Mr Eric Aimée NIAT — plus de 5 000 à 6 000 enfants et parents ont profité de nos jeux et livres.\n• ECO VEDES : 500 ménages accompagnés à Douala (350 contributeurs) grâce à nos 6 agents volontaires rémunérés chaque jour.\n• Nos grands chantiers 2027 : équiper les 10 pièces du centre de santé La Persévérance de Ma''a Jérusalem (Mbam-et-Kim), sécuriser et éclairer le centre sportif de Logbessou Sodikombo, embellir la crèche-garderie et réaliser un forage d''eau pour le quartier.\n\nUn merci tout particulier à nos partenaires financiers : CIELO (Coopération internationale pour les équilibres locaux), AFAM (Association Franco-Africaine de la Moseil), MEU (Mission des Églises Unies) et EEC (Église Évangélique du Cameroun).\n\nBonne et heureuse année 2027 !\n\nMr NGASSAM TEGNA Ludovic Raymond — Président exécutif et chef des projets, AC-VEDES.',
    '/images/actu-noel-tous-poles.jpeg',
    true
  ),
  (
    'collecte-triee-douala',
    'ECO VEDES : 500 ménages accompagnés pour la collecte triée à Douala',
    'ECO VEDES',
    '2026-12-28',
    'Nos 6 agents volontaires rémunérés sillonnent Logbessou et Sodikombo avec nos tricycles équipés de 5 bacs de tri pour bâtir un environnement durable et sain.',
    'Avec ECO VEDES — Vers un Environnement Durable Et Sain, notre département hygiène, salubrité et assainissement accompagne déjà 500 ménages à Douala, dont 350 participent financièrement. Une équipe de 6 agents volontaires rémunérés assure le service chaque jour avec un tri en 5 flux : Plastique, Organique, Papier, Métal et Déchets ultimes.',
    '/images/collecte-triee-tricycle.jpeg',
    false
  ),
  (
    'centre-sante-perseverance-olembe',
    'Centre de Santé La Persévérance d''Olembé : Cité de Guérison',
    'Santé La Persévérance',
    '2026-12-27',
    'Votre santé, notre priorité ! Personnel qualifié et à l''écoute, soins de qualité pour toute la famille, médicaments de qualité et examens médicaux fiables.',
    'Le Centre de Santé La Persévérance d''Olembé (« Cité de Guérison ») accueille patients, familles et voisins avec une équipe professionnelle engagée pour des soins de qualité, un accueil chaleureux, des examens médicaux fiables et un excellent rapport qualité-prix. En parallèle, AC-VEDES mobilise ses partenaires pour équiper les 10 pièces construites du centre de santé La Persévérance de Ma''a Jérusalem dans le Mbam-et-Kim.',
    '/images/centre-sante-perseverance.jpeg',
    false
  ),
  (
    'hommage-victimes-yaounde',
    'Recueillement et solidarité : en mémoire des victimes de Yaoundé',
    'Communauté',
    '2026-12-26',
    'AC-VEDES et ECO VEDES s''associent à la douleur des familles et rendent hommage aux Camerounaises disparues au Stade Militaire de Ngoa-Ekellé.',
    'Dans un élan de souvenir, de recueillement et de solidarité nationale, toute la famille AC-VEDES et ECO VEDES adresse ses sincères condoléances aux familles endeuillées suite au drame du 26 décembre au Stade Militaire de Ngoa-Ekellé à Yaoundé. Que leurs âmes reposent en paix.',
    '/images/actu-hommage-yaounde.jpeg',
    false
  ),
  (
    'voeux-noel-tous-poles',
    'Joyeux Noël et Bonne Année de la part d''AC-VEDES, L.I.C JEUX et ECO VEDES',
    'Communauté',
    '2026-12-24',
    'Paix, joie et solidarité à toutes les familles, bénévoles, partenaires et enfants qui nous font confiance tout au long de l''année.',
    'Toute l''équipe d''AC-VEDES, de la Ludothèque Itinérante Cameroun (L.I.C JEUX) et d''ECO VEDES vous souhaite de merveilleuses fêtes de fin d''année. Continuons ensemble à faire grandir l''éducation, le jeu, la santé, la solidarité et la propreté dans nos quartiers. Contact : 698 89 96 80 / 677 75 00 49.',
    '/images/actu-noel-tous-poles.jpeg',
    false
  ),
  (
    'bon-debut-semaine-douala',
    'Bon début de semaine : une nouvelle chance de rendre Douala plus propre',
    'ECO VEDES',
    '2026-12-14',
    'Vous vivez, vous travaillez, vous fêtez. Nous, on nettoie, on trie, on protège. Ensemble, gardons notre ville propre avec ECO VEDES AFTER.',
    'Chaque lundi, AC-VEDES et ECO VEDES rappellent que la propreté urbaine est l''affaire de tous. Que ce soit pour le nettoyage de vos bureaux, l''assainissement de votre quartier ou une remise en état après un événement festif (ECO VEDES AFTER), notre équipe reste joignable sur WhatsApp au +237 6 98 89 96 80. Code Marchand : 913344.',
    '/images/actu-bon-debut-semaine.jpeg',
    false
  ),
  (
    'ludotheque-voiture-rouge',
    'Ludothèque Itinérante Cameroun : venez jouer, rire et gagner !',
    'L.I.C JEUX',
    '2026-12-10',
    'Des animations ludiques, lectures, anniversaires, fêtes de Noël et festivals de rue pour offrir aux enfants des moments inoubliables.',
    'La Ludothèque Itinérante Cameroun (L.I.C JEUX), portée par l''association AC-VEDES, va vers les enfants dans les écoles, paroisses, familles, comités d''entreprise et quartiers. Des milliers d''enfants et de parents en ont déjà profité. Réservez nos animations au 698 89 96 80 ou 677 75 00 49.',
    '/images/actu-ludotheque-voiture.jpeg',
    false
  ),
  (
    'equipe-nettoyage-pro',
    'Service professionnel de nettoyage, désinfection et pré-collecte à Douala',
    'ECO VEDES',
    '2026-12-05',
    'Une équipe équipée et réactive pour l''entretien de vos maisons, bureaux, événements et la pré-collecte des ordures ménagères.',
    'Un environnement propre, une vie en bonne santé. Nos agents interviennent pour le nettoyage, la désinfection, la dératisation, la désinsectisation, le nettoyage après événement et la pré-collecte des ordures à Douala. Contactez-nous au +237 6 98 89 96 80 ou par e-mail à acvedes@gmail.com.',
    '/images/hero-equipe-nettoyage.jpeg',
    false
  )
on conflict (id) do nothing;

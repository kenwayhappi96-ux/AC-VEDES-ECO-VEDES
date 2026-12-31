# AC-VEDES & ECO VEDES — Site Officiel & Plateforme Digitale

Plateforme web officielle de l'association **AC-VEDES** (*Association Camerounaise des Volontaires pour l'éducation, la Santé, la Promotion des droits des enfants et pour l'équilibre Social*), fondée en **2008** et basée à **Douala — Logbessou Sodikombo (Douala 5e), Cameroun**.

> **Slogan :** « Un environnement propre, une vie en bonne santé »  
> **WhatsApp officiel :** `+237 6 98 89 96 80` · **E-mail :** `acvedes@gmail.com` · **Code Marchand :** `913344`

---

## 1. Ce qui est déjà fait (Version 1 — Prête pour Vercel)

### Pages publiques & Contenu officiel
- **Accueil (`/`)** : Hero plein écran, présentation des **5 départements** + carte Impact terrain (Depuis 2008, 500 ménages, 350 contributeurs, 6 agents volontaires rémunérés) et partenaires (**CIELO, AFAM, MEU, EEC**), mission écologique, 6 services ECO VEDES, dernières publications et encart Code Marchand `913344`.
- **L'Association (`/a-propos`)** : Histoire depuis 2008, présentation détaillée des 5 départements (**ECO VEDES**, **Ludothèque itinérante Cameroun L.I.C**, **Centres de Santé La Persévérance d'Olembé & Ma'a Jérusalem**, **Centre sportif et de loisirs de Logbessou Sodikombo**, **Crèche-garderie Le Ciel Bleu & Forage**), les 4 valeurs, les partenaires et le contact du président exécutif (**Mr NGASSAM TEGNA Ludovic Raymond**).
- **Services ECO VEDES (`/services`)** : 6 prestations détaillées, collecte triée en 5 flux (Plastique, Organique, Papier, Métal, Déchets ultimes) et aperçu de la future Application ECO VEDES.
- **Actualités (`/actualites`)** : Fil filtrable par département avec ouverture de chaque affiche en grand format dans une fenêtre modale et partage WhatsApp.
- **Soutenir (`/soutenir`)** : Code Marchand `913344` et numéro WhatsApp copiables en 1 clic + affectation transparente des contributions.
- **Contact (`/contact`)** : Formulaire de demande/devis formaté et envoyé directement sur WhatsApp (`+237 6 98 89 96 80`).

### Conformité, UX & Bilinguisme
- **Pages réglementaires** : `/mentions-legales`, `/confidentialite` et `/cookies`.
- **Bandeau de consentement Cookies** affiché à la première visite (*Tout accepter* / *Essentiels uniquement*).
- **Sélecteur bilingue `FR | EN`** dans la barre de navigation (navigation, footer, bandeau cookies, bouton remonter en haut et page d'accueil complète).
- **Expérience fluide & responsive** : logos PNG transparents, AppBar mobile optimisée (icône WhatsApp compacte), animations d'apparition en glissant au scroll (`ScrollReveal`) et bouton flottant « Remonter en haut ».

### Espace Administration protégé (v1 sans base de données)
- **Accès sécurisé (`/admin`)** : authentification côté serveur via cookie signé `HttpOnly`, protection CSRF et limitation anti-brute-force.
- **3 onglets responsives (mobile & ordinateur)** :
  1. **Publications** : créer, modifier, mettre à la une, filtrer et supprimer les actualités avec aperçu en direct.
  2. **Infos & Chiffres du site** : modifier les coordonnées, le Code Marchand et les chiffres ECO VEDES.
  3. **Mon Profil Admin** : modifier nom, fonction, téléphone, e-mail, bio et photo de profil.

### Référencement SEO & Sécurité
- `robots.txt` (`/robots.ts`) bloquant `/admin` et `/api/`, `sitemap.xml` (`/sitemap.ts`), manifeste PWA (`/manifest.ts`).
- Métadonnées SEO uniques par page, OpenGraph / Twitter Cards, données structurées JSON-LD (`NGO`) et `noindex` sur `/admin`.
- En-têtes HTTP de sécurité configurés dans `next.config.ts` (CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`).

---

## 2. Ce qui reste à faire (Versions 2 & 3)

### Version 2 — Base de données Supabase & Mise en production officielle (FAIT)
- [x] **Domaine officiel `https://www.acvedes.org`** relié sur Vercel (HTTPS + redirections 308).
- [x] **Base de données Supabase (PostgreSQL)** connectée (`posts`, `site_settings`, `admin_profile` + RLS + cron `keep-alive` anti-veille tous les 4 jours).
- [x] **Supabase Storage (`media`)** pour les affiches et photos uploadées depuis `/admin`, avec **suppression automatique de l'ancienne image** lors d'une modification ou suppression.
- [x] **Contrôle de l'ordre d'affichage sur l'accueil (`#1` à `#4`)** dans `/admin` par inversion de position sans suppression (`display_order`).
- [x] **Nettoyage production** : lien `Administration` retiré du footer, `localStorage` démo supprimé, logos PNG compressés (~27× plus légers), habillage visuel aux couleurs AC-VEDES, lien Facebook officiel (`facebook.com/ACVEDES`).
- [x] **Google Search Console** validé (`acvedes.org`) + `sitemap.xml` soumis et accepté (9 pages découvertes).

### À faire la semaine prochaine avec l'association
- [ ] **Créer la fiche Google Maps (Google Business Profile)** pour renforcer le référencement local à Douala :
  1. Ouvrir [google.com/business](https://www.google.com/business/) connecté avec `acvedes@gmail.com`.
  2. Créer la fiche **« AC-VEDES & ECO VEDES »** (catégorie : *Association ou organisation* / *Service d'assainissement*, adresse : *Logbessou Sodikombo, Douala*, téléphone : `+237 6 98 89 96 80`, site web : `https://www.acvedes.org`).
  3. Valider la fiche par SMS ou courte vidéo sur place — dès que Google valide, la grande fiche officielle + l'itinéraire Google Maps + le lien du site apparaîtront directement dans les résultats Google !
- [ ] **Configurer les adresses e-mail pro `@acvedes.org`** (`contact@acvedes.org`, `ecovedes@acvedes.org`, `direction@acvedes.org`) via Zoho Mail Forever Free ou Namecheap Email Forwarding.
- [ ] **Optionnel (v2.1)** : Supabase Auth multi-comptes équipe + traduction bilingue FR/EN des articles stockés en BD.

### Version 3 — Application ECO VEDES (Gestion des ordures en PWA)
- [ ] **Espace Ménages** : inscription à la pré-collecte par quartier, calendrier de passage, paiement mensuel Mobile Money et reçus numériques.
- [ ] **Espace Agents ECO VEDES** : suivi quotidien des tournées des 6 agents, validation des collectes et suivi des volumes triés (5 flux).
- [ ] **Signalement & ECO VEDES AFTER** : signalement photo d'un besoin de nettoyage et suivi des interventions après événement.

---

## 3. Ce qu'il faudra retirer ou remplacer lors du passage en base de données (v2)

Avant la mise en production définitive avec Supabase, appliquer cette checklist de nettoyage :

1. **Retirer le lien `Administration` du footer** (`src/components/site-footer.tsx`) : l'accès `/admin` ne doit plus être affiché publiquement en bas de page ; l'équipe y accédera directement via `/admin`.
2. **Supprimer le stockage temporaire navigateur `localStorage`** (`src/lib/admin-store.ts`) : remplacer `useManagedPosts`, `useSiteSettings` et `useAdminProfile` par de vraies requêtes/Server Actions Supabase afin que chaque modification soit visible par tous les visiteurs.
3. **Remplacer l'authentification par variables d'environnement** (`src/lib/admin-auth.ts`, `src/app/api/admin/*`) : retirer `ADMIN_EMAIL` / `ADMIN_PASSWORD` au profit de Supabase Auth (mots de passe hachés, rôles RBAC, changement de mot de passe en ligne et MFA).
4. **Nettoyer les encarts « Mode v1 sans BD »** dans `src/components/admin-publisher-client.tsx` (et le bouton « Réinitialiser » de démo).
5. **Optimiser le poids des logos PNG** (`public/images/logo-*.png`) en version compressée web (~100–250 Ko au lieu de 3–5 Mo) pour un chargement ultra-rapide en 3G au Cameroun.

---

## 4. Lancement local & Déploiement Vercel

### En local
```powershell
npm install
# Copier .env.example vers .env.local et renseigner les 3 variables ADMIN_*
npm run dev
```
Ouvrir `http://127.0.0.1:3000`.

### Sur Vercel
Configurer ces variables dans **Project Settings → Environment Variables** :
- `ADMIN_EMAIL` : adresse e-mail administrateur
- `ADMIN_PASSWORD` : mot de passe fort (éviter le caractère `#` non échappé)
- `ADMIN_SESSION_SECRET` : clé aléatoire d'au moins 32 caractères
- `NEXT_PUBLIC_SITE_URL` *(optionnel)* : ex. `https://www.acvedes.org`

### Scripts disponibles
- `npm run dev` : serveur de développement local (`127.0.0.1:3000`)
- `npm run typecheck` : vérification TypeScript (`tsc --noEmit`)
- `npm run lint` : vérification ESLint
- `npm run build` : build de production Next.js

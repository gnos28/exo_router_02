# Exercice React Router

Le but de cet exercice est de mettre en place la navigation d'une petite application de e-commerce en utilisant React Router.

## Instructions

1.  **Installer React Router**
    *   Ajoutez `react-router-dom` aux dépendances du projet.

2.  **Créer les pages**
    *   Créez un dossier `src/pages` pour y mettre les composants de chaque page.
    *   Créez les composants suivants :
        *   `HomePage.jsx` : Une page d'accueil simple.
        *   `ProductsPage.jsx` : Une page qui affiche la liste des produits.
        *   `ProductDetailsPage.jsx` : Une page qui affiche les détails d'un produit.
        *   `NotFoundPage.jsx` : Une page 404.

3.  **Utiliser l'API Fake Store**
    *   Dans `ProductsPage.jsx`, utilisez `fetch` pour récupérer la liste des produits depuis l'API Fake Store : `https://fakestoreapi.com/products`
    *   Affichez les produits sous forme de liste ou de grille. Chaque produit doit être un lien vers la page de détails du produit.
    *   Dans `ProductDetailsPage.jsx`, utilisez `fetch` pour récupérer les informations d'un seul produit en utilisant l'ID du produit dans l'URL : `https://fakestoreapi.com/products/:id`

4.  **Configurer les routes**
    *   Dans `App.jsx`, mettez en place le routing de l'application.
    *   La route `/` doit afficher `HomePage`.
    *   La route `/products` doit afficher `ProductsPage`.
    *   La route `/products/:id` doit afficher `ProductDetailsPage`.
    *   Toutes les autres routes doivent afficher `NotFoundPage`.

5.  **Créer un menu de navigation**
    *   Créez un composant `Header.jsx` dans un dossier `src/components`.
    *   Dans ce composant, ajoutez des liens de navigation vers la page d'accueil et la page des produits.
    *   Affichez ce `Header` sur toutes les pages de l'application.

## Bonus

*   Ajoutez un état de chargement ("loading") pendant que les produits sont récupérés depuis l'API.
*   Améliorez le style de l'application avec CSS.
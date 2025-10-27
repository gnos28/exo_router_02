import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Exercice React Router</h1>
      </header>
      <main>
        <section>
          <h2>Instructions</h2>
          <ol>
            <li>
              <strong>Installer React Router</strong>
              <ul>
                <li>Ajoutez <code>react-router-dom</code> aux dépendances du projet.</li>
              </ul>
            </li>
            <li>
              <strong>Créer les pages</strong>
              <ul>
                <li>Créez un dossier <code>src/pages</code> pour y mettre les composants de chaque page.</li>
                <li>Créez les composants suivants :
                  <ul>
                    <li><code>HomePage.jsx</code> : Une page d'accueil simple.</li>
                    <li><code>ProductsPage.jsx</code> : Une page qui affiche la liste des produits.</li>
                    <li><code>ProductDetailsPage.jsx</code> : Une page qui affiche les détails d'un produit.</li>
                    <li><code>NotFoundPage.jsx</code> : Une page 404.</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              <strong>Utiliser l'API Fake Store</strong>
              <ul>
                <li>Dans <code>ProductsPage.jsx</code>, utilisez <code>fetch</code> pour récupérer la liste des produits depuis l'API Fake Store : <code>https://fakestoreapi.com/products</code></li>
                <li>Affichez les produits sous forme de liste ou de grille. Chaque produit doit être un lien vers la page de détails du produit.</li>
                <li>Dans <code>ProductDetailsPage.jsx</code>, utilisez <code>fetch</code> pour récupérer les informations d'un seul produit en utilisant l'ID du produit dans l'URL : <code>https://fakestoreapi.com/products/:id</code></li>
              </ul>
            </li>
            <li>
              <strong>Configurer les routes</strong>
              <ul>
                <li>Dans <code>App.jsx</code>, mettez en place le routing de l'application.</li>
                <li>La route <code>/</code> doit afficher <code>HomePage</code>.</li>
                <li>La route <code>/products</code> doit afficher <code>ProductsPage</code>.</li>
                <li>La route <code>/products/:id</code> doit afficher <code>ProductDetailsPage</code>.</li>
                <li>Toutes les autres routes doivent afficher <code>NotFoundPage</code>.</li>
              </ul>
            </li>
            <li>
              <strong>Créer un menu de navigation</strong>
              <ul>
                <li>Créez un composant <code>Header.jsx</code> dans un dossier <code>src/components</code>.</li>
                <li>Dans ce composant, ajoutez des liens de navigation vers la page d'accueil et la page des produits.</li>
                <li>Affichez ce <code>Header</code> sur toutes les pages de l'application.</li>
              </ul>
            </li>
          </ol>
        </section>
        <section>
          <h2>Bonus</h2>
          <ul>
            <li>Ajoutez un état de chargement ("loading") pendant que les produits sont récupérés depuis l'API.</li>
            <li>Améliorez le style de l'application avec CSS.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
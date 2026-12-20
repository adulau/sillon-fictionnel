# Code source du **[Sillon Fictionnel](https://sillon-fictionnel.club/)**

Bienvenue sur **Le Sillon Fictionnel**, un espace dédié à la passion de la lecture au sein d'un club un peu atypique.

Notre club de lecture est né d'une rencontre fortuite. Nous sommes un groupe de francophones, passionnés de littérature, qui se sont rencontrés dans l'univers fascinant des conférences de sécurité informatique. Nos discussions sur les dernières avancées technologiques ont rapidement dérivé vers un sujet qui nous passionnait bien plus : les livres et la culture.

"Le Sillon Fictionnel" est plus qu'un simple club de lecture. C'est un lieu de partage, d'échange et de découverte. Nous ne nous prenons pas trop au sérieux et apprécions les œuvres pour ce qu'elles sont : un voyage dans l'imaginaire, une exploration de nouveaux mondes culturels et une fenêtre ouverte sur des perspectives insoupçonnées.

# le sillon 

Ainsi est le sillon et les marins qui le parcourent, bravant la correctitude et le fadasse de leur époque. Ils peuvent naviguer à travers les mots des heures entières, n’accouchant au mieux que d’une souris, reprenant la vague à sa racine plutôt que d’accoster vers un port quelconque. Le temps importe peu au tréfonds du sillon. Seule compte l’intensité avec laquelle on y pénètre et la jouissance que l’on éprouve à y aller et venir, sans jamais en sortir 


# Suivez-nous sur Mastodon

Pour rester à jour avec les dernières critiques de livres et découvertes culturelles de "Le Sillon Fictionnel", n'oubliez pas de nous suivre sur Mastodon. Notre compte Mastodon est un lieu dynamique où nous partageons régulièrement nos impressions, recommandations, et échanges sur les livres que nous explorons.

Rejoignez-nous sur [Mastodon](https://paperbay.org/@sillon_fictionnel) pour ne manquer aucune de nos aventures littéraires, culturelles et/ou fictionnelles.

Nous avons fait le choix de ne pas être présents sur les plateformes des [GAFA](https://fr.wikipedia.org/wiki/Gafa)[^1], car nous croyons en un internet plus éthique et respectueux de la culture. Nous privilégions des espaces où la liberté d'expression et la diversité culturelle sont véritablement valorisées. Rejoignez-nous dans cet espace où la culture et les échanges authentiques priment sur les algorithmes commerciaux.

# Contributions et Licence

L'ensemble du contenu de "Le Sillon Fictionnel" est disponible sous la licence [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). Cela signifie que vous êtes libres de partager et d'adapter le contenu, à condition de créditer "Le Sillon Fictionnel" et de fournir un lien vers la licence.

Votre participation est la bienvenue ! Si vous souhaitez contribuer à notre projet, que ce soit par des critiques, des suggestions de livres, ou toute autre forme d'apport créatif, n'hésitez pas à le faire via notre dépôt GitHub. Visitez [notre page GitHub](https://github.com/adulau/sillon-fictionnel) pour plus d'informations sur la manière de contribuer.

## Comment contribuer ?

- Ajoutez un contenu dans le répertoire [post](https://github.com/adulau/sillon-fictionnel/tree/main/content/post) au format [Markdown](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).
- N'oubliez pas d'ajouter les en-têtes au début de la page avec `+++` et `+++` pour terminer.
   - Attention à la date qui peut avoir une influence sur la non-publication si c'est dans le futur.
- Les en-têtes possibles sont `author` pour l'auteur de la chronique, `title` pour le titre de la chronique, `date` pour la date de publication, et `tags` qui est une liste de labels utilisés pour [faciliter la navigation sur le site](https://sillon-fictionnel.club/tags/) (par exemple, `bd`, `chronique`, `livre`). N'hésitez pas à réutiliser ce qui existe déjà.
- Vous pouvez ajouter `ISBN` pour la référence du livre, ou `ISBNs` pour les références des livres.
- Pour les images, `jpeg` ou `png` uniquement (pour faciliter la conversion vers PDF et ePUB) et si possible vers la fin de la chronique.
- Vous pouvez aussi ajouter un fichier sonore (externe ou interne) en incluant une ligne `{{< audio "https://archive.org/foo/bar.mp3" >}}`. Un lecteur audio sera alors disponible au début de la page. L'utilisation du tag `radio-sillon` est aussi la bienvenue.
- Vous pouvez reprendre un texte existant pour vous assurer que la structure soit respectée.

## Test et évaluation
Pour générer le site en local, installez Hugo et Dart Sass (version 1.97.3 ou ultérieure pour la nouvelle syntaxe de `if()`). Vérifiez que les commandes `hugo` et `sass` sont dans le PATH. Depuis la racine du dépôt, lancez `hugo` pour générer le dossier `public/` ou `hugo server` pour prévisualiser le site. Le script `build.sh` déploie aussi le site par `rsync` après une génération réussie.

Il y a une [GitHub action](https://github.com/adulau/sillon-fictionnel/actions) qui permet de voir si tout se passe bien avec notre ami Hugo. Lors de vos contributions, n'hésitez pas à voir le résultat.

[^1]: Glaucome aigu par fermeture de l'angle.

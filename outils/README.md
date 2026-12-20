# Outils du Sillon

Depuis le répertoire `outils`, lancez `python3 isbn.py` pour afficher l’aide.
Les commandes locales utilisent uniquement la bibliothèque standard de Python.
Les dates des chroniques suivent le format ISO, par exemple `date = "2026-01-18"`.

| Commande | Résultat |
| --- | --- |
| `python3 isbn.py --missing` | Fichiers sans ISBN |
| `python3 isbn.py --index` | Index des titres en Markdown |
| `python3 isbn.py --authors` | Index par auteur |
| `python3 isbn.py --dump --time 30` | Chroniques des 30 derniers jours en Markdown |

Seule la recherche de métadonnées par ISBN nécessite le module `isbnlib` et un accès réseau.
Pour la lancer dans un environnement virtuel sous Linux ou macOS, utilisez les commandes suivantes.

```sh
python3 -m venv ~/.venvs/sillon
source ~/.venvs/sillon/bin/activate
python3 -m pip install isbnlib
python3 isbn.py --lookup
```

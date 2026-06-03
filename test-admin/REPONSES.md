
# REPONSES TD1 - React-Admin

---

## ❓ Question 1.1

Le dataProvider est un objet central dans React-Admin qui sert d’interface entre l’application et l’API (backend).

Son rôle est de gérer toutes les opérations CRUD :

- getList → récupérer une liste
- getOne → récupérer un élément
- create → créer un élément
- update → modifier un élément
- delete → supprimer un élément

Il traduit les appels de React-Admin en requêtes HTTP compréhensibles par le backend.

---

## ❓ Question 1.2

Au chargement de la liste des employés, la requête HTTP envoyée est :

```http
GET http://localhost:3002/employees
````

Selon la configuration, il peut aussi y avoir des paramètres de pagination ou filtre (ex: ?_page=1&_limit=5 ou ?q=).

---

## ❓ Question 2.1

La prop `rowClick="edit"` permet de rediriger automatiquement l’utilisateur vers la page de modification (Edit) lorsqu’il clique sur une ligne du tableau.

Cela ouvre le formulaire de modification de l’employé sélectionné.

---

## ❓ Question 2.2

Quand on met `perPage={2}` :

* seulement 2 employés sont affichés par page
* une pagination apparaît automatiquement
* l’utilisateur doit naviguer entre les pages pour voir les autres employés

---

## ❓ Question 3.1

Si on soumet le formulaire sans remplir le prénom :

* le formulaire ne peut pas être envoyé
* React-Admin affiche une erreur de validation (champ obligatoire)
* aucune requête POST n’est envoyée au serveur

---

## ❓ Question 3.2

Si on saisit un salaire de 500 euros :

* la validation `minValue(1500)` échoue
* un message d’erreur s’affiche
* le formulaire ne peut pas être soumis

---

## ❓ Question 4.1

Lors de la sauvegarde d’une modification, la méthode HTTP utilisée est :

```http
PUT
```

Exemple :

```http
PUT http://localhost:3002/employees/1
```

---

## ❓ Question 4.2

`useRecordContext()` est disponible uniquement dans un composant rendu à l’intérieur d’un contexte contenant un enregistrement (record), par exemple :

* Edit
* Show
* DataTable / Datagrid

Il est disponible après le chargement des données depuis l’API.

Avant le chargement, il retourne :

```js
undefined
```

---

## ❓ Question 5.1

### SimpleShowLayout

* affichage simple en colonne
* liste verticale des champs
* adapté aux petits écrans ou données simples

### TabbedShowLayout

* affichage organisé en onglets
* permet de regrouper les informations
* adapté aux objets complexes (dashboard, CRM)

---
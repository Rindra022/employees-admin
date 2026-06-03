# RÉPONSES TD — React-Admin

---

## ❓ Question 1.1

Le dataProvider agit comme une couche d'abstraction entre le framework et la source de données distante.

Son rôle principal est de normaliser les interactions avec l'API, quelle que soit sa forme :

- Récupérer une collection d'éléments
- Récupérer un élément précis par son identifiant
- Créer un nouvel enregistrement
- Mettre à jour un enregistrement existant
- Supprimer un enregistrement

En pratique, il transforme les intentions de l'interface en appels réseau compatibles avec le backend ciblé.

---

## ❓ Question 1.2

À l'affichage de la liste, l'interface envoie une requête vers le endpoint correspondant à la ressource `employees`.

Des paramètres peuvent s'ajouter automatiquement selon la configuration choisie — notamment pour la pagination ou le filtrage.

---

## ❓ Question 2.1

La prop en question modifie le comportement au clic sur une ligne : plutôt que de ne rien faire, elle oriente l'utilisateur vers une vue particulière associée à l'enregistrement sélectionné.

---

## ❓ Question 2.2

Réduire cette valeur a un effet immédiat sur l'affichage : le nombre d'enregistrements visibles simultanément est limité, et un mécanisme de navigation entre pages devient nécessaire pour accéder aux éléments suivants.

---

## ❓ Question 3.1

Lorsqu'un champ marqué comme obligatoire est laissé vide à la soumission :

* l'envoi est bloqué côté client
* un retour visuel signale le problème à l'utilisateur
* aucune communication n'est établie avec le serveur

---

## ❓ Question 3.2

Une contrainte de valeur minimale sur un champ numérique empêche la soumission si la valeur saisie est inférieure au seuil défini. Le formulaire reste en attente d'une correction valide.

---

## ❓ Question 4.1

La mise à jour d'un enregistrement existant déclenche une requête de type remplacement complet vers l'endpoint de la ressource, ciblé par l'identifiant de l'élément.

---

## ❓ Question 4.2

Ce hook est accessible uniquement à l'intérieur d'un composant placé dans un contexte porteur d'un enregistrement chargé — ce qui est le cas dans les vues d'édition, de consultation, ou dans les lignes d'un tableau de données.

Avant que les données ne soient disponibles, sa valeur de retour est indéterminée.

---

## ❓ Question 5.1

### SimpleShowLayout

* présentation linéaire, champ après champ
* adaptée aux structures simples ou aux petits volumes de données

### TabbedShowLayout

* organisation en sections navigables
* pertinente pour les objets riches ou les interfaces de type back-office

---

# RÉPONSES — Partie 2 React-Admin

## Exercice 6

**6.1 : Quel type de requête génère le composant de référence pour résoudre un identifiant lié ?**

Ce composant ne fait pas systématiquement une requête par identifiant. Il optimise en regroupant les identifiants nécessaires dans une seule requête filtrée. La requête est visible dans l'onglet réseau du navigateur, sous forme de filtre sur plusieurs valeurs.

**6.2 : Que se passe-t-il visuellement si l'identifiant lié n'existe pas dans la ressource cible ?**

L'espace réservé à cette valeur reste vide. Aucun message d'erreur n'apparaît : le composant échoue silencieusement.

---

## Exercice 7

**7.1 : Quelle méthode HTTP est émise lors de la création d'un stagiaire ?**

Une requête de création est envoyée vers l'endpoint de la ressource concernée, avec les données du formulaire sérialisées dans le corps.

**7.2 : Quel mécanisme permet de rendre la validation d'un champ conditionnelle à un autre champ ?**

Un hook spécifique de la bibliothèque de formulaires utilisée permet d'observer en temps réel la valeur d'un champ donné. Cette observation sert ensuite à ajuster dynamiquement les règles de validation d'un autre champ, sans déclencher de re-rendu global.

---

## Exercice 8

**8.1 : Quelle est la différence entre une récupération déclarative et une récupération impérative d'un enregistrement unique ?**

L'approche déclarative encapsule l'affichage, la mise en cache et la gestion des états dans un composant clés en main, adapté aux usages standards dans les layouts du framework.

L'approche impérative expose directement les états de chargement, d'erreur et de données, ce qui permet d'intégrer la récupération dans des composants personnalisés ou dans des contextes hors des pages conventionnelles.

**8.2 : Que se passe-t-il si un hook de récupération reçoit un identifiant indéfini sans condition de déclenchement ?**

Sans garde conditionnelle, une requête est immédiatement tentée avec une valeur invalide, ce qui produit une erreur réseau. La condition `enabled` permet de différer l'appel jusqu'à ce que l'identifiant soit effectivement disponible.

---

## Exercice 9

**9.1 : Quelle est la différence entre une liste de références et un hook de liste bas niveau ?**

Le composant déclaratif s'appuie sur la clé étrangère de l'enregistrement courant pour lier automatiquement une collection enfant. Il s'intègre dans les layouts du framework sans configuration particulière.

Le hook bas niveau offre un contrôle total sur les paramètres de la requête — filtres, tri, pagination — et peut être utilisé en dehors des conventions du framework.

**9.2 : Comment obtenir le total d'une ressource sans charger tous ses enregistrements ?**

Certains serveurs retournent le total dans un en-tête de réponse, indépendamment du nombre d'éléments retournés. Il suffit donc de ne demander qu'un seul enregistrement pour accéder à ce total sans surcharger la réponse.

---

## Exercice 10

**10.1 : Quelle méthode de mise à jour est utilisée par défaut, et comment en changer ?**

Par défaut, la mise à jour remplace l'intégralité de l'enregistrement. Pour une mise à jour partielle, il faut soit adapter le dataProvider, soit passer des options spécifiques si le dataProvider les supporte.

**10.2 : Pourquoi l'état précédent de l'enregistrement est-il nécessaire lors d'une mise à jour ?**

Il sert à deux choses : calculer la différence entre les deux états (dans le cas d'une mise à jour partielle), et permettre une annulation optimiste de l'opération en cas de besoin. Son absence provoque une erreur ou une requête incomplète.

---

## Exercice 11

**11.1 : En quoi diffère l'utilisation d'un hook de création par rapport au composant de page correspondant ?**

Le composant de page intègre la navigation, le formulaire et la gestion de la redirection. Le hook envoie uniquement la requête de création, sans aucun comportement de page associé. C'est l'outil privilégié pour les créations en contexte — modales, formulaires inline — sans changer de route.

**11.2 : Comment assurer le rafraîchissement de la liste après une création effectuée via un hook ?**

Le framework invalide automatiquement le cache de la ressource concernée après une création réussie, ce qui provoque un re-fetch de la liste sans intervention explicite.

---

## Exercice 12

**12.1 : Les requêtes de statistiques se déclenchent-elles dans un ordre particulier ?**

Non. Chaque hook déclenche sa propre requête de manière indépendante dès le montage du composant. Toutes les requêtes partent simultanément, sans attendre les unes les autres.

**12.2 : Pourquoi limiter le nombre d'enregistrements retournés pour compter une ressource ?**

Si l'objectif est uniquement d'obtenir un total, charger un grand nombre d'enregistrements est inutile. Un seul suffit pour accéder à l'information de décompte transmise dans l'en-tête de réponse, réduisant ainsi la charge réseau et le temps de traitement.

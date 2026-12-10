# E-COM DRIVE — état de validation

Site non publié. Aucun service payant activé. Le dépôt contient la version connectée à Supabase.

## Réalisé
- Réservation, comptes, historique, géolocalisation, tarif dynamique, WhatsApp.
- Administration avec rôle app_metadata admin : attribution, prix final, dépenses et tarifs. Profil chauffeur et disponibilité. Transitions vérifiées côté base.
- Assistant à règles, alertes pendant que la page est ouverte, lien d’itinéraire externe.

## Tests effectivement exécutés
- 1 000 cas du calculateur JS extrait du fichier GitHub, DOM simulé : 1 000 réussis.
- 3 saisies invalides : 3 refusées.
- 7 interactions de l’assistant sur DOM simulé : 7 réussies.
- 5 scripts compilés syntaxiquement : 5 réussis.
- 33 identifiants HTML, 42 références statiques, aucun manquant ni doublon.
- 4 tables RLS activée; aucun avertissement de sécurité remonté par Supabase au moment du contrôle.

## Avant lancement
- Créer le compte du propriétaire par inscription réelle, vérifier son e-mail, attribuer le rôle admin côté serveur uniquement après vérification de son identité; activer son profil chauffeur.
- Tester sur navigateur réel iPhone/Android : inscription, confirmation email, réservations, administration, permissions intercomptes, GPS, WhatsApp, tarifs, disponibilité. Tester le trafic réel sans données client.
- Choisir un fournisseur de routage autorisant l’usage commercial (aucun serveur de démonstration détourné). Le calculateur reste manuel.
- IA générative et notifications hors page nécessitent une intégration supplémentaire. Ne pas les annoncer comme fonctionnelles.
- Vérifier conditions locales d’exploitation, traitement des données et autorisations de transport, valider la politique de confidentialité et les tarifs. Publier uniquement après accord du propriétaire.

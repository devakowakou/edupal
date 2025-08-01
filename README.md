# 📚 EduPal – Éducation pour enfants déplacés

**EduPal** est une application mobile éducative développée en **React Native**, destinée aux enfants vivant dans des camps de réfugiés ou déplacés internes. L'application propose un accès à des contenus éducatifs interactifs et thérapeutiques, même sans connexion Internet.

---

## 🌍 Problématique

Dans les camps, la scolarisation des enfants est souvent interrompue à cause de l'instabilité, du manque de ressources et d’un accès limité à l'éducation formelle.

---

## 💡 Solution proposée

EduPal combine plusieurs modules interactifs et éducatifs :

### 🎓 1. Cours offline avec Réalité Augmentée (AR)
- Leçons en mathématiques, lecture, sciences, etc.
- Vidéos et animations éducatives accessibles sans Internet
- Intégration AR pour rendre l’apprentissage plus visuel et engageant

### 📖 2. Cahier d'exercices interactif
- Fonctionne comme un "livre magique" que l’enfant peut manipuler
- Exercice à base de reconnaissance d’image, tactile et audio
- Feedback immédiat pour encourager l’enfant

### 💬 3. Suivi psychologique via dessins animés thérapeutiques
- Mini-séries animées abordant des thèmes comme le stress, la peur, l’estime de soi
- Histoires adaptées culturellement, racontées par des personnages inclusifs
- Encouragement à l’expression émotionnelle par des jeux simples

---

## 🎨 Design & UX

- **Couleurs apaisantes** : palettes douces pour réduire l’anxiété
- **Personnages inclusifs** : diversité culturelle, genres, capacités
- Interface intuitive adaptée à l’enfant
- Navigation visuelle avec pictogrammes et sons

---

## 🛠️ Stack technique

- **React Native** (expo)
- **React Navigation**
- **Three.js / ViroReact** pour la réalité augmentée (AR)
- **AsyncStorage** pour les données offline
- **Lottie** pour les animations
- **TypeScript** (optionnel)
- **Firebase (optionnel)** : si synchronisation en ligne activée

---

## 🚀 Installation (mode développement)

```bash
git clone https://github.com/devakowakou/edupal.git
cd edupal
npm install
npx expo start

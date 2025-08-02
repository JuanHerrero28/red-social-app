# 🌐 Red Social Web - Aplicación Fullstack

Una red social minimalista desarrollada como proyecto personal avanzado. Permite a los usuarios registrarse, iniciar sesión, crear publicaciones, seguir a otros usuarios y ver un feed personalizado.

---

## ✨ Características principales

- 🧑‍💻 Registro e inicio de sesión con validación
- 🗨️ Creación y visualización de publicaciones
- 🔔 Sistema de seguidores y feed dinámico
- 📱 Interfaz responsive y moderna
- 🔐 Autenticación segura (JWT o Firebase)
- 💾 Backend integrado o en proceso (Node/Next API)

---

## 🛠️ Tecnologías Utilizadas

| Frontend        | Backend / Otros         |
|-----------------|--------------------------|
| Next.js         | API propia (Next API / REST / Firebase) |
| TypeScript      | Auth (JWT / Firebase)    |
| TailwindCSS     | Redis (para feed/cache)* |
| Zustand / Context API | Prisma / MongoDB / MySQL* |
| ESLint + Prettier | Storybook (UI components)* |

> \* Opcional según implementación final.

---

## 🧠 Qué aprendí con este proyecto

Arquitectura de aplicaciones escalables con Next.js

Manejo de estado con Context/Zustand

Diseño de componentes reutilizables

Implementación de autenticación y autorización

Optimización para rendimiento y SEO básico

## 🚀 Instalación local

1. Cloná el repositorio:

```bash
git clone https://github.com/JuanHerrero28/red-social-app.git
cd red-social-app

pnpm install
# o npm install

pnpm dev
# o npm run dev

La app estará disponible en: http://localhost:3000





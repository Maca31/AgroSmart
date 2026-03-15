# 🌱 AgroSmart Andalucía

Plataforma de agricultura inteligente para pequeños y medianos agricultores andaluces.

## 📖 Explicación idea del proyecto

Plataforma web que integra datos meteorológicos hiperlocales (AEMET/RIA), análisis de suelo (IGME) e inteligencia artificial predictiva para optimizar las decisiones de cultivo.
Validada con agricultores reales de Jaén, Almería y Huelva.

## 🎯 Nuestros Objetivos

- Reducir pérdidas por tratamientos fitosanitarios mal programados
- Ofrecer alertas climáticas hiperlocales por parcela GPS
- Proporcionar recomendaciones semanales de riego, tratamiento y cosecha
- Precio accesible: 19,99€/mes frente a más de 100€/sesión de consultoría

## 🌐 Tecnologías Usadas

| Capa | Tecnología | Justificación |
|------|-----------|---------------|
| Frontend | React + Vite + Tailwind CSS | Web responsive sin app store |
| API Gateway | Node.js + Express | Backend principal |
| Motor IA | Python + Flask | Módulo predictivo agrícola |
| Base de datos | PostgreSQL (Supabase) | Gratuito, Auth incluida |
| APIs externas | AEMET, RIA Junta, IGME | Datos oficiales |
| Despliegue | Vercel + Railway | CI/CD automático desde GitHub |

## 🔗 Funcionalidades Web

- **Módulo 1 — Meteorología hiperlocal:** Pronóstico 7 días por coordenadas GPS. Alertas push de heladas, sequía y lluvias.
- **Módulo 2 — Análisis de suelo:** Mapas de textura, pH y materia orgánica por microzona.
- **Módulo 3 — Motor IA predictivo:** Índice de riesgo 0–100. Cuándo regar, tratar y cosechar.
- **Módulo 4 — Dashboard simplificado:** 3 indicadores clave con iconografía visual.

## 🗺️ Roadmap

| Fase | Descripción | Estado |
|------|-------------|--------|
| Fase 1 | Wireframes + arquitectura + GitHub | ✅ Completado |
| Fase 2 | Node.js API Gateway + Flask conectados | 🔄 En progreso |
| Fase 3 | Frontend React con todos los módulos | ⏳ Pendiente |
| Fase 4 | Despliegue + beta testing agricultores | ⏳ Pendiente |

## 👥 Equipo

| Nombre | Rol |
|--------|-----|
| Ilias El Idrissi | Backend Flask + Motor IA |
| Camila Hernandez | Frontend React + UX/UI |
| ILIAS Y CAMILA | Backend Node.js + API Gateway |

## ⚙️ Instalación local

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/agrosmart.git
cd agrosmart

# 2. Frontend
cd frontend && npm install && npm run dev

# 3. Backend Node.js
cd ../backend-node && npm install && npm run dev

# 4. Backend Flask (Motor IA)
cd ../backend-flask && pip install -r requirements.txt && python run.py
```

## 📄 Licencia
MIT

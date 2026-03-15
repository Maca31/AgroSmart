# API Endpoints — AgroSmart

El frontend solo habla con Node.js (puerto 3000).
Flask (puerto 5000) es microservicio interno — nunca expuesto al exterior.

## Autenticación
| Método | Endpoint            | Descripción        |
|--------|---------------------|--------------------|
| POST   | /api/auth/login     | Devuelve JWT       |
| POST   | /api/auth/register  | Registro usuario   |

## Parcelas (requiere JWT)
| Método | Endpoint            | Descripción        |
|--------|---------------------|--------------------|
| GET    | /api/parcelas       | Lista del usuario  |
| POST   | /api/parcelas       | Crear nueva        |

## Módulos agrícolas (requiere JWT)
| Método | Endpoint                    | Descripción                   |
|--------|-----------------------------|-------------------------------|
| GET    | /api/meteorologia/:id       | Pronóstico 7 días             |
| GET    | /api/suelo/:id              | Análisis de suelo             |
| GET    | /api/prediccion/:id         | Índice de riesgo + IA         |

## Flujo interno
React → Node.js (gateway, puerto 3000) → Flask (IA, puerto 5000)
                                        → Supabase (base de datos)

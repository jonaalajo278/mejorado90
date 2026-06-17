# AI Humanizer Pro (versión simplificada)

Versión simplificada del proyecto: sin Supabase, sin login con
usuario/contraseña, sin planes de pago. Solo:

- Una **clave de acceso** para entrar (sin registro).
- Un **prompt único** que tú editas manualmente.
- La API de **Claude** (Anthropic).
- Resaltado automático en color **cian** de todo lo que cambió en
  el texto humanizado.

## 1. Variables de entorno

Crea un archivo `.env.local` (para desarrollo) o configura las
"Environment Variables" en Vercel:

```
ANTHROPIC_API_KEY=sk-ant-tu-clave-de-claude
ACCESS_KEYS=KEY-7F9A2C1D8B4E,KEY-B3D8E6A1F0C9,KEY-91C4A7E2D6B8,...
```

- `ANTHROPIC_API_KEY`: tu clave de la API de Claude.
- `ACCESS_KEYS`: lista de claves válidas separadas por **coma**.
  Cualquier persona que escriba UNA de esas claves en `/login`
  entra al humanizador. No hay usuarios ni Supabase, solo esta
  lista de claves.

## 2. El prompt

Está en `prompts/custom-prompt.ts`. Ahí tienes:

- `SYSTEM_PROMPT`: las instrucciones que recibe Claude.
- `TEMPERATURE`: qué tan "creativo" es (0.8 - 0.95 recomendado).
- `buildUserPrompt`: el mensaje final que se le manda junto al texto.

Edita ese archivo cuando quieras cambiar el estilo de humanización.
No necesitas tocar nada más.

## 3. Cómo funciona el flujo

1. El usuario entra a `/login` y escribe la `ACCESS_KEY`.
2. Si es correcta, se guarda una cookie httpOnly y lo manda a
   `/humanizer`.
3. En `/humanizer` pega el texto, presiona "Humanizar" y se llama a
   `/api/humanize`, que verifica la cookie y llama a Claude con el
   prompt de `prompts/custom-prompt.ts`.
4. El resultado se muestra resaltando en **cian** las palabras que
   cambiaron respecto al texto original (comparación palabra por
   palabra).

## 4. Desarrollo local

```bash
npm install
npm run dev
```

## 5. Deploy en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. Impórtalo en Vercel.
3. En "Settings → Environment Variables" agrega:
   - `ANTHROPIC_API_KEY`
   - `ACCESS_KEY`
4. Deploy.

Listo: entra a tu dominio, ve a `/login`, escribe la clave y a
humanizar.

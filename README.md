# Bella Cerise (vitrine)

Vitrine digital 3D de uma loja **fictícia** de roupas femininas, só virtual, para demonstração. Em modo demonstração nenhuma cobrança real é feita.

## Como rodar

```bash
npm install
npm run dev
```

Outros comandos: `npm run build` (gera o site em `dist/`), `npm run lint`, `npm run preview`.

## Configuração

Copie `.env.example` para `.env` e preencha os valores. Nunca coloque valores reais no repositório.

## Tecnologia

React + TypeScript + Vite (site estático). Banco, login e a integração de pagamento ficam no Supabase.

## Fluxo de trabalho

Cada etapa é feita numa branch separada, com commits pequenos (`feat:`, `fix:`, `docs:`, `chore:`) e pull request para revisão.

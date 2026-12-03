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

## O que já existe (etapa 1)

Cortina de abertura, vitrine 3D com o movimento "Lente" (arrastar com o dedo), grade com todas as peças, escolha de tamanho, sacola com total e seções informativas. As peças, os nomes e os preços são **dados de exemplo** (`src/dados/pecas.ts`). Ainda não há pagamento, banco de dados nem painel: vêm nas próximas etapas.

## Etapas

1. Vitrine, cortina, grade e sacola local (esta).
2. Página da peça, esgotado, favoritar, filtro, "avise-me" e avisos antes de pagar.
3. Banco Supabase, regras de acesso e testes de segurança.
4. Pagamento InfinitePay, pedido confirmado e mensagem de WhatsApp.
5. Painel da dona e da vendedora.
6. Testes finais e publicação.

## Fluxo de trabalho

Cada etapa é feita numa branch separada, com commits pequenos (`feat:`, `fix:`, `docs:`, `chore:`) e pull request para revisão.

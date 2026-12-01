<div align="center">

<img src="public/brand/apac-logo-256.png" alt="Logo da APAC" width="120" />

# Portal da Transparência APAC

**Projeto acadêmico com propósito social: um portal público para dar visibilidade, transparência e apoio à causa da APAC, associação de apoio a pessoas com câncer em Linhares - ES.**

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)
![Finalidade](https://img.shields.io/badge/finalidade-ação%20beneficente-e11d48)

</div>

---

## Sobre o projeto

Este é um **projeto da faculdade**, desenvolvido com finalidade **beneficente**. A ideia é colocar a tecnologia a serviço de quem cuida: um site simples, acessível e transparente para a **APAC - Associação de Prevenção e Atenção ao Câncer**, que atua desde 2006 em Linhares - ES.

O portal apresenta quem é a instituição, o que ela faz, como as doações são aplicadas e como qualquer pessoa pode ajudar.

> Este repositório é um trabalho acadêmico e não é um canal oficial da APAC. Os dados institucionais vêm de documentos públicos da própria associação.

## Roteiro

O caminho do projeto, da ideia à publicação:

1. **Entender a causa**: ler o portfólio 2025, o balancete e o estatuto da instituição.
2. **Definir o conteúdo**: apresentar a APAC, suas atividades e seus projetos de forma clara.
3. **Dar transparência**: mostrar receitas e despesas de forma agregada, com documentos para download.
4. **Facilitar a doação**: destacar a chave Pix oficial, com botão de copiar.
5. **Proteger as pessoas atendidas**: seguir a LGPD, sem nenhum dado individual de pacientes.
6. **Publicar**: código aberto neste repositório e site no ar na Vercel.

## O que o portal tem

- **Apresentação da instituição**: história, fatos principais, sede e projetos.
- **Atividades e como funciona**: o que a APAC oferece e como acessar.
- **Transparência financeira**: indicadores, receitas e despesas por categoria, com gráficos.
- **Dados abertos**: tabelas para consulta e exportação em CSV.
- **Governança e documentos**: estatuto, CNPJ, balancete, alvarás e relatório de atividades.
- **Doação via Pix**: chave oficial com cópia em um clique.
- **Perguntas frequentes** e contatos da associação.

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router) e [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Recharts](https://recharts.org) para os gráficos
- [Lucide](https://lucide.dev) para os ícones
- [Biome](https://biomejs.dev) para lint e formatação
- [pnpm](https://pnpm.io) como gerenciador de pacotes

## Como rodar localmente

Pré-requisitos: Node.js 20+ e pnpm.

```bash
# instalar as dependências
pnpm install

# iniciar em modo de desenvolvimento
pnpm dev
```

Depois, abra [http://localhost:3000](http://localhost:3000).

Outros comandos:

```bash
pnpm build    # gerar a versão de produção
pnpm start    # servir a versão de produção
pnpm lint     # verificar o código com o Biome
pnpm format   # formatar o código
```

## Estrutura

```
src/
  app/            páginas e layout (Next.js App Router)
  components/     seções e componentes da interface
  lib/            dados, formatação e regras de cálculo
public/
  brand/          logotipo
  fotos/          fotos institucionais
  documentos/     documentos públicos da associação
```

## Privacidade (LGPD)

O portal trabalha **somente com dados agregados**. Nenhum nome, diagnóstico ou foto de pessoas atendidas é armazenado ou publicado.

## Como ajudar a APAC

Quer contribuir com a causa? Acesse a seção de doação no portal ou fale direto com a associação:

- Instagram: [@amigosdaapaclinhareses](https://www.instagram.com/amigosdaapaclinhareses/)
- WhatsApp: [(27) 99858-1777](https://wa.me/5527998581777)

---

<div align="center">

Feito com carinho, por estudantes, para quem cuida. 💗

</div>

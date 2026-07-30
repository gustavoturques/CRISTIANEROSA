# Cristiane Rosa — Estética Avançada e Cosmetologia

Site institucional e comercial de Cristiane Rosa: apresentação profissional, catálogo de
procedimentos, agendamento de avaliação, mentoria presencial e vitrine de cursos e videoaulas.

> **Decisão de negócio desta versão:** o site **não** possui área de membros própria.
> Os cursos e as videoaulas são hospedados e entregues pela **Hotmart**, que cuida do checkout,
> do pagamento e do acesso do aluno. O site é o ambiente de marca que apresenta as formações e
> direciona para o checkout oficial.

Jornada pretendida:

```
Site  →  apresentação  →  procedimentos  →  agendamento  →  mentoria
      →  catálogo de cursos  →  página de venda  →  "QUERO ACESSAR"
      →  checkout Hotmart  →  área de alunos Hotmart
```

---

## Sumário

1. [Stack](#1-stack)
2. [Como rodar o projeto](#2-como-rodar-o-projeto)
3. [Estrutura de pastas](#3-estrutura-de-pastas)
4. [Como editar as informações de Cristiane](#4-como-editar-as-informações-de-cristiane)
5. [Como adicionar um serviço](#5-como-adicionar-um-serviço)
6. [Como adicionar um curso](#6-como-adicionar-um-curso)
7. [Como trocar os links da Hotmart](#7-como-trocar-os-links-da-hotmart)
8. [Como conectar a plataforma de agendamento](#8-como-conectar-a-plataforma-de-agendamento)
9. [Como conectar o Google Calendar](#9-como-conectar-o-google-calendar)
10. [Como atualizar o WhatsApp](#10-como-atualizar-o-whatsapp)
11. [Para onde vão os formulários](#11-para-onde-vão-os-formulários)
12. [Variáveis de ambiente na Netlify](#12-variáveis-de-ambiente-na-netlify)
13. [Deploy pelo GitHub e Netlify](#13-deploy-pelo-github-e-netlify)
14. [Analytics e eventos de conversão](#14-analytics-e-eventos-de-conversão)
15. [SEO](#15-seo)
16. [Acessibilidade e performance](#16-acessibilidade-e-performance)
17. [Checklist antes de publicar](#17-checklist-antes-de-publicar)

---

## 1. Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Linguagem | TypeScript |
| Estilos | Tailwind CSS 3 |
| Tipografia | Cormorant Garamond (títulos) + Inter (interface), via `next/font` |
| Hospedagem | Netlify (`@netlify/plugin-nextjs`) |
| Agendamento | Cal.com ou Calendly, sincronizados com o Google Calendar |
| Cursos | Hotmart (checkout e área de alunos) |

Sem bibliotecas de UI, de animação ou de ícones: todos os componentes e ícones são próprios,
o que mantém o JavaScript enviado ao navegador pequeno.

---

## 2. Como rodar o projeto

Requisitos: **Node.js 20 ou superior** (recomendado: 22) e npm.

```bash
# 1. Instalar as dependências
npm install

# 2. Criar o arquivo de variáveis locais
cp .env.example .env.local

# 3. Rodar em desenvolvimento
npm run dev          # http://localhost:3000
```

Outros comandos:

```bash
npm run build        # build de produção
npm run start        # serve o build de produção
npm run lint         # ESLint
npm run typecheck    # checagem de tipos sem gerar arquivos
```

O site funciona **sem nenhuma variável de ambiente configurada**: nesse caso ele usa o
formulário interno de agendamento, não carrega scripts de analytics e exibe os placeholders.

---

## 3. Estrutura de pastas

```
src/
├── app/                       # rotas (App Router)
│   ├── page.tsx               # home
│   ├── sobre/
│   ├── procedimentos/         # catálogo + [slug] (página de cada serviço)
│   ├── resultados/
│   ├── agendamento/
│   ├── mentoria/
│   ├── cursos/                # catálogo + [slug] (página de venda)
│   ├── duvidas/
│   ├── contato/
│   ├── politicas/             # privacidade, termos, cookies, cancelamento…
│   ├── api/                   # rotas de servidor dos formulários
│   ├── sitemap.ts, robots.ts
│   └── layout.tsx, globals.css
│
├── components/
│   ├── layout/                # Header, MobileNav, Footer, barra fixa, cookies
│   ├── home/                  # seções da home
│   ├── booking/               # widget de agendamento
│   ├── forms/                 # campos acessíveis, mentoria, contato
│   ├── cards/                 # cartões de serviço, curso e depoimento
│   ├── services/, courses/    # catálogos com filtro
│   ├── legal/                 # estrutura das políticas
│   └── ui/                    # Button, Section, Accordion, Reveal, ícones…
│
├── data/                      # ⭐ TODO O CONTEÚDO EDITÁVEL FICA AQUI
│   ├── site-config.ts         # contato, endereço, horários, links
│   ├── services.ts            # procedimentos
│   ├── courses.ts             # cursos e videoaulas
│   ├── testimonials.ts        # depoimentos e antes/depois
│   ├── faqs.ts                # dúvidas frequentes
│   ├── mentorship.ts          # mentoria presencial
│   └── about.ts               # biografia e certificações
│
└── lib/                       # utilidades (SEO, schema, analytics, links)
```

**Regra de ouro:** nenhum texto que se repete fica escrito dentro de componentes. Se você
precisa alterar conteúdo, o arquivo está em `src/data/`.

---

## 4. Como editar as informações de Cristiane

Abra **`src/data/site-config.ts`**. É o arquivo central: telefone, WhatsApp, e-mail,
Instagram, endereço, mapa, horários, política de cancelamento e link da área do aluno.

Os textos entre colchetes são **placeholders** e precisam ser substituídos:

| Placeholder | Onde está |
| --- | --- |
| `[CRISTIANE_WHATSAPP]` | `site-config.ts` → `contact.whatsapp` e `whatsappDisplay` |
| `[CRISTIANE_EMAIL]` | `site-config.ts` → `contact.email` |
| `[CRISTIANE_INSTAGRAM]` | `site-config.ts` → `contact.instagram` |
| `[CRISTIANE_ADDRESS]` | `site-config.ts` → `address` |
| `[CRISTIANE_GOOGLE_MAPS_URL]` | `site-config.ts` → `address.mapsUrl` |
| `[CRISTIANE_BUSINESS_HOURS]` | `site-config.ts` → `businessHours` |
| `[CRISTIANE_CANCELLATION_POLICY]` | `site-config.ts` → `booking.cancellationPolicy` |
| `[CRISTIANE_FULL_BIOGRAPHY]` | `about.ts` → `biography` |
| `[CRISTIANE_CERTIFICATIONS]` | `about.ts` → `certifications` |
| `[CRISTIANE_YEARS_OF_EXPERIENCE]` | `about.ts` → `stats` |
| `[CRISTIANE_SERVICE_LIST]` | `services.ts` |
| `[CRISTIANE_MENTORSHIP_DETAILS]` | `mentorship.ts` |
| `[CRISTIANE_TESTIMONIALS]` | `testimonials.ts` |
| `[CRISTIANE_RESULTS_IMAGES]` | `testimonials.ts` → `resultCases` |
| `[CRISTIANE_HOTMART_COURSES]` | `courses.ts` |
| `[CRISTIANE_LOGO]` / `[CRISTIANE_PROFESSIONAL_PHOTO]` | ver abaixo |

Para conferir se ficou algum placeholder:

```bash
grep -rn "\[CRISTIANE_" src/data/
```

### Logotipo e fotos

As imagens ficam em `public/images/`. Hoje são SVGs de espaço reservado.

1. **Retrato profissional** — substitua `public/images/placeholder-portrait.svg` por uma foto
   real (`.webp` ou `.avif`, proporção vertical 4:5, largura ~1000px) e atualize
   `siteConfig.portrait` com o novo caminho.
2. **Logotipo** — coloque o arquivo em `public/images/` e atualize `siteConfig.logo`.
   O cabeçalho usa hoje um wordmark tipográfico: para trocar pela imagem, edite
   `src/components/layout/Logo.tsx` e substitua o conteúdo por um `<Image>`.
3. **Imagem de compartilhamento (Open Graph)** — substitua
   `public/images/og-cristiane-rosa.svg` por um PNG/JPG de 1200×630 e atualize
   `siteConfig.ogImage`.

Prefira **WebP ou AVIF**: o `next/image` já entrega tamanhos responsivos e faz lazy loading
de tudo o que está abaixo da dobra.

---

## 5. Como adicionar um serviço

Em **`src/data/services.ts`**, copie um objeto do array `services` e ajuste:

```ts
{
  slug: 'novo-protocolo',              // único, sem acento e sem espaço
  name: 'Nome do protocolo',
  category: 'facial',                  // ver serviceCategories no topo do arquivo
  shortDescription: '...',
  objective: '...',
  duration: 'Aproximadamente 60 minutos',
  requiresEvaluation: true,            // true = não pode ser agendado direto
  image: '/images/meu-protocolo.webp',
  imageAlt: 'Descrição da imagem',
  overview: ['parágrafo 1', 'parágrafo 2'],
  suitableFor: [...], benefits: [...], consultation: [...],
  preparation: [...], aftercare: [...], faqs: [...],
  disclaimer: '...',
}
```

A página individual (`/procedimentos/novo-protocolo`), o card no catálogo, o link no rodapé
e a entrada no sitemap são gerados **automaticamente**.

`requiresEvaluation: true` é a chave da regra de negócio: o serviço passa a exibir o selo
"Requer avaliação prévia" e não fica disponível para agendamento direto.

---

## 6. Como adicionar um curso

Em **`src/data/courses.ts`**, copie um objeto do array `courses`:

```ts
{
  slug: 'nome-do-curso',
  name: 'Nome do Curso',
  category: 'estetica-avancada',
  promise: 'Frase curta que aparece no card',
  audience: '...', format: '...', accessDuration: '...', certificate: '...',
  price: 'R$ 000,00',                  // string vazia mostra "Consultar oferta"
  cover: '/images/curso.webp',
  hotmart: {
    productId: '0000000',
    checkoutUrl: 'https://pay.hotmart.com/XXXXXXX',
    productPageUrl: '',
    campaign: 'nome_do_curso',         // vira o utm_campaign
  },
  hero: { eyebrow, headline, subheadline },
  transformation: '...', forWhom: [...], learnings: [...],
  modules: [{ title: 'Módulo 1', lessons: ['Aula 1'] }],
  materials: [...], accessConditions: [...],
  guarantee: '',                       // preencha SÓ se houver garantia contratada
  faqs: [...],
}
```

A página de vendas (`/cursos/nome-do-curso`) é gerada automaticamente com as 14 seções:
hero, transformação, para quem, o que vai aprender, módulos, instrutora, materiais,
certificado, condições de acesso, depoimentos, dúvidas, oferta, garantia e CTA final.

O filtro por categoria aparece sozinho quando houver 4 ou mais cursos.

---

## 7. Como trocar os links da Hotmart

Cada curso tem o próprio checkout, no campo `hotmart.checkoutUrl` em `src/data/courses.ts`.

Os parâmetros UTM são adicionados **automaticamente** ao clicar no botão:

```
?utm_source=site&utm_medium=course_hero&utm_campaign=nome_do_curso
```

- `utm_source` e o padrão de `utm_medium` ficam em `siteConfig.hotmart.defaultUtm`.
- `utm_medium` muda conforme a origem do clique (`course_hero`, `course_offer`, `catalogo`).
- Para incluir um parâmetro de afiliado, preencha `siteConfig.hotmart.affiliateParam`
  no formato `sck=parceria`.

Se um curso ficar **sem** `checkoutUrl`, o botão não quebra: ele vira automaticamente um
botão "Consultar oferta" que abre o WhatsApp com mensagem pronta.

Todos os links de checkout abrem em nova aba com `rel="noopener noreferrer"`.

O link da **Área do aluno** (cabeçalho, menu e rodapé) fica em
`siteConfig.hotmart.studentAreaUrl` e aponta para o login da Hotmart.

---

## 8. Como conectar a plataforma de agendamento

Esta é a opção recomendada para a primeira versão: rápida, estável e já sincronizada com o
Google Calendar da Cristiane.

### Cal.com (recomendado)

1. Crie a conta em [cal.com](https://cal.com) e conecte o Google Calendar em
   **Settings → Calendars** (isso é o que evita marcação em cima de compromisso existente).
2. Crie um tipo de evento, por exemplo **Avaliação estética**, e configure:
   - duração e intervalo entre atendimentos (buffer);
   - horários de funcionamento e pausa de almoço;
   - antecedência mínima e limite de agendamento futuro;
   - máximo de atendimentos por dia;
   - datas bloqueadas e feriados.
3. Copie a URL pública (ex.: `https://cal.com/cristianerosa/avaliacao-estetica`).
4. Preencha a variável de ambiente:

```
NEXT_PUBLIC_CALCOM_URL=https://cal.com/cristianerosa/avaliacao-estetica
```

### Calendly (alternativa)

Mesmo processo, preenchendo:

```
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/cristianerosa/avaliacao-estetica
```

### Sem nenhuma das duas

O site exibe o **formulário interno de solicitação de horário**, que envia os dados para
`/api/agendamento` (ver seção 11). Nada quebra — apenas a confirmação passa a ser manual.

> Regras como "procedimento exige avaliação prévia" são aplicadas **no site**, em
> `src/components/booking/bookingTypes.ts` (campos `requiresApproval` e `returningOnly`),
> independentemente da plataforma escolhida.

---

## 9. Como conectar o Google Calendar

**Caminho recomendado (opção A):** conectar o Google Calendar dentro do Cal.com/Calendly,
como descrito acima. A disponibilidade real, os bloqueios e a prevenção de duplo agendamento
passam a ser responsabilidade da plataforma — sem nenhuma credencial no seu código.

**Integração própria (opção B),** caso um dia se queira controle total:

1. No Google Cloud Console, crie um projeto e ative a **Google Calendar API**.
2. Crie uma **Service Account** e gere uma chave JSON.
3. No Google Calendar da Cristiane, compartilhe a agenda com o e-mail da service account,
   com permissão para **fazer alterações nos eventos**.
4. Cadastre as variáveis (somente servidor, **nunca** com prefixo `NEXT_PUBLIC_`):

```
GOOGLE_CALENDAR_ID=...
GOOGLE_SERVICE_ACCOUNT_EMAIL=...
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY=...
```

5. Implemente a criação do evento em `src/app/api/agendamento/route.ts` — o arquivo já traz
   o comentário indicando o ponto exato. Ele roda no servidor, então as credenciais nunca
   chegam ao navegador.

⚠️ **Nunca** exponha chaves de API, credenciais do Google, identificadores de agenda pessoal
ou credenciais privadas da Hotmart em variáveis `NEXT_PUBLIC_`.

---

## 10. Como atualizar o WhatsApp

Duas opções (a variável de ambiente tem prioridade):

```ts
// src/data/site-config.ts
contact: {
  whatsapp: '5511999999999',        // formato internacional, só dígitos
  whatsappDisplay: '(11) 99999-9999', // como aparece na tela
}
```

```bash
# .env.local ou Netlify
NEXT_PUBLIC_WHATSAPP_NUMBER=5511999999999
```

As mensagens pré-preenchidas de cada contexto (avaliação, mentoria, curso, agendamento,
localização, reagendamento) ficam em `src/lib/links.ts`, no objeto `whatsappMessages`.

O WhatsApp é **suporte**, não o canal principal de agendamento: o visitante sempre vê as
opções de horário antes de ser direcionado para a conversa.

---

## 11. Para onde vão os formulários

Três rotas de servidor recebem os envios:

| Rota | Formulário |
| --- | --- |
| `POST /api/agendamento` | solicitação de horário (quando não há Cal.com/Calendly) |
| `POST /api/mentoria` | candidatura da mentoria presencial |
| `POST /api/contato` | mensagem da página de contato |

As rotas validam os campos e **encaminham** para o endereço configurado em:

```
FORMS_WEBHOOK_URL=https://hook.make.com/xxxxx
FORMS_NOTIFICATION_EMAIL=contato@cristianerosa.com.br
```

Serve qualquer webhook: Make, n8n, Zapier, Google Apps Script ou um endpoint próprio.
Sem webhook configurado, o envio é registrado no log da função — útil em desenvolvimento e
suficiente para não perder solicitações enquanto a integração final não é definida.

Alternativas igualmente válidas: Netlify Forms, Formspree ou Tally, substituindo o `fetch`
dentro de cada componente de formulário.

**Privacidade:** nenhum formulário público pede informação de saúde, e os campos livres
avisam isso explicitamente. Dados sensíveis só devem ser coletados presencialmente.

---

## 12. Variáveis de ambiente na Netlify

No painel: **Site configuration → Environment variables → Add a variable**.

| Variável | Obrigatória | Para quê |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | recomendada | URL canônica, Open Graph e sitemap |
| `NEXT_PUBLIC_CALCOM_URL` | opcional | agendamento via Cal.com |
| `NEXT_PUBLIC_CALENDLY_URL` | opcional | agendamento via Calendly |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | opcional | sobrescreve o número do site-config |
| `FORMS_WEBHOOK_URL` | recomendada | destino dos formulários |
| `FORMS_NOTIFICATION_EMAIL` | opcional | e-mail incluído no payload do webhook |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | opcional | Google Analytics 4 |
| `NEXT_PUBLIC_GTM_ID` | opcional | Google Tag Manager |
| `NEXT_PUBLIC_META_PIXEL_ID` | opcional | Meta Pixel |
| `GOOGLE_CALENDAR_ID` | opcional | apenas na opção B |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | opcional | apenas na opção B |
| `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` | opcional | apenas na opção B |

Depois de cadastrar ou alterar qualquer variável, rode um **Clear cache and deploy site** —
as variáveis `NEXT_PUBLIC_` são embutidas no momento do build.

Lembrete: tudo que começa com `NEXT_PUBLIC_` fica **visível no navegador**. Segredos jamais
devem usar esse prefixo.

---

## 13. Deploy pelo GitHub e Netlify

O arquivo `netlify.toml` já está configurado (comando de build, plugin do Next.js, versão do
Node e cabeçalhos de segurança e cache).

```bash
# 1. Enviar o código
git add .
git commit -m "Site Cristiane Rosa"
git push -u origin main
```

```
# 2. Na Netlify
Add new site → Import an existing project → GitHub → selecione o repositório

Build command:     npm run build
Publish directory: .next
```

O plugin `@netlify/plugin-nextjs` é instalado automaticamente pelo `netlify.toml`.

```
# 3. Cadastrar as variáveis de ambiente (seção 12) e fazer o deploy
# 4. Domínio: Domain management → Add a domain
#    (a Netlify emite o certificado HTTPS automaticamente)
```

A partir daí, cada `git push` na branch principal gera um novo deploy. Pull requests ganham
deploy de pré-visualização automático.

---

## 14. Analytics e eventos de conversão

Os scripts só são carregados **depois do aceite no banner de cookies** e apenas se o ID
correspondente estiver configurado. Sem consentimento, nenhum script de terceiro é baixado —
o que preserva a performance por padrão.

Eventos disparados (para `dataLayer`, `gtag` e, quando aplicável, `fbq`):

| Evento | Quando acontece |
| --- | --- |
| `course_view` | abertura da página de um curso |
| `course_cta_click` | clique no CTA do curso |
| `hotmart_checkout_click` | clique que leva ao checkout da Hotmart |
| `mentorship_application_start` | primeiro foco no formulário da mentoria |
| `mentorship_application_submit` | candidatura enviada |
| `booking_start` | início do fluxo de agendamento |
| `booking_complete` | solicitação de horário concluída |
| `whatsapp_click` | clique em qualquer botão de WhatsApp |
| `service_view`, `maps_click` | disponíveis para uso adicional |

Para adicionar um evento novo, inclua o nome no tipo `AnalyticsEvent` em
`src/lib/analytics.ts` e chame `track('meu_evento', { ... })`.

O botão "Preferências de cookies" no rodapé reabre o painel a qualquer momento.

---

## 15. SEO

- Metadados por página via `pageMetadata()` (`src/lib/seo.ts`), com canonical, Open Graph
  e Twitter Card.
- `sitemap.xml` e `robots.txt` gerados automaticamente, incluindo todos os serviços e cursos.
- Dados estruturados (`src/lib/schema.ts`): `LocalBusiness`, `Person`, `Service`, `Course`,
  `FAQPage` e `BreadcrumbList`.

> **`MedicalClinic` não é utilizado de propósito.** Esse schema só deve ser adotado por
> estabelecimentos legalmente classificados e autorizados como tal. Use `LocalBusiness`
> até que isso seja confirmado juridicamente.

Título e descrição padrão da home ficam em `src/app/layout.tsx` e em `siteConfig.description`.

---

## 16. Acessibilidade e performance

Auditado com **axe-core** (WCAG 2.1 A e AA) em 12 páginas, nas larguras de 390px e 1440px —
sem violações.

- Paleta calibrada para contraste AA: `taupe` ≥ 4.5:1 para texto pequeno, `champagne` ≥ 3:1
  para ícones e traços. Ao trocar cores em `tailwind.config.ts`, verifique o contraste.
- Navegação por teclado com foco visível, link "pular para o conteúdo" e foco preso dentro
  do menu mobile (fecha com `Esc` e devolve o foco ao botão).
- Formulários com label sempre visível, `aria-invalid` e mensagens de erro ligadas ao campo.
- Status nunca é comunicado apenas por cor — sempre acompanha texto.
- Acordeões e comparador antes/depois operáveis por teclado (o comparador é um `input range`).
- `prefers-reduced-motion` respeitado em todas as animações.
- Alvos de toque de no mínimo 44px e campos com fonte de 16px (evita zoom automático no iOS).
- Sem overflow horizontal em nenhuma página, verificado automaticamente.

Performance: fontes locais com `display: swap`, imagens responsivas com lazy loading abaixo
da dobra, JavaScript compartilhado de ~102 kB, todas as páginas pré-renderizadas
estaticamente e nenhum script de terceiro antes do consentimento.

---

## 17. Checklist antes de publicar

- [ ] Substituir todos os `[CRISTIANE_*]` (`grep -rn "\[CRISTIANE_" src/data/`)
- [ ] Trocar o retrato profissional e o logotipo por arquivos reais
- [ ] Confirmar a lista real de serviços e quais exigem avaliação prévia
- [ ] Cadastrar os links de checkout da Hotmart de cada curso
- [ ] Confirmar prazo de acesso, certificado e garantia de cada curso
- [ ] Publicar apenas depoimentos e imagens **com autorização registrada**
- [ ] Conectar o Cal.com/Calendly ao Google Calendar e testar um agendamento real
- [ ] Configurar `FORMS_WEBHOOK_URL` e testar os três formulários
- [ ] Revisar as políticas com apoio jurídico e preencher as datas de atualização
- [ ] Cadastrar `NEXT_PUBLIC_SITE_URL` com o domínio definitivo
- [ ] Cadastrar os IDs de analytics, se houver
- [ ] Substituir a imagem de Open Graph por um PNG/JPG de 1200×630
- [ ] Enviar o sitemap no Google Search Console

---

## Licença

Projeto proprietário. Todos os direitos reservados a Cristiane Rosa.

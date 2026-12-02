# Elaine Lima | Psicanalista — Site institucional

Site institucional de **Elaine Lima**, psicanalista clínica e criadora do método
*Resgate Emocional*, com atendimento online para todo o Brasil e para brasileiros
no exterior. O foco é transformar visitas em **agendamentos de sessão pelo WhatsApp**,
com boa presença no Google e medição de resultados.

**[▶ Ver o site no ar](https://elainelimapsicanalista.com.br/)**

---

## Sobre o projeto

O projeto começou como uma página única e evoluiu para um site com **home + páginas
por área de atuação**, para que a Elaine seja encontrada em buscas específicas
(por exemplo, "terapia online para dependência emocional") e não apenas pelo nome.

**Objetivo de negócio:** atrair novos clientes de terapia online e levá-los a
agendar a sessão, não apenas visitar o site.

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Home: apresentação, áreas de atuação, sobre, método, sessões, depoimentos, FAQ e contato |
| `terapia-dependencia-emocional.html` | Terapia online para dependência emocional |
| `terapia-luto.html` | Terapia online para luto |
| `terapia-terceira-idade.html` | Terapia online para a terceira idade |
| `terapia-ansiedade.html` | Terapia online para ansiedade |
| `terapia-depressao.html` | Terapia online para depressão |
| `terapia-traumas-de-infancia.html` | Terapia online para traumas de infância |
| `terapia-traumas-religiosos.html` | Terapia online para traumas religiosos |
| `terapia-online-brasileiros-no-exterior.html` | Atendimento em português para brasileiros que moram fora |
| `politica-de-privacidade.html` | Política de Privacidade e Cookies (LGPD) |
| `404.html` | Página de erro |

Cada página de área tem título e descrição próprios, sinais que podem aparecer,
como a terapia ajuda, dúvidas frequentes, links para as outras áreas e botão de
WhatsApp com a mensagem já preenchida.

## Funcionalidades

- Design responsivo (mobile-first)
- Menu com lista de **Áreas de atuação** (submenu no desktop e no celular)
- Botão flutuante de WhatsApp e botão "voltar ao topo"
- Formulário de contato que monta a mensagem e abre o WhatsApp (assunto e país de residência)
- Seção **Materiais de apoio** na home, com links para os e-books da Elaine na Hotmart
- FAQ em acordeão acessível
- Animações de entrada ao rolar a página (Intersection Observer)
- **Aviso de cookies** compacto, com Aceitar/Recusar e opção de mudar a escolha no rodapé
- Acessibilidade: marcação semântica, link "pular para o conteúdo", foco visível,
  respeito a `prefers-reduced-motion`

## SEO

- Título, descrição, URL canônica e tags de compartilhamento (Open Graph) em cada página
- Dados estruturados (JSON-LD): `ProfessionalService`, `Service`, `BreadcrumbList` e `FAQPage`
- `sitemap.xml` e `robots.txt`
- Imagens em WebP com fallback em JPEG, com dimensões definidas e carregamento sob demanda
- Fontes carregadas sem bloquear a renderização
- URLs sem `.html` (por exemplo `/terapia-luto`), como o Cloudflare Pages serve, com canonical e sitemap no mesmo formato
- Cabeçalhos de segurança em `_headers` (Cloudflare Pages)
- Links internos entre a home, as páginas de área e o rodapé

## Medição (Google Analytics 4)

- ID da métrica: instalado direto (gtag) em todas as páginas, exceto
  `404.html` e `politica-de-privacidade.html`
- **Consent Mode v2:** a coleta começa negada e só é liberada se o visitante aceitar
  o aviso de cookies (a escolha fica salva em `localStorage`)
- Eventos enviados:

| Evento | Quando acontece |
|---|---|
| `generate_lead` | Envio do formulário de contato (com assunto e país) |
| `whatsapp_click` | Clique em qualquer link do WhatsApp (com a seção de origem) |
| `social_click` | Clique em Instagram, Facebook ou YouTube |
| `email_click` | Clique no e-mail |
| `ebook_click` | Clique em "Comprar agora" em um dos e-books (com o nome do produto) |
| `area_click` | Clique em uma área de atuação na home |
| `faq_open` | Abertura de uma pergunta do FAQ |

No Google Analytics, marque `generate_lead` como **evento-chave** para contar os
contatos como conversões.

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis de design, Grid e Flexbox, sem frameworks)
- JavaScript vanilla, sem dependências nem etapa de build

Escolha deliberada: sem frameworks ou bundlers, para publicar direto em qualquer
hospedagem estática (Cloudflare Pages, Netlify, Vercel, GitHub Pages).

## Estrutura do projeto

```
elaine-lima-site/
├── index.html
├── terapia-*.html                 # páginas por área de atuação
├── politica-de-privacidade.html
├── 404.html
├── sitemap.xml
├── robots.txt
├── _headers                       # cabeçalhos de segurança (Cloudflare Pages)
├── vercel.json                    # só se voltar a hospedar no Vercel (URLs sem .html e cache)
├── css/
│   └── style.css                  # estilos, variáveis de design e responsividade
├── js/
│   └── script.js                  # menu, submenu, FAQ, formulário, cookies e eventos do GA4
├── images/                        # fotos da cliente (JPEG + WebP) e imagem de compartilhamento
├── logo/                          # ícone (SVG/PNG), favicons e logos em modo claro e escuro
└── README.md
```

## Paleta de cores

Definida pela cliente e aplicada via variáveis CSS (`css/style.css`):

| Cor       | Hex       |
|-----------|-----------|
| Creme     | `#F6F0E6` |
| Areia     | `#E4D3B8` |
| Terracota | `#B98650` |
| Grafite   | `#2B241C` |

## O que editar quando algo mudar

| O que mudou | Onde alterar |
|---|---|
| Número do WhatsApp | `js/script.js` (constante `NUMERO`) e os links `wa.me` nos arquivos `.html` |
| ID do Google Analytics | Bloco do GA4 no `<head>` de cada `.html` (aparece 2 vezes por página) |
| Domínio do site | `sitemap.xml`, `robots.txt`, tags `canonical` e `og:url` e dados estruturados de cada página |
| Links e textos dos e-books | Seção `#materiais` do `index.html` |
| Textos das áreas de atuação | Arquivo `terapia-*.html` correspondente |
| Horário de atendimento | Seção de contato da home e dados estruturados (`openingHoursSpecification`) |
| E-mail de privacidade | `politica-de-privacidade.html` |

## Como rodar localmente

Não há dependências nem etapa de build, é só abrir o arquivo:

```bash
git clone https://github.com/<seu-usuario>/<nome-do-repo>.git
cd <nome-do-repo>
open index.html   # ou dê duplo clique no arquivo
```

Os links usam endereços sem `.html` (por exemplo `/terapia-luto`). Para testar localmente com esse formato, use um servidor que entenda isso:

```bash
npx serve .
```

(Com `python3 -m http.server` a home abre, mas os links sem `.html` não funcionam.)

## Como publicar

**Cloudflare Pages (hospedagem atual):** projeto conectado ao repositório do GitHub; cada
envio para a branch `main` publica automaticamente. O `index.html` precisa ficar na raiz.
O domínio oficial é `https://elainelimapsicanalista.com.br` (sem `www`), configurado em
**Custom domains** do projeto. O Cloudflare serve as páginas **sem `.html`** e redireciona
`/pagina.html` para `/pagina`, por isso os links, o canonical e o sitemap já usam esse formato.

Pontos de atenção no painel do Cloudflare:
- Deixar o **Rocket Loader desligado** (ele pode atrasar o Google Analytics e o aviso de cookies)
- Não criar regras de cache próprias para as páginas; o cache padrão do Pages já é otimizado
- Criar uma regra de redirecionamento do `www` para o domínio sem `www`
- Se o site não atualizar após um envio, usar **Caching → Purge Everything**

**Outras hospedagens:** Netlify serve sem `.html` por padrão; no Vercel, o `vercel.json` já
liga as URLs sem `.html`; no GitHub Pages seria preciso ajustar os links.

## Depois de publicar

1. No Google Analytics, aceite os cookies no site e confira a visita em **Tempo real**
2. Marque `generate_lead` como evento-chave
3. No Google Search Console, cadastre o site, envie o `sitemap.xml` e peça a
   indexação da home e das páginas de área
4. No Perfil da Empresa no Google, confirme o link do site e atualize a descrição
5. Teste os dados estruturados no teste de resultados enriquecidos do Google

## Observações

- **Domínio oficial:** `https://elainelimapsicanalista.com.br` (sem `www`). O `www` deve redirecionar para o domínio sem `www`, e os endereços antigos de teste (`*.vercel.app` e `*.pages.dev`) não devem ser divulgados, para o Google não indexar o site duas vezes

- **Registro CBPC 2022-5743 (validade: maio de 2027):** o número aparece na home, no rodapé e nas páginas de área. Ao renovar o registro, confira se o número continua o mesmo; se mudar, atualize os arquivos `.html` e os dados estruturados da home

- O texto das páginas de área descreve o trabalho e **não promete resultados**;
  deve ser revisado pela Elaine antes de publicar
- Os depoimentos são publicados mediante autorização expressa das pacientes
- Recomenda-se uma revisão da Política de Privacidade por profissional de proteção de dados

---

Conteúdo, marca e identidade visual: **Elaine Lima Psicanalista**
([@elainelimapsic](https://www.instagram.com/elainelimapsic) ·
[Terapia na Prática](https://youtube.com/@terapianapraticaelainelima)).

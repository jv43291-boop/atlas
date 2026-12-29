# Atlas

Portfólio e página de serviços de **João Victor Magalhães**, desenvolvedor freelancer em Manaus.

**No ar:** https://jv43291-boop.github.io/atlas/

[![Deploy no GitHub Pages](https://github.com/jv43291-boop/atlas/actions/workflows/deploy.yml/badge.svg)](https://github.com/jv43291-boop/atlas/actions/workflows/deploy.yml)

![Página inicial do Atlas](public/og.png)

> O **Atlas** é este site. O [Atlas Parking](https://github.com/jv43291-boop/Atlas-Parking), que aparece em destaque nele, é outro projeto e tem repositório próprio.

## O que tem no site

| Endereço | Conteúdo |
| --- | --- |
| `/` | Apresentação, serviços, como trabalho, tecnologias, projetos e contato |
| `/projetos/atlas-parking/` | Plataforma de gestão de estacionamentos |
| `/projetos/sistema-crea/` | Controle de acesso ao estacionamento do CREA-AM |
| `/projetos/sistema-escolar/` | Sistema de gestão escolar |
| `/projetos/atlas/` | Este site |
| `/projetos/universo/` | Como funciona o Universo de Notas |
| `/universo/` | Demonstração 3D interativa |

### Universo de Notas

[![Buraco negro no centro de um universo 3D](public/images/projects/universo/buraco-negro.webp)](https://jv43291-boop.github.io/atlas/universo/)

As notas de um projeto fictício viram um universo 3D: as mais conectadas são buracos negros, e as outras são estrelas, planetas e cometas. Feito com Three.js e shaders GLSL, com apoio de inteligência artificial. [Abrir a demonstração](https://jv43291-boop.github.io/atlas/universo/).

## Tecnologias

- **Next.js 16** (App Router) com exportação estática
- **React 19** e **TypeScript**
- **Tailwind CSS 4**
- **Lucide** para os ícones
- **GitHub Actions** e **GitHub Pages** para publicar
- **Umami** para estatísticas de acesso, sem cookies

As animações do site são próprias, sem biblioteca externa, e respeitam a preferência de movimento reduzido do sistema.

## Rodar no computador

Precisa do Node.js 22, a mesma versão usada na publicação.

```bash
git clone https://github.com/jv43291-boop/atlas.git
cd atlas
npm install
npm run dev
```

Abra http://localhost:3000/atlas. O `/atlas` no final é obrigatório, porque o site fica nessa subpasta. No modo de desenvolvimento, a demonstração 3D abre em http://localhost:3000/atlas/universo/index.html.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o site em modo de desenvolvimento |
| `npm run build` | Gera o site estático na pasta `out/` |
| `npm run lint` | Verifica o código |

O `npm run start` não funciona aqui, porque o site é estático e não usa o servidor do Next.js.

## Organização

```text
app/                    páginas, fontes, estilos globais, sitemap e robots
  projetos/<nome>/      uma página para cada projeto
components/
  sections/             seções da página inicial
  project/              blocos das páginas de projeto
  motion/               animações
  layout/               menu e rodapé
  ui/                   cards e títulos
lib/site.ts             endereço do site, estatísticas e Google
public/
  images/projects/      imagens dos projetos
  universo/             demonstração 3D
.github/workflows/      publicação automática
```

## Tarefas comuns

### Adicionar um projeto

1. Coloque as imagens, de preferência em `.webp`, em `public/images/projects/<nome>/`.
2. Crie `app/projetos/<nome>/page.tsx`. A página do Atlas Parking serve de modelo.
3. Adicione um `ProjectCard` em `components/sections/Projects.tsx`.
4. Inclua o endereço em `app/sitemap.ts`, com barra no final.

### Usar imagens e arquivos

O Next.js coloca o `/atlas` sozinho nos `<Link>`, mas não em imagens nem em arquivos da pasta `public`. Nesses casos, use `withBasePath()`:

```tsx
<Image src={withBasePath("/images/projects/exemplo.webp")} alt="Descrição" fill />
```

Os componentes de projeto, como `ProjectCard` e `ProjectGallery`, já fazem isso.

### Animar um elemento

Basta marcar o HTML. O `components/motion/MotionRoot.tsx` faz o resto.

| Atributo | Efeito |
| --- | --- |
| `data-reveal` | Entra ao aparecer na tela |
| `data-magnetic` | Botão puxado de leve pelo cursor |
| `data-spotlight` | Luz que segue o cursor |
| `data-parallax="0.1"` | Desloca conforme a rolagem |
| `data-progress` | Linha que se preenche conforme a rolagem |

### Mudar o endereço do site

Altere `BASE_PATH` e `SITE_URL` em `lib/site.ts` e `basePath` em `next.config.ts`. A demonstração em `public/universo/index.html` também tem o endereço escrito nas tags do início do arquivo.

### Atualizar a demonstração 3D

`public/universo/index.html` é um arquivo gerado e compactado, então não deve ser editado à mão. O código de origem ainda não está neste repositório.

## Publicação

Cada push na `main` publica o site pelo workflow [`deploy.yml`](.github/workflows/deploy.yml). Por isso, faça as mudanças em uma branch e abra uma pull request.

Também dá para publicar de novo pela aba **Actions**, em **Run workflow**.

## Licença

O código está sob a [licença MIT](LICENSE). As fontes Geist e Instrument Serif usam a SIL Open Font License, com os textos em [`app/fonts/`](app/fonts/).

## Contato

- [Site](https://jv43291-boop.github.io/atlas/#contact)
- [LinkedIn](https://www.linkedin.com/in/joão-victor-pinheiro-magalhães-246060226)
- [E-mail](mailto:jv43291@gmail.com)

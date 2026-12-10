# Química orgânica

Plataforma educacional gratuita e interativa para aprender os fundamentos da química orgânica, do átomo de carbono à isomeria óptica. Desenvolvida como projeto escolar em 2026, reúne teoria, exemplos, representações moleculares, mapas mentais, videoaulas e exercícios comentados em português brasileiro.

**[Acessar o site](https://caju28.github.io/Quimica-Organica/)** · **[Aulas](https://caju28.github.io/Quimica-Organica/#aulas)** · **[Quiz](https://caju28.github.io/Quimica-Organica/#quiz)** · **[Fontes e referências](https://caju28.github.io/Quimica-Organica/#fontes)**

## Funcionalidades

- Sete módulos de estudo com 82 seções explicativas, exemplos resolvidos e aplicações no cotidiano.
- 17 inserções de materiais visuais, com créditos, links de origem e alternativa local caso a imagem externa não carregue.
- Videoaulas complementares do YouTube, com miniaturas e carregamento do player sob demanda.
- Mini quiz de seis questões ao final de cada módulo, com correção e explicação das respostas.
- Quiz geral com 66 questões no banco: 22 fáceis, 22 médias e 22 difíceis.
- Rodadas de dez questões, alternativas embaralhadas, modo misto, nota de 0 a 10 e revisão das respostas.
- Temas claro, escuro e automático (preferência do dispositivo).
- Layout responsivo, navegação por teclado e recursos de acessibilidade.
- Progresso das aulas e preferência de tema armazenados localmente no navegador.
- Página de referências, autoria e considerações finais.

## Conteúdo programático

| Módulo | Assuntos principais |
| --- | --- |
| 01 — Fundamentos | Postulados de Kekulé, tetravalência, catenação, representações, hibridização e ligações sigma e pi |
| 02 — Cadeias carbônicas | Classificação de cadeias e carbonos, heteroátomos, ciclos e aromaticidade |
| 03 — Hidrocarbonetos | Alcanos, alcenos, alcinos, alcadienos, compostos cíclicos, aromáticos e nomenclatura |
| 04 — Funções orgânicas | Funções oxigenadas, nitrogenadas, haletos, grupos funcionais e nomenclatura |
| 05 — Isomeria plana | Cadeia, posição, função, compensação e tautomeria |
| 06 — Isomeria geométrica | Cis/trans, introdução a E/Z e exemplos em alcenos e ciclos |
| 07 — Carbono quiral e isomeria óptica | Quiralidade, enantiômeros, luz polarizada e misturas racêmicas |

## Tecnologias

| Tecnologia | Utilização |
| --- | --- |
| React 19 | Interface e interatividade |
| TypeScript 5 | Tipagem estática |
| Vite 7 | Ambiente de desenvolvimento e compilação |
| Tailwind CSS 4 e CSS | Estilização, temas e responsividade |
| ESLint e Prettier | Análise estática e formatação |
| GitHub Actions | Validação e publicação no GitHub Pages |

A aplicação é uma SPA estática, exclusivamente front-end. Não requer servidor próprio, banco de dados, cadastro, chaves de API ou variáveis de ambiente. A navegação usa fragmentos de URL (hash), como `#aula/introducao` e `#fontes`, permitindo abrir diretamente as páginas nas duas hospedagens sem configurar rotas de servidor.

## Executar localmente

**Pré-requisitos:** Git, Node.js 22 (22.12.0 ou superior dentro da série 22) e npm.

```bash
git clone https://github.com/Caju28/Quimica-Organica.git
cd Quimica-Organica
npm install
npm run dev
```

Abra o endereço exibido no terminal (normalmente http://localhost:5173).

### Comandos disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Iniciar o servidor de desenvolvimento |
| `npm run lint` | Verificar o código com ESLint |
| `npm run build` | Verificar tipos e gerar a versão de produção na raiz do domínio |
| `npm run build:pages` | Gerar a versão de produção para a subpasta do GitHub Pages |
| `npm run preview` | Visualizar localmente o build produzido por `npm run build` |
| `npm run format` | Formatar o código |
| `npm run format:check` | Verificar a formatação |

Para validar a versão destinada à Vercel antes de publicar:

```bash
npm run lint
npm run build
npm run preview
```

## Publicação

### Vercel

O arquivo [vercel.json](vercel.json) já contém a configuração de publicação.

1. Acesse [Vercel — New Project](https://vercel.com/new).
2. Conecte sua conta do GitHub e importe o repositório `Caju28/Quimica-Organica`.
3. Confira as configurações abaixo e selecione a branch `main` como branch de produção.
4. Clique em **Deploy**. Após a compilação, a Vercel disponibilizará o endereço público do projeto.

| Configuração | Valor |
| --- | --- |
| Framework Preset | Vite |
| Root Directory | Raiz do repositório (`./`) |
| Node.js Version | 22.x |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variables | Nenhuma necessária |

Não use `npm run build:pages` na Vercel: esse comando gera caminhos específicos do GitHub Pages. Após conectar o repositório, os próximos commits da branch de produção poderão ser publicados automaticamente.

Documentação: [Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite).

### GitHub Pages

O workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) instala as dependências, executa o ESLint, verifica o build padrão e gera o build com a base `/Quimica-Organica/` antes de publicar.

Para configurar em um novo repositório, acesse **Settings → Pages → Build and deployment → Source → GitHub Actions**. No repositório atual, a publicação já está configurada. Consulte o [histórico de execuções](https://github.com/Caju28/Quimica-Organica/actions).

## Estrutura do projeto

```text
Quimica-Organica/
├── .github/workflows/deploy.yml   # Validação e deploy no Pages
├── public/
│   ├── favicon.svg                # Ícone do site
│   └── mapas/                     # Mapas locais de contingência
├── src/
│   ├── data/
│   │   ├── lessons.ts             # Conteúdo dos módulos
│   │   ├── questions.ts           # Banco de questões
│   │   └── visuals.ts             # Imagens, créditos e fontes
│   ├── App.tsx                    # Páginas, navegação e componentes
│   ├── index.css                  # Estilos e temas
│   └── main.tsx                   # Entrada da aplicação
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Referências e uso educativo

Os materiais complementares incluem referências de portais educacionais brasileiros, como Brasil Escola, Toda Matéria, Olhar Químico e Study Maps, além das videoaulas e demais fontes identificadas em cada módulo. A relação completa, com créditos e links, está na [página de fontes](https://caju28.github.io/Quimica-Organica/#fontes).

Os materiais originais deste projeto podem ser utilizados para fins educativos e não comerciais, com a indicação dos créditos. Essa permissão não abrange materiais de terceiros. Imagens e vídeos externos dependem da disponibilidade dos provedores e da conexão com a internet; o site não exige cadastro nem possui banco de dados próprio.

## Autoria

**ECIT Manoel Lisboa de Moura** · 2026  
**3° ano C - Informática**

Desenvolvido por:

- Caio Guilherme Freitas dos Santos
- Ana Júlia Ramos dos Santos

Desenvolvemos este projeto para facilitar o aprendizado de química orgânica, reunindo explicações, exemplos, mapas mentais, videoaulas e exercícios interativos em um único lugar.

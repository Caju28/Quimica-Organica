# Química Orgânica

Projeto escolar de perguntas e respostas em React, TypeScript, Vite e Tailwind CSS. Aplicação estática, sem cadastro ou backend.

## Desenvolvimento

Requisitos: Node.js 22.12+ e npm.

```sh
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

## Publicação

GitHub Pages: em Settings > Pages, selecione GitHub Actions como fonte e execute o workflow de deploy. A saída do build é `dist/`.

Vercel: importe o repositório, selecione Vite, use `npm run build` e a pasta `dist`. O build padrão usa a raiz do domínio; o workflow do Pages usa a subpasta do repositório.

As funcionalidades do quiz serão definidas posteriormente.

## Autoria e uso educativo

Projeto escolar do 3º ano do ensino médio, ECIT Manoel Lisboa de Moura, 2026.

Desenvolvido por Caio Guilherme Freitas dos Santos e Ana Júlia Ramos dos Santos.

Os materiais originais são disponibilizados para fins educativos e não comerciais, com atribuição. Materiais de terceiros mantêm os respectivos direitos e condições de uso. As referências e os créditos dos materiais podem ser consultados na página `#fontes` da aplicação.

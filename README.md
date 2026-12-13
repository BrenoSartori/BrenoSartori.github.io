# Blog pessoal

Projetos, livros e devaneios: um lugar para guardar o que faço, o que leio e o que fico pensando.

**No ar:** https://brenosartori.github.io

## Escrever um post

Cada post é um arquivo Markdown em `src/content/posts/`.

- **Rascunhos:** `rascunho: true` tira o texto do site, mas o repositório é público. Para mantê-lo privado, guarde o arquivo em `src/content/posts/rascunhos/`, que o Git ignora (e, por isso, não tem cópia no GitHub). Quando estiver pronto, mova-o para `posts/`.
- **Imagens:** salve-as em `public/` e use o caminho a partir da raiz, como `![Descrição](/imagens/foto.jpg)`. A política de segurança (CSP) bloqueia imagens e vídeos de outros sites no site publicado, mesmo que apareçam no `npm run dev`.

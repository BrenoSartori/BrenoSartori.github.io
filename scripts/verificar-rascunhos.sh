#!/bin/sh
# Impede que um rascunho vá para o repositório público.
# Sem argumentos, verifica os arquivos em disco (build). Com --staged, o que vai no commit (hook).
padrao='^[[:space:]]*rascunho:[[:space:]]*["'"'"']?(true|True|TRUE)'
pasta=src/content/posts
falhas=$(
  if [ "$1" = "--staged" ]; then
    git -c core.quotePath=false diff --cached --name-only --diff-filter=ACMR -- "$pasta" | while IFS= read -r f; do
      case "$f" in
        "$pasta"/rascunhos/*) echo "$f" ;;
        *.md) git show ":$f" | grep -Eq "$padrao" && echo "$f" ;;
      esac
    done
  else
    find "$pasta" -name '*.md' -not -path "$pasta/rascunhos/*" 2>/dev/null | while IFS= read -r f; do
      grep -Eq "$padrao" "$f" && echo "$f"
    done
  fi
  true
)
[ -z "$falhas" ] && exit 0
echo "BLOQUEADO: estes arquivos são rascunhos e ficariam públicos no GitHub:" >&2
echo "$falhas" | sed 's/^/  - /' >&2
echo "Mova para $pasta/rascunhos/ ou, se o texto está pronto, remova 'rascunho: true'." >&2
exit 1

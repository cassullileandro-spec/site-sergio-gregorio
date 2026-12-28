#!/usr/bin/env bash
# Usado por .github/workflows/blog-diario.yml. Publica o artigo do dia e só termina bem
# quando o site no ar mudou de verdade: o "Deploy concluído" da StayCloud não basta.
set -euo pipefail

SITE=${SITE:-https://www.psicologosergiogregorio.com.br}
TENTATIVAS=${TENTATIVAS:-3}
ESPERAS=${ESPERAS:-30}     # consultas ao site por tentativa
INTERVALO=${INTERVALO:-30} # segundos entre consultas

# Artigo mais recente com data até hoje: "AAAA-MM-DD slug", ou vazio antes do primeiro.
artigo_devido() {
  local hoje f data slug
  hoje=${BLOG_HOJE:-$(TZ=America/Fortaleza date +%F)}
  for f in src/content/blog/*.md; do
    data=$(sed -nE 's/^data: *([0-9-]{10}).*/\1/p' "$f" | head -1)
    slug=$(sed -n 's/^slug: *//p' "$f" | head -1 | tr -d "\"'")
    if [[ ! "$data" > "$hoje" ]]; then echo "$data $slug"; fi
  done | sort | tail -1
}

codigo() { curl -sS -o /dev/null -m 30 -w '%{http_code}' "$1?v=$(date +%s)" || true; }
marca_no_ar() { curl -sS -f -m 30 "$SITE/publicacao.txt?v=$(date +%s)" | tail -1 || true; }

no_ar() { [[ -z "$slug" || "$(codigo "$SITE/blog/$slug/")" == 200 ]]; }

slug=$(artigo_devido | cut -d' ' -f2)
echo "Artigo que deve estar no ar: ${slug:-nenhum}"
echo "::notice::Build no ar antes: $(marca_no_ar)"

if [[ -z "${FORCAR:-}" ]] && no_ar; then
  echo "Nada a fazer."
  exit 0
fi

git config user.name "publicacao-blog"
git config user.email "publicacao-blog@users.noreply.github.com"

for ((t = 1; t <= TENTATIVAS; t++)); do
  git pull -q --rebase
  marca=$(date -u +%FT%TZ)
  # Acrescenta uma linha em vez de trocar o texto: a StayCloud compara os arquivos pelo tamanho,
  # e uma data nova com o mesmo tamanho não gera site novo.
  echo "$marca" >> public/publicacao.txt
  git add public/publicacao.txt
  git commit -q -m "chore: publicação do blog $(TZ=America/Fortaleza date +%F)"
  git push -q
  echo "Tentativa $t: envio $marca"
  for ((i = 1; i <= ESPERAS; i++)); do
    sleep "$INTERVALO"
    if [[ "$(marca_no_ar)" == "$marca" ]] && no_ar; then
      echo "::notice::Site atualizado na tentativa $t, cerca de $((i * INTERVALO)) s depois do envio ($marca). Artigo: ${slug:-nenhum}"
      exit 0
    fi
  done
  echo "::warning::Tentativa $t: o site não mudou. No ar: $(marca_no_ar)"
done

echo "::error::O site não atualizou depois de $TENTATIVAS envios. Ver o log do último deploy no painel da StayCloud."
exit 1

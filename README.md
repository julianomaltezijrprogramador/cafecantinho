# Meu Querido Café

Jogo de cafeteria para celular, instalável como aplicativo (PWA).

## Arquivos
- `index.html`: o jogo inteiro.
- `manifest.json`: nome, cores e ícones do app.
- `sw.js`: deixa o jogo abrir sem internet depois da primeira visita.
- `icons/`: ícones do app.

## Publicar no GitHub Pages
1. Envie todos os arquivos para a raiz do repositório, mantendo a pasta `icons`.
2. Em Settings > Pages, escolha a branch `main` e a pasta `/ (root)`.
3. Abra o endereço `https://seuusuario.github.io/nome-do-repositorio/` no celular.

## Instalar no celular
- Android (Chrome): aparece "Instalar app" no menu ⋮, ou pelo botão em Loja > Melhorias > Aplicativo.
- iPhone (Safari): Compartilhar > Adicionar à Tela de Início.

## Ao atualizar o jogo
Troque `meu-querido-cafe-v1` no `sw.js` por `v2`, `v3`... para os celulares pegarem a versão nova.

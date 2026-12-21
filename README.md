# Darling Café — 2026.12.21.12

Jogo de gerenciamento de cafeteria para navegador e instalação como PWA (Android/iPhone).

## O que mudou nesta versão

- Identidade visual Darling Café aplicada à interface interna: barra de navegação, HUD, botões, inventário, Cardápio, Jornada, Loja, melhorias, coleção/álbum, modais, tutorial e notificações.
- Cores unificadas: creme, café, rosa, caramelo e verde-sálvia. Ações positivas em verde, ações de venda em vermelho, colocação em azul.
- Tela de entrada com logotipo ilustrado recortado, sem bordas nem textos de referência.
- Estrutura visual da cafeteria atualizada com revestimento padrão mais acolhedor, tapete de entrada, filetes do piso, plantas pendentes, flores e luminárias sobre as paredes; bandeirinhas harmonizadas com a marca.
- As novas peças da arquitetura são **decorativas** e não ocupam células; móveis comprados e posições escolhidas permanecem iguais.
- Atualização do manifesto PWA e cache offline para incluir os novos arquivos.

## Arquivos novos

- `darling-theme.css`: sistema de cores e aparência de menus, botões, HUD, Jornada, inventário e demais janelas.
- `darling-decor.js`: desenho dos novos detalhes de parede, piso e iluminação, sem alterar a lógica de jogo.

## Publicar

1. Extraia este ZIP e envie **todos os arquivos da raiz** para a raiz do repositório GitHub (mesma pasta do `index.html`). Substitua os existentes.
2. Faça o commit e aguarde a publicação pela Vercel.
3. Abra o jogo novamente. Se ainda vir a aparência antiga, feche completamente o aplicativo/PWA e abra de novo; o navegador pode estar mostrando uma instância antiga do service worker.

## Testar localmente

Com Python instalado, nesta pasta:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador. Evite abrir o arquivo HTML diretamente por `file://` ao testar o cache do PWA.

## Preservação do progresso

O identificador de salvamento `cafe-cantinho-v1` foi mantido. **Não exclua os dados do site, não mude o domínio sem planejar migração e não altere essa chave**: usuários do mesmo domínio/navegador continuarão com seus cafés, níveis, objetos, baús e inventário. Alterações de estilo não reiniciam o jogo.

Esta versão não inclui conta online nem sincronização Supabase; o progresso continua armazenado localmente.

## Verificação

Verificados: sintaxe dos JavaScript, manifesto JSON, nomes dos arquivos usados no HTML, integridade do ZIP e interações básicas (abertura, salão, inventário e Cardápio) em prévia móvel 360/390px via Chromium. É importante validar o comportamento do PWA publicado no Android e no iPhone.

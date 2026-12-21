# Meu Querido Café • Vila 3

Esta edição usa todos os arquivos na raiz para funcionar com o envio pelo navegador do GitHub. Extraia o ZIP em uma pasta vazia. Envie o conteúdo dessa pasta ao lado do index.html e substitua os arquivos de mesmo nome. Não precisa do vercel.json para os caminhos desta versão. Preserve o domínio para manter o acesso ao progresso local do mesmo navegador.

## Teste
Para rodar localmente use python -m http.server 8000 e abra http://localhost:8000.
Na tela inicial confira a versão 2026.12.21-vila3. No modo desenvolvedor, a aba de testes da loja permite chamar o trenó, acionar os fogos de Ano Novo e testar baús. Faça testes em um perfil separado se não quiser receber itens no seu progresso normal.

## Arte e som
- paisagens.js contém o moinho, cachoeira, ilha, vila de montanha e bonde. exterior.js mantém o restante dos terrenos.
- jogo.js contém o Papai Noel e o trenó originais. A versão Vila não carrega noel.js.
- festa.js controla os fogos, ondas e novos sons sintetizados. festa.css anima o baú, os prêmios e a tela de nível.
- modelos.js, figurinos.js, mesas.js e demais arquivos de arte permanecem separados. Os dez PNGs de mesas mantêm seus nomes originais.
- Atualize APP_VER no index.html e no jogo.js e a chave CACHE de sw.js ao publicar novas versões.

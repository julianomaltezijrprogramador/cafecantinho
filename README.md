# Meu Querido Café • Encanto 1

Esta edição usa todos os arquivos na raiz para funcionar com o envio pelo navegador do GitHub. Extraia o ZIP em uma pasta vazia. Envie o conteúdo dessa pasta ao lado do index.html e substitua os arquivos de mesmo nome. Não precisa do vercel.json para os caminhos desta versão. Preserve o domínio para manter o acesso ao progresso local do mesmo navegador.

## Teste
Para rodar localmente use python -m http.server 8000 e abra http://localhost:8000.
Na tela inicial confira a versão 2026.12.21-encanto1. No modo desenvolvedor, a aba de testes da loja permite chamar o trenó, acionar os fogos de Ano Novo e testar baús. Faça testes em um perfil separado se não quiser receber itens no seu progresso normal.

## Arte e som
- paisagens.js contém o moinho, cachoeira, ilha, vila de montanha e bonde. exterior.js mantém o restante dos terrenos.
- jogo.js contém o Papai Noel e o trenó originais. A versão Encanto não carrega noel.js.
- festa.js controla os fogos, ondas e novos sons sintetizados. festa.css anima o baú, os prêmios e a tela de nível.
- modelos.js, figurinos.js, mesas.js e demais arquivos de arte permanecem separados. Os dez PNGs de mesas mantêm seus nomes originais.
- Atualize APP_VER no index.html e no jogo.js e a chave CACHE de sw.js ao publicar novas versões.

## Onde encontrar as novidades

- Melhorias → Café e equipe mostra a fachada e a próxima etapa. Abra os detalhes para consultar os níveis 1, 5, 10, 20, 30 e 50. As mudanças são automáticas e decorativas. Você continua escolhendo os móveis, os pisos e o formato das janelas.
- Em Funcionários, a garçonete mantém o ganho de velocidade e o cozinheiro reduz o tempo de preparo das próximas receitas. Barista, gerente e entregador têm bônus automáticos, com 25 níveis. O barista melhora café e cappuccino vendidos no salão, o gerente aumenta a renda offline, e o entregador encurta as viagens iniciadas após a contratação. A moto continua necessária.
- Melhorias → Álbum traz seis raridades e o filtro Faltam. A lista reúne móveis, roupas, ambientes e paredes exclusivas. Cadeiras fazem parte das mesas. O álbum registra os itens atuais e as compras futuras, mesmo depois de vendidos. Itens antigos já vendidos só aparecem se o salvamento ainda os registra. As classificações são visuais e preservam as chances de cada baú.
- Loja → Ambiente mostra o benefício ativo. Campo dá 5% de XP extra, floresta acrescenta 10% às gorjetas, praia valoriza suco e milkshake em 20%, neve valoriza café, cappuccino e chocolate quente em 20% e a cidade paga 15% a mais em novos pedidos. Os bônus de bebida são do salão. A cotação de uma entrega fica definida quando o pedido chega. Frações de moedas e XP do salão e do campo são acumuladas.
- Os sons de ambiente usam a opção de efeitos. A opção de redução de movimento do aparelho reduz os novos efeitos. As vinhetas deixam os controles livres.

## Manutenção

progresso.js concentra coleção, vantagens e faixas de nível. momentos.js contém as vinhetas, gestos, efeitos de ambiente e detalhes das fachadas. encanto.css contém o álbum e os efeitos de prêmios. O salvamento continua em cafe-cantinho-v1 no navegador. Não há serviço social ou conta online.

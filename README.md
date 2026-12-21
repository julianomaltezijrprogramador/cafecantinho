# Meu Querido Café • Ritmo 1

Esta edição usa todos os arquivos na raiz para funcionar com o envio pelo navegador do GitHub. Extraia o ZIP em uma pasta vazia. Envie o conteúdo dessa pasta ao lado do index.html e substitua os arquivos de mesmo nome. Não precisa do vercel.json para os caminhos desta versão. Preserve o domínio para manter o acesso ao progresso local do mesmo navegador.


## Ritmo 1

- O café começa com 500 moedas e ganha outras 1.000 nas boas-vindas. O presente diário é separado.
- Toque no nível ou na faixa de XP para ver os próximos quatro níveis e abrir os baús acumulados. A cada nível, 25% rende 25 moedas, 50% reserva um baú de bronze e 75% dá 5 pontos de maestria. O prêmio de nível é 20 vezes o nível alcançado.
- No nível 5 você recebe a moto com um pedido de 8 cafés e 10 pães de queijo. As melhorias são pagas. Os preços dos ajudantes, dos móveis e das melhorias da moto foram mantidos.
- O bônus de sequência cresce 15% por passo até 10 passos. O valor de cada conquista fica limitado a 300 moedas. Também foram reduzidas as moedas dos baús, presentes do trenó, entregas e estrelas do crítico.
- Entre os eventos há clientes com gorjetas de 50 ou 300 moedas, pedidos especiais com 25% a mais e um minuto de maior movimento com mais paciência. Eventos podem esperar a conclusão de outra visita.
- A migração do Encanto mantém o nível, converte a fração de XP com arredondamento e preserva a moto existente. Não limpe os dados do site. Pratos continuam cozinhando durante a ausência e o tempo fora não conta para estragar.
- A curva de XP, as recompensas intermediárias e a agenda ficam em ritmo.js. O estilo da trilha fica em ritmo.css. As regras de preço e a integração continuam em jogo.js.

## Simulação de uma hora

Médias de 10 partidas por perfil com sementes de 1 a 10. O simulador usa passos de 100 ms, prioriza pedidos, cozinha e atende, compra equipamentos e resgata prêmios. O intervalo de ação varia entre 65% e 135% da média indicada. O teste começa após as boas-vindas e o presente diário, sem tutorial ou tempo de leitura. São estimativas de um robô, não métricas de usuários.

| Perfil | Intervalo médio | Moto (min:s) | Nível médio final | Saldo médio | Clientes atendidos |
|---|---:|---:|---:|---:|---:|
| Rápido | 2 s | 8:28 | 9,9 | 33205 | 683 |
| Ativo | 4 s | 9:56 | 9,0 | 26230 | 575 |
| Moderado | 6 s | 15:08 | 7,0 | 15561 | 401 |
| Tranquilo | 8 s | 20:25 | 6,4 | 11144 | 299 |
| Com contratações | 4 s | 9:56 | 9,0 | 16146 | 628 |
| Fora do Natal | 4 s | 10:18 | 9,0 | 22605 | 605 |
| Ignorando presentes do trenó | 4 s | 9:56 | 9,0 | 25121 | 589 |

## Teste
Para rodar localmente use python -m http.server 8000 e abra http://localhost:8000.
Na tela inicial confira a versão 2026.12.21-ritmo1. No modo desenvolvedor, a aba de testes da loja permite chamar o trenó, acionar os fogos de Ano Novo e testar baús. Faça testes em um perfil separado se não quiser receber itens no seu progresso normal.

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

## Minha Jornada • níveis 1 a 25

- Novo botão 📜 no mapa: 35 objetivos permanentes, com resgate individual e progresso acumulado.
- Níveis 1–5: recompensas altas em moedas para financiar o início. Níveis 6–10: moedas, maestria e baús.
- Nível 10: gerente nível 1 automático, sem custo. Se já estava contratado, a contratação é compensada uma vez. Melhorias seguintes continuam pagas.
- Níveis 11–25: missões de atendimento, entregas, maestria, equipe e crítica com melhorias grátis, baús e moedas pontuais.
- Conquistas comuns seguem com prêmios únicos por etapa, mas agora têm teto de 1.500 moedas e crescimento controlado, sem exponencial.
- As missões diárias/semanais continuam separadas. Progresso é salvo na mesma chave; não apague dados do site.
- Versão: 2026.12.21-jornada1. Testes sintáticos realizados; testar no navegador antes de publicar.

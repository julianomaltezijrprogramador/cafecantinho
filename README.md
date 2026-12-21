# Meu Querido Café • edição com artes separadas

Extraia o ZIP e abra um terminal na pasta do index.html. Execute
`python -m http.server 8000` e acesse http://localhost:8000.
O jogo é estático e não exige compilação. O progresso fica no navegador e depende do domínio usado.

## Como personalizar

- artes/mesas/ contém os dez PNGs usados diretamente no café. Para trocar a mesa inicial, substitua mesa.png mantendo o nome e a transparência. Use 360 × 320 px, centro da célula em (180, 240) e centro do tampo perto de (180, 130). Compare com o original. Os pratos são desenhados pelo jogo.
- artes/personagens/modelos.js controla o desenho do corpo e do rosto em Canvas. figurinos.js contém os trajes. As camadas mantêm movimento e personalização. Os demais arquivos dessa pasta desenham animais e a limusine.
- artes/moveis/ contém cadeiras, objetos e desenho alternativo das mesas enquanto as imagens carregam.
- artes/cozinha/, artes/ambientes/ e artes/receitas/ agrupam equipamentos, cenário, luz e pratos.
- As pastas amostras/ e catalogo/ são referências visuais em PNG. Substituir uma amostra não altera a animação. Para mudar esses desenhos, edite o JS correspondente.
- js/jogo.js reúne regras, estado, controles e montagem das cenas. Mantenha a ordem dos scripts no index.html.

## Publicação

Envie a estrutura inteira para a raiz do site. Use HTTPS para instalar como app.
Ao publicar alterações, sincronize APP_VER em js/jogo.js e no comentário de index.html e troque CACHE em sw.js. Adicione novos arquivos necessários offline à lista ARQUIVOS. Abra o jogo online antes de testar sem conexão.

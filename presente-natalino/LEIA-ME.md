# Presente de Natal — site romântico

Projeto estático (HTML, CSS e JavaScript), sem backend, banco de dados ou serviços pagos.

## Estrutura
- `index.html`: conteúdo, textos, fotos e linha do tempo.
- `style.css`: cores, tipografia, layout e animações.
- `script.js`: abertura, neve, música, galeria e animações de rolagem.
- `assets/fotos/`: coloque suas fotografias.
- `assets/musica/`: coloque sua música MP3.

## Personalizar as fotos
1. Coloque quatro fotos na pasta `assets/fotos/`.
2. Nomeie exatamente `foto-1.jpg`, `foto-2.jpg`, `foto-3.jpg` e `foto-4.jpg`.
3. Se suas fotos forem PNG ou WEBP, altere o nome do arquivo correspondente no `index.html` (atributos `src` e `data-full`).
4. Para trocar as legendas, procure por `data-caption` e pelo texto dentro de `photo-caption`.

As imagens de exemplo usam fotos remotas de demonstração como fallback. Substitua-as pelas suas antes de compartilhar.

## Adicionar música
1. Coloque o MP3 em `assets/musica/`.
2. Renomeie para `nossa-musica.mp3`.
3. Se usar outro nome, altere o atributo `src` do elemento `<audio>` no `index.html`.
4. A música começa depois que a pessoa clicar em “Abrir meu presente”. Também é possível controlar pelo botão “Música”.

Use uma música que você tenha autorização para compartilhar. Em hospedagens estáticas, o MP3 fica acessível publicamente junto com o site.

## Editar textos e datas
Abra `index.html` em um editor de texto:
- Tela inicial: procure `Tenho um presente`.
- Introdução: procure `Meu lugar favorito`.
- Carta: procure `Meu amor,` e edite o conteúdo de `letterText`.
- Linha do tempo: procure por `O COMEÇO`, `UMA LEMBRANÇA` e `DAQUI EM DIANTE`.
- Mensagem final: procure por `Entre todas as luzes`.

Para personalizar a linha do tempo, altere o rótulo, o título e a descrição de cada bloco `timeline-card`. Você pode duplicar um bloco `<article class="timeline-item reveal">...</article>` para adicionar outros momentos.

## Testar no computador
Opção simples: abra `index.html` no navegador.
Opção recomendada: abra a pasta no VS Code e use a extensão Live Server. O site não precisa de build.

## Publicar grátis com GitHub Pages
1. Crie uma conta gratuita em https://github.com/ (se ainda não tiver).
2. Crie um repositório novo, por exemplo `presente-natal`.
3. Envie todos os arquivos e pastas deste projeto para a raiz do repositório.
4. No repositório, entre em **Settings → Pages**.
5. Em **Build and deployment**, selecione **Deploy from a branch**.
6. Escolha a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
7. Aguarde a publicação. O GitHub mostrará um endereço parecido com `https://seuusuario.github.io/presente-natal/`.
8. Abra o link no celular para conferir e envie para sua namorada.

## Deixar disponível por pouco tempo
O site fica publicado até você desativar o GitHub Pages ou tornar o repositório privado (a disponibilidade do Pages em repositórios privados depende do plano). Para uma surpresa de algumas horas, você pode desativar a publicação depois em **Settings → Pages → Unpublish site**. Não há necessidade de manter um servidor ligado.

## Privacidade
Qualquer pessoa que tiver o link poderá acessar o site e baixar as imagens e o áudio. Não coloque informações sensíveis. Se quiser que só ela veja, envie o link diretamente e não divulgue publicamente; isso não impede que ela o encaminhe.


## Animações extras
Esta versão inclui neve com profundidade, árvore e enfeites com movimento suave, brilho pulsante na estrela, partículas douradas, transição cinematográfica ao abrir o presente, animações de entrada por rolagem, linha do tempo que se revela, cartões de fotos com movimento, barra de progresso e efeito de corações no final.

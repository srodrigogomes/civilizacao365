# CIVILIZAÇÃO 365

Um mundo. 365 dias. Uma história.

Uma pequena ilha 3D, em perspectiva isométrica, onde uma civilização nasce, evolui e desaparece ao longo de todo o ano de 2027. Você não controla nada: só observa.

**Ver ao vivo:** https://srodrigogomes.github.io/civilizacao365/

## Como funciona

- O dia da civilização vem do **calendário real do computador**. O dia 1 é 1º de janeiro de 2027 e o dia 365 é 31 de dezembro de 2027.
- Se o computador ficar desligado, nada se perde: ao abrir de novo, o app calcula em que dia está.
- O ciclo de dia e noite acompanha o **horário real** do computador.
- Os sorteios (quando brotam as árvores, quando chove) usam uma semente fixa, então a história é sempre a mesma.
- Antes de 1º de janeiro de 2027 o app abre em **Mundo de teste**. Nessa data ele passa sozinho para o **mundo oficial**.

## Estado do projeto

A história é publicada em blocos, conforme o ano avança.

| Era | Dias | Situação |
|---|---|---|
| Era Glacial | 1 a 31 | Primeira versão: neve, nevascas, gelo no mar, mamutes, sabre, preguiça, pinturas na caverna, primeiros humanos |
| Degelo e Despertar | 32 a 61 | Primeira versão: neve derrete, vegetação, samambaias, peixes |
| Era dos Gigantes | 62 a 90 | Primeira versão: 5 tipos de dinossauros, pterossauros, vulcão, chuva de meteoros |
| A Grande Extinção | 91 a 120 | Primeira versão: asteroide, impacto, incêndios, cinzas |
| Ascensão dos Mamíferos | 121 a 151 | Primeira versão: cavalos, cervos, felinos, ancestrais de elefante, primatas, savana |
| Primeiros Humanos | 152 a 181 | Primeira versão: acampamentos, rituais, enterros, canoas |
| Nascimento da Civilização | 182 a 212 | Primeira versão: aldeias, plantações, currais com rebanhos, cerâmica, irrigação, paliçada |
| Impérios e Descobertas | 213 a 244 | Primeira versão: templo, exércitos, forjas, biblioteca, observatório, batalha, navios comerciais |
| Era Medieval | 245 a 274 | Primeira versão: castelos, muralhas, universidade, cerco ao castelo, epidemia, galeões |
| Revoluções e Industrialização | 275 a 305 | Primeira versão: fábricas, fumaça, ferrovia com trem, carros, postes do telégrafo, navios a vapor |
| Mundo Moderno | 306 a 335 | Primeira versão: aviões, duas guerras mundiais, usina nuclear, foguete e satélite, internet |
| Futuro e Guerra dos Robôs | 336 a 364 | Primeira versão: arranha-céus, drones, robôs, centros de dados, guerra dos robôs, apagão |
| O Fim | 365 | Primeira versão: destruição, tela escurece, ilha vazia e silenciosa, retrospectiva |

O calendário segue o arquivo de 365 acontecimentos, um por dia. Cada mês é publicado antes de começar. Hoje os eventos escritos no app vão do dia 1 ao 365.

## Usar no navegador

Abra o link acima. Para ter como app, no Edge use Aplicativos > Instalar este site como aplicativo, ou no Chrome use Transmitir, salvar e compartilhar > Instalar página como app. O navegador sempre mostra uma barra de título; para ficar sem bordas, use o gadget abaixo.

## Usar como gadget (janela sem bordas e transparente, só Windows)

O gadget abre o site numa janela sem moldura e transparente, que se funde com o papel de parede. Como ele carrega o site, **atualiza sozinho** sempre que o site for atualizado.

1. Instale o [Node.js](https://nodejs.org) (versão LTS).
2. Baixe este repositório (Code > Download ZIP) e extraia **numa pasta simples, fora do OneDrive e sem acentos no caminho**, por exemplo `C:\civ365`.
3. Abra o terminal dentro da pasta `gadget` (clique na barra de endereço do Explorer, digite `cmd` e Enter).
4. Rode:
   ```
   npm install
   node node_modules\electron\install.js
   ```
   O segundo comando baixa o Electron (cerca de 100 MB) e pode ficar um tempo sem mostrar nada. Ele é necessário porque versões novas do npm bloqueiam o script de instalação do Electron.
5. Abra o gadget com duplo clique em `Civilizacao365.vbs` (ou rode `npx electron main.js`).

Não abra o `main.js` com duplo clique: o Windows tentaria rodá-lo como script dele e daria erro.

### Abrir junto com o Windows

1. Crie um atalho do `Civilizacao365.vbs` (botão direito, Enviar para, Área de trabalho).
2. Aperte **Win+R**, digite `shell:startup` e Enter.
3. Copie o atalho para essa pasta.

### Fechar e abrir quando quiser

- **Fechar:** clique no gadget e aperte **Ctrl+Q**. Se travar, finalize "Electron" no Gerenciador de Tarefas (Ctrl+Shift+Esc).
- **Abrir:** duplo clique no atalho.

## Atalhos e controles

| Ação | Como |
|---|---|
| Mostrar ou ocultar os textos | Botão **i** (canto inferior direito) ou tecla **H** |
| Abrir o painel de teste | Botão "Teste" ou tecla **T** (com os textos visíveis) |
| Aproximar e afastar | Rodinha do mouse |
| Mover a janela (gadget) | Arrastar pelo botão ✥, ao lado do **i** |
| Tela cheia (gadget) | **F11** |
| Recarregar (gadget) | **F5** ou **Ctrl+R** |
| Ferramentas de desenvolvedor (gadget) | **F12** |
| Fechar (gadget) | **Ctrl+Q** |

Os textos começam ocultos. A sua escolha fica guardada para a próxima vez.

## Painel de teste

Permite ver qualquer dia do ano sem mexer no mundo oficial: escolher o dia, escolher a hora, deixar o tempo passar e pular direto para o começo de cada era. O mundo de teste e o mundo oficial são salvos separadamente.

## Atualizar o site

O site é o arquivo `index.html`, publicado pelo GitHub Pages. Depois de alterar o arquivo, envie com:

```
git add .
git commit -m "Descrição da mudança"
git push
```

Em cerca de um minuto o site e o gadget já mostram a versão nova.

## Estrutura

```
index.html            o site inteiro (Three.js, carregado de um CDN)
gadget/main.js        janela do gadget (Electron)
gadget/package.json   dependências do gadget
gadget/Civilizacao365.vbs   abre o gadget sem janela de terminal
```

## Limitações conhecidas

- O app precisa de internet para carregar o Three.js e a fonte.
- A janela transparente do gadget não pode ser redimensionada (limitação do Windows).
- O dia, a hora e o progresso salvo ficam no navegador do próprio computador.
- As Eras 2 a 7 são primeiras versões, ainda sem trilhos, pontes, batalhas e outros detalhes.

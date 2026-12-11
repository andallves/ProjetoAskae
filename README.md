<h1 align="center" >ASKAE - Associação de Karatê e Equilíbrio</h1>

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Bootstrap](https://img.shields.io/badge/bootstrap-%238511FA.svg?style=for-the-badge&logo=bootstrap&logoColor=white)


<p align="center">
    <img src="src/assets/template/image.png" alt="Imagem do projeto" width="400px">
</p>


<h2 id="started">Descrição</h2>
Essa Landing Page foi um dos meus primeiros projetos a serem desenvolvidos, a ASKAE é uma acadêmia de karatê onde passei uma boa parte da minha adolescência, então quando iniciei meus estudos no mundo do desenvolvimento
web, esse foi o primeiro projeto que me veio em mente, construir uma página para minha equipe, desenvolvi logo no começo dos meus estudos de **HTML**, **CSS** e **JavaScript**, não entendia nem sobre **Node** ou o que era package.json, 
muito utilizado nos meus atuais projetos frontend. Bem, essa landing page havia ficado pelo meio do caminho, sem nenhuma funcionalidade, ou mesmo responsividade...

Recentemente tomei consciência que para ter um portfólio apresentável, eu deveria finalizar os meus projetos inacabados, e como a landing page da ASKAE foi um dos meus primeiros projetos, resolvi começar
por ele para finalizar, estou aplicando as melhores práticas de programação que venho aprendendo nos últimos tempos, tais como **mobile first**, ou seja, uma responsividade para que a página não se desconfigure todas
ao ser ajustada a largura da tela; optei por manter o desenvolvimento em **vanila.js** (só o básico, **HTML**, **CSS**, **JS** e **Bootstrap** que tinha desde o começo) sem usar **React** ou mesmo **Angular**, para por em prática meu dominio das tecnologias mais básicas, mas 
que é a base de toda página na web; adicionei o package.json pois pretendia fazer o deploy da página e por no meu portfólio, porém contendo apenas configurações mais básica, para o build e deploy.

Desenvolvido em:

- Vanilla.JS
- Bootstrap
  



<h2>Como rodar</h2>

Requer Node.js 18 ou mais recente.

    npm install
    npm run dev      # servidor local com recarregamento (Vite) servindo a pasta src
    npm test         # testes unitários (Vitest + jsdom)

As páginas também abrem com qualquer servidor estático apontado para `src/`. Abrir o `index.html` direto pelo
navegador (`file://`) não carrega os scripts, porque eles são módulos ES.

<h2>Estrutura</h2>

- `src/index.html`, `src/about.html`, `src/contact.html`: páginas
- `src/js/menu.js`: menu lateral (abre e fecha pelo botão, Esc, clique fora ou num link)
- `src/js/contact.js`: validação do formulário de contato e montagem da mensagem do WhatsApp
- `src/js/main.js`: ponto de entrada de todas as páginas
- `tests/`: testes do menu, do formulário e da integridade das páginas (links, imagens, acessibilidade)

<h2>Author</h2>
<table>
  <tr>
    <td align="center">
      <a href="#">
        <img src="https://avatars.githubusercontent.com/u/37510133?v=4" width="100px;" alt="Andre Alves Profile Picture"/><br>
        <sub>
          <b>Andre Alves Pereira</b>
        </sub>
      </a>
    </td>
</table>

<h2>Project status</h2>

![maintenance-status](https://img.shields.io/badge/maintenance-yes-brightgreen.svg)

This project is still under development, that is, if you find a bug and want to contribute, you can report the problem found and as soon as possible I will make the necessary corrections, in addition, I am also making some improvements, so in the future the projects may contain new features.

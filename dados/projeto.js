/**
 * MASTERDEV: PROJETO AGÊNCIA ORION
 * Guia de Engenharia Reversa e Construção Acumulativa Final
 */

window.PROJETO_DATA = [
    {
        id: 'p_1',
        category: 'MÓDULO 1: O INÍCIO',
        title: '01. Fundação e Reset Global',
        description: 'Todo site de elite começa com uma base organizada. Vamos preparar as cores e o Reset CSS no editor.',
        content: `
            <div class="step-card">
                <button class="step-header" onclick="toggleStep(this)">👁️ ENTENDER O CÓDIGO COMPLETO <span>▼</span></button>
                <div class="step-content">
                    <div class="line-map">
                        <code>* { margin: 0; padding: 0; box-sizing: border-box; }</code>
                        <p>No editor (CSS): O seletor universal (*). Removemos as margens que o navegador coloca sozinho. O <b>border-box</b> garante que paddings não alterem o tamanho real das caixas.</p>
                    </div>
                    <div class="line-map">
                        <code>:root { --azul: #0ea5e9; }</code>
                        <p>Linha 9: Definimos o seu Azul Sky como variável. Isso permite que você mude a cor do site todo em um único lugar.</p>
                    </div>
                </div>
            </div>
        `,
        fullCode: `\n<style>\n  * { margin: 0; padding: 0; box-sizing: border-box; }\n  :root {\n    --azul: #0ea5e9;\n    --dark: #0f172a;\n  }\n  body {\n    font-family: sans-serif;\n    background: #f8fafc;\n    color: var(--dark);\n    text-align: center;\n    padding-top: 100px;\n  }\n</style>\n\n<h1>🚀 Terreno Preparado</h1>\n<p>As variáveis e o reset global foram aplicados no editor.</p>`
    },
    {
        id: 'p_2',
        category: 'MÓDULO 2: CABEÇALHO',
        title: '02. Header e Flexbox',
        description: 'Agora adicionamos o menu. O código no editor aumentou para incluir o Header fixo com efeito de transparência.',
        content: `
            <div class="step-card">
                <button class="step-header" onclick="toggleStep(this)">👁️ ENTENDER O CÓDIGO COMPLETO <span>▼</span></button>
                <div class="step-content">
                    <div class="line-map">
                        <code>header { display: flex; justify-content: space-between; }</code>
                        <p>No editor: O Flexbox alinha a Logo na esquerda e o Menu na direita de forma inteligente.</p>
                    </div>
                    <div class="line-map">
                        <code>backdrop-filter: blur(10px);</code>
                        <p>Cria o efeito "Glassmorphism" (vidro fosco), desfocando o conteúdo que passa por trás do menu ao rolar a página.</p>
                    </div>
                </div>
            </div>
        `,
        fullCode: `\n<style>\n  * { margin: 0; padding: 0; box-sizing: border-box; }\n  :root { --azul: #0ea5e9; --dark: #0f172a; }\n  body { font-family: sans-serif; }\n\n  header {\n    position: fixed; top: 0; width: 100%; z-index: 1000;\n    display: flex; justify-content: space-between; align-items: center;\n    padding: 20px 8%; background: rgba(255,255,255,0.8); backdrop-filter: blur(10px);\n    border-bottom: 1px solid rgba(0,0,0,0.05);\n  }\n  .logo { font-size: 1.5rem; font-weight: 800; color: var(--dark); }\n  .logo span { color: var(--azul); }\n  nav ul { display: flex; list-style: none; gap: 30px; }\n  nav a { text-decoration: none; color: var(--dark); font-weight: 600; }\n</style>\n\n<header>\n  <div class="logo">ORION<span>STUDIO</span></div>\n  <nav>\n    <ul>\n      <li><a href="#">Início</a></li>\n      <li><a href="#">Serviços</a></li>\n      <li><a href="#">Contato</a></li>\n    </ul>\n  </nav>\n</header>\n\n<div style="height:2000px; padding-top:150px; text-align:center;">\n  <p>Role para baixo para ver o Header fixo em ação.</p>\n</div>`
    },
    {
        id: 'p_3',
        category: 'MÓDULO 3: IMPACTO',
        title: '03. Hero Section (O Destaque)',
        description: 'A Hero Section é o coração da Landing Page. No editor, integramos ela ao Header sem quebrar o layout.',
        content: `
            <div class="step-card">
                <button class="step-header" onclick="toggleStep(this)">👁️ ENTENDER O CÓDIGO COMPLETO <span>▼</span></button>
                <div class="step-content">
                    <div class="line-map">
                        <code>min-height: 80vh;</code>
                        <p>No editor: Faz a seção ocupar 80% da altura da tela, garantindo que o primeiro impacto seja imersivo.</p>
                    </div>
                    <div class="line-map">
                        <code>background: radial-gradient(...);</code>
                        <p>No editor: Cria uma iluminação circular sofisticada no canto superior, dando um ar premium ao design.</p>
                    </div>
                </div>
            </div>
        `,
        fullCode: `\n<style>\n  * { margin: 0; padding: 0; box-sizing: border-box; }\n  :root { --azul: #0ea5e9; --dark: #0f172a; }\n  body { font-family: sans-serif; }\n\n  header {\n    position: fixed; top: 0; width: 100%; z-index: 1000;\n    display: flex; justify-content: space-between; align-items: center;\n    padding: 20px 8%; background: white; border-bottom: 1px solid #eee;\n  }\n  .logo { font-size: 1.5rem; font-weight: 800; }\n  .logo span { color: var(--azul); }\n\n  .hero {\n    padding: 160px 8% 80px; min-height: 85vh; text-align: center;\n    background: radial-gradient(circle at top right, #e0f2fe, #ffffff);\n    display: flex; flex-direction: column; justify-content: center; align-items: center;\n  }\n  .hero h1 { font-size: 3.5rem; color: var(--dark); margin-bottom: 25px; line-height: 1.1; }\n  .hero p { font-size: 1.2rem; color: #475569; max-width: 700px; margin-bottom: 40px; }\n  .btn { background: var(--azul); color: white; padding: 18px 45px; border-radius: 50px; text-decoration: none; font-weight: bold; }\n</style>\n\n<header> <div class="logo">ORION<span>STUDIO</span></div> </header>\n\n<section class="hero">\n  <h1>Design Inteligente e Código que Escala</h1>\n  <p>Ajudamos marcas de elite a construírem produtos digitais de impacto global.</p>\n  <a href="#" class="btn">Solicitar Consultoria</a>\n</section>`
    },
    {
        id: 'p_4',
        category: 'MÓDULO 4: SERVIÇOS',
        title: '04. Grade de Serviços com CSS Grid',
        description: 'Vamos construir uma vitrine de serviços. O foco aqui é o CSS Grid, a ferramenta de layout mais moderna que existe.',
        content: `
            <div class="step-card">
                <button class="step-header" onclick="toggleStep(this)">👁️ ENTENDER O CÓDIGO COMPLETO <span>▼</span></button>
                <div class="step-content">
                    <div class="line-map">
                        <code>display: grid;</code>
                        <p>No editor (Linha do container): Ativa o modo de malha. Permite organizar itens em colunas e linhas simultaneamente.</p>
                    </div>
                    <div class="line-map">
                        <code>repeat(auto-fit, minmax(280px, 1fr));</code>
                        <p>A "mágica" da responsividade: o navegador calcula quantos cards cabem na tela sozinho. Se não couber, ele joga para baixo automaticamente.</p>
                    </div>
                </div>
            </div>
        `,
        fullCode: `\n<style>\n  :root { --azul: #0ea5e9; --dark: #0f172a; }\n  * { margin: 0; padding: 0; box-sizing: border-box; }\n  body { font-family: sans-serif; }\n\n  header { display: flex; justify-content: space-between; padding: 20px 8%; background: white; }\n  .hero { padding: 100px 8%; text-align: center; background: #f0f9ff; }\n\n  /* Estilo dos Serviços */\n  .services { padding: 80px 8%; text-align: center; background: white; }\n  .services h2 { font-size: 2.5rem; margin-bottom: 50px; color: var(--dark); }\n  \n  .grid-container {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n    gap: 30px;\n  }\n\n  .card {\n    padding: 50px 30px; background: #f8fafc; border-radius: 20px;\n    border: 1px solid #e2e8f0; transition: 0.3s; text-align: left;\n  }\n  .card:hover { transform: translateY(-10px); border-color: var(--azul); box-shadow: 0 15px 30px rgba(0,0,0,0.05); }\n  .card h3 { color: var(--azul); margin-bottom: 15px; }\n</style>\n\n<header> <div class="logo">ORION<span>STUDIO</span></div> </header>\n<section class="hero"> <h1>Nossos Serviços</h1> </section>\n\n<section class="services" id="servicos">\n  <div class="grid-container">\n    <div class="card"><h3>UI Design</h3><p>Interfaces intuitivas focadas em conversão.</p></div>\n    <div class="card"><h3>SEO Pro</h3><p>Fique no topo das buscas do Google.</p></div>\n    <div class="card"><h3>Cloud</h3><p>Segurança e velocidade incomparáveis.</p></div>\n  </div>\n</section>`
    },
    {
        id: 'p_5',
        category: 'MÓDULO 5: ENCERRAMENTO',
        title: '05. Rodapé Semântico e Projeto Final',
        description: 'Parabéns! Você concluiu a jornada. Este código final integra todas as partes em um único arquivo pronto para o mercado.',
        content: `
            <div class="step-card">
                <button class="step-header" onclick="toggleStep(this)">👁️ ENTENDER O CÓDIGO COMPLETO <span>▼</span></button>
                <div class="step-content">
                    <div class="line-map">
                        <code>footer { background: var(--dark); color: white; }</code>
                        <p>No editor: O rodapé "Dark" dá um encerramento sólido ao site, transmitindo autoridade e seriedade.</p>
                    </div>
                    <div class="line-map">
                        <code>&copy; 2026 Orion Studio</code>
                        <p>No HTML: A marca de copyright. Note o uso de opacidade no CSS para mantê-la elegante e discreta.</p>
                    </div>
                </div>
            </div>
        `,
        fullCode: `<!DOCTYPE html>\n<html lang="pt-br">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Agência Orion | Landing Page Profissional</title>\n  <style>\n    /* VARIÁVEIS E RESET */\n    :root {\n      --azul: #0ea5e9;\n      --azul-dark: #0284c7;\n      --dark: #0f172a;\n      --text: #475569;\n    }\n    * { margin: 0; padding: 0; box-sizing: border-box; }\n    body {\n      font-family: sans-serif;\n      line-height: 1.6;\n      color: var(--text);\n      scroll-behavior: smooth;\n    }\n\n    /* CABEÇALHO (PASSO 2) */\n    header {\n      position: fixed; width: 100%; top: 0; z-index: 1000;\n      display: flex; justify-content: space-between; align-items: center;\n      padding: 20px 8%; background: rgba(255,255,255,0.9); backdrop-filter: blur(10px);\n      border-bottom: 1px solid rgba(0,0,0,0.05);\n    }\n    .logo { font-size: 1.5rem; font-weight: 800; color: var(--dark); }\n    .logo span { color: var(--azul); }\n    nav ul { display: flex; list-style: none; gap: 30px; }\n    nav a { text-decoration: none; color: var(--dark); font-weight: 600; transition: 0.3s; }\n    nav a:hover { color: var(--azul); }\n\n    /* HERO (PASSO 3) */\n    .hero {\n      padding: 180px 8% 100px; text-align: center;\n      background: radial-gradient(circle at top right, #e0f2fe, #ffffff);\n      min-height: 80vh; display: flex; flex-direction: column; justify-content: center; align-items: center;\n    }\n    .hero h1 { font-size: 3.5rem; color: var(--dark); margin-bottom: 25px; line-height: 1.1; }\n    .btn {\n      background: var(--azul); color: white; padding: 18px 45px; border-radius: 50px;\n      text-decoration: none; font-weight: bold; box-shadow: 0 10px 20px rgba(14,165,233,0.3); transition: 0.3s;\n    }\n    .btn:hover { transform: translateY(-3px); }\n\n    /* SERVIÇOS (PASSO 4) */\n    .services { padding: 100px 8%; text-align: center; background: white; }\n    .grid-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; margin-top: 50px; }\n    .card { padding: 45px 30px; background: #f8fafc; border-radius: 20px; border: 1px solid #e2e8f0; transition: 0.3s; text-align: left; }\n    .card:hover { transform: translateY(-10px); border-color: var(--azul); }\n    .card h3 { color: var(--azul); margin-bottom: 10px; }\n\n    /* RODAPÉ (PASSO 5) */\n    footer { background: var(--dark); color: white; padding: 80px 8% 40px; text-align: center; }\n    .f-logo { font-size: 1.8rem; font-weight: 800; margin-bottom: 20px; }\n    .f-logo span { color: var(--azul); }\n    .copy { opacity: 0.5; font-size: 0.8rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 30px; margin-top: 40px; }\n  </style>\n</head>\n<body>\n\n  <header>\n    <div class="logo">ORION<span>STUDIO</span></div>\n    <nav>\n      <ul>\n        <li><a href="#inicio">Início</a></li>\n        <li><a href="#servicos">Serviços</a></li>\n      </ul>\n    </nav>\n  </header>\n\n  <section class="hero" id="inicio">\n    <h1>Potencializamos sua Presença Digital</h1>\n    <p>Landing Pages focadas em conversão com design de elite e código moderno.</p>\n    <a href="#servicos" class="btn">Conhecer Soluções</a>\n  </section>\n\n  <section class="services" id="servicos">\n    <h2>O que fazemos</h2>\n    <div class="grid-container">\n      <div class="card"><h3>UI Design</h3><p>Interfaces que encantam e convertem.</p></div>\n      <div class="card"><h3>SEO Pro</h3><p>Fique no topo das buscas do Google.</p></div>\n      <div class="card"><h3>Cloud</h3><p>Segurança e velocidade imbatíveis.</p></div>\n    </div>\n  </section>\n\n  <footer>\n    <div class="f-logo">ORION<span>STUDIO</span></div>\n    <p>Excelência Digital desde 2026.</p>\n    <p class="copy">&copy; 2026 Orion Studio. Todos os direitos reservados.</p>\n  </footer>\n\n</body>\n</html>`
    }
];
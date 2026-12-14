// Base dos destaques da Dra. Bruna Prestes (14/12/2026). Chave = grupo-ordem. Ela pode acrescentar stories em cada destaque.
const ASS = 'DRA. BRUNA PRESTES · CRO-GO 19320';
window.STORIES = {
  // CAPAS (o Instagram recorta o círculo do centro)
  'capa-1-sobre':        { capa:'Sobre' },
  'capa-2-metodo':       { capa:'Método' },
  'capa-3-procedimentos':{ capa:'Proced.' },
  'capa-4-resultados':   { capa:'Resultados' },
  'capa-5-avaliacao':    { capa:'Avaliação' },

  // 1 · SOBRE
  '1-sobre-1': { foto:'08-bruna-camera.jpg', fp:'50% 30%', fh:720, k:'Sobre mim', h:'Oi, eu sou a <i>Bruna</i>.', p:'Cirurgiã-dentista, com foco em odontologia estética e harmonização facial.' },
  '1-sobre-2': { foto:'02-bruna-tablet-sorrindo.jpg', fp:'50% 35%', fh:680, k:'Meu jeito de trabalhar', h:'Rejuvenescimento com <i>naturalidade</i>.', p:'Meu objetivo é que você continue sendo você. Só mais descansada.' },
  '1-sobre-3': { k:'Vamos conversar?', h:'Cada rosto tem o seu <i>plano</i>.', p:'O primeiro passo é uma avaliação: eu te escuto, analiso o seu rosto e montamos juntas o melhor caminho.', w:'WhatsApp (62) 99103-4390', ass:ASS },

  // 2 · MÉTODO BP HARMONY
  '2-metodo-1': { foto:'01-bruna-uniforme.jpg', fp:'50% 25%', fh:760, k:'Método BP Harmony', h:'Eu não faço procedimento. Faço um <i>plano</i>.', p:'São 5 etapas pensadas para um resultado natural.' },
  '2-metodo-2': { foto:'02-bruna-tablet-sorrindo.jpg', fp:'50% 35%', fh:620, k:'Etapa 1', h:'<i>Escuta</i>', p:'Antes de qualquer procedimento: o que te incomoda e o que você não quer mudar?' },
  '2-metodo-3': { foto:'03-marcacao-ipad.jpg', fp:'50% 55%', fh:620, k:'Etapa 2', h:'O rosto <i>inteiro</i>', p:'Às vezes a queixa é a boca, mas o que pede atenção é o perfil. Eu olho o conjunto.' },
  '2-metodo-4': { foto:'04-bruna-planejando.jpg', fp:'50% 40%', fh:620, k:'Etapa 3', h:'Plano em <i>fases</i>', p:'Nada de tudo de uma vez. Resultado natural se constrói com tempo.' },
  '2-metodo-5': { foto:'05-bandeja-luva.jpg', fp:'50% 60%', fh:620, k:'Etapa 4', h:'A dose <i>certa</i>', p:'Menos produto, mais estratégia. Você continua sendo você.' },
  '2-metodo-6': { k:'Etapa 5', h:'<i>Acompanhamento</i>', p:'O rosto muda com os anos. O cuidado acompanha: retorno e manutenção no tempo certo.', b:'Quer começar pela avaliação?', w:'WhatsApp (62) 99103-4390' },

  // 3 · PROCEDIMENTOS
  '3-proced-1': { k:'Procedimentos', h:'O que eu <i>faço</i>', lista:['Toxina botulínica (botox)','Preenchimento labial','Perfiloplastia','Odontologia estética'], p:'Toque para saber mais sobre cada um.' },
  '3-proced-2': { foto:'05-bandeja-luva.jpg', fp:'50% 60%', fh:560, k:'Toxina botulínica', h:'Botox com <i>naturalidade</i>', p:'Suaviza as linhas de expressão da testa, entre as sobrancelhas e ao redor dos olhos. Pode ser usado de forma preventiva.', b:'O rosto continua com expressão.' },
  '3-proced-3': { k:'Preenchimento labial', h:'Boca <i>sua</i>, só mais bonita', p:'Ácido hialurônico para contorno, hidratação e correção de assimetrias, respeitando a proporção do rosto.', b:'Sem exagero. Sem “boca de procedimento”.' },
  '3-proced-4': { par:[['perfil-antes.jpg','ANTES','50% 40%'],['perfil-depois.jpg','DEPOIS','50% 40%']], ph:700, k:'Perfiloplastia', h:'O perfil pensado em <i>conjunto</i>', p:'Nariz, queixo e lábios planejados juntos, para equilíbrio e harmonia do perfil.' },
  '3-proced-5': { k:'Não sabe qual é o seu?', h:'A avaliação <i>mostra</i>.', p:'Você não precisa chegar sabendo o procedimento. Me conta o que te incomoda e eu te explico as opções.', w:'WhatsApp (62) 99103-4390' },

  // 4 · RESULTADOS
  '4-result-1': { par:[['perfil-antes.jpg','ANTES','50% 40%'],['perfil-depois.jpg','DEPOIS','50% 40%']], ph:860, k:'Perfiloplastia', h:'Equilíbrio entre nariz, queixo e <i>lábios</i>.' },
  '4-result-2': { par:[['baixo-antes.jpg','ANTES','50% 50%'],['baixo-depois.jpg','DEPOIS','50% 50%']], ph:620, k:'Perfiloplastia', h:'Ela continua parecendo <i>ela</i>.', p:'Só mais definida e descansada.' },
  '4-result-3': { k:'Resultados', h:'Cada resultado começa numa <i>avaliação</i>.', p:'Resultados variam de pessoa para pessoa. Fotos publicadas com autorização das pacientes.', w:'WhatsApp (62) 99103-4390', ass:ASS },

  // 5 · AVALIAÇÃO
  '5-aval-1': { k:'Avaliação', h:'Como funciona a <i>avaliação</i>', lista:['Conversa: o que te incomoda e o que você quer manter','Análise do rosto inteiro','Plano por fases, no seu tempo'] },
  '5-aval-2': { foto:'08-bruna-camera.jpg', fp:'50% 30%', fh:620, k:'Agende', h:'Vamos <i>conversar</i>?', p:'Me chama no WhatsApp e marque a sua avaliação.', w:'WhatsApp (62) 99103-4390', ass:ASS },
};

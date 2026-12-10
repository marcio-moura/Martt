---
name: prospeccao-ativa
description: Via de Prospecção da MARTT (WhatsApp agora; DM no Instagram depois). Use quando o usuário pedir para levantar contatos de possíveis clientes, o usuário pedir para montar a lista da semana, escrever ou revisar DMs de abordagem, responder alguém que respondeu uma DM, organizar o bloco diário de prospecção ou ler os números da prospecção. Aplica Prospecção Fanática (Jeb Blount), Objeções (Jeb Blount) e Como Fazer Amigos (Dale Carnegie).
---

# Via de Prospecção · padrão MARTT

Canal único por enquanto: **WhatsApp**, até o Instagram da MARTT estar pronto. Depois, DM no Instagram. Não sugerir outro canal, salvo se o usuário pedir.

No WhatsApp (ver a seção "Canal atual: WhatsApp" do processo):
- Contatos: Google Maps é a fonte principal; depois o Instagram do negócio (link na bio), iFood para comida, Doctoralia para saúde e o site. Só números comerciais publicados pelo próprio negócio; nunca listas compradas ou números pessoais.
- Aquecimento vira pesquisa de 2 min (posts e avaliações no Google) para achar a observação.
- Primeira mensagem: quem é, de onde é, como achou o negócio, elogio específico, e pedido de permissão para mandar o Raio-X.
- 10 mensagens novas por dia no começo, uma por vez, sem lista de transmissão nem link. Quem pedir para parar sai da lista na hora.
- Nunca prometer resultado (seguidores, vendas).

Processo oficial: `prospeccao/processo.md` (versão no repositório) e o doc "Processo de prospecção MARTT" (https://claude.ai/artifact/9JunehJBJZKAc1tiag3riN). Esta skill os resume; em caso de diferença, vale o processo. Mensagens prontas: `prospeccao/mensagens.md`. Campos e etapas do registro: `prospeccao/crm/README.md`. Listas de contatos: `prospeccao/listas/` (fora do git; nunca commitar telefones). Toda decisão nova vai para `prospeccao/decisoes.md`.

Fluxo: lista → aquecimento (dia 0) → primeira DM (dia 1) → resposta (sim, objeção ou nada) → Raio-X (até 3 dias úteis) → convite com 2 horários → conversa de 30 min (via `conversa-de-venda`). Sem resposta: toque no dia 4, último toque no dia 8, geladeira por 60 dias. Objeção: um novo pedido; segundo "não" claro, geladeira.

Base de estudo (ler a ficha quando precisar do detalhe):
- `prospeccao/estudo/livros/01-prospeccao-fanatica.md`: rotina, pirâmide, estrutura em 5 passos, números
- `prospeccao/estudo/livros/04-objecoes.md`: objeções na abordagem
- `prospeccao/estudo/livros/03-como-fazer-amigos.md`: tom de toda mensagem

## Metas do canal

10 a 15 abordagens novas por dia útil (50 por semana). Taxas de referência: 15% respondem, 40% de quem responde aceita o Raio-X, 1 em 3 Raio-X vira conversa, 25% das conversas viram contrato.

## Tarefas

### 1. Montar a lista da semana (segunda)
- 50 perfis que se encaixam: negócio local de Goiânia e região, postou nos últimos 30 dias, de 1 mil a 30 mil seguidores, vende algo de valor médio ou alto, mostra sinal de investimento (site, anúncio, alguém postando).
- Pontuar de 0 a 5 (1 ponto por critério acima). Camada A = 5, B = 4, C = 3; 0 a 2 fica fora. Abordar A, depois B, depois C.
- Para cada perfil, anotar **uma observação específica** (um post, um reel, a bio) que vai abrir a DM.
- Nunca inventar dados de um perfil. Se não houver como ver o perfil, pedir ao usuário prints ou o @ e deixar a observação em branco.

### 2. Escrever a primeira DM
Estrutura em 5 passos, em até 5 linhas:
1. **Nome** da pessoa ou do negócio.
2. **Elogio sincero e específico** (Carnegie) ligado à observação.
3. **Motivo:** o ponto que poderia render mais, dito como oportunidade e não como erro.
4. **Ponte:** o ganho para o negócio.
5. **Pedido de sim ou não:** o Raio-X gratuito de 15 min.

Proibido na primeira DM: link, preço, apresentação longa da MARTT, crítica direta, mensagem genérica que serviria para qualquer perfil.

### 3. Cadência
Dia 0: aquecer (seguir, curtir 2 posts, responder 1 story). Dia 1: primeira DM. Dia 4: segundo toque com uma dica concreta. Dia 8: último toque, educado e com a porta aberta. Sem resposta: volta à lista em 60 dias.

### 4. Responder quem respondeu
- Respondeu "sim" ao Raio-X: agradecer, fazer 3 perguntas (o que mais vendem, objetivo do trimestre, quem posta hoje) e dar o prazo de entrega (até 3 dias úteis).
- Respondeu com objeção: usar o roteiro **amortecer → quebrar a expectativa → pedir de novo** e o banco de objeções da ficha 04.
- Depois do Raio-X: convidar para a conversa de 30 min com duas opções de horário.

### 5. Rotina do bloco (9h00 às 9h45)
9h00 responder quem respondeu; 9h10 toques do dia; 9h20 10 DMs novas; 9h40 aquecer os perfis de amanhã e registrar. Raio-X gravado à tarde.

### 6. Leitura semanal (sexta)
Pedir ao usuário os números da semana (abordagens, respostas, Raio-X, conversas) e comparar com a meta:
- Resposta abaixo de 10%: trocar a primeira frase; testar outra observação de abertura.
- Muitas respostas e poucos Raio-X aceitos: rever o pedido e a ponte.
- Muitos Raio-X e poucas conversas: rever o Raio-X e o convite final.
Nunca inventar números. Sem dados, dizer o que falta.

## Formato de entrega

Mensagens prontas para copiar, uma por bloco, já com o nome e a observação do perfil. Embaixo, em uma linha, qual princípio cada parte aplica (para o usuário aprender junto).

# CRM da MARTT (estrutura para o futuro)

Hoje a prospecção roda numa planilha. Esta pasta define como os dados devem ser organizados desde já, para que a planilha vire um CRM sem retrabalho: no Ecossistema (o app da MARTT, com Supabase) ou numa ferramenta pronta.

## Entidades

| Entidade | O que é | Exemplo |
| --- | --- | --- |
| Contato | Um possível cliente (pessoa ou negócio) | Nutricionista de Cuiabá |
| Interação | Cada mensagem, resposta ou conversa | "Primeira mensagem enviada em 12/12" |
| Oportunidade | Um contato que aceitou o Raio-X ou a conversa | Raio-X de @perfil |
| Lista | Um levantamento com origem e data | "Nutricionistas MT e MS · dez/2026" |

## Campos do contato

| Campo | Tipo | Observação |
| --- | --- | --- |
| id | texto | Gerado automaticamente |
| nome | texto | |
| negocio | texto | Nome da clínica ou empresa, se houver |
| nicho | lista | Ex.: Nutrição |
| cidade | texto | |
| uf | lista | MT, MS, GO... |
| registro | texto | CRN, CRO etc. |
| whatsapp | texto | Só número comercial publicado |
| tipo_numero | lista | celular, fixo, a conferir |
| instagram | texto | @perfil |
| seguidores | número | Conferido na data abaixo |
| seguidores_em | data | |
| fonte | texto | Onde o contato foi encontrado (URL) |
| lista | referência | Levantamento de origem |
| pontos | número 0 a 5 | Critérios do processo |
| camada | lista | A, B, C, Fora |
| observacao | texto | O detalhe específico que abre a mensagem |
| canal | lista | WhatsApp, Instagram |
| etapa | lista | Ver abaixo |
| proximo_passo | texto | |
| proximo_passo_em | data | |
| objecao | texto | Última objeção ouvida |
| nao_contatar | sim/não | Pediu para parar: nunca mais abordar |
| responsavel | pessoa | Quem cuida do contato |
| criado_em / atualizado_em | data | |

## Etapas (pipeline)

1. Levantado
2. Pesquisado (aquecimento feito, observação anotada)
3. Mensagem 1
4. Toque 2
5. Último toque
6. Respondeu
7. Raio-X aceito
8. Raio-X enviado
9. Conversa marcada
10. Proposta enviada
11. Cliente (fechou)
12. Geladeira (volta em 60 dias)
13. Perdido
14. Não contatar

## Métricas que o CRM precisa mostrar

- Mensagens novas por dia e por semana (meta 50/semana)
- Taxa de resposta, de Raio-X aceito, de conversa marcada e de contrato
- Contatos parados há mais de 2 dias sem próximo passo
- Quem volta da geladeira esta semana
- Resultado por lista, nicho, cidade e camada (para saber onde vale prospectar)

## Regras que o CRM deve garantir

- Todo contato em etapa ativa tem próximo passo com data.
- "Não contatar" bloqueia qualquer nova mensagem.
- Sem número comercial publicado, o contato não avança para "Mensagem 1".
- Contato duplicado (mesmo WhatsApp ou Instagram) não entra duas vezes.

## Arquivos

- [modelo-contatos.csv](modelo-contatos.csv): cabeçalho da planilha de contatos, já com os campos acima. Copiar para `../listas/` e preencher lá.

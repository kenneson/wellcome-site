# Sistema visual da landing

## Ideia

O site fala a mesma língua visual do app: cabeçalho laranja, folha clara de cantos arredondados subindo sobre ele, tinta escura nas ações. As telas do app são a imagem principal; nada de mockups.

## Cores

Os valores vêm de `src/shared/constants/theme.ts` no `wellcome_app`.

| Token | Valor | Uso |
| --- | --- | --- |
| Orange | `#FF8C42` | Campos de cor: abertura, passos, simulador e fechamento |
| Ink | `#281914` | Texto, botões e seção de anfitriões |
| Ink soft | `#5E4A41` | Texto corrido sobre fundo claro |
| Paper | `#FFF8F3` | Fundo claro |
| Orange deep | `#C94E16` | Hover de links |
| Green | `#1F6D5D` | Confirmação |
| Danger | `#B42318` | Erro |

Texto sobre laranja é sempre Ink. Branco sobre `#FF8C42` não tem contraste suficiente.

## Tipografia

- Títulos: Gabarito, 600 a 800, tracking de -0.02em a -0.045em.
- Texto: Hanken Grotesk, mínimo de 0.9rem.

## Comportamento

- No desktop, o celular da seção "Como funciona" fica fixo e troca de tela conforme a rolagem. Abaixo de 760px, cada passo vira um cartão com a própria tela.
- `prefers-reduced-motion` desliga animações e rolagem suave.
- Controles têm ao menos 44px e foco visível.

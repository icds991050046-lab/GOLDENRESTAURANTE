# Golden Restaurante — site

Site estático responsivo em HTML, CSS e JavaScript puro.

## Como executar
1. Extraia o ZIP mantendo a pasta `assets`.
2. Abra `index.html` no navegador. Para desenvolvimento, recomenda-se usar a extensão Live Server do VS Code.
3. Publique todos os arquivos mantendo a mesma estrutura de pastas em qualquer hospedagem estática.

## Personalização obrigatória antes de publicar
Abra `script.js` e edite o objeto `CONFIG`:
- `whatsapp`: número oficial com código do país e DDD, apenas números (ex.: `5581999999999`).
- `phoneDisplay`: telefone que será mostrado no site.
- `address`: endereço real.
- `hours`: horário de funcionamento.

Os produtos de demonstração e seus preços também ficam no início de `script.js`, no array `products`. Ajuste nomes, descrições, preços, fotos e disponibilidade ao cardápio real.

## Observações
- O site usa imagens ilustrativas hospedadas no Unsplash e fontes do Google Fonts; essas imagens/fontes precisam de conexão com a internet.
- O pedido é montado no navegador e enviado ao WhatsApp por link `wa.me`. A equipe precisa confirmar disponibilidade, entrega/retirada e pagamento.
- Não há painel administrativo nem integração com banco de dados nesta versão.

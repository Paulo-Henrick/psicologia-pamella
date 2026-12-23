# Pâmella Mendes | Psicologia Online

Landing page responsiva, em HTML5, CSS3 e JavaScript puro. Inclui a galeria de retratos e botões de contato que abrem o WhatsApp com uma mensagem pré-preenchida. Não requer Node.js, banco de dados ou instalação de dependências.

## Estrutura

- `index.html` — conteúdo, links de agendamento e estrutura da página.
- `styles.css` — identidade visual e regras responsivas.
- `script.js` — menu móvel, seleção de fotos e ano do rodapé.
- `assets/` — imagens e favicon.

## Executar localmente

Abra `index.html` no navegador ou use a extensão Live Server no VS Code. Também é possível servir a pasta com Python:

```bash
python -m http.server 8000
```

Acesse http://localhost:8000.

## Manutenção

Edite os textos em `index.html` e as cores e tamanhos em `styles.css`. Os links de contato utilizam `https://wa.me/5561999957908`, com mensagem inicial codificada na URL. Ao trocar o telefone, atualize todos os links de WhatsApp e o número exibido no rodapé.

Antes da divulgação pública, confirme o CRP, os dados profissionais e a autorização de uso dos retratos. Não foi incluído um CRP, pois ainda não foi informado.

## Hospedagem

O site é estático e pode ser hospedado pelo GitHub Pages (quando disponível para o repositório e plano escolhidos), Vercel, Netlify ou outro serviço de hospedagem estática. A raiz do projeto contém o `index.html` e todos os arquivos necessários.

O site original publicado no ChatGPT Sites e este código exportado são independentes. Alterações no GitHub não atualizam automaticamente o endereço original.

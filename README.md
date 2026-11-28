# Grupo do Lanchinho — Fuja do Barbeiro

Jogo web feito com Flask, HTML, CSS e JavaScript.

## Estrutura das imagens

As imagens dos personagens devem ficar exatamente em:

`static/img/characters/`

Arquivos usados pelo jogo:
- xininho.png
- isabela.png
- yude.png
- fabricia.png
- ariel.png
- henrique.png
- lucas.png
- rodrigo.png
- barbeiro.png

O poster da tela inicial fica em `static/img/poster.png`.

## Executar localmente

```bash
python -m pip install -r requirements.txt
python app.py
```

Abra `http://127.0.0.1:5000`.

## Publicar no Render

- Build Command: `pip install -r requirements.txt`
- Start Command: `gunicorn app:app`

## Importante para o GitHub

Mantenha `img` diretamente dentro de `static`, e não dentro de `static/css`.

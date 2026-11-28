# Grupo do Lanchinho — Fuja do Barbeiro!

Jogo de plataforma lateral em pixel art, feito com Python, Flask, HTML, CSS e JavaScript. A primeira tela já abre na seleção das oito caricaturas.

## Personagens
- Xininho — camisa “AMO ISABEL ❤️”
- Isabela — camisa inspirada no Cristiano Ronaldo
- Yude — visual de vaqueiro
- Fabrícia — camisa “AMO LUCAS ❤️”
- Ariel — camisa do Corinthians
- Henrique — camisa 10 inspirada no Neymar
- Lucas — camisa “AMO FABRÍCIA ❤️”
- Rodrigo — visual original

O barbeiro é o perseguidor.

## Estrutura
```text
grupo_do_lanchinho/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── game.js
    └── img/
        ├── poster.png
        └── characters/
            ├── xininho.png
            ├── isabela.png
            ├── yude.png
            ├── fabricia.png
            ├── ariel.png
            ├── arel.png  (arquivo antigo mantido por compatibilidade)
            ├── henrique.png
            ├── lucas.png
            ├── rodrigo.png
            └── barbeiro.png
```

## Executar no Windows
1. Abra o terminal dentro desta pasta.
2. (Opcional, recomendado) Crie um ambiente: `python -m venv .venv`
3. Ative: `.venv\Scripts\activate`
4. Instale: `python -m pip install -r requirements.txt`
5. Rode: `python app.py`
6. Abra `http://127.0.0.1:5000`.

## Como jogar
- Escolha uma caricatura na tela inicial e clique em **Entrar na sala**.
- Use `←` e `→` ou `A` e `D` para se mover.
- Use `Espaço`, `↑` ou `W` para pular.
- Pegue moedas, desvie das carteiras e caixas e sobreviva por 90 segundos.
- No celular, use os controles na tela.

## GitHub e Render
Envie o conteúdo da pasta `grupo_do_lanchinho` para o repositório. No Render, use:
- Build Command: `pip install -r requirements.txt`
- Start Command: `gunicorn app:app`

O ranking deste protótipo é gravado em `ranking.json`. Em hospedagem com disco efêmero, configure um disco persistente ou banco de dados para não perder o ranking em reinicializações.

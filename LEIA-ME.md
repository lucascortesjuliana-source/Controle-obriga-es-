# Controle de guias e obrigações (versão independente)

App web instalável (PWA) que guarda os dados no Firebase da sua conta Google.

## Arquivos
- index.html, firebase.js, sw.js, manifest.json, ícones: o app
- config.js: onde vai a configuração do seu projeto Firebase
- firestore.rules: regras de segurança para colar no Firestore

## Configurar o Firebase (uma vez)
1. Acesse console.firebase.google.com e crie um projeto (pode desativar o Google Analytics).
2. Authentication > Vamos começar > Método de login > E-mail/senha > Ativar > Salvar.
3. Firestore Database > Criar banco de dados > local southamerica-east1 (São Paulo) > modo de produção.
   Na aba Regras, cole o conteúdo de firestore.rules e clique em Publicar.
4. Engrenagem > Configurações do projeto > Seus apps > ícone </> (Web) > registre o app
   e copie o bloco firebaseConfig para o arquivo config.js.

## Primeiro acesso
Abra o app, toque em "Criar conta", e depois cole o backup copiado do app antigo e toque em "Importar dados".
No iPhone, use Safari > Compartilhar > Adicionar à Tela de Início.

# 🚀 Instruções de Deploy - InvestBet Landing Page

## Opção 1: Deploy via GitHub + Netlify (Recomendado)

### Passo 1: Criar Repositório no GitHub
1. Acesse [github.com](https://github.com) e faça login
2. Clique em "New repository"
3. Nome: `investbet-landing`
4. Deixe como público ou privado (sua escolha)
5. **NÃO** marque "Initialize with README"
6. Clique em "Create repository"

### Passo 2: Fazer Upload do Código
1. Baixe todos os arquivos do projeto
2. Abra o terminal/prompt na pasta do projeto
3. Execute os comandos:
```bash
git remote add origin https://github.com/SEU_USUARIO/investbet-landing.git
git branch -M main
git push -u origin main
```

### Passo 3: Deploy no Netlify
1. Acesse [netlify.com](https://netlify.com)
2. Clique em "New site from Git"
3. Escolha "GitHub" e autorize a conexão
4. Selecione o repositório `investbet-landing`
5. Configure:
   - **Branch**: `main`
   - **Build command**: `pnpm run build`
   - **Publish directory**: `dist`
6. Clique em "Deploy site"
7. Aguarde o deploy (2-3 minutos)
8. Seu site estará disponível em uma URL como: `https://amazing-name-123456.netlify.app`

### Passo 4: Configurar Domínio Personalizado (Opcional)
1. No painel do Netlify, vá em "Domain settings"
2. Clique em "Add custom domain"
3. Digite seu domínio (ex: `investbet.com.br`)
4. Configure os DNS conforme instruções do Netlify

---

## Opção 2: Deploy Manual no Netlify

### Passo 1: Preparar Arquivos
1. Baixe todos os arquivos do projeto
2. Abra o terminal na pasta do projeto
3. Execute: `pnpm install` (instala dependências)
4. Execute: `pnpm run build` (cria build de produção)
5. Uma pasta `dist` será criada

### Passo 2: Upload Manual
1. Acesse [netlify.com](https://netlify.com)
2. Na página inicial, arraste a pasta `dist` para a área "Deploy manually"
3. Aguarde o upload e processamento
4. Seu site estará disponível imediatamente

---

## Opção 3: Outros Provedores

### Vercel
1. Acesse [vercel.com](https://vercel.com)
2. Conecte com GitHub
3. Importe o repositório
4. Deploy automático

### GitHub Pages
1. No repositório GitHub, vá em "Settings"
2. Seção "Pages"
3. Source: "GitHub Actions"
4. Configure workflow para build React

---

## ⚙️ Configurações Importantes

### Variáveis de Ambiente
Não há variáveis necessárias para este projeto.

### Redirects
O arquivo `netlify.toml` já está configurado com redirects para SPA.

### Performance
- Build otimizado com Vite
- Imagens comprimidas
- CSS e JS minificados
- Cache configurado para assets

---

## 🔧 Comandos Úteis

```bash
# Instalar dependências
pnpm install

# Desenvolvimento local
pnpm run dev

# Build para produção
pnpm run build

# Preview do build
pnpm run preview

# Verificar build
ls -la dist/
```

---

## 📊 Monitoramento

### Analytics Recomendados
- Google Analytics 4
- Facebook Pixel
- Hotjar (heatmaps)

### Métricas Importantes
- Taxa de conversão
- Tempo na página
- Cliques nos CTAs
- Origem do tráfego

---

## 🆘 Solução de Problemas

### Build Falha
- Verifique se todas as dependências estão instaladas
- Execute `pnpm run build` localmente primeiro
- Verifique logs de erro no Netlify

### Site Não Carrega
- Verifique se a pasta `dist` foi publicada
- Confirme redirects no `netlify.toml`
- Teste localmente com `pnpm run preview`

### Imagens Não Aparecem
- Verifique se estão na pasta `src/assets`
- Confirme imports no código
- Teste build local

---

## 📞 Suporte

Para problemas técnicos:
- Documentação Netlify: [docs.netlify.com](https://docs.netlify.com)
- Documentação Vite: [vitejs.dev](https://vitejs.dev)
- Documentação React: [react.dev](https://react.dev)

---

**✅ Seu site InvestBet estará online em poucos minutos!**


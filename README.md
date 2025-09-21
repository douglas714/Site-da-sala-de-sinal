# InvestBet - Landing Page

Landing page profissional para a sala de sinais premium da InvestBet, desenvolvida com React, Tailwind CSS e componentes modernos.

## 🚀 Características

- **Design Responsivo**: Otimizado para desktop, tablet e mobile
- **Performance**: Build otimizado com Vite
- **SEO**: Meta tags e estrutura otimizada para motores de busca
- **Conversão**: Layout focado em conversão com CTAs estratégicos
- **Acessibilidade**: Componentes acessíveis e navegação por teclado

## 🎨 Design

- **Cores da Marca**: Verde escuro (#1a4d3a) e dourado (#d4af37)
- **Tipografia**: Fontes modernas e legíveis
- **Imagens**: Assets otimizados e responsivos
- **Animações**: Transições suaves e micro-interações

## 📱 Seções

1. **Header**: Navegação fixa com logo e menu
2. **Hero**: Headline impactante com CTAs principais
3. **Benefícios**: 6 diferenciais da InvestBet
4. **Estatísticas**: Resultados comprovados
5. **Depoimentos**: Testimonials de clientes
6. **Preços**: Planos gratuito e premium
7. **Urgência**: Contador regressivo e oferta limitada
8. **Garantia**: Selo de 7 dias de garantia
9. **FAQ**: Perguntas frequentes
10. **Footer**: Links e informações de contato

## 🛠️ Tecnologias

- **React 18**: Framework principal
- **Vite**: Build tool e dev server
- **Tailwind CSS**: Framework de CSS
- **Shadcn/UI**: Componentes de interface
- **Lucide Icons**: Ícones modernos
- **Framer Motion**: Animações (se necessário)

## 📦 Deploy no Netlify

### Via GitHub (Recomendado)

1. **Criar repositório no GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - InvestBet Landing Page"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/investbet-landing.git
   git push -u origin main
   ```

2. **Conectar no Netlify**:
   - Acesse [netlify.com](https://netlify.com)
   - Clique em "New site from Git"
   - Conecte sua conta GitHub
   - Selecione o repositório `investbet-landing`
   - Configure:
     - **Build command**: `pnpm run build`
     - **Publish directory**: `dist`
   - Clique em "Deploy site"

### Deploy Manual

1. **Fazer build local**:
   ```bash
   pnpm run build
   ```

2. **Upload da pasta dist**:
   - Acesse [netlify.com](https://netlify.com)
   - Arraste a pasta `dist` para a área de deploy

## 🔧 Desenvolvimento Local

```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm run dev

# Build para produção
pnpm run build

# Preview do build
pnpm run preview
```

## 📝 Configurações

### Netlify.toml
O arquivo `netlify.toml` já está configurado com:
- Redirects para SPA
- Otimizações de build
- Headers de segurança
- Cache de assets

### Variáveis de Ambiente
Não há variáveis de ambiente necessárias para este projeto.

## 🎯 Conversão

### CTAs Principais
- **Primário**: "QUERO ENTRAR NA SALA VIP" → Link Kirvano
- **Secundário**: "Acessar Sala Gratuita" → Seção de planos

### Link de Pagamento
- **Plataforma**: Kirvano
- **URL**: https://pay.kirvano.com/8296f56f-a115-44f9-aca9-eb1f62349ff9

### Elementos de Urgência
- Contador regressivo
- Oferta por tempo limitado
- Desconto de 67%

## 📊 Analytics (Recomendado)

Para acompanhar conversões, recomenda-se adicionar:
- Google Analytics 4
- Facebook Pixel
- Hotjar ou similar para heatmaps

## 🔒 Segurança

- Headers de segurança configurados
- Proteção XSS
- Política de referrer restritiva

## 📞 Suporte

Para dúvidas sobre o código ou deploy, consulte a documentação das tecnologias utilizadas:
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Netlify](https://docs.netlify.com)

---

**Desenvolvido para InvestBet** - Sala de Sinais Premium


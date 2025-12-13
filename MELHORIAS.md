# 📋 Plano de Melhorias - RBS App

> Documento de acompanhamento das melhorias e funcionalidades do projeto

---

## 🔴 BUGS E PROBLEMAS CRÍTICOS

### ✅ 1. Contador de Ouvintes Fake
- **Status**: ⏳ Pendente
- **Local**: `src/components/layout/desktop/DesktopPlayer.tsx:50-64`
- **Problema**: Contador simulado com `useState(1247)` e muda aleatoriamente
- **Solução**: Implementar contagem real via WebSocket ou polling

### ✅ 2. Console.log em Produção
- **Status**: ⏳ Pendente
- **Local**: `src/app/(app)/auth/actions.ts:59`
- **Problema**: Expõe erros do banco
- **Solução**: Remover e implementar logging adequado

### ✅ 3. Busca Não Implementada
- **Status**: ⏳ Pendente
- **Local**: `src/components/layout/desktop/DesktopHeader.tsx:34-63`
- **Problema**: Campo existe mas não funciona
- **Solução**: Implementar busca real ou remover temporariamente

### ✅ 4. Notificações Fake
- **Status**: ⏳ Pendente
- **Local**: `src/components/layout/desktop/DesktopHeader.tsx:35`
- **Problema**: `hasNotifications` hardcoded como `true`
- **Solução**: Criar sistema real de notificações

### ✅ 5. Favoritos Não Persistem
- **Status**: ⏳ Pendente
- **Local**: `src/components/layout/desktop/DesktopPlayer.tsx:49`
- **Problema**: Usa `useState` local, não salva no banco
- **Solução**: Criar tabela `user_favorites`

---

## ❌ FUNCIONALIDADES FALTANDO

### Sistema de Interação do Usuário

#### 6. Sistema de Comentários
- **Status**: ⏳ Pendente
- **Descrição**: Usuários não podem interagir com notícias/sorteios
- **Implementar**: Tabela `comments` com moderação e likes

#### 7. Sistema de Compartilhamento Social
- **Status**: ⏳ Pendente
- **Descrição**: Não há botões de compartilhar
- **Implementar**: Share para WhatsApp, Facebook, Twitter

#### 8. Sistema de Favoritos Persistente
- **Status**: ⏳ Pendente
- **Descrição**: Botão existe mas não funciona
- **Implementar**: Tabela `user_favorites`

#### 9. Sistema de Notificações Real
- **Status**: ⏳ Pendente
- **Descrição**: Ícone existe mas sem backend
- **Implementar**: Notificações de sorteios, eventos, etc

#### 10. Sistema de Avaliações/Ratings
- **Status**: ⏳ Pendente
- **Descrição**: Usuários não podem avaliar conteúdo
- **Implementar**: Rating de programas e notícias

---

### Funcionalidades do Player

#### 11. Histórico de Músicas Tocadas
- **Status**: ⏳ Pendente
- **Descrição**: Player não mostra histórico
- **Implementar**: Tabela `song_history` e UI

#### 12. Pedidos de Música
- **Status**: ⏳ Pendente
- **Descrição**: Não existe funcionalidade para pedir músicas
- **Implementar**: Formulário + tabela `song_requests`

#### 13. Qualidade de Stream Ajustável
- **Status**: ⏳ Pendente
- **Descrição**: Sem opção de mudar bitrate
- **Implementar**: Seletor de qualidade (64k, 128k, 256k)

#### 14. Sleep Timer
- **Status**: ⏳ Pendente
- **Descrição**: Falta timer para desligar automaticamente
- **Implementar**: Timer de 15min, 30min, 1h, 2h

#### 15. Equalizer Visual
- **Status**: ⏳ Pendente
- **Descrição**: Player muito básico visualmente
- **Implementar**: Visualizador de áudio animado

---

### Funcionalidades de Sorteios

#### 16. Participação nos Sorteios
- **Status**: ⏳ Pendente
- **Prioridade**: 🔥 URGENTE
- **Descrição**: Usuários veem mas não participam
- **Implementar**: Tabela `raffle_participants` + botão participar

#### 17. Notificação de Ganhadores
- **Status**: ⏳ Pendente
- **Descrição**: Não há como avisar ganhadores
- **Implementar**: Email/SMS automático

#### 18. Comprovantes de Participação
- **Status**: ⏳ Pendente
- **Descrição**: Sem comprovante de participação
- **Implementar**: Número de protocolo

---

### ~~Funcionalidades de Lives~~ (REMOVIDO)

#### ❌ 19. Chat ao Vivo
- **Status**: 🚫 Removido
- **Motivo**: Sistema de lives será desativado

#### ❌ 20. Contagem de Visualizações
- **Status**: 🚫 Removido
- **Motivo**: Sistema de lives será desativado

#### ❌ 21. Reações Durante Live
- **Status**: 🚫 Removido
- **Motivo**: Sistema de lives será desativado

---

### Painel Administrativo

#### 22. Dashboard com Métricas
- **Status**: ⏳ Pendente
- **Descrição**: Admin sem visão geral de métricas
- **Implementar**: Total usuários, gráficos, engajamento

#### ❌ 23. Gestão de Anúncios
- **Status**: 🚫 Removido
- **Motivo**: Sistema de ads será desativado

#### 24. Moderação de Comentários
- **Status**: ⏳ Pendente
- **Descrição**: Quando implementar comentários
- **Implementar**: Aprovar/reprovar, banir usuários

#### 25. Logs de Auditoria
- **Status**: ⏳ Pendente
- **Descrição**: Sem registro de ações admin
- **Implementar**: Tabela `audit_logs`

#### 26. Agendamento de Publicações
- **Status**: ⏳ Pendente
- **Descrição**: Não dá para agendar posts
- **Implementar**: Campo `scheduled_for` + publicação automática

---

### Perfil do Usuário

#### 27. Edição de Perfil Completa
- **Status**: ⏳ Pendente
- **Descrição**: Usuários não podem editar avatar, bio
- **Implementar**: Upload avatar, biografia, redes sociais

#### 28. Página de Perfil Pública
- **Status**: ⏳ Pendente
- **Descrição**: Não há `/user/[id]`
- **Implementar**: Perfil mostrando atividades

#### 29. Recuperação de Senha
- **Status**: ⏳ Pendente
- **Prioridade**: 🔥 URGENTE
- **Descrição**: Usuários não conseguem recuperar conta
- **Implementar**: Fluxo de reset via email

#### 30. Autenticação Social
- **Status**: ⏳ Pendente
- **Descrição**: Apenas email/senha
- **Implementar**: Login com Google, Facebook

---

### Engajamento e Gamificação

#### 31. Sistema de Pontos/Badges
- **Status**: ⏳ Pendente
- **Descrição**: Sem incentivo para engajamento
- **Implementar**: Pontos, badges, ranking

#### 32. Programa de Fidelidade
- **Status**: ⏳ Pendente
- **Descrição**: Ouvintes frequentes sem benefícios
- **Implementar**: Vantagens para VIPs

---

### Mobile e UX

#### 33. Push Notifications (PWA)
- **Status**: ⏳ Pendente
- **Descrição**: Não é um PWA
- **Implementar**: manifest.json, service worker

#### 34. App Mobile Nativo
- **Status**: ⏳ Pendente
- **Descrição**: Apenas web
- **Implementar**: Considerar React Native

#### 35. Modo Offline
- **Status**: ⏳ Pendente
- **Descrição**: Nada funciona offline
- **Implementar**: Cache de notícias

#### 36. Dark Mode
- **Status**: ⏳ Pendente
- **Descrição**: Não há alternância de tema
- **Implementar**: Toggle dark/light

---

### Conteúdo e Comunicação

#### 37. Newsletter
- **Status**: ⏳ Pendente
- **Descrição**: Sem captura de emails
- **Implementar**: Integração Mailchimp/SendGrid

#### 38. Podcast/Arquivo de Programas
- **Status**: ⏳ Pendente
- **Descrição**: Programas não ficam salvos
- **Implementar**: Gravações e seção de podcasts

#### 39. Transmissões Especiais
- **Status**: ⏳ Pendente
- **Descrição**: Sem destaque para eventos
- **Implementar**: Banner de evento especial

#### 40. Letra das Músicas
- **Status**: ⏳ Pendente
- **Descrição**: Não mostra letra
- **Implementar**: Integração com API de letras

---

## ⚠️ MELHORIAS DE UX/UI

#### 41. Estados de Loading
- **Status**: ⏳ Pendente
- **Descrição**: Apenas 1 loading.tsx
- **Implementar**: Loading em todas as páginas

#### 42. Páginas de Erro
- **Status**: ⏳ Pendente
- **Descrição**: Faltam error.tsx customizados
- **Implementar**: 404, 500 personalizadas

#### 43. Feedback de Ações
- **Status**: ⏳ Pendente
- **Descrição**: Sem toasts de sucesso
- **Implementar**: Sistema de toast global

#### 44. Skeleton Screens
- **Status**: ⏳ Pendente
- **Descrição**: Inconsistente
- **Implementar**: Padronizar skeletons

#### 45. Empty States Melhores
- **Status**: ⏳ Pendente
- **Descrição**: Falta contexto quando vazio
- **Implementar**: Ilustrações e CTAs

#### 46. Paginação
- **Status**: ⏳ Pendente
- **Descrição**: Listas sem paginação
- **Implementar**: Infinite scroll ou paginação

#### 47. Filtros Avançados
- **Status**: ⏳ Pendente
- **Descrição**: Sem filtros em notícias/sorteios
- **Implementar**: Filtrar por data, categoria

#### 48. Breadcrumbs
- **Status**: ⏳ Pendente
- **Descrição**: Navegação sem contexto
- **Implementar**: Breadcrumbs em páginas internas

---

## 🔧 MELHORIAS TÉCNICAS DE PRODUTO

#### 49. Validação de CPF Real
- **Status**: ⏳ Pendente
- **Descrição**: Aceita qualquer string
- **Implementar**: Validação de dígitos verificadores

#### 50. Upload de Múltiplas Imagens
- **Status**: ⏳ Pendente
- **Descrição**: Apenas 1 imagem
- **Implementar**: Galeria para notícias

#### 51. Preview de Links
- **Status**: ⏳ Pendente
- **Descrição**: Links sem preview
- **Implementar**: Open Graph preview

#### 52. Rich Text Editor
- **Status**: ⏳ Pendente
- **Descrição**: Apenas textarea
- **Implementar**: Editor WYSIWYG

#### 53. Compressão de Imagens
- **Status**: ⏳ Pendente
- **Descrição**: Uploads não otimizados
- **Implementar**: Compressão client-side

#### 54. Crop de Imagens
- **Status**: ⏳ Pendente
- **Descrição**: Sem crop de avatars
- **Implementar**: Image cropper

#### 55. Validação de URLs de Live
- **Status**: 🚫 Removido
- **Motivo**: Sistema de lives desativado

---

## 📊 PRIORIZAÇÃO DE IMPLEMENTAÇÃO

### 🔥 FASE 0: Limpeza (AGORA)
- [ ] Remover sistema de Lives completamente
- [ ] Remover sistema de Ads completamente
- [ ] Atualizar database.sql
- [ ] Atualizar permissões de editores

### 🔥 FASE 1: Urgente (Esta Semana)
1. [ ] #16 - Participação real nos sorteios
2. [ ] #3 - Busca funcional ou remover
3. [ ] #29 - Recuperação de senha
4. [ ] #1 - Contador de ouvintes real
5. [ ] #2 - Remover console.log

### ⚡ FASE 2: Alta Prioridade (Próximas 2 semanas)
6. [ ] #6 - Sistema de comentários
7. [ ] #11 - Histórico de músicas
8. [ ] #9 - Notificações reais
9. [ ] #8 - Favoritos persistentes
10. [ ] #22 - Dashboard admin
11. [ ] #7 - Compartilhamento social
12. [ ] #12 - Pedidos de música

### 📈 FASE 3: Médio Prazo (1-2 meses)
13. [ ] #33 - PWA
14. [ ] #31 - Sistema de pontos
15. [ ] #26 - Agendamento de posts
16. [ ] #38 - Podcast/arquivo
17. [ ] #30 - Autenticação social

### 🎯 FASE 4: Longo Prazo (3+ meses)
18. [ ] #34 - App mobile nativo
19. [ ] #32 - Programa fidelidade
20. [ ] #40 - Letra de músicas

---

## 📝 Registro de Alterações

### 2024-01-XX - Início do Projeto de Melhorias
- Documento criado
- Análise completa realizada
- Prioridades definidas

---

**Legenda de Status:**
- ⏳ Pendente
- 🚧 Em Progresso
- ✅ Concluído
- 🚫 Removido/Cancelado
- ⚠️ Bloqueado

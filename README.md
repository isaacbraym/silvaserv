# Silva Serv Ar Condicionados — Site Oficial

Site institucional e funil de orçamento rápido da **Silva Serv Ar Condicionados** (Araçoiaba da Serra, Sorocaba e região — DDD 15 e DDD 11), construído com foco em performance, fotos e vídeos reais de campo e conversão direta pelo WhatsApp.

## Página online

- **GitHub Pages:** `https://isaacbraym.github.io/silvaserv/`

## Principais recursos

- **Identidade visual inspirada em ar limpo / climatização moderna:** paleta clara em tons de azul-gelo e marinho, tipografia Poppins + Plus Jakarta Sans, ondas de fluxo de ar em SVG e rodapé escuro ancorando a marca.
- **Portfólio 100% real:** curadoria de fotos otimizadas em WebP e vídeo real de lavagem de filtro (`higienizacao-filtro.mp4`, 1,1 MB, sem áudio), extraídos da pasta oficial do Google Drive do prestador.
- **Comparador Antes & Depois interativo:** controle deslizante (mouse, toque e teclado) com registros reais de turbina/rotor, serpentina e filtros antes e depois da higienização.
- **Calculadora inteligente de BTUs:** calcula a capacidade recomendada (`9.000` a `60.000 BTUs`) considerando área, sol, tipo de ambiente, pessoas, eletrônicos e pé-direito, e envia o resultado direto para o orçamento.
- **Assistente guiado de orçamento em 6 etapas:** gera a mensagem formatada em PT-BR para o WhatsApp escolhido (`(15) 99794-3051` ou `(11) 97795-1471`), com opção de copiar o resumo e salvamento automático de rascunho no navegador (`localStorage`).
- **Galeria filtrável + Lightbox:** 16 obras reais categorizadas (`Instalação`, `Higienização`, `Reparos & Placas`, `Infraestrutura`, `Comercial`), com navegação por teclado e atalho direto para orçamento.
- **FAQ em acordeão** e **botão flutuante de WhatsApp** com seletor rápido de DDD.
- **SEO & Compartilhamento:** `sitemap.xml`, `robots.txt`, Open Graph (`og-silvaserv.jpg`) e dados estruturados `HVACBusiness` (JSON-LD).

## Dados verificados utilizados

- **Empresa:** Silva Serv Ar Condicionados
- **Slogan:** *"Invista no seu bem-estar. Agende já seu orçamento!"* (material oficial)
- **WhatsApps:** `(15) 99794-3051` (DDD 15) · `(11) 97795-1471` (DDD 11) (material oficial)
- **Endereço de referência:** Av. Presidente Juscelino Kubitschek de Oliveira, 549 — Residencial Alvorada, Araçoiaba da Serra - SP
- **Reconhecimento:** Bronze — Prêmio *"O Melhor Daqui"* 2023 (Categoria Empresa de Climatização, Araçoiaba da Serra - SP)
- **Redes:** Instagram `@silva_serv015` · Facebook `/silvaservar`

> Nenhuma avaliação numérica fictícia, depoimento inventado ou selo não comprovado foi adicionado.

## Executar localmente

Como o site é 100% estático (HTML5, CSS3 e ES Modules), basta servir a pasta:

```bash
python -m http.server 8080
```

Depois abra `http://127.0.0.1:8080/`.

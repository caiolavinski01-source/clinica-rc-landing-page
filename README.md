# Clínica RC | Dra. Raiza — Landing Page

Landing page de alta conversão construída com **Vite + React + TypeScript + Tailwind CSS + Framer Motion**.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Como gerar o build de produção

```bash
npm run build
```

Os arquivos finais ficam em `dist/`. Esse diretório pode ser publicado em qualquer host estático (Vercel, Netlify, Hostinger, etc.).

## ⚠️ Antes de publicar — checklist de informações pendentes

Edite o arquivo `src/constants.ts`:

- [ ] `WHATSAPP_NUMBER` — número real da clínica, formato internacional (ex: `5511999999999`)
- [ ] `META_PIXEL_ID`, `GOOGLE_TAG_ID`, `GA_MEASUREMENT_ID` — IDs de tracking, quando existirem
- [ ] `CLINIC_ADDRESS`, `CLINIC_PHONE`, `CLINIC_CRM` — dados institucionais

Outros pontos com placeholder no conteúdo:

- [ ] `src/components/Testimonials.tsx` — substituir os 3 depoimentos de exemplo por depoimentos reais e autorizados
- [ ] `src/components/FeaturedProcedure.tsx` — descrever o procedimento em destaque real da clínica
- [ ] `src/components/DoctorSection.tsx` — se houver anos de experiência, formação ou nº de procedimentos confirmados, podem ser incluídos nos indicadores de autoridade
- [ ] Confirmar se as fotos de "antes e depois" usadas em `public/images/` têm autorização de uso das pacientes
- [ ] `public/robots.txt` referencia um `sitemap.xml` que ainda precisa ser gerado
- [ ] Link do Instagram no rodapé (`Footer.tsx`) já aponta para o perfil informado — confirme se é o oficial e atual

## Nota sobre as imagens

Duas fotos fornecidas (`dra-raiza-hero.webp` e `dra-raiza-clinica.webp`) tinham ao fundo um letreiro físico da clínica com o nome "Cristina" visível — foi aplicado um leve desfoque nessa área para não conflitar com a marca "Clínica RC | Dra. Raiza" usada no site. Vale avisar o cliente sobre isso e, se possível, obter fotos sem esse letreiro para as próximas atualizações.

## Estrutura

```
src/
  constants.ts          # WhatsApp, tracking, dados institucionais
  App.tsx                # Montagem da página na ordem definida no briefing
  components/
    Navbar, Hero, DoctorSection, PainPoints, Procedures,
    FeaturedProcedure, BeforeAfter, Differentials,
    ClinicExperience, AboutClinic, Testimonials,
    CTASection, FAQ, Footer, WhatsAppFloat, FadeUp
public/
  images/                # Fotos da Dra. Raiza e resultados, em WebP
```

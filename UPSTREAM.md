# Tornando pt-BR um idioma de primeira classe (upstream)

Hoje o runtime de idiomas do DSH embute `zh`/`en` e não expõe uma API pública
para adicionar um terceiro idioma selecionável. Este documento descreve as
mudanças mínimas no repositório `deepseek-ai/deepseek-harness` para que
`pt-BR` funcione de ponta a ponta (seleção, persistência e detecção de
navegador), sem a ponte deste plugin.

## 1. Núcleo do locale (`packages/client/locale`)

**`src/locale-settings.ts`** — adicionar o identificador à lista enviada:

```diff
-export const LOCALE_IDS = ['zh', 'en'] as const
+export const LOCALE_IDS = ['zh', 'en', 'pt-BR'] as const
```

**`src/client/index.ts`** — adicionar o idioma à lista selecionável (a mesma
que alimenta o menu de idioma, a validação de `setLocale` e a detecção de
navegador):

```diff
 const LOCALES: readonly LocaleDefinition[] = Object.freeze([
   { id: 'zh', label: '中文' },
   { id: 'en', label: 'English' },
+  { id: 'pt-BR', label: 'Português (Brasil)' },
 ])
```

**`src/client/index.ts`** — registrar o dicionário `common` em pt-BR (criar
`src/locales/pt-BR.ts` ao lado de `en.ts`/`zh.ts`):

```diff
 import { en, zh, type CommonKey } from '../locales/index.ts'
+import { ptBR } from '../locales/pt-BR.ts'
 ...
-  locale.register(COMMON_NS, { zh, en })
+  locale.register(COMMON_NS, { zh, en, 'pt-BR': ptBR })
```

O mesmo para `settings.locale` (`language.title` → `Idioma`).

> Observação: a detecção de navegador faz *match* pelo subtag primário
> (`pt-BR`/`pt-PT` → `pt`). Para que `pt` resolva para `pt-BR`, o `LOCALES`
> precisa de uma entrada cujo `id` seja `pt-BR` e a detecção precisa mapear
> `pt` → `pt-BR` (hoje ela compara `primary === locale.id`). Ajuste
> `detectBrowserLocale` para mapear o subtag primário `pt` ao id `pt-BR`, ou
> use `id: 'pt'`.

## 2. Cada pacote de UI (`packages/client/ui-*/src/client/locales.ts`)

Para cada namespace, adicionar um dicionário `ptBR` e incluí-lo no registro:

```diff
+export const ptBR = { /* chaves traduzidas — veja lib/dicts.js deste plugin */ }
 ...
-ctx.locale.register(NS, { zh, en })
+ctx.locale.register(NS, { zh, en, 'pt-BR': ptBR })
```

Os dicionários prontos estão em `lib/dicts.js` deste plugin, já organizados
por namespace — basta copiar cada objeto para o `ptBR` correspondente.

## 3. Cópia do aviso de boas-vindas (`onboarding-copy.ts`)

Adicionar `ptBR` ao `WELCOME_NOTICE_COPY` em
`packages/client/ui-settings-models/src/onboarding-copy.ts` (título, corpo e
`continueLabel`), já traduzidos em `STRINGS.md`.

## Por que o plugin existe

Enquanto essas mudanças não entrarem no upstream, o plugin registra os mesmos
dicionários via API pública (`locale.register(ns, 'pt-BR', dict)`) e aplica a
ponte de ativação. Quando o upstream enviar `pt-BR`, o plugin continua
compatível: os dicionários já estarão registrados pelo próprio DSH e a ponte
vira um no-op (detecta que `pt-BR` já é selecionável).

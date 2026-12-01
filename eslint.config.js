// @ts-check
// Configurazione flat di ESLint 10 (oc:9073). Sostituisce `.eslintrc.json`, che estendeva le
// config `ng-cli-compat` non più esistenti in `@angular-eslint`: al loro posto ci sono le config
// consigliate di `angular-eslint` e `typescript-eslint`. Le regole della webapp sono riportate
// invariate; come prima, i file `.html` non sono analizzati.
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

module.exports = tseslint.config(
  {
    // I submodule hanno convenzioni proprie (wm-types senza prefisso `I`, selettori `wm-`): le
    // regole di questo prodotto li segnalerebbero nella direzione sbagliata (oc:9073).
    ignores: ['projects/**/*', '**/*.html', 'src/app/shared/**/*'],
  },
  {
    files: ['**/*.ts'],
    extends: [...tseslint.configs.recommended, ...angular.configs.tsRecommended],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/component-class-suffix': [
        'error',
        {
          'suffixes': ['Page', 'Component'],
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          'type': 'element',
          'prefix': 'webmapp',
          'style': 'kebab-case',
        },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        {
          'type': 'attribute',
          'prefix': 'app',
          'style': 'camelCase',
        },
      ],
      'no-underscore-dangle': 'off',
      '@angular-eslint/no-input-rename': 'off',
      '@angular-eslint/no-output-rename': 'off',
      'arrow-body-style': 'off',
      'guard-for-in': 'off',
      '@typescript-eslint/no-inferrable-types': 'off',
      '@typescript-eslint/naming-convention': [
        'error',
        {
          'selector': 'accessor',
          'format': ['camelCase'],
          'modifiers': ['private'],
          'leadingUnderscore': 'require',
        },
        {
          'selector': 'variable',
          'format': [],
          'modifiers': ['exported', 'const'],
          'leadingUnderscore': 'allow',
          'trailingUnderscore': 'forbid',
        },
        {
          'selector': 'variable',
          'format': ['camelCase'],
          'leadingUnderscore': 'allow',
          'trailingUnderscore': 'forbid',
        },
        {
          'selector': 'interface',
          'format': ['PascalCase'],
          'leadingUnderscore': 'forbid',
          'prefix': ['I'],
        },
        {
          'selector': 'enum',
          'format': ['PascalCase'],
          'leadingUnderscore': 'forbid',
          'prefix': ['E'],
        },
        {
          'selector': 'enumMember',
          'format': ['UPPER_CASE'],
          'leadingUnderscore': 'forbid',
          'trailingUnderscore': 'forbid',
        },
        {
          'selector': 'memberLike',
          'modifiers': ['private'],
          'format': ['camelCase'],
          'leadingUnderscore': 'require',
        },
        {
          'selector': 'typeLike',
          'format': ['PascalCase'],
          'leadingUnderscore': 'forbid',
          'trailingUnderscore': 'forbid',
        },
        {
          'selector': 'default',
          'format': [],
          'leadingUnderscore': 'allow',
          'trailingUnderscore': 'forbid',
        },
      ],
    },
  },
);

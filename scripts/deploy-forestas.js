#!/usr/bin/env node
/**
 * Deploy web dedicato a Forestas (oc:9244): il bundle con la variante `.forestas` va in una
 * cartella sua, per lo stesso motivo di `deploy-camminiditalia.js`. `fileReplacements` agisce a
 * compile-time, quindi questa build non può essere servita dal deploy condiviso.
 *
 * Senza argomenti esclude ogni cartella `assets`, a qualunque profondità: è il deploy di
 * `npm run deploy` e della CI. Con `--full` (`npm run deploy-forestas-full`) pubblica tutto: si
 * lancia a mano quando cambia un asset, e prima di puntare un vhost su una cartella nuova.
 *
 * In CI (variabile SSHPASS impostata) l'autenticazione SSH è a password: `ssh` passa da
 * `sshpass -e`, mentre `rsync` rispetta da sé la variabile RSYNC_RSH del workflow.
 */
const {run} = require('./lib/run');

const REMOTE_HOST = 'server';
const REMOTE_PATH = '/var/www/html/forestas.webmapp.it/';
const FULL = process.argv.includes('--full');
const RSYNC_ARGS = FULL ? ['-av'] : ['-av', '--exclude', 'assets'];

// `ionic build` non passa da `npm run build`, quindi il gate su `prebuild` non scatterebbe e il
// controllo va chiamato a mano (oc:8613).
run('npm', ['run', 'check-themes']);

run('ionic', [
  'build',
  '--configuration=production,forestas',
  '--',
  '--output-path=www-forestas',
]);

if (process.env.SSHPASS) {
  run('sshpass', ['-e', 'ssh', REMOTE_HOST, `mkdir -p ${REMOTE_PATH}`]);
} else {
  run('ssh', [REMOTE_HOST, `mkdir -p ${REMOTE_PATH}`]);
}

console.log(
  FULL
    ? '[deploy-forestas] deploy completo, assets compresi'
    : '[deploy-forestas] deploy veloce, cartelle assets escluse',
);
run('rsync', [...RSYNC_ARGS, './www-forestas/*', `${REMOTE_HOST}:${REMOTE_PATH}`]);

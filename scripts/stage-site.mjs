// Build a separate Next.js source tree. Never copy .env, dependencies or build output.
import { cp, mkdir, access, readdir, readFile, rename, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [source, destination] = process.argv.slice(2);
if (!source || !destination) throw new Error('Usage: node scripts/stage-site.mjs EXISTING_SITE NEW_DIRECTORY');
const studio = fileURLToPath(new URL('../', import.meta.url));
const site = resolve(source);
const output = resolve(destination);
for (const route of ['api/contact/route', 'research/page', 'legal/page', 'legal/website-privacy/page', 'nsqr/page', 'vault/page']) {
  await access(join(site, 'app', route + '.js'));
}
await mkdir(output);
const copy = (from, to) => cp(from, to, {recursive: true, force: false, errorOnExist: true});
for (const name of ['app', 'content', 'public', 'package.json', 'package-lock.json', 'jsconfig.json', 'postcss.config.mjs', 'tailwind.config.js']) {
  await copy(join(site, name), join(output, name));
}
await copy(join(site, 'next.config.mjs'), join(output, 'base.config.mjs'));
for (const name of [
  'index.html', 'style.css', 'studio.js', 'binary-rain.js', 'media',
  'product-details.css', 'studies.js', 'aes', 'lipd-hub', 'nsqr', 'presence', 'vault'
]) {
  await copy(join(studio, name), join(output, 'public', name));
}
const colab = join(output, 'public', 'colab');
await mkdir(colab, {recursive: true});
for (const asset of await readdir(join(studio, 'colab'))) {
  await copy(join(studio, 'colab', asset), join(colab, asset));
}
// Use the studio's existing variable fonts so a remote font outage cannot block the build.
const layoutPath = join(output, 'app/layout.js');
const layout = await readFile(layoutPath, 'utf8');
const localLayout = layout
  .replace('import { Inter, JetBrains_Mono } from "next/font/google";', 'import localFont from "next/font/local";')
  .replace(/const inter = Inter\(\{[^}]+\}\);/, `const inter = localFont({
  src: "../public/colab/inter.woff2", weight: "400 700", display: "swap", variable: "--font-sans"
});`)
  .replace(/const mono = JetBrains_Mono\(\{[^}]+\}\);/, `const mono = localFont({
  src: "../public/colab/jetbrains-mono.woff2", weight: "400 500", display: "swap", variable: "--font-mono"
});`);
if (!localLayout.includes('import localFont') || !localLayout.includes('const inter = localFont(') ||
    !localLayout.includes('const mono = localFont(')) throw new Error('Review font declarations in app/layout.js');
await writeFile(layoutPath, localLayout);

// The original route logs submissions when unconfigured. Don't acknowledge
// delivery or log personal details in a deployment without a delivery channel.
const contact = join(output, 'app/api/contact');
await rename(join(contact, 'route.js'), join(contact, 'intake.js'));
await writeFile(join(contact, 'route.js'), `import { POST as receive } from './intake';

export const runtime = 'nodejs';
export async function POST(request) {
  const emailReady = process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL;
  if (!emailReady && !process.env.CONTACT_WEBHOOK_URL) {
    return Response.json({error: 'Contact delivery is unavailable.'}, {status: 503});
  }
  return receive(request);
}
`);

// Serve the studio at / and keep all other routes on the existing application.
// The studio embeds its own coLab page. Other pages keep the original frame policy.
await writeFile(join(output, 'next.config.mjs'), `import base from './base.config.mjs';
export default {
  ...base,
  async rewrites() {
    if (base.rewrites) throw new Error('Review existing rewrites before adding the studio.');
    return {
      beforeFiles: [{source: '/', destination: '/index.html'}],
      afterFiles: ['aes', 'lipd-hub', 'presence'].map(name => ({
        source: '/' + name, destination: '/' + name + '/index.html'
      })),
      fallback: []
    };
  },
  async headers() {
    return [
      ...await base.headers(),
      {source: '/colab/index.html', headers: [{key: 'X-Frame-Options', value: 'SAMEORIGIN'}]}
    ];
  }
};
`);

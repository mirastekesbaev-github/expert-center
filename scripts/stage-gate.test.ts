import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { addStageGate, configPhp, fontFaces, gateRules, hashPassword, sessionToken, stageAuth } from './stage-gate.ts'

const htaccess = readFileSync(join(import.meta.dirname, '../public/.htaccess'), 'utf8')
const template = readFileSync(join(import.meta.dirname, '../deploy/stage/login.php'), 'utf8')

function fakeDist() {
  const dist = mkdtempSync(join(tmpdir(), 'stage-gate-'))
  mkdirSync(join(dist, 'assets'))
  writeFileSync(join(dist, '.htaccess'), htaccess)
  for (const name of ['onest-cyrillic-wght-normal-AAA.woff2', 'onest-latin-wght-normal-BBB.woff2', 'index-C.js']) {
    writeFileSync(join(dist, 'assets', name), '')
  }
  return dist
}

describe('stage gate', () => {
  it('stores a PBKDF2 hash, never the password', () => {
    const auth = stageAuth('client', 'correct horse battery', '00112233445566778899aabbccddeeff')
    expect(auth.hash).toBe(hashPassword('correct horse battery', auth.salt))
    expect(auth.hash).not.toBe(hashPassword('wrong password!', auth.salt))
    expect(configPhp(auth)).not.toContain('correct horse battery')
    expect(configPhp(auth)).toMatch(/^<\?php\n/)
    expect(configPhp(auth)).toMatch(/'hash' => '[0-9a-f]{64}',/)
    expect(configPhp(auth)).toContain("'iterations' => 210000,")
  })

  it('keeps sessions across deploys and ends them when the password changes', () => {
    const first = stageAuth('client', 'correct horse battery')
    const again = stageAuth('client', 'correct horse battery')
    expect(again.salt).not.toBe(first.salt)
    expect(again.token).toBe(first.token)
    expect(sessionToken('client', 'a new password!!')).not.toBe(first.token)
  })

  it('refuses a weak password or an odd login', () => {
    expect(() => stageAuth('client', 'short')).toThrow(/STAGE_PASSWORD/)
    expect(() => stageAuth("cl'ient", 'correct horse battery')).toThrow(/STAGE_LOGIN/)
  })

  it('lets through only requests with the session cookie', () => {
    const rules = gateRules('abc123')
    expect(rules).toContain('RewriteCond %{HTTP_COOKIE} !(^|;\\s*)ec_stage=abc123(;|$)')
    expect(rules).toContain('RewriteRule ^(.*)$ /login.php?next=/$1 [R=302,L]')
    expect(rules).toContain('<Files "stage-auth.config.php">\n  Require all denied')
    // fails closed: no <IfModule mod_rewrite.c> around the gate
    expect(rules).not.toContain('mod_rewrite')
  })

  it('takes the Cyrillic and Latin font files of the build', () => {
    expect(fontFaces(['onest-latin-wght-normal-X.woff2', 'onest-cyrillic-wght-normal-Y.woff2', 'a.js'])).toBe(
      [
        "@font-face { font-family: 'Onest Variable'; font-weight: 100 900; font-display: swap; src: url('/assets/onest-cyrillic-wght-normal-Y.woff2') format('woff2'); }",
        "@font-face { font-family: 'Onest Variable'; font-weight: 100 900; font-display: swap; src: url('/assets/onest-latin-wght-normal-X.woff2') format('woff2'); }",
      ].join('\n    '),
    )
  })

  it('adds the login page, its settings and the rules to the build', () => {
    const dist = fakeDist()
    addStageGate(dist, 'client', 'correct horse battery', template)
    const rules = readFileSync(join(dist, '.htaccess'), 'utf8')
    const config = readFileSync(join(dist, 'stage-auth.config.php'), 'utf8')
    const login = readFileSync(join(dist, 'login.php'), 'utf8')
    const token = sessionToken('client', 'correct horse battery')
    expect(rules).not.toContain('@stage-gate@')
    expect(rules).toContain(`ec_stage=${token}(;|$)`)
    // the HTTPS redirect stays first
    expect(rules.indexOf('RewriteRule ^ https://')).toBeLessThan(rules.indexOf('/login.php?next='))
    expect(config).toContain(`'token' => '${token}'`)
    expect(login).toContain("url('/assets/onest-cyrillic-wght-normal-AAA.woff2')")
    expect(login).not.toContain('/*@fonts@*/')
  })

  it('production keeps only the marker comment', () => {
    expect(htaccess).toContain('# @stage-gate@')
    expect(htaccess).not.toContain('login.php')
  })
})

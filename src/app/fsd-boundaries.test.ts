import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { describe, expect, it } from 'vitest'

// Feature-Sliced Design rules, checked on every test run:
//  1. a layer imports only from layers below it;
//  2. another slice is reached only through its public index.ts (`@/layer/slice`);
//  3. slices of the same layer do not import each other.
const layers = ['shared', 'entities', 'features', 'widgets', 'pages', 'app'] as const
const src = join(import.meta.dirname, '..')

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? files(path) : /\.tsx?$/.test(name) ? [path] : []
  })
}

const sources = files(src).map((path) => {
  const [layer, slice] = relative(src, path).split(sep)
  const imports = [...readFileSync(path, 'utf8').matchAll(/from '(@\/[^']+)'/g)].map((m) => m[1])
  return { path: relative(src, path), layer, slice, imports }
})

describe('FSD boundaries', () => {
  it('finds every layer', () => {
    expect(new Set(sources.map((s) => s.layer))).toEqual(new Set(layers))
  })

  it.each(sources)('$path follows the import rules', ({ layer, slice, imports }) => {
    const rank = layers.indexOf(layer as (typeof layers)[number])
    const violations = imports.flatMap((spec) => {
      const [, targetLayer, targetSlice, ...rest] = spec.split('/')
      const targetRank = layers.indexOf(targetLayer as (typeof layers)[number])
      const problems: string[] = []
      if (targetRank < 0) problems.push('unknown layer')
      // Inside one layer only other shared segments may be imported by alias.
      else if (targetLayer === layer && (layer !== 'shared' || targetSlice === slice)) problems.push('same-layer import')
      else if (targetRank > rank) problems.push('imports an upper layer')
      if (rest.length) problems.push('deep import past the public API')
      return problems.map((problem) => `${spec}: ${problem}`)
    })
    expect(violations).toEqual([])
  })
})

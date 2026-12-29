import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const SLUGS = ['axe-em-ordem', 'orixalize-se', 'entretom', 'jfdev-video-studio'] as const
const LOCALES = ['pt-BR', 'en'] as const

describe('project case studies', () => {
  it('exist in both locales with decisions and an image slot', () => {
    for (const locale of LOCALES) {
      for (const slug of SLUGS) {
        const file = join(import.meta.dirname, '../../content', locale, 'projects', `${slug}.md`)
        expect(existsSync(file), file).toBe(true)
        const source = readFileSync(file, 'utf8')
        expect(source).toContain('decisions:')
        expect(source).toContain(`imageSlot: /images/projects/${slug}/cover.png`)
        expect(source).not.toMatch(/github\.com/i)
      }
    }
  })

  it('keeps JFDev Video Studio as a draft in both locales', () => {
    for (const locale of LOCALES) {
      const file = join(import.meta.dirname, '../../content', locale, 'projects', 'jfdev-video-studio.md')
      const source = readFileSync(file, 'utf8')
      expect(source).toContain('draft: true')
      expect(source).toContain('TODO: re-enable JFDev Video Studio when layout is ready')
    }
  })
})

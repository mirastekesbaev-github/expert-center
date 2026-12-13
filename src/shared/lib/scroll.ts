import type { SectionId } from '../config'
import { scrollToElement } from './smooth-scroll'

export function scrollToSection(id: SectionId) {
  const element = document.getElementById(id)
  if (element) scrollToElement(element)
}

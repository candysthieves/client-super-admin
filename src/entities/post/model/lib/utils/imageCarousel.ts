import type { ImageData } from '../../../model/types'

// широкоформатные изображения (например 16:9) вписываются в область целиком,
// остальные заполняют её с кадрированием
export const isWideImage = ({ width = 0, height = 0 }: ImageData) =>
  height > 0 && width / height > 1

export const getRatio = ({ width = 0, height = 0 }: ImageData) =>
  height > 0 && width > 0 ? width / height : null

export const KIT_SLIDE_CLASS = '_slide_1abcz_62'

export const slideImgSelector = (scopeClass: string, position: number) =>
  `.${scopeClass} .${KIT_SLIDE_CLASS}:nth-child(${position}) img`

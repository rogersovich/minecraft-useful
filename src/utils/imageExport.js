import { toPng } from 'html-to-image'

export async function exportToPng(element) {
  const dataUrl = await toPng(element, {
    backgroundColor: '#FAFAF7',
    pixelRatio: 2,
    style: {
      padding: '24px',
    },
  })

  const link = document.createElement('a')
  link.download = 'minecraft-mob-roll.png'
  link.href = dataUrl
  link.click()
}

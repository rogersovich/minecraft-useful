import { toPng } from 'html-to-image'

export async function exportToPng(element) {
  const isDark = document.documentElement.classList.contains('dark')
  const dataUrl = await toPng(element, {
    backgroundColor: isDark ? '#1a1a1a' : '#FAFAF7',
    pixelRatio: 2,
    style: {
      padding: '24px',
    },
  })

  const link = document.createElement('a')
  link.download = 'minecraft-mob-roll.png'
  link.href = dataUrl
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

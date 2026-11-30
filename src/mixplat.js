export const mixplatFormId = '423899fb-be37-43e0-991c-b6bf9abd5fae'
export const mixplatTargetId = '-25122'
export const mixplatSmsId = 'b54767fa-c4df-4731-ae16-c00df3eed9c4'
export const mixplatSubscribersId = 'cd50ca4e-176b-44ec-b40a-71ce1f8c9726'
export const mixplatStatId = '35ddcdea-f979-49e2-85c7-d5de2be58222'

const formScript = `https://widgets.donation.ru/forms/${mixplatFormId}/form.js`
const smsScript = `https://widgets.donation.ru/infoBlocks/${mixplatSmsId}/infoBlock.js`
const subscribersScript = `https://widgets.donation.ru/infoBlocks/${mixplatSubscribersId}/infoBlock.js`
const statScript = `https://widgets.donation.ru/targetStat/${mixplatStatId}/stat.js`
export const mixplatLoader = 'https://widgets.donation.ru/wloader/8aeb09e9-b165-40f9-b0cf-01c46a89e8a2/wloader.js'

function appendScript(src) {
  const script = document.createElement('script')
  script.src = src
  script.async = true
  script.onload = () => {
    document.querySelectorAll('meta[name="viewport"]').forEach((meta) => {
      if (meta.content.includes('user-scalable=no')) meta.remove()
    })
  }
  document.body.appendChild(script)
}

export function loadMixplatForm() {
  const node = document.getElementById(mixplatFormId)
  if (!node || node.dataset.initialized === 'true' || node.dataset.mixplatLoading === '1') return
  node.dataset.mixplatLoading = '1'
  appendScript(`${formScript}?mount=${Date.now()}`)
}

export function loadMixplatSms() {
  const node = document.getElementById(mixplatSmsId)
  if (!node || node.dataset.initialized === 'true' || node.dataset.mixplatLoading === '1') return
  node.dataset.mixplatLoading = '1'
  appendScript(`${smsScript}?mount=${Date.now()}`)
}

export function loadMixplatSubscribers() {
  const node = document.getElementById(mixplatSubscribersId)
  if (!node || node.dataset.initialized === 'true' || node.dataset.mixplatLoading === '1') return
  node.dataset.mixplatLoading = '1'
  appendScript(`${subscribersScript}?mount=${Date.now()}`)
}

export function loadMixplatStat() {
  const node = document.getElementById(mixplatStatId)
  if (!node || node.dataset.initialized === 'true' || node.dataset.mixplatLoading === '1') return
  node.dataset.mixplatLoading = '1'
  appendScript(`${statScript}?mount=${Date.now()}`)
}

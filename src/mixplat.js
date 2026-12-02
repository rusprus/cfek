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

const formTheme = `
div .d7f {
  --d7f-title-color: #1f45a8;
  --d7f-loader-color: #1f45a8;
  --d7f-btn-color: #fff;
  --d7f-btn-back-color: #1f45a8;
  --d7f-btn-back-color-dark: #12286b;
  --d7f-btn-back-color-light: rgba(31, 69, 168, 0.12);
  --d7f-field-repeat-switch-color: #1f45a8;
  --d7f-field-repeat-back-color: rgba(31, 69, 168, 0.12);
  --d7f-field-anonymous-switch-color: #1f45a8;
  --d7f-slider-color: #1f45a8;
  --d7f-slider-active-color: #2a5bd0;
  --d7f-badge-description-color: #5d6788;
  --d7f-badge-description-background: #f3ecdf;
  --a-src: #1f45a8;
  --df-win-display: Nunito, Arial, sans-serif;
  font-family: Nunito, Arial, sans-serif;
}
div .d7f .radio__label,
div .d7f input,
div .d7f button,
div .d7f .widget-help__submit {
  font-family: Nunito, Arial, sans-serif;
}
div .d7f .d7form {
  background: #fffaf3;
  box-shadow: 0 0 0 20px #fffaf3;
}
`

function paintShadow(node, css) {
  const root = node.shadowRoot
  if (!root || root.querySelector('style[data-cfek]')) return
  const style = document.createElement('style')
  style.dataset.cfek = '1'
  style.textContent = css
  root.appendChild(style)
}

function watchShadow(node, css) {
  const timer = setInterval(() => {
    if (!node.isConnected) {
      clearInterval(timer)
      return
    }
    paintShadow(node, css)
  }, 200)
  setTimeout(() => clearInterval(timer), 8000)
}

export function loadMixplatForm() {
  const node = document.getElementById(mixplatFormId)
  if (!node || node.dataset.initialized === 'true' || node.dataset.mixplatLoading === '1') return
  node.dataset.mixplatLoading = '1'
  watchShadow(node, formTheme)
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

const statTheme = `
.d7f {
  --d7f-btn-color: #fff;
  --d7f-btn-back-color: #1f45a8;
  --d7f-list-backgroundColor: #fffaf3;
  --d7f-list-borderColor: #eadfce;
  --d7f-list-color: #1b2a55;
  --d7f-line-header-color: #12286b;
}
.list-container {
  font-family: Nunito, Arial, sans-serif;
  border-radius: 28px;
  box-shadow: 0 24px 60px -28px rgba(18, 40, 107, 0.35);
}
.list-container .header {
  color: #12286b;
  font-weight: 800;
}
.list-container .boxes-container .box {
  border-radius: 18px;
  border-color: #eadfce;
  background: #fff;
}
.list-container .user_email,
.list-container .item_grant_date {
  color: #5d6788;
  font-weight: 600;
}
.list-container .right { color: #1f45a8; }
.list-container .btn-open-modal {
  border-radius: 999px;
  background: linear-gradient(135deg, #2a5bd0, #1f45a8);
  font-family: Nunito, Arial, sans-serif;
  font-weight: 800;
  letter-spacing: 0.04em;
}
.list-container .btn-transparent {
  border-radius: 16px;
  border-color: #eadfce;
  color: #1b2a55;
  font-family: Nunito, Arial, sans-serif;
}
`

export function loadMixplatStat() {
  const node = document.getElementById(mixplatStatId)
  if (!node || node.dataset.initialized === 'true' || node.dataset.mixplatLoading === '1') return
  node.dataset.mixplatLoading = '1'
  watchShadow(node, statTheme)
  document.querySelectorAll('script[src*="/targetStat/"]').forEach((script) => script.remove())
  appendScript(`${statScript}?mount=${Date.now()}`)
}

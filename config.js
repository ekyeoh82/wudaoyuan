// ====== 只需要改这里 ======
window.APP_CONFIG = {
  // 部署 Apps Script「网页应用」后得到的网址（以 /exec 结尾）。
  // 留空 = 演示模式（假资料，方便先看效果）。
  API_URL: 'https://script.google.com/macros/s/AKfycbxmPAkwWjeFM-4EKzyTX-BlqvqPKrf6WU9U0eycJLMOMH5sLIwwhE0_uanyyb7tIM3T/exec',

  APP_NAME: '修真悟道院',

  // 默认语言：'zh' 中文 / 'en' 英文（可在「我的 → 语言」切换）
  LANG: 'zh',

  // 手机推送通知（Firebase）。不填 = 只有 App 里的通知箱，不推送到手机。
  // 在 Firebase 控制台 → 项目设定 → 一般 → 你的应用（网页）复制过来；vapidKey 在「云端通讯 → 网页推送凭证」。
  FIREBASE: {
    apiKey: 'AIzaSyCLPaeAkA8kgVcqct8PGEvoCADF72Vsf4k',
    authDomain: 'xjwdy-15506.firebaseapp.com',
    projectId: 'xjwdy-15506',
    messagingSenderId: '988099659034',
    appId: '1:988099659034:web:b98bcecbfc54bbd9f298a3',
    vapidKey: 'BPOj5Y6EOYxNmevCyre43lAKMNH4hMl7lvdh2rAEoipseUqLinCCOcXgA7ZQcOw-BmDUpzkbKsO_8fWAW4o-MpM',
  },
};

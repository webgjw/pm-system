import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import {
  Tab,
  Tabs,
  Tabbar,
  TabbarItem
} from 'vant'
import 'vant/es/tab/style'
import 'vant/es/tabs/style'
import 'vant/es/tabbar/style'
import 'vant/es/tabbar-item/style'

const app = createApp(App)
app.use(router)
app.use(Tab)
app.use(Tabs)
app.use(Tabbar)
app.use(TabbarItem)

app.mount('#app')
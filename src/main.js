import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import Toaster from '@meforma/vue-toaster'
import Blank from './layout/wrapper/Blank/index.vue'
import Default from './layout/wrapper/Admin/index.vue'
const app = createApp(App)

app.use(router)
app.use(Toaster, {
  position: "top-left",
});
app.component("blank-layout", Blank);
app.component("default-layout", Default);
app.mount("#app")
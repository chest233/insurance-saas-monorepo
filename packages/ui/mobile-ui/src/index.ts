import { App } from 'vue';
import Button from './components/Button.vue';

const components = [Button];

export { Button };

export default {
  install(app: App) {
    components.forEach(component => {
      app.component(component.name || component.__name, component);
    });
  }
};
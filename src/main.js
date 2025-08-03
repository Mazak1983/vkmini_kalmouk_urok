import { createRoot } from 'react-dom/client';
import vkBridge from '@vkontakte/vk-bridge';//vkBridge
import { AppConfig } from './AppConfig.js';

vkBridge.send('VKWebAppInit');
vkBridge.send('VKWebAppShowBannerAd', {
  banner_location: 'bottom'
  })
 .then((data) => { 
    if (data.result) {
      // Баннерная реклама отобразилась
    }
  })
  .catch((error) => {
    // Ошибка
    console.log(error);
  });


createRoot(document.getElementById('root')).render(<AppConfig />);

if (import.meta.env.MODE === 'development') {
  import('./eruda.js');
}

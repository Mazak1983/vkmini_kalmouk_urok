import { useState, useEffect } from 'react';
import bridge from '@vkontakte/vk-bridge';
import { View, SplitLayout, PanelHeader, PanelHeaderClose, Button, SplitCol, ScreenSpinner, ModalRoot, ModalPage,  } from '@vkontakte/vkui';
import { useActiveVkuiLocation } from '@vkontakte/vk-mini-apps-router';
import { Snackbar} from '@vkontakte/vkui/dist/components/Snackbar/Snackbar';
import { Placeholder} from '@vkontakte/vkui/dist/components/Placeholder/Placeholder';
import { Avatar } from '@vkontakte/vkui/dist/components/Avatar/Avatar';
import words from './assets/words.json';

import { Intro, Home, Persik, Otvet, SelectModal} from './panels';
import { DEFAULT_VIEW_PANELS } from './routes';
import { Icon16PlayCircle} from '@vkontakte/icons/dist/';
import { Icon24Error} from '@vkontakte/icons/dist/';

const STORAGE_KEYS = {
  STATUS: 'status',       //переменные storage API куда мы будем складывать данные Key: Value
  STATE: 'state',       //состояние приложения
  WORDS:'words',
  GGG: 'ggg',
}

const WORDS = {};

for (let i = 1; i <= 5; i++) {
  WORDS[`WORDS${i}`] = `words${i}`; //WORDS1: 'wors1',
}

//ordinary-bulb1212.surge.sh

//console.log(WORDS);


export const App = () => {
  const [activePanel, setActivePanel] = useState('intro');
  //const { panel: activePanel = DEFAULT_VIEW_PANELS.HOME} = useActiveVkuiLocation();
  //const [fetchedUser, setUser] = useState();
  //const [popout, setPopout] = useState(<ScreenSpinner size="large" />);
  const [userHasSeenIntro, setUserHasSeenIntro] = useState(false);//новое состояние Смотрел ли экран и хук, который устанавливает
  const [snackbar, setSnackbar] = useState(false);// для вывода ошибки 
  const [placeholder, setPlaceholder] = useState(false);
  const [fetchedState, setFetchedState] = useState();//
  const [data, setData] = useState();
  const [vopr, setVopr] = useState();
  const [otvet, setOtvet] = useState();
  const [chislo, setChislo] = useState();
  const [chisloToday, setChisloToday] = useState();
  const [ii, setIi] = useState(1);
  //const [disabled, setDisabled] = useState(true);
 
 

  useEffect(() => {
    async function fetchData() {
      const storageData = await bridge.send('VKWebAppStorageGet',{
        keys: Object.values(WORDS)     //(STORAGE_KEYS)метод values обекта Object позволяет вернуть массив значений
      });                                           //вытащить status из STORAGE_KEEYS
      //console.log(storageData);
      const data = {};  //временная переменная в которую мы будем складывать эти данные
      //console.log(WORDS);
      storageData.keys.forEach( ({key, value}) => {   //проходимся по ключам
        try{
          data[key] = value ? JSON.parse(value) : {};  //пытаемся распарсить велью, но только если есть значение(если true=true,иначе false)
          switch(key){          //switch case это множественный выбор вариантов (много case подряд)
            case WORDS.WORDS5:  //идет сравнение с выражением после : если совпало то код после, (true)
              if (value) {        //(data[key].HasSeenIntro       если нет - то передается выражению по умолчанию defoult
                //console.log("есть"); 
                  setActivePanel('home');
                }else{
                  //viewIntro(); 
                console.log("нету");}
              break;
            case  STORAGE_KEYS.GGG:
                console.log(value);//setFetchedState(data[key]);     //
              break;                                  //если встречается break то выход из Switch
            default:
              break;  
          }
       
        } catch(error) {                    //событие на закрытие снекбара, те будем сетить нолл, чтобы снекбар исчез
              setSnackbar(<Snackbar
                layaot='vertical'
                onClose={() =>setSnackbar(null)} 
                before={<Avatar size={24}style={{backgroundColor: 'var(--dinamic-red)'}}  //компонент который будет выводиться в левой части снекбара(иконка)
                ><Icon24Error fil='#fff'width='14' height='14'/></Avatar>}    
                duration={900}
              >
                Проблема c получениv данных из Storage
              </Snackbar>)
            
        }
      
      })

    
    }
    
    fetchData();
    //setActivePanel('persik');
   
  }, []);

  const path = `/samples/${vopr}.mp3`;
  const audio = new Audio(path);

  const pat = `/samples/words.json`;
  //console.log(words.words1[0]);
  
  

  const viewIntro = async function (){//для загрузкив сторедж
    console.log('viewIntro');
    try {
      await bridge.send('VKWebAppStorageSet', {
        key:'ggg', //'status'   key:STORAGE_KEYS.STATUS,
        value:'fff' //value:JSON.stringify({hasSeenIntro:fals}) в строку значение, там было Parse - наоборот из строки в джсон (вроде)
       });
      //console.log("words");
      //console.log(words[words1]);
      //const i=1;
      for (let prop in words) {
        
        await bridge.send('VKWebAppStorageSet', {
          key:`${prop}`, //'status'   key:STORAGE_KEYS.STATUS,str(`${prop}`)  `${words[prop]}`
          value:JSON.stringify(words[prop])//JSON.stringify(words) в строку значение, там было Parse - наоборот из строки в джсон (вроде)
        });
        //console.log(prop); 
      }
     // console.log(words.length);
    } catch(error) {                    //событие на закрытие снекбара, те будем сетить нолл, чтобы снекбар исчез
        setSnackbar(<Snackbar
          layaot='vertical'
          onClose={() =>setSnackbar(null)} 
          before={<Avatar size={24}style={{backgroundColor: 'var(--dinamic-red)'}}  //компонент который будет выводиться в левой части снекбара(иконка)
          ><Icon24Error fil='#fff'width='14' height='14'/></Avatar>}    
          duration={900}
        >
          Проблема c отправкой данных Bз Storage
        </Snackbar>)
    
    }
  }  
  
  const NomerWord = async (index) =>{
    setIi(index);
  };

  const filtVhome = async (index) =>{
   
    const storageData = await bridge.send('VKWebAppStorageGet',{
        keys: Object.values(WORDS)     //метод values обекта Object позволяет вернуть массив значений
    });                                           //вытащить status из STORAGE_KEEYS
    const data = {}; 
    
    storageData.keys.forEach( ({key, value}) => {   //проходимся по ключам
      try{
        data[key] = value ? JSON.parse(value): {};      //data[key] = value ? JSON.parse(value): {}; пытаемся распарсить велью, но только если есть значение(если true=true,иначе false)
        

   
      } catch(error) {                    //событие на закрытие снекбара, те будем сетить нолл, чтобы снекбар исчез
             setSnackbar(<Snackbar
               layaot='vertical'
              onClose={() =>setSnackbar(null)} 
              before={<Avatar size={24}style={{backgroundColor: 'var(--dinamic-red)'}}  //компонент который будет выводиться в левой части снекбара(иконка)
              ><Icon24Error fil='#fff'width='14' height='14'/></Avatar>}    
               duration={900}
            >
              Проблема c получениv данных из Storage
            </Snackbar>)
              
       }
      
    }) 
    
    //console.log(storageData);
    //console.log(data);

    const sortedWords = data['words'+ index].sort((a, b) => {
      if (a.ne && b.ne) {
        return new Date(a.ne) - new Date(b.ne);
      } else if (a.ne) {
        return -1;
      } else if (b.ne) {
         return 1;
      } else {
        return 0;
      }
    });
    setChislo(sortedWords.length);
    //console.log(sortedWords);
    //console.log(chislo);

    const today = new Date();
    today.setHours(23, 59, 0, 0); // Установим время 23:59;
    const sortedWordsToday = sortedWords.filter(word => {
      if (word.ne) {
        return new Date(word.ne) <= today;
      } else {
        return false;
      }
    });
    setChisloToday(sortedWordsToday.length);
    //console.log(sortedWordsToday);
    setVopr(sortedWordsToday[0].wo);

    setOtvet(sortedWordsToday[0].tr);  
    //console.log(vopr);

    //return sortedWords;
    }
        

  const feData = async function (){
    const storageData = await bridge.send('VKWebAppStorageGet',{
      keys: Object.values(WORDS)     //метод values обекта Object позволяет вернуть массив значений
    });                                           //вытащить status из STORAGE_KEEYS
    const data = {}; 
    storageData.keys.forEach( ({key, value}) => {   //проходимся по ключам
      try{
        data[key] = value ? JSON.parse(value) : {};  //пытаемся распарсить велью, но только если есть значение(если true=true,иначе false)

      } catch(error) {                    //событие на закрытие снекбара, те будем сетить нолл, чтобы снекбар исчез
            setSnackbar(<Snackbar
              layaot='vertical'
              onClose={() =>setSnackbar(null)} 
              before={<Avatar size={24}style={{backgroundColor: 'var(--dinamic-red)'}}  //компонент который будет выводиться в левой части снекбара(иконка)
              ><Icon24Error fil='#fff'width='14' height='14'/></Avatar>}    
              duration={900}
            >
              Проблема c получениv данных из Storage
            </Snackbar>)
          
      }
    }) 
    //const b=data.words[0].status;
    //console.log(data.words[0].status);
    //setData(b);
    let currentDate = new Date();// Получаем текущую дату и время
    currentDate.setMinutes(currentDate.getMinutes() + 5);// Добавляем 5 минут
    data['words'+ ii][0].ne = currentDate.toISOString();// Присваиваем новую дату и время свойству nextShowDate для слова "apple" в массиве    
  
    const sortedWords = data['words'+ ii].sort((a, b) => {
      if (a.ne && b.ne) {
        return new Date(a.ne) - new Date(b.ne);
      } else if (a.ne) {
        return -1;
      } else if (b.ne) {
        return 1;
      } else {
        return 0;
      }
    });
    setChislo(sortedWords.length);

    //console.log(sortedWords);

    const today = new Date();
    today.setHours(23, 59, 0, 0); // Установим время в полночь

    const sortedWordsToday = sortedWords.filter(word => {
      if (word.ne) {
        return new Date(word.ne) <= today;
      } else {
        return false;
      }
    });
    setChisloToday(sortedWordsToday.length);
    setVopr(sortedWordsToday[0].wo);
    setOtvet(sortedWordsToday[0].tr);

    data['words'+ ii]=sortedWords;
    //console.log(data);
    //console.log(data['words'+ ii]);


    await bridge.send('VKWebAppStorageSet', {
      key:'words'+ ii, //'status'   key:STORAGE_KEYS.STATUS,
      value:JSON.stringify(data['words'+ ii])
      });

    let currDate = new Date();
    //console.log(currDate.toISOString());  
    //console.log(currentDate.toISOString());
    //console.log(sortedWordsToday);
    
  }  

  const feData10min = async function (){
    const storageData = await bridge.send('VKWebAppStorageGet',{
       keys: Object.values(WORDS)     //метод values обекта Object позволяет вернуть массив значений
    });                                           //вытащить status из STORAGE_KEEYS
    const data = {}; 
    storageData.keys.forEach( ({key, value}) => {   //проходимся по ключам
      try{
        data[key] = value ? JSON.parse(value) : {};  //пытаемся распарсить велью, но только если есть значение(если true=true,иначе false)
  
      } catch(error) {                    //событие на закрытие снекбара, те будем сетить нолл, чтобы снекбар исчез
            setSnackbar(<Snackbar
              layaot='vertical'
              onClose={() =>setSnackbar(null)} 
              before={<Avatar size={24}style={{backgroundColor: 'var(--dinamic-red)'}}  //компонент который будет выводиться в левой части снекбара(иконка)
              ><Icon24Error fil='#fff'width='14' height='14'/></Avatar>}    
               duration={900}
            >
              Проблема c получениv данных из Storage
            </Snackbar>)
            
      }
    }) 
    //const b=data.words[0].status;
    //console.log(data.words[0].status);
    //setData(b);
 
    let currentDate = new Date();// Получаем текущую дату и время
    currentDate.setMinutes(currentDate.getMinutes() + 10);// Добавляем 5 минут
    data['words'+ ii][0].ne = currentDate.toISOString();// Присваиваем новую дату и время свойству nextShowDate для слова "apple" в массиве

    const sortedWords = data['words'+ ii].sort((a, b) => {
      if (a.ne && b.ne) {
        return new Date(a.ne) - new Date(b.ne);
      } else if (a.ne) {
        return -1;
      } else if (b.ne) {
        return 1;
      } else {
        return 0;
      }
    });
    setChislo(sortedWords.length);

    const today = new Date();
    today.setHours(23, 59, 0, 0); // Установим время в полночь

    const sortedWordsToday = sortedWords.filter(word => {
      if (word.ne) {
        return new Date(word.ne) <= today;
      } else {
        return false;
      }
    });

    setChisloToday(sortedWordsToday.length);
    setVopr(sortedWordsToday[0].wo);
    setOtvet(sortedWordsToday[0].tr);

    data['words'+ ii]=sortedWords;

    //console.log(data['words'+ ii]);

    await bridge.send('VKWebAppStorageSet', {
      key:'words'+ ii, //'status'   key:STORAGE_KEYS.STATUS,
       value:JSON.stringify(data['words'+ ii])
       });
    let currDate = new Date();
    //console.log(currDate.toISOString());  
    //console.log(currentDate.toISOString());
    //console.log(sortedWordsToday);
    //console.log(sortedWords);  
  }
  
  const feDataDay = async function (){
    const storageData = await bridge.send('VKWebAppStorageGet',{
       keys: Object.values(WORDS)     //метод values обекта Object позволяет вернуть массив значений
    });                                           //вытащить status из STORAGE_KEEYS
    const data = {}; 
    storageData.keys.forEach( ({key, value}) => {   //проходимся по ключам
      try{
        data[key] = value ? JSON.parse(value) : {};  //пытаемся распарсить велью, но только если есть значение(если true=true,иначе false)
  
      } catch(error) {                    //событие на закрытие снекбара, те будем сетить нолл, чтобы снекбар исчез
            setSnackbar(<Snackbar
              layaot='vertical'
              onClose={() =>setSnackbar(null)} 
              before={<Avatar size={24}style={{backgroundColor: 'var(--dinamic-red)'}}  //компонент который будет выводиться в левой части снекбара(иконка)
              ><Icon24Error fil='#fff'width='14' height='14'/></Avatar>}    
               duration={900}
            >
              Проблема c получениv данных из Storage
            </Snackbar>)
            
      }
    }) 
    //const b=data.words[0].status;
    //console.log(data.words[0].status);
    //setData(b);
 
    let currentDate = new Date();// Получаем текущую дату и время
    currentDate.setDate(currentDate.getDate() + 1);
    currentDate.setHours(0, 0, 0, 0); // Установим время в полночь
    data['words'+ ii][0].ne = currentDate.toISOString(); //Присваиваем новую дату и время свойству nextShowDate для слова "apple" в массиве
    //console.log( data['words'+ ii][0]);


    const sortedWords = data['words'+ ii].sort((a, b) => {
      if (a.ne && b.ne) {
        return new Date(a.ne) - new Date(b.ne);
      } else if (a.ne) {
        return -1;
      } else if (b.ne) {
        return 1;
      } else {
        return 0;
      }
    });
    setChislo(sortedWords.length);


    const today = new Date();
    today.setHours(23, 59, 0, 0); // Установим время в полночь
    const sortedWordsToday = sortedWords.filter(word => {
      if (word.ne) {
        return new Date(word.ne) <= today;
      } else {
        return false;
      }
    });

    //console.log(sortedWordsToday);
    //console.log(sortedWords);
    setChisloToday(sortedWordsToday.length);
    try{
      setVopr(sortedWordsToday[0].wo);
      setOtvet(sortedWordsToday[0].tr);
    } catch(error) {
      
    }

    data['words'+ ii]=sortedWords;

    await bridge.send('VKWebAppStorageSet', {
      key:'words'+ ii, //'status'   key:STORAGE_KEYS.STATUS,
       value:JSON.stringify(data['words'+ ii])
       });
    let currDate = new Date();
    //console.log(currDate.toISOString());  
    //console.log(currentDate.toISOString());
  
  }

 
  
  

  return (
    <SplitLayout>
      <SplitCol>
        <View activePanel={activePanel}>
          <Intro id='intro' viewIntro={viewIntro} setActivePanel={setActivePanel}  chisloToday={chisloToday} ii={ii} NomerWord={NomerWord} data={data} feData={feData} filtVhome={filtVhome} placeholder={placeholder}/>
          <Home id='home' viewIntro={viewIntro} setActivePanel={setActivePanel}  chisloToday={chisloToday} ii={ii} NomerWord={NomerWord} data={data} feData={feData} filtVhome={filtVhome} placeholder={placeholder}/>
          <Persik id='persik' snackbarError={snackbar} setActivePanel={setActivePanel} ii={ii} chislo={chislo} chisloToday={chisloToday} data={data} vopr={vopr} feData={feData} feData10min={feData10min} fetchedState={fetchedState} viewIntro={viewIntro} userHasSeenIntro={userHasSeenIntro}/>
          <Otvet id='otvet' snackbarError={snackbar} setActivePanel={setActivePanel} ii={ii} chislo={chislo} chisloToday={chisloToday} data={data} otvet={otvet} vopr={vopr} feData={feData} feData10min={feData10min} feDataDay={feDataDay} viewIntro={viewIntro} userHasSeenIntro={userHasSeenIntro}/>
        </View>
      </SplitCol>
    </SplitLayout>
  );
}

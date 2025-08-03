import React, { useState, useEffect, useCallback } from 'react';
import { Panel, PanelHeader, Header, Button, Group, CellButton, View, ButtonGroup, Cell, Div, Avatar } from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import PropTypes from 'prop-types';
import { Icon16PlayCircle} from '@vkontakte/icons/dist/';
import { Icon16PauseCircle} from '@vkontakte/icons/dist/';
import bridge from '@vkontakte/vk-bridge';
//import VK from 'vk-iframe-api';

/* bridge.subscribe(eventHandler); 

// ... */

function eventHandler(e) {

  const { type, data } = e.detail;
  switch(type) {
    case 'VKWebAppViewHide':
      audio[1].pause();
      audio[2].pause();
      audio[3].pause();
      audio[4].pause();
      audio[5].pause();
      audio[6].pause(); // Останавливаем воспроизведение аудио 
      break;
    //case 'VKWebAppViewRestore': 
      //my_audio.play(); // Запускаем воспроизведение
      //break;
            
      // Обработчики других событий
      // ...

    }
}


export const Home = ({ id, setActivePanel, chisloToday, ii, NomerWord, setIi, placeholder, viewIntro, data, filtVhome}) => {
  const routeNavigator = useRouteNavigator();
  const [isPlaying, setIsPlaying] = useState(false);
  //const [disabled, setDisabled] = useState(false);
  //const playAudio = VKConnect.send("VKWebAppAudioPlay", { "url": "https://vk.com/audio-2001638101_46638101" });
  
  //const player = VK.VideoPlayer(iframe);
 // function audio_funkt() {
   


 const audio = {
  1: new Audio('/samples/Urok_1.mp3'),
  2: new Audio('/samples/Urok_2.mp3'),
  3: new Audio('/samples/Urok_3.mp3'),
  4: new Audio('/samples/Urok_4.mp3'),
  5: new Audio('/samples/Urok_5.mp3')
};
;

bridge.subscribe(eventHandler); 

// ...

function eventHandler(e) {

  const { type, data } = e.detail;
  switch(type) {
    case 'VKWebAppViewHide':
      Object.values(audio).forEach(a => a.pause());
      break;
    // case 'VKWebAppViewRestore': 
      //my_audio.play(); // Запускаем воспроизведение
      //break;
            
      // Обработчики других событий
      // ...

    }
}



const lessons = [
  {	id:	1,	label:	"Слова	к	1	уроку",	dis:	true},
  {	id:	2,	label:	"Слова	к	2	уроку",	dis:	true},
  {	id:	3,	label:	"Слова	к	3	уроку",	dis:	true},
  {	id:	4,	label:	"Слова	к	4	уроку",	dis:	true},
  {	id:	5,	label:	"Слова	к	5	уроку",	dis:	true}
   // Добавьте другие уроки, если необходимо
  ];


    
const renderedButtons = lessons.map((lesson) => (
  <ButtonGroup key={lesson.id} mode="horizontal" gap="m" stretched>
    <Button
      stretched
      size="s"
      mode="secondary"
      onClick={() => {
                NomerWord(lesson.id);
                filtVhome(lesson.id);
                setActivePanel("persik");
                //audio[lesson.id].pause();
                audio[1].pause();
                audio[2].pause();
                audio[3].pause();
                audio[4].pause();
                audio[5].pause();
      }}
    >
      {lesson.label}
    </Button>
                                                                      
    <Button       
                                      //{chisloToday === 0 && ii === lesson.id ? lesson.dis : false }
      size="s"
      disabled={chisloToday !== 0 || ii !== lesson.id}                              
      appearance="accent"
      mode="tertiary"
      before={<Icon16PlayCircle />}
      onClick={() => {
        if (audio[lesson.id].paused) {
          audio[lesson.id].play();
        } else {
          audio[lesson.id].pause();
        }
        
      }}
    >
    Урок {lesson.id}
    </Button>
  </ButtonGroup>
));
    
return (
  <Panel id={id}>
    <PanelHeader>Panel 1</PanelHeader>
      {placeholder}
      < Group header={<Header align="center" mode="secondary">Темы:</Header>}>
        <ButtonGroup stretched mode="vertical" gap="m" style={{ minWidth: 300 }}>
        {renderedButtons}
      </ButtonGroup>
    </Group>
  </Panel>
  );
};
    
     
 
   


export default Home;

//Home.propTypes = {
  //id: PropTypes.string.isRequired,};
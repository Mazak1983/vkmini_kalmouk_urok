import { Panel, PanelHeader, PanelHeaderBack, FixedLayout, Placeholder, Div, Button, ButtonGroup, Separator } from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import PropTypes from 'prop-types';
import PersikImage from '../assets/persik.png';
import { Icon20PlayCircle} from '@vkontakte/icons/dist/';
import { useState, useEffect } from 'react';

export const Intro = ({ id , NomerWord, filtVhome, setActivePanel, snackbarError, vopr, data, chislo, setChislo, chisloToday,  viewIntro, userHasSeenIntro, fetchedState, feData}) => {
 
  
 
  
                                         
  return (
    <Panel id={id}centered={true}>
      <Placeholder>
        <Div style={{fontSize: '22px',  color: 'rgb(23, 140, 207)'}}>
          Всем привет! "Это приложение для изучения калмыцкого языка. Нужно пройти все слова на сегодня, чтобы кнопка с аудио-уроком стала активной. Позже добавлю остальные уроки и титры к уроку. Делитесь приложением, вступайте в группу, тем самым вы мне очень поможете. Ждите, планируются и другие приложения. 
        </Div>
        <Div>
          <Button appearance="positive" size="s" onClick={() => {
            setActivePanel('home');//routeNavigator.replace('/otvet');
            viewIntro();
            }}>
            OK
          </Button>
        </Div>
      </Placeholder>   
    </Panel>
  );
};

export default Intro;

//Persik.propTypes = {
  //id: PropTypes.string.isRequired,
  //snackbarError: PropTypes.bool,
  //viewIntro: PropTypes.func,
  //userHasSeenIntro: PropTypes.bool,
  //fetchedState: PropTypes.object,
//};
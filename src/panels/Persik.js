import { Panel, PanelHeader, PanelHeaderBack, FixedLayout, Placeholder, Div, Button, ButtonGroup, Separator } from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import PropTypes from 'prop-types';
import PersikImage from '../assets/persik.png';
import { Icon20PlayCircle} from '@vkontakte/icons/dist/';
import { useState, useEffect } from 'react';
import bridge from '@vkontakte/vk-bridge';

export const Persik = ({ id , ii, NomerWord, filtVhome, setActivePanel, snackbarError, vopr, data, chislo, setChislo, chisloToday,  viewIntro, userHasSeenIntro, fetchedState, feData}) => {
  const routeNavigator = useRouteNavigator();
  const path = `/samples/${ii}/${vopr}.mp3`;
  const audio = new Audio(path);
 
  const Share = async function (){ 
    await bridge.send('VKWebAppShare', {
      link: 'https://vk.com/app51860664'
      })
      .then((data) => { 
        if (data.result) {
        // Запись размещена
        }
      })
      .catch((error) => {
        // Ошибка
        console.log(error);
      });
    }
                                            ////routeNavigator.replace('/')}>
  return (
    <Panel id={id}centered={true}>
      <PanelHeader>
        <Button level="3" component="a" onClick={() => setActivePanel('home')}> 
          Меню
        </Button>
      </PanelHeader>
      <div className='chislo'>
        <span style={{color: 'red'}}> Слов на сегодня : {chisloToday}</span>
        <br />
         Всего слов: {chislo}
      </div>
      <Placeholder>
        {snackbarError}
          <Button size="l" appearance="accent" mode="tertiary" before={<Icon20PlayCircle/>} onClick={() => {audio.play();
                                                                                                          }}>
            
          </Button>
        <Separator wide />
        <Div>
          <p style={{fontSize: '22px', color: 'rgb(23, 140, 207)'}}>{vopr}</p>
        </Div>
        <Div>
          <Button stretched mode="secondary" size="m" onClick={() => {
            setActivePanel('otvet');//routeNavigator.replace('/otvet');
              //feData();
            }}>
            Показать ответ
          </Button>
        </Div>
      </Placeholder>  
      <FixedLayout align='center' vertical="bottom" >
          <Div className="footer">
            <Button level="3" component="a" appearance='link' align='center' style={{fontSize: '10px'}} size="xs" onClick={() => Share()}>
              Поделиться
            </Button>
            <Button level="3" component="a" appearance='link' style={{fontSize: '10px'}} href="https://vk.com/public62966320" size="xs">
              Группа
            </Button>
            <Button level="3" component="a" appearance='link' style={{fontSize: '10px'}} size="xs" onClick={() => viewIntro()}>
              Reset 
            </Button>
          </Div>
        </FixedLayout>            
      
    </Panel>
  );
};

export default Persik;

//Persik.propTypes = {
  //id: PropTypes.string.isRequired,
  //snackbarError: PropTypes.bool,
  //viewIntro: PropTypes.func,
  //userHasSeenIntro: PropTypes.bool,
  //fetchedState: PropTypes.object,
//};
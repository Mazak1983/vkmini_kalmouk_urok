import { Panel, PanelHeader, ButtonGroup, FixedLayout, Placeholder, Div, Text, Button, Separator } from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import PropTypes from 'prop-types';
import PersikImage from '../assets/persik.png';
import './Otvet.css';
import '@vkontakte/vkui/dist/vkui.css';
import bridge from '@vkontakte/vk-bridge';

export const Otvet = ({ id, viewIntro, chislo, setActivePanel, snackbarError, chisloToday, vopr, otvet, feData, feData10min, feDataDay, data }) => {
  const routeNavigator = useRouteNavigator();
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
  
  //<img width={230} src={PersikImage} alt="Persik The Cat" /> //</PanelHeader>//routeNavigator.replace('/home')}>
  return (
    <Panel id={id} centered={true}>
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
             
        <Separator />
        <Div>
          <p style={{fontSize: '22px',  color: 'rgb(23, 140, 207)'}}>{otvet}</p>
        </Div>
        <ButtonGroup mode="horizontal" gap="s" stretched>
          <Div>
            <Button appearance="negative" size="s" onClick={() => {feData();
                                                                      setActivePanel('persik');}}>
              Сложно
            </Button>
            <Text style={{textAlign: 'center', fontSize: '10px'}}>5 мин</Text>
          </Div>
          <Div>
            <Button appearance="primary" size="s" style={{ background: '#FFDD00' }} onClick={() => {feData10min();
                                                                        setActivePanel('persik');}}>
              Средне
            </Button>
            <Text style={{textAlign: 'center', fontSize: '10px'}}>10 мин</Text>
          </Div>
          <Div>
            <Button stretched appearance="positive" size="s" onClick={() => {feDataDay();
                                                                      setActivePanel('persik');}}>
            Легко
            </Button>
            <Text style={{textAlign: 'center', fontSize: '10px'}}>На завтра</Text>
          </Div>
        </ButtonGroup>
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

Otvet.propTypes = {
  id: PropTypes.string.isRequired,
};

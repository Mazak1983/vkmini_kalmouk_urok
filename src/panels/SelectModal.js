import { useModalRootContext } from '@vkontakte/vkui';
import { useState, useEffect } from 'react';
import {Spinner} from '@vkontakte/vkui';

export const SelectModal = () => {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { updateModalHeight } = useModalRootContext();

  const fetchItems = () => {
    fetch('')
      .then((r) => r.json())
      .then((items) => {
        setItems(items);
        setIsLoading(false);
      });
  };

  useEffect(fetchItems, []);

  // После установки стейта и перерисовки компонента SelectModal сообщим ModalRoot об изменениях
  useEffect(updateModalHeight, [items.length]);

  return (
    <div className="SelectModal">
      {isLoading && <Spinner />}
      {!isLoading && (
        <Group>
          {items.map((item) => (
            <Cell key={item.id}>{item.title}</Cell>
          ))}
        </Group>
      )}
    </div>
  );
};
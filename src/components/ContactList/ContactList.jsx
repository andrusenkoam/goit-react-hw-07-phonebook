import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { MdDeleteForever } from 'react-icons/md';
import { selectVisibleContacts } from '../../redux/selectors';
import { deleteContact } from '../../redux/operations';
import { List, Item } from './ContactList.styled';

export const ContactList = () => {
  const contacts = useSelector(selectVisibleContacts);
  const dispatch = useDispatch();

  return (
    <List>
      {contacts.map(({ id, name, phone }) => (
        <Item key={id}>
          <p>
            {name}: {phone}
          </p>
          <button type="button" onClick={() => dispatch(deleteContact(id))}>
            <MdDeleteForever size={20} />
          </button>
        </Item>
      ))}
    </List>
  );
};

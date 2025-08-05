import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import { ContactForm } from 'components/ContactForm/ContactForm';
import { Filter } from 'components/Filter/Filter';
import { ContactList } from 'components/ContactList/ContactList';
import { ContactsError } from 'components/ContactsError/ContactsError';
import { Loader } from 'components/Loader/Loader';
import { fetchContacts } from '../../redux/operations';
import {
  selectContacts,
  selectIsLoading,
  selectError,
} from '../../redux/selectors';
import { Container, PhonebookTitle, ContactsTitle } from './App.styled';

export const App = () => {
  const contacts = useSelector(selectContacts);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <Container>
      {isLoading && <Loader />}
      {error && <ContactsError />}
      {!error && (
        <>
          <PhonebookTitle>Phonebook</PhonebookTitle>
          <ContactForm />
          {contacts.length !== 0 && (
            <>
              <ContactsTitle>Contacts</ContactsTitle>
              <Filter />
              <ContactList />
            </>
          )}
        </>
      )}
      <ToastContainer />
    </Container>
  );
};

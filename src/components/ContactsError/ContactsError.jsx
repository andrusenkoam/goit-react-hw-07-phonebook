import React from 'react';
import { useSelector } from 'react-redux';
import { selectError } from '../../redux/selectors';
import { Error } from './ContactsError.styled';

export const ContactsError = () => {
  const errorMessage = useSelector(selectError);

  return <Error>{errorMessage}</Error>;
};

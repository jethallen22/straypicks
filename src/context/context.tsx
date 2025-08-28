import {createContext, Dispatch, SetStateAction} from 'react';
import { IUser } from '../types/context/types';

const GlobalContext = createContext({
    user: {} as IUser,
    setUser: {} as Dispatch<SetStateAction<IUser>>,
})

export default GlobalContext;
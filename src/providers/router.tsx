import { createBrowserRouter } from 'react-router-dom';
import {AuthPage} from '../components/LoginPage/AuthPage';
import {MainPage} from '../components/MainPage/MainPage';

export const router = createBrowserRouter([
    { path: '/', element: <AuthPage /> },
    { path: '/main', element: <MainPage /> }
]);
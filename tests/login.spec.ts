import {test} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

test.describe('Login Tests', () => {
    let loginPage: LoginPage;   

    test.beforeEach(async ({page}) => { //antes de cada teste, inicializa a classe LoginPage e navega para a página de login
        loginPage = new LoginPage(page);
        await loginPage.gotoLogin();
    });

    test('Login com credenciais válidas', async () => { //teste para verificar se o login funciona com credenciais válidas
        await loginPage.login('standard_user', 'secret_sauce');
        await loginPage.verifyLoginSuccess();
    });

    test('Login com credenciais inválidas', async () => { //teste para verificar se o login funciona com credenciais inválidas
        await loginPage.login('locked_out_user', 'secret_sauce');
        await loginPage.verifyLoginUnsuccess();
    });
});
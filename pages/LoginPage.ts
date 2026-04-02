import {Page, Locator} from '@playwright/test';

export class LoginPage { //define a classe LoginPage com os locators para os campos de username, password e o botão de login
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) { //inicializa os locators para os campos de username, password e o botão de login
        this.page = page;
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }
    
    async gotoLogin() { //navega para a página de login
        await this.page.goto('https://www.saucedemo.com/'); 
    }

    async login(username: string, password: string) { //clique nos campos de username e password, preenche com os valores passados e clica no botão de login
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async verifyLoginSuccess() { //verifica se o login deu certo
        await this.page.waitForURL('https://www.saucedemo.com/inventory.html');
    }

    async verifyLoginUnsuccess() { //verifica se o login deu certo
        await this.page.waitForURL('https://www.saucedemo.com/'); //verifica se a URL permanece a mesma, indicando que o login falhou
    }
}
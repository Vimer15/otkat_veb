<template>
<body>
    <div class="topBorder">
        <p class="TextLogo"><span style="color: rgb(96, 154, 217);">X</span>WEAP</p>
        <a href="#"><p>Одежда</p></a>
        <a href="/template/obuv.html"><p>Обувь</p></a>
        <a href="#"><p>Аксессуары</p></a>
        <a href="#"><p>Бренды</p></a>
        <a href="#"><p>Расчет стоимости</p></a>
        <a href="#"><p>Информация</p></a>
    </div>
    <h4 class="textInfo">Главная  /  Личный кабинет</h4>
    <p class="title_text">АККАУНТ</p>
   <div class="account-container">
        <div class="authorization">
            <p>Войти</p>
            <input type="email" placeholder="Введите почту"><br>
            <input type="password" placeholder="Введите пароль">
            <button class="bt_a">Войти</button>
        </div>

        <div class="registration">
            <p>Регистрация</p>
            <input type="email" placeholder="Введите почту"><br>
            <input type="password" placeholder="Введите пароль">
            <input type="password" placeholder="Повторите пароль">
            <button class="bt_r">Зарегистрироваться</button>
        </div>
    </div>
    <div class="basement">
        <div class="Katalog">
            <a href="#"><p class="titleTextOtdel">Каталог</p></a>
            <a href="#"><p class="text">Одежда</p></a>
            <a href="#"><p class="text">Обувь</p></a>
            <a href="#"><p class="text">Акссуары</p></a>
            <a href="#"><p class="text">Расчет стоимости</p></a>
        </div>
        <div class="Katalog">
            <a href="#"><p class="titleTextOtdel">Информация</p></a>
            <a href="#"><p class="text">Блог</p></a>
            <a href="#"><p class="text">Контакты</p></a>
            <a href="#"><p class="text">Доставка</p></a>
            <a href="#"><p class="text">Оплата</p></a>
            <a href="#"><p class="text">FAQ</p></a>  
        </div>
        <div class="Katalog">
            <a href="#"><p class="titleTextOtdel">Контакты</p></a>
            <a href="#"><p class="text">indo@mail.ru</p></a>
            <a href="#"><p class="text">+7 (000)-000-00-00</p></a>
            <a href="#"><p class="text">Мессенджеры</p></a>
            <img src="../components/icons/images/imageTelegram.jpg">
            <img src="../components/icons/images/imageWatsap.jpg">
            <a href="#"><p class="text">Наши соц.сети</p></a> 
            <img src="../components/icons/images/Image_Vk.jpg"> 
        </div>
        <div class="Katalog">
            <a href="#"><p class="titleTextOtdel">Подписка на новости</p></a>
            <a href="#"><p class="text">Будьте в курсе скидок и новостей</p></a>
            <input class="inputEmail" type="email" placeholder="Ваш email">
            <p class="informationLink">Подписывая на рассылку вы соглашаетесь на обработку персональных данных</p>
            <a href="#"><p>ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ ПОЛЬЗОВАТЕЛЬСКОЕ СОГЛАШЕНИЕ</p></a>
            
        </div>
        
    </div>
</body>
</template>

<style>
.topBorder {
   width: 100%;
    height: 80px;
    background-color: black;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px; 
    color: white;
    box-sizing: border-box; 
}

.TextLogo {
    font-size: 24px;
    font-weight: bold;
    margin: 0;
    font-family: DAYTON;
}

.topBorder a {
    text-decoration: none;
    color: white;
    transition: color 0.3s ease;
}

.topBorder a:hover {
    color: rgb(96, 154, 217);
}

.topBorder a p {
    margin: 0;
    padding: 10px 10px;
}

*{
    margin: 0;
    padding: 0;
}
.textInfo{
    font-size: 20px;
    color: gray;
    padding-left: 40px;
}
.title_text{
    font-family: fantasy;
    padding-top: 20px;
    padding-left: 50px;
    font-size: 30px;
}

.basement{
    padding-top: 20px;
    padding-left: 30px;
    width: 100%;
    height: 250px;
    background-color: black;
    display: flex;
    margin-top: 50px;
}
.basement a{
    text-decoration: none;
    color: white;
    transition: color 0.3s ease;
}
.titleTextOtdel{
    color: white;
    font-size: 30px;
    padding-bottom: 20px;
}

.text{
    color: white;
    padding-bottom: 10px;
}
.Katalog{
    width: 100%;
}
.account-container {
    display: flex;
    justify-content: center;
    gap: 50px;
    margin: 50px 0;
    padding: 0 20px;
}

.authorization, .registration {
    border: 1px solid gray;
    width: 500px;
    height: 400px;
    padding: 20px;
}
.authorization p, .registration p {
    font-size: 30px;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    text-align: center;
    margin-bottom: 30px;
}

.authorization input, .registration input {
    width: 80%;
    padding: 12px;
    margin: 10px 0;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 16px;
}

/* Адаптивность для мобильных устройств */
@media (max-width: 1100px) {
    .account-container {
        flex-direction: column;
        align-items: center;
        gap: 30px;
    }
    
    .authorization, .registration {
        width: 90%;
        max-width: 500px;
    }
}
.bt_a{
    margin-top: 30px;
    font-size: 30px;
    height: 50px;
    width: 150px;
    color: white;
    background-color: black;
    border-radius: 10px;
}
.bt_r{
    margin-top: 30px;
    font-size: 30px;
    height: 50px;
    width: 300px;
    color: white;
    background-color: black;
    border-radius: 10px;
}
.inputEmail{
    font-size: 20px;
}
</style>
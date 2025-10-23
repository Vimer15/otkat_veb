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

    <main class="main-content">
        <div class="BlockTitle">
            <h1 class="NameProduct">Кроссовки Nike Court Zoom Cage 2</h1>
        </div>

        <div class="items">
            <div class="product-gallery">
                <div class="mainImage">
                    <img src="../components/icons/images/imageSalePart1.jpg" alt="Кроссовки Nike Court Zoom Cage 2">
                </div>

                <div class="image-separator"></div>

                <div class="secondImage">
                    <img class="secondImageSize" src="../components/icons/images/imageSalePart1.jpg" alt="Вид 1">
                    <img class="secondImageSize" src="../components/icons/images/Rectangle 86.png" alt="Вид 2">
                    <img class="secondImageSize" src="../components/icons/images/imageSalePart1.jpg" alt="Вид 3">
                </div>
            </div>
            
            <div class="product-info">
                <div class="BlocDiscribe">
                    <h2 class="displayDicraybe">Описание</h2>
                    <div class="flex_filldash">
                        <span class="label">Артикул</span>
                        <div class="dash"></div>
                        <span class="value">5555</span>
                    </div>
                    <div class="flex_filldash">
                        <span class="label">Категория</span>
                        <div class="dash"></div>
                        <span class="value">Обувь</span>
                    </div>
                    <div class="flex_filldash">
                        <span class="label">Бренд</span>
                        <div class="dash"></div>
                        <span class="value">Nike</span>
                    </div>
                    <div class="flex_filldash">
                        <span class="label">Модель</span>
                        <div class="dash"></div>
                        <span class="value">Nike Air Force</span>
                    </div>
                    <div class="flex_filldash">
                        <span class="label">Коллаборация</span>
                        <div class="dash"></div>
                        <span class="value">Nike X OFF-WHITE</span>
                    </div>
                </div>

                <div class="BlockPriceBT">
                    <p class="priceItems">4 699 Р</p>
                    <button class="BtBayItem">Купить товар ></button>
                </div>
            </div>
        </div>
    </main>

    <footer class="basement">
        <div class="footer-content">
            <div class="Katalog">
                <h3 class="titleTextOtdel">Каталог</h3>
                <a href="#"><p class="text">Одежда</p></a>
                <a href="#"><p class="text">Обувь</p></a>
                <a href="#"><p class="text">Аксессуары</p></a>
                <a href="#"><p class="text">Расчет стоимости</p></a>
            </div>
            <div class="Katalog">
                <h3 class="titleTextOtdel">Информация</h3>
                <a href="#"><p class="text">Блог</p></a>
                <a href="#"><p class="text">Контакты</p></a>
                <a href="#"><p class="text">Доставка</p></a>
                <a href="#"><p class="text">Оплата</p></a>
                <a href="#"><p class="text">FAQ</p></a>  
            </div>
            <div class="Katalog">
                <h3 class="titleTextOtdel">Контакты</h3>
                <a href="#"><p class="text">indo@mail.ru</p></a>
                <a href="#"><p class="text">+7 (000)-000-00-00</p></a>
                <a href="#"><p class="text">Мессенджеры</p></a>
                <div class="social-icons">
                    <img src="../components/icons/images/imageTelegram.jpg" alt="Telegram">
                    <img src="../components/icons/images/imageWatsap.jpg" alt="WhatsApp">
                </div>
                <a href="#"><p class="text">Наши соц.сети</p></a> 
                <div class="social-icons">
                    <img src="../components/icons/images/Image_Vk.jpg" alt="VK">
                </div>
            </div>
            <div class="Katalog">
                <h3 class="titleTextOtdel">Подписка на новости</h3>
                <a href="#"><p class="text">Будьте в курсе скидок и новостей</p></a>
                <input class="inputEmail" type="email" placeholder="Ваш email">
                <p class="informationLink">Подписывая на рассылку вы соглашаетесь на обработку персональных данных</p>
                <a href="#"><p>ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ ПОЛЬЗОВАТЕЛЬСКОЕ СОГЛАШЕНИЕ</p></a>
            </div>
        </div>
    </footer>
</body>
</template>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    line-height: 1.6;
}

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
.TextLogo {
    font-size: 24px;
    font-weight: bold;
    margin: 0;
    font-family: Arial, sans-serif;
}

.nav-menu {
    display: flex;
    gap: 20px;
}

.nav-menu a {
    text-decoration: none;
    color: white;
    transition: color 0.3s ease;
    font-size: 14px;
}

.nav-menu a:hover {
    color: rgb(96, 154, 217);
}

.menu-toggle {
    display: none;
    background: none;
    border: none;
    color: white;
    font-size: 24px;
    cursor: pointer;
}

/* Main Content */
.main-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

.BlockTitle {
    margin-bottom: 30px;
    text-align: center;
}

.NameProduct {
    font-size: clamp(24px, 5vw, 50px);
    font-family: Arial, sans-serif;
    font-weight: bold;
}

/* Product Layout */
.items {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    align-items: start;
}

.product-gallery {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.mainImage {
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
}

.mainImage img {
    width: 100%;
    height: auto;
    border-radius: 10px;
}

.image-separator {
    width: 100%;
    height: 1px;
    background: gray;
    margin: 20px 0;
}

.secondImage {
    display: flex;
    gap: 10px;
    justify-content: center;
    flex-wrap: wrap;
}

.secondImageSize {
    width: 23%;
    height: 100px;
    object-fit: cover;
    border-radius: 5px;
    cursor: pointer;
}

/* Product Info */
.product-info {
    display: flex;
    flex-direction: column;
    gap: 30px;
}

.BlocDiscribe {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.displayDicraybe {
    text-align: center;
    font-size: 24px;
    font-family: Arial, sans-serif;
    font-weight: bold;
    margin-bottom: 10px;
}

.flex_filldash {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.label, .value {
    font-size: 16px;
    white-space: nowrap;
}

.dash {
    flex: 1;
    height: 1px;
    background: gray;
    margin: 0 10px;
}

/* Price Block */
.BlockPriceBT {
    text-align: center;
}

.priceItems {
    font-size: clamp(30px, 4vw, 40px);
    font-family: Arial, sans-serif;
    color: gray;
    margin-bottom: 20px;
    font-weight: bold;
}

.BtBayItem {
    background-color: black;
    color: white;
    font-size: clamp(16px, 2vw, 20px);
    height: 60px;
    width: 100%;
    max-width: 270px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.BtBayItem:hover {
    background-color: #333;
}

/* Footer */
.basement {
    background-color: black;
    color: white;
    padding: 40px 20px;
    margin-top: 50px;
    height: 100%;
}

.footer-content {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 30px;
}

.Katalog {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.titleTextOtdel {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 10px;
}

.text {
    font-size: 14px;
    color: #ccc;
}

.basement a {
    text-decoration: none;
    color: #ccc;
    transition: color 0.3s ease;
}

.basement a:hover {
    color: white;
}

.social-icons {
    display: flex;
    gap: 10px;
}

.social-icons img {
    width: 24px;
    height: 24px;
    border-radius: 50%;
}

.inputEmail {
    width: 100%;
    padding: 10px;
    border: 1px solid #333;
    border-radius: 5px;
    background: #222;
    color: white;
    margin: 10px 0;
}

.informationLink {
    font-size: 12px;
    color: #888;
    margin: 10px 0;
}

/* Responsive Design */
@media (max-width: 768px) {
    .items {
        grid-template-columns: 1fr;
        gap: 30px;
    }
    
    .nav-menu {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: black;
        flex-direction: column;
        padding: 20px;
        gap: 15px;
    }
    
    .nav-menu.active {
        display: flex;
    }
    
    .menu-toggle {
        display: block;
    }
    
    .footer-content {
        grid-template-columns: 1fr 1fr;
    }
    
    .mainImage {
        max-width: 100%;
    }
    
    .secondImageSize {
        width: 100px;
        height: 80px;
    }
}

@media (max-width: 480px) {
    .topBorder {
        padding: 0 15px;
    }
    
    .TextLogo {
        font-size: 20px;
    }
    
    .footer-content {
        grid-template-columns: 1fr;
    }
    
    .flex_filldash {
        flex-wrap: wrap;
    }
    
    .dash {
        display: none;
    }
    
    .BlockPriceBT {
        position: sticky;
        bottom: 0;
        background: white;
        padding: 15px;
        margin: 0 -20px -20px;
        box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
    }
}
</style>
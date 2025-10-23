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
   <div class="container">
      
        
        <!-- Основной контент -->
        <div class="content">
            <div class="personal">
                <p>Фамилия Имя Отчество</p>
                <p>Номер телефона</p>
                <p>Почта</p>
            </div>
            
            <div class="oldPay">
                <h2>Текущие заказы</h2>
                <table>
                    <thead>
                        <tr>
                            <th>НОМЕР</th>
                            <th>ДАТА</th>
                            <th>СТАТУС</th>
                            <th>ИТОГ</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>#5653</td>
                            <td>27/06/2023</td>
                            <td>В обработке</td>
                            <td>4 699 ₽</td>
                        </tr>
                        <tr>
                            <td>#5653</td>
                            <td>27/06/2023</td>
                            <td>Отправлен</td>
                            <td>4 699 ₽</td>
                        </tr>
                        <tr>
                            <td>#5653</td>
                            <td>27/06/2023</td>
                            <td>В обработке</td>
                            <td>4 699 ₽</td>
                        </tr>
                        <tr>
                            <td>#5653</td>
                            <td>27/06/2023</td>
                            <td>Отправлен</td>
                            <td>4 699 ₽</td>
                        </tr>
                    </tbody>
                </table>
            </div>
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
.welcomeText{
    font-size: 50px;
    margin-left: 10%;
}
.leftMenu {
    width: 250px; 
    border: 1px solid #d3d3d3; 
    border-radius: 4px; 
    padding: 0; 
    margin: 0; 
    background-color: #fff; 
    box-sizing: border-box; 
}

.leftMenu p {
    margin: 0; 
    padding: 12px 15px; 
    border-bottom: 1px solid #f0f0f0; 
    cursor: pointer; 
    transition: background-color 0.2s; 
}

.leftMenu p:last-child {
    border-bottom: none; 
}

.leftMenu p:hover {
    background-color: #f8f8f8; 
}
.container {
    display: flex;
    max-width: 1200px;
    margin: 0 auto;
    gap: 30px;
}

/* Стили для левого меню */
.leftMenu {
    width: 250px;
    flex-shrink: 0;
    border: 1px solid #d3d3d3;
    border-radius: 5px;
    background-color: #fff;
}

.leftMenu p {
    margin: 0;
    padding: 12px 15px;
    border-bottom: 1px solid #f0f0f0;
    cursor: pointer;
    transition: background-color 0.2s;
}

.leftMenu p:last-child {
    border-bottom: none;
}

.leftMenu p:hover {
    background-color: #f8f8f8;
}

.content {
    flex-grow: 1;
}

.personal {
    background-color: #fff;
    border: 1px solid #d3d3d3;
    border-radius: 5px;
    padding: 20px;
    margin-bottom: 20px;
}

.personal p {
    font-weight: bold;
    font-size: 18px;
    text-align: center;
    margin-bottom: 15px;
    transform: translateX(-10px);
}

/* Стили для таблицы заказов */
.oldPay {
    background-color: #fff;
    border: 1px solid #d3d3d3;
    border-radius: 5px;
    padding: 20px;
    overflow-x: auto;
}

.oldPay h2 {
    margin-bottom: 15px;
    text-align: center;
    color: #333;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th, td {
    padding: 12px 15px;
    text-align: left;
    border-bottom: 1px solid #ddd;
}

th {
    background-color: #f8f8f8;
    font-weight: bold;
}

tr:last-child td {
    border-bottom: none;
}

tr:hover {
    background-color: #f9f9f9;
}

@media (max-width: 768px) {
    .container {
        flex-direction: column;
    }
    
    .leftMenu {
        width: 100%;
        margin-bottom: 20px;
    }
}
</style>
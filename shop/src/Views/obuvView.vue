<template>
    <body>
    <!-- Верхний бордер -->
    <header class="topBorder">
        <p class="TextLogo"><span style="color: rgb(96, 154, 217);">X</span>WEAP</p>
        <a href="#"><p>Одежда</p></a>
        <a href="/template/obuv.html"><p>Обувь</p></a>
        <a href="#"><p>Аксессуары</p></a>
        <a href="#"><p>Бренды</p></a>
        <a href="#"><p>Расчет стоимости</p></a>
        <a href="#"><p>Информация</p></a>
        <input class="searchItems" type="text" placeholder="Поиск по каталогу товаров">
        <button class="menu-toggle">☰</button>
    </header>

    <div class="container">
        <!-- Сайдбар с фильтрами -->
        <aside class="sidebar">
            <div class="category">
                <h3>Категории</h3>
                <a href="#" class="category-item">Кроссовки</a>
                <a href="#" class="category-item">Кеды</a>
                <a href="#" class="category-item">Лофферы</a>
                <a href="#" class="category-item">Сандали</a>
                <a href="#" class="category-item">Шлепки</a>
            </div>
           
            <div class="brends">
                <h3>Бренды</h3>
                <label class="checkbox-item">
                    <input type="checkbox"> Adidas
                </label>
                <label class="checkbox-item">
                    <input type="checkbox"> Ammity
                </label>
                <label class="checkbox-item">
                    <input type="checkbox"> AppleGate
                </label>
                <label class="checkbox-item">
                    <input type="checkbox"> Basic Fitness
                </label>
                <label class="checkbox-item">
                    <input type="checkbox"> BH Fitness
                </label>
                <label class="checkbox-item">
                    <input type="checkbox"> Body Craft
                </label>
                <label class="checkbox-item">
                    <input type="checkbox"> Bronze Gym
                </label>
            </div>

            <div class="filters-mobile">
                <button class="filter-toggle">Фильтры</button>
            </div>
        </aside>

        <!-- Основной контент -->
        <main class="main-content">
            <h1 class="nameObuv">ОБУВЬ</h1>
            
            <div class="products-grid">
                <div class="product-card">
                    <img class="product-image" src="../components/icons/images/thumb_1.jpg" alt="Обувь">
                    <div class="product-info">
                        <h3>Название обуви</h3>
                        <p class="price">4 699 Р</p>
                    </div>
                </div>
                <div class="product-card">
                    <img class="product-image" src="../components/icons/images/thumb.jpg" alt="Обувь">
                    <div class="product-info">
                        <h3>Название обуви</h3>
                        <p class="price">4 699 Р</p>
                    </div>
                </div>
                <div class="product-card">
                    <img class="product-image" src="../components/icons/images/thumb_3.jpg" alt="Обувь">
                    <div class="product-info">
                        <h3>Название обуви</h3>
                        <p class="price">4 699 Р</p>
                    </div>
                </div>
                <div class="product-card">
                    <img class="product-image" src="../components/icons/images/thumb_1.jpg" alt="Обувь">
                    <div class="product-info">
                        <h3>Название обуви</h3>
                        <p class="price">4 699 Р</p>
                    </div>
                </div>
                <div class="product-card">
                    <img class="product-image" src="../components/icons/images/thumb.jpg" alt="Обувь">
                    <div class="product-info">
                        <h3>Название обуви</h3>
                        <p class="price">4 699 Р</p>
                    </div>
                </div>
                <div class="product-card">
                    <img class="product-image" src="../components/icons/images/thumb_3.jpg" alt="Обувь">
                    <div class="product-info">
                        <h3>Название обуви</h3>
                        <p class="price">4 699 Р</p>
                    </div>
                </div>
                <div class="product-card">
                    <img class="product-image" src="../components/icons/images/thumb_1.jpg" alt="Обувь">
                    <div class="product-info">
                        <h3>Название обуви</h3>
                        <p class="price">4 699 Р</p>
                    </div>
                </div>
                <div class="product-card">
                    <img class="product-image" src="../components/icons/images/thumb.jpg" alt="Обувь">
                    <div class="product-info">
                        <h3>Название обуви</h3>
                        <p class="price">4 699 Р</p>
                    </div>
                </div>
                <div class="product-card">
                    <img class="product-image" src="../components/icons/images/thumb_3.jpg" alt="Обувь">
                    <div class="product-info">
                        <h3>Название обуви</h3>
                        <p class="price">4 699 Р</p>
                    </div>
                </div>
            </div>

            <div class="slider-section">
                <h2>Популярные товары</h2>
                <p style="text-align: center; padding: 20px;">Здесь будет слайдер</p>
            </div>
        </main>
    </div>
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
    background-color: #f5f5f5;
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
    font-family: Arial, sans-serif;
}

.searchItems {
    height: 40px;
    flex: 1;
    max-width: 600px;
    margin: 0 20px;
    padding: 0 15px;
    font-size: 16px;
    color: white;
    background-color: #333;
    border: 1px solid #555;
    border-radius: 20px;
    outline: none;
}

.searchItems::placeholder {
    color: #ccc;
}

.menu-toggle {
    display: none;
    background: none;
    border: none;
    color: white;
    font-size: 24px;
    cursor: pointer;
}

/* Main Layout */
.container {
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 30px;
    max-width: 1400px;
    margin: 0 auto;
    padding: 20px;
}

/* Sidebar */
.sidebar {
    position: sticky;
    top: 100px;
    height: fit-content;
}

.category, .brends {
    border: 1px solid #ddd;
    background: white;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    width: 100%;
}

.category h3, .brends h3 {
    font-size: 18px;
    margin-bottom: 15px;
    color: #333;
    border-bottom: 1px solid #eee;
    padding-bottom: 10px;
}

.category-item {
    display: block;
    padding: 8px 0;
    color: #333;
    text-decoration: none;
    transition: color 0.3s ease;
    font-size: 16px;
}

.category-item:hover {
    color: rgb(96, 154, 217);
}

.checkbox-item {
    display: flex;
    align-items: center;
    padding: 8px 0;
    cursor: pointer;
    font-size: 16px;
}

.checkbox-item input {
    margin-right: 10px;
    transform: scale(1.2);
}

.filters-mobile {
    display: none;
}

/* Main Content */
.main-content {
    padding: 20px 0;
    width: 100%;
}

.nameObuv {
    font-size: clamp(24px, 4vw, 32px);
    margin-bottom: 30px;
    text-align: center;
    color: #333;
}

/* Products Grid */
.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
}

.product-card {
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 15px rgba(0,0,0,0.15);
}

.product-image {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

.product-info {
    padding: 15px;
}

.product-info h3 {
    font-size: 16px;
    margin-bottom: 10px;
    color: #333;
}

.price {
    font-size: 18px;
    font-weight: bold;
    color: #666;
}

/* Slider Section */
.slider-section {
    background: white;
    border-radius: 8px;
    padding: 30px;
    margin-top: 40px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.slider-section h2 {
    text-align: center;
    margin-bottom: 20px;
    color: #333;
}

/* Responsive Design */
@media (max-width: 1024px) {
    .container {
        grid-template-columns: 250px 1fr;
        gap: 20px;
        padding: 15px;
    }
    
    .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    }
}

@media (max-width: 768px) {
    .container {
        grid-template-columns: 1fr;
    }
    
    .sidebar {
        position: fixed;
        top: 80px;
        left: -100%;
        width: 300px;
        height: calc(100vh - 80px);
        background: white;
        z-index: 999;
        transition: left 0.3s ease;
        padding: 20px;
        overflow-y: auto;
    }
    
    .sidebar.active {
        left: 0;
    }
    
    .filters-mobile {
        display: block;
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 998;
    }
    
    .filter-toggle {
        background: rgb(96, 154, 217);
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 25px;
        font-size: 16px;
        cursor: pointer;
        box-shadow: 0 2px 10px rgba(0,0,0,0.3);
    }
    
    .searchItems {
        margin: 0 10px;
        font-size: 14px;
    }
    
    .menu-toggle {
        display: block;
    }
    
    .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
        gap: 15px;
    }
    
    .product-image {
        height: 150px;
    }
}

@media (max-width: 480px) {
    .topBorder {
        padding: 0 15px;
        height: 70px;
    }
    
    .TextLogo {
        font-size: 20px;
    }
    
    .searchItems {
        font-size: 12px;
        height: 35px;
    }
    
    .container {
        padding: 10px;
    }
    
    .products-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
    }
    
    .product-info {
        padding: 10px;
    }
    
    .product-info h3 {
        font-size: 14px;
    }
    
    .price {
        font-size: 16px;
    }
    
    .sidebar {
        width: 100%;
    }
}

/* Overlay for mobile filters */
.sidebar.active::before {
    content: '';
    position: fixed;
    top: 80px;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.5);
    z-index: -1;
}
</style>
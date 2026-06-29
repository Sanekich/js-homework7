// Отримуємо всі елементи категорій
const categories = document.querySelectorAll('ul#categories > li.item');

// Виводимо кількість категорій
console.log(`Number of categories: ${categories.length}`);

// Для кожної категорії виводимо назву та кількість елементів
categories.forEach(category => {
  const title = category.querySelector('h2').textContent;
  const itemsCount = category.querySelectorAll('ul > li').length;
  
  console.log(`Category: ${title}`);
  console.log(`Elements: ${itemsCount}`);
});
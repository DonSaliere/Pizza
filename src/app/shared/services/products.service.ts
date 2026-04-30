import { Injectable } from '@angular/core';

import { Product } from '../models/product.model';

const PRODUCTS: Product[] = [
  {
    id: 1,
    title: 'Мясная Делюкс',
    description: 'Пепперони, лук, бекон, томатная паста, колбаски, перец, грибы, соус чили, ананасы',
    price: 780,
    image: 'assets/images/Product-1.png'
  },
  {
    id: 2,
    title: 'Морская Премиум',
    description: 'Перец, сыр, креветки, кальмары, мидии, лосось',
    price: 890,
    image: 'assets/images/Product-2.png'
  },
  {
    id: 3,
    title: 'Бекон и Сосиски',
    description: 'Бекон, сыр, сосиски, ананас, томатная паста',
    price: 740,
    image: 'assets/images/Product-3.png'
  },
  {
    id: 4,
    title: 'Куриная Делюкс',
    description: 'Курица, ананас, сыр Пепперони, соус для пиццы, томатная паста',
    price: 760,
    image: 'assets/images/Product-4.png'
  },
  {
    id: 5,
    title: 'Барбекю Премиум',
    description: 'Свинина BBQ, соус Барбекю, сыр, курица, соус для пиццы, соус чили',
    price: 820,
    image: 'assets/images/Product-5.png'
  },
  {
    id: 6,
    title: 'Пепперони Дабл',
    description: 'Пепперони, сыр, колбаса 2 видов: обжаренная и вареная',
    price: 790,
    image: 'assets/images/Product-6.png'
  },
  {
    id: 7,
    title: 'Куриное трио',
    description: 'Жареная курица, тушеная курица, куриные наггетсы, перец, сыр, грибы, соус для пиццы',
    price: 830,
    image: 'assets/images/Product-7.png'
  },
  {
    id: 8,
    title: 'Сырная',
    description: 'Сыр Джюгас, сыр с плесенью, сыр Моцарелла, сыр секретный',
    price: 690,
    image: 'assets/images/Product-8.png'
  }
];

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  getProducts(): Product[] {
    return [...PRODUCTS];
  }
}

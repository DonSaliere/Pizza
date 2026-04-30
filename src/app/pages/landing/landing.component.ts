import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

import { HeaderComponent } from '../../shared/components/header/header.component';
import { ImageViewerComponent } from '../../shared/components/image-viewer/image-viewer.component';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { OrderFormComponent } from '../../shared/components/order-form/order-form.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { OrderForm } from '../../shared/models/order-form.model';
import { Product } from '../../shared/models/product.model';
import { OrderService } from '../../shared/services/order.service';
import { ProductsService } from '../../shared/services/products.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ProductCardComponent,
    OrderFormComponent,
    ModalComponent,
    ImageViewerComponent,
    MatButtonModule
  ],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly orderService = inject(OrderService);

  products: Product[] = [];
  selectedProduct: Product | null = null;
  selectedImageUrl = '';
  selectedImageAlt = '';
  isImageViewerOpen = false;
  isOrderModalOpen = false;
  isThanksModalOpen = false;
  isSubmitting = false;
  orderFormResetToken = 0;
  readonly heroImageUrl = 'assets/images/pizza_big.png';

  ngOnInit(): void {
    this.products = this.productsService.getProducts();
  }

  openOrder(product: Product): void {
    this.selectedProduct = product;
    this.isOrderModalOpen = true;
  }

  openImageViewer(product: Product): void {
    this.selectedImageUrl = product.image;
    this.selectedImageAlt = product.title;
    this.isImageViewerOpen = true;
  }

  closeImageViewer(): void {
    this.isImageViewerOpen = false;
  }

  closeOrder(): void {
    this.isOrderModalOpen = false;
  }

  closeThanksModal(): void {
    this.isThanksModalOpen = false;
  }

  submitOrder(form: OrderForm): void {
    this.isSubmitting = true;

    this.orderService.submitOrder(form).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.closeOrder();
        this.selectedProduct = null;
        this.orderFormResetToken += 1;
        this.isThanksModalOpen = true;
      },
      error: () => {
        this.isSubmitting = false;
      }
    });
  }
}

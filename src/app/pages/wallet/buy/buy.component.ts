import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { WalletService } from '../../../services/wallet.service';

@Component({
  selector: 'app-buy',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './buy.component.html',
  styleUrl: './buy.component.css'
})
export class BuyComponent {
  walletService = inject(WalletService);

  buy() {
    this.walletService.buy(100); // Mock amount
    // Add navigation to dashboard or a success message
  }
}

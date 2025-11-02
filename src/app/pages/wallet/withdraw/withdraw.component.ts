import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { WalletService } from '../../../services/wallet.service';

@Component({
  selector: 'app-withdraw',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './withdraw.component.html',
  styleUrl: './withdraw.component.css'
})
export class WithdrawComponent {
  walletService = inject(WalletService);

  withdraw() {
    this.walletService.withdraw(100); // Mock amount
    // Add navigation to dashboard or a success message
  }
}

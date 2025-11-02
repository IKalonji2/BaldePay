import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { WalletService } from '../../../services/wallet.service';

@Component({
  selector: 'app-send',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './send.component.html',
  styleUrl: './send.component.css'
})
export class SendComponent {
  walletService = inject(WalletService);

  send() {
    this.walletService.send(50, 'mock-recipient'); // Mock amount and recipient
    // Add navigation to dashboard or a success message
  }
}

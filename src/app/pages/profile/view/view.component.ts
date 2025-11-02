import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserService } from '../../../services/user.service';
import { BottomNavComponent } from '../../../components/bottom-nav/bottom-nav.component';

@Component({
  selector: 'app-view',
  standalone: true,
  imports: [RouterModule, BottomNavComponent],
  templateUrl: './view.component.html',
  styleUrl: './view.component.css'
})
export class ViewComponent {
  userService = inject(UserService);
  user$ = this.userService.getUser();

  updateProfile() {
    // Mock update
  }
}

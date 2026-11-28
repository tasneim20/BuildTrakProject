import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthLayoutComponent {
  @Input({ required: true }) title = '';
  @Input({ required: true }) subtitle = '';

  @Input() brandImage = 'assets/images/buildtrack-mark.svg';
  @Input() heroImage = 'assets/images/login-cover.png';
}

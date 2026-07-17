import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  mostraMenu = new Subject<boolean>();

  constructor() { }

  login(usuario: string, senha: string): void {

    if (usuario === "aluno" && senha === "1234") {

      localStorage.setItem('token', 'qwer1234');
      this.mostraMenu.next(true);

    } else {

      this.mostraMenu.next(false);
      window.location.reload();

    }

  }

  setMostraMenu(valor: boolean): void {
    this.mostraMenu.next(valor);
  }

  getMostraMenu() {
    return this.mostraMenu.asObservable();
  }

}

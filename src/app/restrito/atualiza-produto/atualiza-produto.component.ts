import { Component, OnInit } from '@angular/core';
import { Produto } from 'src/app/models/produto.model'
import { ProdutoService } from 'src/app/produto.service';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-atualiza-produto',
  templateUrl: './atualiza-produto.component.html',
  styleUrls: ['./atualiza-produto.component.css']
})
export class AtualizaProdutoComponent implements OnInit {
  public produtoId: number = 0;
  public produto: Produto = new Produto(0, "", "", "", 0);

  constructor(private _produtoService: ProdutoService, private _activatedRoute: ActivatedRoute, private _router: Router) {
    this._activatedRoute.params.subscribe(params => this.produtoId = params['id']);
  }

  ngOnInit(): void {
    this.listarProduto();
  }
listarProduto(): void {
  this._produtoService.getProduto(this.produtoId)
    .subscribe((res: Produto[]) => {
      console.log("Resposta da API:", res);
      this.produto = res[0];
      console.log("Produto carregado:", this.produto);
    });
}

  atualizar(id: number): void {

    this._produtoService.atualizarProduto(id, this.produto)
      .subscribe(

        produto => {
          this.produto = new Produto(0, "", "", "", 0);
          this._router.navigate(['/restrito/lista']);
        },

        err => {
          console.log("Erro ao atualizar");
        }

      );

  }
}
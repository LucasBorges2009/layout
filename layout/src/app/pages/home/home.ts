import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  requisicao=[
    {
      tecnologia:'HTML',
      descricao:'Estrutura HTML (HyperText Markup Language) é a linguagem base da web. Ele serve para estruturar o conteúdo de uma página, ou seja, definir o que é título, parágrafo, imagem, botão, link, etc. página',
    },
    {
      tecnologia:'CSS',
      descricao:'CSS é a linguagem usada para estilizar uma página web. Ele define cores, tamanhos, espaçamentos, layouts e animações.',
    },
    {
      tecnologia:'JavaScript',
      descricao:'JavaScript é a linguagem que traz interatividade para o site. Ele permite que a página reaja às ações do usuário.',
    }
  ];
}

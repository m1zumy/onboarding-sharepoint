-- banco de dados para rodar o projeto


create table clientes (
  id int generated always as identity primary key,
  nome text not null unique
);

create table colaboradores (
  id int generated always as identity primary key,
  cliente_id int not null references clientes(id),
  nome text not null,
  cpf text not null,
  email text not null,
  cargo text not null,
  admissao date not null,
  departamento text not null,
  telefone text not null,
  unique (cliente_id, cpf)
);

insert into clientes (nome) values ('empresa-a'), ('empresa-b');
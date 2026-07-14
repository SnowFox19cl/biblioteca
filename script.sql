create database biblioteca;
use biblioteca;
create table libros(
    id int not null,
    nombre VARCHAR(50),
    autor VARCHAR(100),
    anioPublicacion VARCHAR(4)
);

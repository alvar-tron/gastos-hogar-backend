<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

## Description

Proyecto para gestionar gastos hogareños

## Project setup

1. Instalar deps
```bash
$ yarn install
```

2. Instalar nest global
```bash
$ npm i -g @nest/cli
```

3. Levantar BBDD
```bash
$ docker-compose up -d
```
4. Clobar .env.template y renombrar a .env

5. Llenar las variables de entorno en el .env

6. Correr en local
```
$ yarn run start:dev
```
7. Correr el seed 
```
http://localhost:3000/seed
```

## Compile and run the project

```bash
# development
$ yarn run start

# watch mode
$ yarn run start:dev

# production mode
$ yarn run start:prod
```

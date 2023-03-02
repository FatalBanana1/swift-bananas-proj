# Swift - by Wasiq Rashid

## **About**

Swift is a full-stack web application inspired by Asana, Streaks, Evernote, and Habitica. The build currently supports 6 features for user interactivity:

1. Workspaces: Full CRUD
2. Projects: Full CRUD
3. Tasks: Full CRUD
4. Subtasks: Full CRUD
5. Comments: Full CRUD
6. Searchbar

### Background:

This app allows users to create a swift workflow with the ability to create projects and tasks and to quickly connect with other members in their team.

Swift also allows users to assign tasks to others and themselves, enhancing productivity and providing a mechanism to track progress throughout the lifecycle of their project and future projects as well!

I hope you enjoy this as much as I do!

## ✨ **Features**:

### Splash Page

![img](https://media.discordapp.net/attachments/1076703507916275808/1080940962089553951/image.png?width=1714&height=880)

### Explore Workspaces

![img](https://media.discordapp.net/attachments/1076703507916275808/1080941475656912896/image.png?width=1748&height=881)

### Workspaces

![img](https://media.discordapp.net/attachments/1076703507916275808/1080941671900008558/image.png?width=1724&height=880)

### Projects

![img](https://media.discordapp.net/attachments/1076703507916275808/1080941728221102261/image.png?width=1715&height=880)

### Tasks

![img](https://media.discordapp.net/attachments/1076703507916275808/1080941802833576046/image.png?width=1741&height=881)

### Subtasks

![img](https://media.discordapp.net/attachments/1076703507916275808/1080941852364120164/image.png?width=1737&height=879)

### Searchbar

![img](https://media.discordapp.net/attachments/1076703507916275808/1080942388182269972/image.png?width=1944&height=583)

## 📁 Installation

1. Clone this repository (only this branch)

2. Install dependencies

    ```bash
    pipenv install -r requirements.txt
    ```

3. Create a **.env** file based on the example with proper settings for your
   development environment

4. Make sure the SQLite3 database connection URL is in the **.env** file

5. This starter organizes all tables inside the `flask_schema` schema, defined
   by the `SCHEMA` environment variable. Replace the value for
   `SCHEMA` with a unique name, **making sure you use the snake_case
   convention**.

6. Get into your pipenv, migrate your database, seed your database, and run your Flask app

    ```bash
    pipenv shell
    ```

    ```bash
    flask db upgrade
    ```

    ```bash
    flask seed all
    ```

    ```bash
    flask run
    ```

7. To run the React App in development, checkout the [README](./react-app/README.md) inside the `react-app` directory.

## **Tech Stack**

### Languages:

[![JavaScript][javascript-shield]][javascript-url]
[![Python][python-shield]][python-url]
[![HTML][html-shield]][html-url]
[![CSS][css-shield]][css-url]

### Backend Development:

[![Flask][flask-shield]][flask-url]

### Frontend Development:

[![react][react-shield]][react-url]
[![react-router][react-router-shield]][react-router-url]
[![redux][redux-shield]][redux-url]

### Other Tech:

1. Node.js
2. SQLAlchemy
3. PostgreSQL
4. Flask Alembic

## Database Schema Design

![swift-db-schema]

<!-- MARKDOWN LINKS & IMAGES -->

[swift-db-schema]: ./swift-schema-re.png
[javascript-shield]: https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E
[python-shield]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[html-shield]: https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white
[css-shield]: https://img.shields.io/badge/CSS-239120?&style=for-the-badge&logo=css3&logoColor=white
[flask-shield]: https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white
[sqlite-shield]: https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white
[postgresql-shield]: https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white
[react-shield]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[react-router-shield]: https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white
[redux-shield]: https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white
[linkedin-shield]: https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white
[javascript-url]: https://www.javascript.com/
[python-url]: https://www.python.org/
[html-url]: https://www.w3.org/html/
[css-url]: https://www.w3.org/Style/CSS/Overview.en.html
[flask-url]: https://flask.palletsprojects.com/en/2.2.x/
[sqlite-url]: https://www.sqlite.org/index.html
[postgresql-url]: https://www.postgresql.org/
[react-url]: https://reactjs.org/
[react-router-url]: https://reactrouter.com/en/main
[redux-url]: https://redux.js.org/
[linkedin-url]: https://www.linkedin.com/in/nguyenpeterviet/

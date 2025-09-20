# Booking System for vacation houses
Fully functional web application for booking vacation houses. It supports user registration, reservation, offering your vacation house, as well as uploading house pictures. Multiple user types are available: tourists, owners, as well as single admin. New tourists' and owners' accounts can be created. 

# How to run an application
* Start your MongoDB server
* Create new database named `mountainhouse`
* Create new collection named `users` and import data from `./data/users.json` if you want an initial set of users, otherwise import only first user (type `admin`)
* Create new collection named `houses` and import data from `./data/houses.json` if you want an initial set of houses
* Create new collection named `reservations` and import data from `./data/reservations.json` if you want an initial set of reservations
* Open two terminal windows from root project directory
* Position first terminal window in `backend` directory with `cd ./backend`
* Install necessary libraries with `npm install`
* Build backend server with `npm run build`
* Run backend server with `npm run start`
* Position second terminal window in `frontend` directory with `cd ./frontend`
* Run frontend server with `ng serve`
* Use the application via any browser on `localhost:4200`
* For admin login manually enter route `localhost:4200/login-admin`

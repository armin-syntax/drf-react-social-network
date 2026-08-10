# DRF React Social Network

A full-stack social network project built with **Django REST Framework** and **React**.

This project was created as a learning project while exploring different parts of modern web development, including REST APIs, authentication, relationships between users, media handling, React components, API integration, and more.

> **Note:** My main stack and area of interest is **Backend Development**, not Frontend Development.
> The frontend in this project was mainly built as part of the learning process through documentation, courses, tutorials, and experimentation. Because of that, some parts of the UI, component structure, or frontend implementation could definitely be improved. This is not intended to represent my level of frontend expertise.

---

## Features

### Authentication & Accounts

* User registration and authentication
* JWT authentication
* User profiles
* Edit profile
* Change profile picture
* Delete profile picture
* Account deletion
* Followers and following
* User search

### Posts

* Create posts
* Edit posts
* Delete posts
* Image and video posts
* Post descriptions
* Post detail pages
* Like and unlike posts
* Save and unsave posts
* Saved posts
* Post search
* Explore posts
* Comments

### Frontend

* React-based frontend
* Reusable components
* React Router
* API integration with Axios
* Loading skeletons
* Responsive layouts
* Form handling and validation
* Error handling
* Media previews
* Custom video controls
* Lucide icons

---

## Tech Stack

### Backend

* **Python**
* **Django**
* **Django REST Framework**
* **Django REST Framework Simple JWT**
* **SQLite**
* **Pillow**

### Frontend

* **React**
* **React Router**
* **Axios**
* **Bootstrap**
* **Lucide React**
* **React Loading Skeleton**
* **Vite**

---

## Project Structure

```text
drf-react-social-network/
│
├── backend/
│   ├── accounts/
│   ├── posts/
│   ├── ...
│   └── manage.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
├── screenshots/
│   ├── explore.png
│   ├── profile.png
│   ├── post-detail.png
│   └── ...
│
├── .gitignore
└── README.md
```

---

## Getting Started

### Backend

Go to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

Linux / macOS:

```bash
source venv/bin/activate
```

Windows:

```bash
venv\Scripts\activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py migrate
```

Create a superuser if needed:

```bash
python manage.py createsuperuser
```

Start the development server:

```bash
python manage.py runserver
```

The backend will be available at:

```text
http://127.0.0.1:8000/
```

---

### Frontend

Open another terminal and go to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173/
```

---

## Screenshots

Here are some screenshots from the project:

### User Register

![Saved Posts](screenshots/Screenshot_Register.png)

### User Login

![Saved Posts](screenshots/Screenshot_Login.png)

### Explore

![Explore](screenshots/Screenshot_Explore.png)

### Post Detail

![Post Detail](screenshots/Screenshot_Post_Detail.png)

### New Post

![Post Detail](screenshots/Screenshot_New_Post.png)

### Users

![Post Detail](screenshots/Screenshot_Users.png)

### Notifications

![Post Detail](screenshots/Screenshot_Notifications.png)

### Messages

![Post Detail](screenshots/Screenshot_Messages.png)

### User Direct

![Post Detail](screenshots/Screenshot_Messages_Direct.png)

### Profile

![Profile](screenshots/Screenshot_Profile.png)

### Edit Account

![Saved Posts](screenshots/Screenshot_Edit_Account.png)

### Delete Account

![Saved Posts](screenshots/Screenshot_Delete_Account.png)

### Settings

![Saved Posts](screenshots/Screenshot_Settings.png)


> Screenshots show the current state of the project and are mainly intended to demonstrate the UI and functionality.

---

## Project Status

This project is currently **on hold**.

During the development of this project, I spent quite some time working on the frontend and exploring areas outside of my main Backend path.

While the project helped me learn a lot about building a full-stack application, I decided to stop its development at this point and return my focus to Backend Development and the technologies that are more relevant to my main path.

### Not implemented yet

The following features were planned but are not currently implemented:

* Notifications
* Real-time messaging
* Direct messages

The initial templates/components for these sections exist in the project, but the actual backend functionality and real-time communication have not been implemented yet.

I may return to these features in the future.

---

## What I Learned

This project gave me the opportunity to work with and better understand:

* Building REST APIs with Django REST Framework
* JWT authentication
* Django serializers and views
* Permissions and object-level permissions
* Relationships between users
* File and media uploads
* API filtering and searching
* React state management
* React Router
* Reusable React components
* API communication with Axios
* Form handling
* Loading and error states
* Frontend/backend integration
* Building a complete full-stack application

The project was built through a combination of reading documentation, following courses and tutorials, watching educational content, and experimenting with the technologies myself.

---

## Contributing

Although this project is currently on hold, contributions and improvements are welcome.

If you are interested in continuing the development, improving the frontend, implementing Notifications or Messages, refactoring existing code, or adding new features, feel free to fork the repository and work on it.

Contributing to the development of this project would be an honor.

If you make an improvement, feel free to open a Pull Request. I'd be happy to see what you build on top of it.

---

## Future Improvements

Some possible improvements for the future include:

* Real-time notifications
* Real-time direct messaging
* Django Channels / WebSockets
* Better frontend architecture
* Improved UI/UX
* Pagination and infinite scrolling
* Better media handling
* More advanced search
* Celery-based background tasks
* Docker support
* Production deployment configuration
* Automated tests

---

## License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for more information.

---

## Author

**Armin Emami**

This project is part of my learning journey in Backend Development and full-stack web development.

If you found the project useful or interesting, feel free to ⭐ the repository.

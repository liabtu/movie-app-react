# 🎬 MovieGe - React Movie Platform

**MovieGe** არის თანამედროვე, დინამიკური ვებ-აპლიკაცია (Single Page Application - SPA), რომელიც მომხმარებელს საშუალებას აძლევს ეძებოს, გაფილტროს და დაათვალიეროს ინფორმაცია ფილმების შესახებ რეალურ დროში. პროექტი აგებულია React-ისა და Firebase-ის ბაზაზე, ხოლო მონაცემთა წყაროდ გამოყენებულია TMDB (The Movie Database) API. ვებ-აპლიკაციის ნახვა შესაძლებელია ამ ლინკზე: https://clever-valkyrie-39e702.netlify.app/ .

---

## 🚀 ძირითადი ფუნქციონალი (Features)

* **🎬 ფილმების კატალოგი:** პოპულარული და აქტუალური ფილმების დინამიკური ჩატვირთვა TMDB API-დან.
* **🔍 ძებნა & ფილტრაცია:** ფილმების ძიება დასახელების მიხედვით და ჟანრობრივი ფილტრაცია.
* **📄 დეტალური გვერდი (Details Page):** თითოეული ფილმის აღწერა, რეიტინგი, გამოშვების თარიღი და მულტიმედიური მასალა.
* **🔑 მომხმარებლის ავტორიზაცია (Firebase Auth):** რეგისტრაცია და ავტორიზაცია ელ-ფოსტით (Authentication).
* **❤️ რჩეულები (Favorites System):** ავტორიზებულ მომხმარებლებს შეუძლიათ სასურველი ფილმების რჩეულებში დამატება/წაშლა (Firebase Cloud Firestore).
* **🌐 მრავალენოვნება (Internationalization):** ქართული და ინგლისური ენების მხარდაჭერა (`translations.js`).
* **📱 ადაპტური დიზაინი (Responsive UI):** სრულად მორგებულია როგორც დესკტოპ, ისე მობილურ მოწყობილობებზე.

---

## 🛠️ ტექნოლოგიური სტეკი (Tech Stack)

* **Frontend Framework:** [React.js](https://react.dev/) (Hooks, Context API, React Router)
* **Backend as a Service (BaaS):** [Firebase Authentication](https://firebase.google.com/docs/auth) & [Cloud Firestore](https://firebase.google.com/docs/firestore)
* **Data Source:** [TMDB REST API](https://developer.themoviedb.org/)
* **Styling:** CSS3 / Custom Responsive Layouts
* **Asynchronous Requests:** Async/Await, Axios / Fetch API

---

## 📁 პროექტის სტრუქტურა (Project Structure)

```text
final_react_moviege/
├── public/                # სტატიკური ფაილები და HTML შაბლონი
├── src/
│   ├── components/        # განმეორებადი კომპონენტები (Navbar, MovieCard, GenreFilter, Pagination...)
│   ├── pages/             # აპლიკაციის გვერდები (Home, Details, Favorites...)
│   ├── api.js             # TMDB API-სთან კომუნიკაციის ლოგიკა
│   ├── firebase.js        # Firebase-ის კონფიგურაცია და ინიციალიზაცია
│   ├── AuthContext.js     # ავტორიზაციის გლობალური მდგომარეობის მართვა (Context API)
│   ├── translations.js    # ენების თარგმანის ფაილი (GE/EN)
│   ├── App.js             # როუტინგი და მთავარი კომპონენტი
│   └── index.js           # აპლიკაციის შესასვლელი წერტილი
├── .gitignore             # Git-ისთვის გამოსატოვებელი ფაილების სია
├── package.json           # პროექტის დამოკიდებულებები (Dependencies)
└── README.md              # პროექტის დოკუმენტაცია

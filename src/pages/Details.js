import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Modal from '../components/Modal'; 
import { useAuth } from '../AuthContext'; // შემოგვაქვს აუთენტენტიფიკაცია
import { db } from '../firebase'; // შემოგვაქვს ფაიერსტორი
import { doc, setDoc, deleteDoc, getDoc } from 'firebase/firestore'; 
import './Details.css';

const Details = ({ t, lang }) => {
  const { id } = useParams();
  const { currentUser } = useAuth(); // მიმდინარე მომხმარებელი
  const [movie, setMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false); 
  const [isFavorite, setIsFavorite] = useState(false); // ფავორიტის სტატუსი
  const API_KEY = 'bef98b8d9a1c948a665bfaaf8a447551';

  // 1. ფილმის დეტალების წამოღება API-დან
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const apiLang = lang === 'ka' ? 'ka-GE' : 'en-US';
        const res = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=${apiLang}`);
        
        if (lang === 'ka' && !res.data.overview) {
          const engRes = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`);
          setMovie(engRes.data);
        } else {
          setMovie(res.data);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchDetails();
  }, [id, lang]);

  // 2. Firestore ბაზაში ფავორიტის სტატუსის შემოწმება
  useEffect(() => {
    if (!currentUser) {
      setIsFavorite(false);
      return;
    }

    const checkFavoriteStatus = async () => {
      try {
        const docRef = doc(db, "users_favorites", `${currentUser.uid}_${id}`);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setIsFavorite(true);
        } else {
          setIsFavorite(false);
        }
      } catch (error) {
        console.error("Error checking favorite status:", error);
      }
    };

    checkFavoriteStatus();
  }, [id, currentUser]);

  // 3. ფავორიტებში დამატება/წაშლის გადამრთველი
  const toggleFavorite = async () => {
    if (!currentUser) {
      alert(lang === 'ka' ? "ფავორიტების გამოსაყენებლად გაიარეთ ავტორიზაცია!" : "Please login to use favorites!");
      return;
    }

    const docRef = doc(db, "users_favorites", `${currentUser.uid}_${id}`);

    try {
      if (isFavorite) {
        // თუ უკვე ფავორიტია -> ვშლით ბაზიდან
        await deleteDoc(docRef);
        setIsFavorite(false);
      } else {
        // თუ არ არის -> ვამატებთ ბაზაში სრულ მონაცემებს
        await setDoc(docRef, {
          userId: currentUser.uid,
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          backdrop_path: movie.backdrop_path,
          vote_average: movie.vote_average,
          release_date: movie.release_date,
          addedAt: new Date()
        });
        setIsFavorite(true);
        setIsModalOpen(true); // მოდალს ვხსნით მხოლოდ წარმატებით დამატებისას
      }
    } catch (error) {
      console.error("Error updating Firestore favorites:", error);
    }
  };

  if (!movie) return <div className="loading">Loading...</div>;

  return (
    <div className="details-container" style={{
      backgroundImage: `linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.85)), 
      url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
    }}>
      <div className="details-content">
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
        <div className="details-text">
          <h1>{movie.title}</h1>
          <p className="overview">{movie.overview}</p>
          <div className="meta-info">
            <p>📅 {t.release_date}: {movie.release_date}</p>
            <p>⭐ {t.rating}: {movie.vote_average ? movie.vote_average.toFixed(1) : '0'}</p>
          </div>
          
          {/* დინამიური ღილაკი სტატუსის მიხედვით */}
          <button onClick={toggleFavorite} className={`fav-btn ${isFavorite ? 'active-fav' : ''}`}>
            {isFavorite 
              ? (lang === 'ka' ? '❤️ ფავორიტებიდან წაშლა' : '❤️ Remove from Favs') 
              : `🖤 ${t.add_fav}`}
          </button>
        </div>
      </div>

      {/* წარმატებით დამატების მოდალი */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div style={{ padding: '20px' }}>
          <div style={{ fontSize: '50px', marginBottom: '10px' }}>✅</div>
          <h2>{lang === 'ka' ? 'წარმატება!' : 'Success!'}</h2>
          <p>
            {lang === 'ka' 
              ? `"${movie.title}" დაემატა ფავორიტებში.` 
              : `"${movie.title}" has been added to favorites.`}
          </p>
          <button 
            onClick={() => setIsModalOpen(false)} 
            className="details-btn" 
            style={{ marginTop: '20px', width: 'auto', padding: '10px 30px', cursor: 'pointer' }}
          >
            {lang === 'ka' ? 'კარგი' : 'OK'}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Details;
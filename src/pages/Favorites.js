import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import Modal from '../components/Modal'; 
import { useAuth } from '../AuthContext'; // შემოგვაქვს აუთენტენტიფიკაცია
import { db } from '../firebase'; // შემოგვაქვს ფაიერსტორი
import { collection, query, where, getDocs, doc, deleteDoc } from 'firebase/firestore'; 
import './Favorites.css';

const Favorites = ({ t, lang }) => {
  const { currentUser } = useAuth();
  const [favs, setFavs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false); 
  const [selectedMovieId, setSelectedMovieId] = useState(null); 

  // 1. ფავორიტების წამოღება Firestore ბაზიდან
  useEffect(() => {
    if (!currentUser) {
      setFavs([]);
      setLoading(false);
      return;
    }

    const fetchFirestoreFavorites = async () => {
      try {
        setLoading(true);
        // ვეძებთ დოკუმენტებს, სადაც userId ემთხვევა მიმდინარე მომხმარებელს
        const q = query(
          collection(db, "users_favorites"), 
          where("userId", "==", currentUser.uid)
        );
        
        const querySnapshot = await getDocs(q);
        const moviesList = [];
        
        querySnapshot.forEach((doc) => {
          moviesList.push(doc.data());
        });

        setFavs(moviesList);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching favorites from Firestore:", error);
        setLoading(false);
      }
    };

    fetchFirestoreFavorites();
  }, [currentUser]);

  // მოდალის გახსნის ფუნქცია
  const openDeleteModal = (id) => {
    setSelectedMovieId(id);
    setIsModalOpen(true);
  };

  // 2. წაშლის დადასტურება Firestore ბაზაში
  const confirmDelete = async () => {
    if (!currentUser || !selectedMovieId) return;

    // დოკუმენტის რეფერენსი ბაზაში (ზუსტად ის მისამართი, რითაც Details.js-ში შევინახეთ)
    const docRef = doc(db, "users_favorites", `${currentUser.uid}_${selectedMovieId}`);

    try {
      // ვშლით ბაზიდან
      await deleteDoc(docRef);
      
      // ვანახლებთ სთეითს ეკრანზეც, რომ მაშინვე გაქრეს წაშლილი ფილმი
      const updatedFavs = favs.filter(m => m.id !== selectedMovieId);
      setFavs(updatedFavs);
      
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error deleting document from Firestore:", error);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="favorites-container">
      <h2 className="section-title">{t.favorites}</h2>
      
      {favs.length === 0 ? (
        <p className="no-favs-msg">{t.no_favs}</p>
      ) : (
        <div className="movie-grid">
          {favs.map(movie => (
            <div key={movie.id} className="fav-card-wrapper">
              <MovieCard movie={movie} t={t} />
              <button 
                onClick={() => openDeleteModal(movie.id)} 
                className="remove-btn"
              >
                {lang === 'ka' ? 'წაშლა' : 'Remove'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* მოდალური ფანჯარა */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h3>{lang === 'ka' ? 'დადასტურება' : 'Confirmation'}</h3>
        <p>{lang === 'ka' ? 'ნამდვილად გსურთ წაშლა?' : 'Are you sure you want to delete?'}</p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
          <button onClick={confirmDelete} className="details-btn" style={{ cursor: 'pointer' }}>
            {lang === 'ka' ? 'დიახ' : 'Yes'}
          </button>
          <button onClick={() => setIsModalOpen(false)} className="lang-btn" style={{ cursor: 'pointer' }}>
            {lang === 'ka' ? 'არა' : 'No'}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Favorites;
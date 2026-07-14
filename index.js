// On attend que le document soit complètement chargé
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger-menu');
    const navMenu = document.querySelector('.nav-menu');
    const headerCta = document.querySelector('.header-cta');

    burger.addEventListener('click', () => {
        // Alterne la classe "active" sur le bouton burger et les menus
        burger.classList.toggle('active');
        navMenu.classList.toggle('active');
        headerCta.classList.toggle('active');
    });
});

// ==========================================================================
// FAQ ACCORDÉON INTERACTIF
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const currentItem = question.parentElement;
            
            // Est-ce que cet élément est déjà ouvert ?
            const isOpen = currentItem.classList.contains('active');
            
            // Optionnel : Ferme tous les autres accordéons ouverts avant d'ouvrir le nouveau
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Si l'élément cliqué n'était pas ouvert, on l'ouvre
            if (!isOpen) {
                currentItem.classList.add('active');
                const answer = currentItem.querySelector('.faq-answer');
                // On calcule dynamiquement la hauteur réelle du texte
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });
});

// ==========================================================================
// SYSTEME DE MODALE PRODUIT INTERACTIVE
// ==========================================================================

// Base de données locale de tes produits (évite de surcharger le HTML)
const productsData = {
    "1": {
        name: "Huile d'Éclat Absolu",
        category: "Sérum illuminateur à la Rose Sauvage",
        price: "42,00 €",
        img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80",
        description: "Véritable concentré de lumière, cette huile visage revitalise les peaux ternes et fatiguées. Grâce à sa richesse en acides gras essentiels, elle repulpe l'épiderme tout en déposant un fini satiné et non gras.",
        ingredients: "Huile de pépins de Rose musquée bio, Extrait de Carotte sauvage, Vitamine E naturelle, Coenzyme Q10.",
        usage: "Appliquez 3 à 4 gouttes matin et soir sur le visage et le cou préalablement nettoyés, en effectuant de légers massages circulaires."
    },
    "2": {
        name: "Baume Hydratation Intense",
        category: "Soin de nuit au Karité & Camomille",
        price: "38,00 €",
        img: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=500&q=80",
        description: "Une texture enveloppante et fondante conçue pour régénérer la barrière cutanée durant votre sommeil. Au réveil, la peau est apaisée, nourrie en profondeur et idéalement souple.",
        ingredients: "Beurre de Karité brut bio, Macérat de Camomille matricaire, Huile d'Amande douce pressée à froid.",
        usage: "Chauffez une noisette de baume au creux des mains puis massez délicatement sur l'ensemble du visage propre avant de dormir."
    },
    "3": {
        name: "Eau Botanique Purifiante",
        category: "Brume tonique à l'Hydrolat de Romarin",
        price: "29,00 €",
        img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=500&q=80",
        description: "Cette brume fraîche resserre les pores, équilibre la production de sébum et ravive l'éclat du teint. Elle parfait le nettoyage de la peau et la prépare idéalement à recevoir son soin.",
        ingredients: "Hydrolat pur de Romarin à verbénone bio, Gel d'Aloe vera frais, Extrait d'Écorce de Saule blanc.",
        usage: "Vaporisez généreusement sur le visage après le nettoyage, puis tamponnez l'excédent à l'aide d'un coton lavable avant d'appliquer votre huile."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('product-modal');
    const overlay = modal.querySelector('.modal-overlay');
    const closeBtn = modal.querySelector('.modal-close');
    const ctaBtn = modal.querySelector('.modal-cta');
    const cards = document.querySelectorAll('.produit-card');

    // Éléments cibles dans la modale
    const mImg = document.getElementById('modal-product-img');
    const mName = document.getElementById('modal-product-name');
    const mCat = document.getElementById('modal-product-category');
    const mPrice = document.getElementById('modal-product-price');
    const mDesc = document.getElementById('modal-product-description');
    const mIng = document.getElementById('modal-product-ingredients');
    const mUsage = document.getElementById('modal-product-usage');

    // Fonction d'ouverture
    function openModal(productId) {
        const data = productsData[productId];
        if (!data) return;

        // Injection des données correspondantes
        mImg.src = data.img;
        mImg.alt = data.name;
        mName.textContent = data.name;
        mCat.textContent = data.category;
        mPrice.textContent = data.price;
        mDesc.textContent = data.description;
        mIng.textContent = data.ingredients;
        mUsage.textContent = data.usage;

        // Affichage avec la classe CSS
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Bloque le défilement de la page en arrière-plan
    }

    // Fonction de fermeture
    function closeModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Réactive le défilement
    }

    // Ecouteur de clic sur les cartes produits
    cards.forEach(card => {
        const trigger = card.querySelector('.produit-hover-action');
        const id = card.getAttribute('data-id');
        
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(id);
        });
    });

    // Événements de fermeture
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
    
    // Fermeture automatique au clic sur le CTA pour renvoyer au formulaire
    ctaBtn.addEventListener('click', closeModal);

    // Fermeture avec la touche Échap (Super important pour l'accessibilité !)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
});
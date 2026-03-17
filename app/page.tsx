import { Phone, MapPin, Clock, Star, Utensils, Truck, Gift, Heart } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="hero h-screen flex items-center justify-center text-white">
        <div className="text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-primary">Ya-Hala</h1>
          <p className="text-2xl md:text-3xl mb-8">L'authentique saveur du Liban</p>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Bienvenue chez Ya-Hala, où chaque plat raconte une histoire. 
            Découvrez les saveurs millénaires de la cuisine libanaise au cœur de Cotonou.
          </p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            <span className="text-xl font-semibold">4.6/5 sur Google (251 avis)</span>
          </div>
          <a
            href="https://wa.me/22997244002"
            className="inline-block bg-primary text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 transition"
          >
            Commander sur WhatsApp
          </a>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-secondary">Notre Chef</h2>
          <blockquote className="text-xl italic mb-8 text-gray-700">
            "La cuisine libanaise est bien plus que de la nourriture. C'est une célébration 
            de la vie, du partage et de l'hospitalité. Chaque plat que nous préparons 
            chez Ya-Hala porte en lui des siècles de tradition et d'amour."
          </blockquote>
          <p className="text-gray-600 mb-8">
            Notre chef passionné apporte plus de 25 ans d'expertise dans la cuisine 
            libanaise authentique. Formé dans les meilleures cuisines de Beyrouth, 
            il perpétue les recettes familiales transmises de génération en génération.
          </p>
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">25+</p>
              <p className="text-gray-600">Années d'expérience</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">50+</p>
              <p className="text-gray-600">Recettes Authentiques</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">100%</p>
              <p className="text-gray-600">Fait Maison</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-secondary">Nos Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Utensils className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-4">Sur Place</h3>
              <p className="text-gray-600">Savourez vos plats dans notre restaurant au cadre chaleureux et authentique.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Truck className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-4">Livraison</h3>
              <p className="text-gray-600">Nous livrons vos commandes fraîches à domicile partout à Cotonou.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Gift className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-4">Événements</h3>
              <p className="text-gray-600">Service traiteur pour vos mariages, anniversaires et événements d'entreprise.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Contactez-nous</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <MapPin className="w-8 h-8 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Adresse</h3>
              <p>Avenue Steinmetz, rue 108<br />bâtiment 187, Cotonou, Benin</p>
            </div>
            <div>
              <Phone className="w-8 h-8 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Téléphone</h3>
              <p>+229 66 55 59 99</p>
              <p className="text-sm">WhatsApp: +229 97 24 40 02</p>
            </div>
            <div>
              <Clock className="w-8 h-8 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Horaires</h3>
              <p>Lun - Dim: 11h00 - 23h00</p>
              <p>Ouvert 7j/7</p>
            </div>
          </div>
          <a
            href="https://wa.me/22997244002"
            className="inline-block mt-8 bg-primary text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 transition"
          >
            Nous contacter sur WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-accent text-white text-center">
        <p>© 2024 Ya-Hala. Tous droits réservés.</p>
        <p className="mt-2">Ya-Hala signifie 'Bienvenue' - vous êtes notre invité d'honneur.</p>
      </footer>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/22997244002"
        className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition z-50"
      >
        <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </main>
  );
}

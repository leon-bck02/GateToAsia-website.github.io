import entrance from '../../pics/entrance.png';
import entranceEvening from '../../pics/entrance2.png';
import buffet from '../../pics/new-buffet.png';
import buffetSection from '../../pics/placeholder-buffet.jpg';
import warmBuffet from '../../pics/food.png';
import grillPlate from '../../pics/food2.png';
import logo from '../../pics/logo.png';
import owner from '../../pics/owner.jpg';
import plate from '../../pics/plate.png';

export const restaurant = {
  name: 'Gate to Asia',
  claim: 'Asiatische Erlebnisreise mit Buffet, mongolischem Grill und À-la-carte-Küche.',
  shortLocation: 'Urnenfeldstraße 4, 59077 Hamm',
  address: 'Urnenfeldstraße 4, 59077 Hamm',
  phone: '02389 - 4024691',
  email: '02beckerleon02@gmail.com',
  routeUrl: 'https://www.google.com/maps/search/?api=1&query=Gate%20to%20Asia',
  openingHours: [
    'Montag: Ruhetag (außer an Feiertagen',
    'Dienstag bis Samstag: 12:00 - 14:30 Uhr, 18:00 - 22:00 Uhr',
    'Sonn- und Feiertage: 12:00 - 22:00 Uhr',

  ],
};

export const images = {
  logo,
  hero: entrance,
  entrance,
  entranceEvening,
  buffet,
  buffetSection,
  warmBuffet,
  grillPlate,
  owner,
  plate,
};

export const galleryImages = [
  {
    src: buffet,
    alt: 'Großes Asia-Buffet mit warmen Speisen, Sushi und Dessertauswahl',
    title: 'Großes Buffet',
    featured: true,
  },
  {
    src: owner,
    alt: 'Gastgeberin von Gate to Asia im Außenbereich des Restaurants',
    title: 'Persönlich willkommen',
    featured: true,
  },
  {
    src: warmBuffet,
    alt: 'Warm angerichtetes Asia-Buffet mit verschiedenen Gerichten',
    title: 'Warme Spezialitäten',
  },
  {
    src: grillPlate,
    alt: 'Teller mit frischen Zutaten vor dem Buffet',
    title: 'Mongolischer Grill',
  },
  {
    src: plate,
    alt: 'Angerichteter Teller mit asiatischen Spezialitäten von Gate to Asia',
    title: 'Teller nach Wunsch',
  },
  {
    src: entranceEvening,
    alt: 'Beleuchteter Eingang des Restaurants Gate to Asia am Abend',
    title: 'Willkommen',
  },
  {
    src: entrance,
    alt: 'Außenbereich und Eingang des Restaurants Gate to Asia bei Tageslicht',
    title: 'Gemütlich ankommen',
  },
];

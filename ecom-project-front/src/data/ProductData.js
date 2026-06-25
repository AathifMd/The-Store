import laptopImg from './laptop.jpeg'
import mobileImg from './mobile.jpeg'
import hpImg from './hp.jpeg'
import swImg from './sw.jpeg'
import cameraImg from './camera.jpeg'
import consoleImg from './gaming_console.jpeg'
import blsImg from './bls.jpeg'
import monitorImg from './monitor.avif'
import keyboardImg from './keyboard.jpeg'

const products = [
  {
    _id: "1",
    name: "Laptop",
    price: 55000,
    image: laptopImg,
    description: "High performance laptop",
    longDescription: "Powerful laptop with latest-generation CPU, 16GB RAM, 512GB SSD, and a 14-inch IPS display — built for productivity and light gaming.",
    reviews: [
      { user: "Asha", rating: 5, comment: "Excellent performance and battery life." },
      { user: "Ravi", rating: 4, comment: "Great value; could use a brighter screen." }
    ]
  },
  {
    _id: "2",
    name: "Mobile",
    price: 25000,
    image: mobileImg,
    description: "Latest smartphone",
    longDescription: "Sleek smartphone with 6.5-inch OLED, fast charging, and a reliable camera system for everyday photography.",
    reviews: [
      { user: "Neha", rating: 5, comment: "Fantastic camera for the price." },
      { user: "Sam", rating: 4, comment: "Smooth UI and responsive display." }
    ]
  },
  {
    _id: "3",
    name: "Headphones",
    price: 3000,
    image: hpImg,
    description: "Noise cancelling headphones",
    longDescription: "Comfortable over-ear headphones with active noise cancellation and balanced audio suitable for music and calls.",
    reviews: [
      { user: "Priya", rating: 5, comment: "Very comfortable and clear sound." },
      { user: "Karan", rating: 4, comment: "ANC works well in noisy environments." }
    ]
  },
  {
    _id: "4",
    name: "Smartwatch",
    price: 8000,
    image: swImg,
    description: "Stay connected on the go",
    longDescription: "Lightweight smartwatch with activity tracking, heart-rate monitoring, and up to 5 days of battery life.",
    reviews: [
      { user: "Meera", rating: 4, comment: "Simple and reliable for fitness tracking." },
      { user: "Vik", rating: 3, comment: "Good battery but limited third-party apps." }
    ]
  },
  {
    _id: "5",
    name: "Camera",
    price: 45000,
    image: cameraImg,
    description: "Capture stunning photos",
    longDescription: "Advanced mirrorless camera with interchangeable lens support, 24MP sensor, and excellent low-light performance.",
    reviews: [
      { user: "Anil", rating: 5, comment: "Image quality is phenomenal." },
      { user: "Sana", rating: 5, comment: "Great for both photo and video." }
    ]
  },
  {
    _id: "6",
    name: "Gaming Console",
    price: 32000,
    image: consoleImg,
    description: "Next-gen gaming experience",
    longDescription: "Compact console with powerful GPU, fast load times, and a growing library of exclusive titles.",
    reviews: [
      { user: "Dev", rating: 5, comment: "Amazing graphics and controller feels great." },
      { user: "Isha", rating: 4, comment: "Great performance; storage expands easily." }
    ]
  },
  {
    _id: "7",
    name: "Bluetooth Speaker",
    price: 4500,
    image: blsImg,
    description: "Rich sound in a compact form",
    longDescription: "Portable Bluetooth speaker with deep bass, IPX5 splash resistance, and up to 12 hours of playback.",
    reviews: [
      { user: "Rhea", rating: 5, comment: "Portable and sounds great outdoors." },
      { user: "Amit", rating: 4, comment: "Solid battery life for long trips." }
    ]
  },
  {
    _id: "8",
    name: "Monitor",
    price: 16000,
    image: monitorImg,
    description: "Crisp display for work and play",
    longDescription: "27-inch monitor with crisp 1440p resolution, slim bezels and adjustable stand for ergonomic setups.",
    reviews: [
      { user: "Tina", rating: 5, comment: "Colors are accurate and text is sharp." },
      { user: "Rohit", rating: 4, comment: "Perfect for productivity and light gaming." }
    ]
  },
  {
    _id: "9",
    name: "Keyboard",
    price: 2500,
    image: keyboardImg,
    description: "Mechanical keyboard with RGB",
    longDescription: "Compact mechanical keyboard with tactile switches, customizable RGB lighting, and sturdy build quality.",
    reviews: [
      { user: "Laksh", rating: 5, comment: "Nice tactile feel and very responsive." },
      { user: "Zara", rating: 4, comment: "Great value for a mechanical keyboard." }
    ]
  }
];

export { products };
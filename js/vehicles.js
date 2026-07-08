const VEHICLES = [
  {
    id: 1,
    make: 'BMW',
    model: 'M4 Competition',
    year: 2024,
    price: 78995,
    mileage: 3200,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'Coupe',
    badge: 'Certified',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80'
    ],
    features: ['M Sport Exhaust', 'Carbon Fiber Roof', 'Harman Kardon Sound', 'Head-Up Display', 'Adaptive M Suspension', 'Wireless Charging', 'Heated Front Seats', 'Parking Assistant Plus'],
    description: 'Experience pure driving exhilaration with this meticulously maintained BMW M4 Competition. Finished in Brooklyn Grey Metallic with a premium Cognac leather interior, this certified pre-owned vehicle delivers track-ready performance with everyday luxury comfort.'
  },
  {
    id: 2,
    make: 'Mercedes-Benz',
    model: 'E 350 Sedan',
    year: 2023,
    price: 54900,
    mileage: 12400,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    badge: 'Low Mileage',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80'
    ],
    features: ['MBUX Infotainment', 'Burmester Sound System', 'Panoramic Sunroof', 'Active Brake Assist', 'Ambient Lighting', '360° Camera', 'Heated & Ventilated Seats', 'Apple CarPlay'],
    description: 'This elegant Mercedes-Benz E 350 combines sophisticated design with cutting-edge technology. Low mileage and a comprehensive service history make it an exceptional value in the luxury sedan segment.'
  },
  {
    id: 3,
    make: 'Audi',
    model: 'Q7 Premium Plus',
    year: 2024,
    price: 62995,
    mileage: 8900,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'SUV',
    badge: 'New Arrival',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80'
    ],
    features: ['Virtual Cockpit Plus', 'Quattro AWD', 'Third Row Seating', 'Bang & Olufsen Audio', 'Adaptive Air Suspension', 'Matrix LED Headlights', 'Power Tailgate', 'Lane Departure Warning'],
    description: 'The Audi Q7 Premium Plus offers spacious three-row seating without compromising on luxury. Perfect for families who refuse to sacrifice style, performance, or comfort.'
  },
  {
    id: 4,
    make: 'Toyota',
    model: 'Camry XSE',
    year: 2023,
    price: 32495,
    mileage: 18200,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    badge: 'Certified',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80'
    ],
    features: ['Sport-Tuned Suspension', 'JBL Premium Audio', 'Dual-Zone Climate', 'Toyota Safety Sense 2.5+', 'Wireless Apple CarPlay', 'Power Moonroof', 'LED Headlights', 'Smart Key System'],
    description: 'Sporty styling meets everyday reliability in this Toyota Camry XSE. Certified pre-owned with a clean history, it offers an engaging drive with the peace of mind Toyota is known for.'
  },
  {
    id: 5,
    make: 'Honda',
    model: 'Accord Touring',
    year: 2024,
    price: 38995,
    mileage: 5600,
    fuel: 'Hybrid',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    badge: 'Low Mileage',
    image: 'https://images.unsplash.com/photo-1590362892120-c689b5963564?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1590362892120-c689b5963564?w=1200&q=80',
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80'
    ],
    features: ['Honda Sensing Suite', 'Head-Up Display', 'Wireless Phone Charger', 'Heated & Ventilated Seats', 'Google Built-In', 'Adaptive Cruise Control', 'Bose Premium Audio', 'Wireless Apple CarPlay'],
    description: 'The Honda Accord Touring Hybrid delivers exceptional fuel efficiency without sacrificing premium features. With remarkably low mileage, this is an ideal choice for the discerning commuter.'
  },
  {
    id: 6,
    make: 'Ford',
    model: 'Mustang GT Premium',
    year: 2023,
    price: 44995,
    mileage: 9800,
    fuel: 'Gasoline',
    transmission: 'Manual',
    bodyType: 'Coupe',
    badge: 'Certified',
    image: 'https://images.unsplash.com/photo-1584345604796-0fce479a5991?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1584345604796-0fce479a5991?w=1200&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80'
    ],
    features: ['5.0L V8 Engine', 'MagneRide Suspension', 'B&O Sound System', 'Recaro Leather Seats', 'Track Apps', 'Launch Control', 'Selectable Drive Modes', 'Active Valve Performance Exhaust'],
    description: 'American muscle meets modern refinement in this Ford Mustang GT Premium. The 6-speed manual transmission and active exhaust deliver an authentic driving experience for enthusiasts.'
  },
  {
    id: 7,
    make: 'Volkswagen',
    model: 'Atlas Cross Sport SEL',
    year: 2023,
    price: 36995,
    mileage: 15600,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'SUV',
    badge: null,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=80',
      'https://images.unsplash.com/photo-1590362892120-c689b5963564?w=1200&q=80'
    ],
    features: ['4MOTION AWD', 'Digital Cockpit Pro', 'Fender Premium Audio', 'Panoramic Sunroof', 'Adaptive Cruise Control', 'Remote Start', 'Power Liftgate', 'Blind Spot Monitor'],
    description: 'The Volkswagen Atlas Cross Sport SEL combines German engineering with versatile SUV practicality. Its sleek coupe-like profile stands out while offering ample cargo space.'
  },
  {
    id: 8,
    make: 'Chevrolet',
    model: 'Corvette Stingray',
    year: 2024,
    price: 72995,
    mileage: 2100,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'Coupe',
    badge: 'New Arrival',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=80',
      'https://images.unsplash.com/photo-1584345604796-0fce479a5991?w=1200&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80'
    ],
    features: ['6.2L V8 Mid-Engine', 'Magnetic Ride Control', 'Performance Data Recorder', 'Head-Up Display', 'Bose Performance Series', 'Z51 Performance Package', 'GT2 Bucket Seats', 'Front Lift System'],
    description: 'The mid-engine Chevrolet Corvette Stingray redefines American sports car excellence. Nearly new with only 2,100 miles, this iconic vehicle is ready for its next adventure.'
  },
  {
    id: 9,
    make: 'BMW',
    model: 'X5 xDrive40i',
    year: 2023,
    price: 58995,
    mileage: 22100,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'SUV',
    badge: 'Certified',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80'
    ],
    features: ['xDrive AWD', 'Panoramic Sky Lounge', 'Gesture Control', 'Driving Assistant Pro', 'Harman Kardon Surround', 'Comfort Access', 'Ski Bag', 'Trailer Hitch'],
    description: 'The BMW X5 xDrive40i is the benchmark luxury SUV, blending commanding road presence with refined comfort. This certified example includes the premium package and full dealer service records.'
  },
  {
    id: 10,
    make: 'Mercedes-Benz',
    model: 'GLC 300 Coupe',
    year: 2024,
    price: 51995,
    mileage: 7400,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'SUV',
    badge: 'Low Mileage',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1200&q=80',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80'
    ],
    features: ['AMG Line Exterior', 'MBUX with Augmented Reality', 'Burmester 3D Sound', 'Multibeam LED', 'Air Body Control', 'Power Tailgate', 'Wireless Charging', 'PRE-SAFE System'],
    description: 'Sculpted elegance meets SUV versatility in the Mercedes-Benz GLC 300 Coupe. The AMG Line package adds aggressive styling to an already stunning vehicle.'
  },
  {
    id: 11,
    make: 'Audi',
    model: 'A6 Premium Plus',
    year: 2023,
    price: 47995,
    mileage: 16800,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    badge: null,
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1e7e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1e7e?w=1200&q=80',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80'
    ],
    features: ['Virtual Cockpit', 'MMI Navigation Plus', 'Bang & Olufsen 3D', 'Matrix LED Headlights', 'Quattro AWD', 'Adaptive Cruise Assist', 'Massage Seats', 'Wireless CarPlay'],
    description: 'The Audi A6 Premium Plus represents the perfect balance of executive comfort and dynamic performance. Impeccably maintained with a single owner and complete service documentation.'
  },
  {
    id: 12,
    make: 'Toyota',
    model: 'RAV4 Hybrid XSE',
    year: 2024,
    price: 35995,
    mileage: 4200,
    fuel: 'Hybrid',
    transmission: 'Automatic',
    bodyType: 'SUV',
    badge: 'New Arrival',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=80',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=80',
      'https://images.unsplash.com/photo-1590362892120-c689b5963564?w=1200&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80'
    ],
    features: ['Hybrid Powertrain', 'Sport-Tuned Suspension', 'JBL Audio', 'Toyota Safety Sense 2.5', 'Power Liftgate', 'Dual-Zone Climate', 'Wireless Charging', 'Bird\'s Eye View Camera'],
    description: 'Combining Toyota\'s legendary reliability with hybrid efficiency, the RAV4 Hybrid XSE is the smart choice for eco-conscious adventurers who want style and capability.'
  }
];

function formatPrice(price) {
  return '$' + price.toLocaleString('en-US');
}

function formatMileage(mileage) {
  return mileage.toLocaleString('en-US') + ' mi';
}

function getVehicleById(id) {
  return VEHICLES.find(v => v.id === parseInt(id, 10));
}

function getFeaturedVehicles() {
  return VEHICLES.slice(0, 6);
}

function getSimilarVehicles(vehicle, limit = 3) {
  return VEHICLES
    .filter(v => v.id !== vehicle.id && (v.make === vehicle.make || v.bodyType === vehicle.bodyType))
    .slice(0, limit);
}

function getBadgeClass(badge) {
  if (!badge) return '';
  if (badge === 'New Arrival') return 'new';
  if (badge === 'Low Mileage') return 'low-mileage';
  return '';
}

function renderVehicleCard(vehicle) {
  const badgeHtml = vehicle.badge
    ? `<span class="vehicle-badge ${getBadgeClass(vehicle.badge)}">${vehicle.badge}</span>`
    : '';

  return `
    <article class="vehicle-card fade-in">
      <div class="vehicle-card-image">
        <img src="${vehicle.image}" alt="${vehicle.year} ${vehicle.make} ${vehicle.model}" loading="lazy" width="800" height="500">
        ${badgeHtml}
      </div>
      <div class="vehicle-card-body">
        <h3 class="vehicle-card-title">${vehicle.make} ${vehicle.model}</h3>
        <p class="vehicle-card-year">${vehicle.year}</p>
        <div class="vehicle-card-specs">
          <span>${formatMileage(vehicle.mileage)}</span>
          <span>${vehicle.fuel}</span>
          <span>${vehicle.transmission}</span>
        </div>
        <p class="vehicle-card-price">${formatPrice(vehicle.price)}</p>
        <a href="vehicle-details.html?id=${vehicle.id}" class="btn btn-primary">View Details</a>
      </div>
    </article>
  `;
}

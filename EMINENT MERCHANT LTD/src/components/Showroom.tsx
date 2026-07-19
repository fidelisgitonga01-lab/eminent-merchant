import './Showroom.css'
import pradoImg from '../assets/prado.png'
import harrierImg from '../assets/harrier.png'
import xtrailImg from '../assets/xtrail.png'
import cx5Img from '../assets/cx5.png'
import vitzImg from '../assets/vitz.png'
import hiluxImg from '../assets/hilux.png'
import mercImg from '../assets/merc.png'
import foresterImg from '../assets/forester.png'

const carImages: Record<string, string> = {
  prado: pradoImg,
  harrier: harrierImg,
  xtrail: xtrailImg,
  cx5: cx5Img,
  vitz: vitzImg,
  hilux: hiluxImg,
  merc: mercImg,
  forester: foresterImg,
}

interface Car {
  id: number
  brand: string
  model: string
  year: number
  fuel: string
  transmission: string
  mileage: string
  priceKes: string
  description: string
  status: 'available' | 'sold' | 'pending'
  colorClass: string
}

const cars: Car[] = [
  {
    id: 1,
    brand: 'Toyota',
    model: 'Land Cruiser Prado TX',
    year: 2021,
    fuel: 'Diesel',
    transmission: 'Automatic',
    mileage: '45,000 km',
    priceKes: 'KSh 8,500,000',
    description: 'Top-of-the-line SUV with 7 seats, sunroof, leather interior, and off-road capability. Perfect for Kenyan terrain.',
    status: 'available',
    colorClass: 'prado'
  },
  {
    id: 2,
    brand: 'Toyota',
    model: 'Harrier Premium',
    year: 2020,
    fuel: 'Petrol',
    transmission: 'Automatic',
    mileage: '38,000 km',
    priceKes: 'KSh 4,200,000',
    description: 'Luxurious midsize SUV with panoramic roof, memory seats, 360° camera, and JBL sound system.',
    status: 'available',
    colorClass: 'harrier'
  },
  {
    id: 3,
    brand: 'Nissan',
    model: 'X-Trail Acenta',
    year: 2022,
    fuel: 'Diesel',
    transmission: 'Automatic',
    mileage: '22,000 km',
    priceKes: 'KSh 3,800,000',
    description: 'Modern family SUV with 7 seats, Apple CarPlay, lane assist, and excellent fuel economy.',
    status: 'available',
    colorClass: 'xtrail'
  },
  {
    id: 4,
    brand: 'Mazda',
    model: 'CX-5 GT',
    year: 2021,
    fuel: 'Petrol',
    transmission: 'Automatic',
    mileage: '30,000 km',
    priceKes: 'KSh 3,500,000',
    description: 'Sporty crossover with SKYACTIV technology, Bose sound, paddle shifters, and heads-up display.',
    status: 'pending',
    colorClass: 'cx5'
  },
  {
    id: 5,
    brand: 'Toyota',
    model: 'Vitz F',
    year: 2019,
    fuel: 'Petrol',
    transmission: 'Automatic',
    mileage: '55,000 km',
    priceKes: 'KSh 1,200,000',
    description: 'Reliable city car, perfect for first-time buyers. Low maintenance, great fuel economy, easy to park.',
    status: 'available',
    colorClass: 'vitz'
  },
  {
    id: 6,
    brand: 'Toyota',
    model: 'Hilux Double Cabin',
    year: 2020,
    fuel: 'Diesel',
    transmission: 'Manual',
    mileage: '60,000 km',
    priceKes: 'KSh 5,800,000',
    description: 'Kenya\'s favourite workhorse. Tough, reliable 4x4 pickup with great resale value and load capacity.',
    status: 'sold',
    colorClass: 'hilux'
  },
  {
    id: 7,
    brand: 'Mercedes-Benz',
    model: 'C200 AMG Line',
    year: 2021,
    fuel: 'Petrol',
    transmission: 'Automatic',
    mileage: '28,000 km',
    priceKes: 'KSh 6,900,000',
    description: 'Executive saloon with AMG styling, ambient lighting, 12.3" display, and premium Burmester audio.',
    status: 'available',
    colorClass: 'merc'
  },
  {
    id: 8,
    brand: 'Subaru',
    model: 'Forester XT',
    year: 2020,
    fuel: 'Petrol',
    transmission: 'Automatic',
    mileage: '40,000 km',
    priceKes: 'KSh 3,200,000',
    description: 'Symmetrical AWD SUV with turbocharged performance, EyeSight safety, and generous cargo space.',
    status: 'available',
    colorClass: 'forester'
  }
]

function Showroom() {
  return (
    <section id="showroom" className="section-padding">
      <div className="container">
        <div className="section-title">
          <h2>Current Stock</h2>
          <p>Hand-picked vehicles ready for immediate purchase</p>
        </div>
        <div className="showroom-grid">
          {cars.map((car) => (
            <div className={`showroom-card ${car.status === 'sold' ? 'sold' : ''}`} key={car.id}>
              <div className={`showroom-image ${car.colorClass}`}>
                <img src={carImages[car.colorClass]} alt={`${car.brand} ${car.model}`} loading="lazy" />
                <span className={`showroom-badge ${car.status}`}>
                  {car.status === 'available' ? 'Available' : car.status === 'pending' ? 'Pending' : 'Sold'}
                </span>
              </div>
              <div className="showroom-body">
                <div className="car-brand-model">
                  <span className="car-brand">{car.brand}</span>
                  <span className="car-year">{car.year}</span>
                </div>
                <h3>{car.model}</h3>
                <div className="car-specs">
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                    {car.fuel}
                  </span>
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M16 12H8" />
                    </svg>
                    {car.transmission}
                  </span>
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                    {car.mileage}
                  </span>
                </div>
                <p className="car-desc">{car.description}</p>
                <div className="car-footer">
                  <span className="car-price">{car.priceKes}</span>
                  {car.status === 'available' && (
                    <a href="https://wa.me/254723332197" target="_blank" rel="noopener noreferrer" className="car-inquire">
                      Inquire
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="showroom-cta">
          <a href="https://wa.me/254723332197" target="_blank" rel="noopener noreferrer" className="btn-hero-primary" style={{ display: 'inline-flex' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Enquire About A Car
          </a>
        </div>
      </div>
    </section>
  )
}
export default Showroom

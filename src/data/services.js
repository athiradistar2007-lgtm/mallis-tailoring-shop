import { FaTshirt, FaRulerCombined, FaCut, FaUserTie, FaTools, FaRuler } from 'react-icons/fa';
import { img } from './images';

export const services = [
  { id: 'shirt-stitching', title: 'Shirt Stitching', icon: FaTshirt, image: img('1602810318383-e386cc2a3ccf', 1000),
    short: 'Shirts cut to your measurements for daily, office and festive wear.',
    description: 'Choose your fabric, collar, cuff and pocket style and we stitch a shirt that sits properly on your shoulders and chest. Plain, checked, striped or printed fabrics are all welcome.',
    benefits: ['Collar, cuff and sleeve styles to choose from', 'Comfortable fit for full-day wear', 'Neat seams and clean finishing', 'Bring your own fabric or choose with us'] },
  { id: 'pant-stitching', title: 'Pant Stitching', icon: FaRulerCombined, image: img('1473966968600-fa801b869a1a', 1000),
    short: 'Trousers with the right waist, rise and length for you.',
    description: 'From everyday trousers to formal pants, each pair is measured for waist, hip, thigh and length. Pick a slim, regular or relaxed fit and the pleat and pocket details you prefer.',
    benefits: ['Slim, regular and relaxed fits', 'Proper waist and length balance', 'Strong stitching on stress points', 'Pleated or flat-front options'] },
  { id: 'custom-tailoring', title: 'Custom Tailoring', icon: FaCut, image: img('1594938298603-c8148c4dae35', 1000),
    short: 'Made-to-measure garments designed around your ideas.',
    description: 'Have a design in mind or a photo to follow? We work from your reference and your measurements to create garments that are truly yours, for any occasion.',
    benefits: ['Stitched from your reference photo or idea', 'Personal measurements recorded for you', 'Choice of lining, buttons and finishing', 'Suitable for boys and men'] },
  { id: 'formal-wear', title: 'Formal Wear Stitching', icon: FaUserTie, image: img('1617137968427-85924c800a22', 1000),
    short: 'Sharp formal shirts, trousers and occasion wear.',
    description: 'For office, interviews, weddings and functions, we focus on crisp structure and a clean silhouette. Careful pressing and finishing give formal wear a polished look.',
    benefits: ['Structured, crisp finish', 'Ideal for office and functions', 'Detailed final fitting', 'Timely delivery planned with you'] },
  { id: 'alterations', title: 'Clothing Alterations', icon: FaTools, image: img('1558171813-4c088753af8f', 1000),
    short: 'Resizing and repairs that bring clothes back to life.',
    description: 'Clothes that no longer fit well can often be saved. We adjust length, waist, sleeves and sides, and repair seams so your favourite garments feel right again.',
    benefits: ['Length, waist and sleeve adjustments', 'Seam and zip repairs', 'Quick turnaround on small jobs', 'Saves you buying new'] },
  { id: 'measurement', title: 'Measurement Services', icon: FaRuler, image: img('1488161628813-04466f872be2', 1000),
    short: 'Careful measuring for a fit you can feel.',
    description: 'Good tailoring starts with accurate measurements. We take chest, shoulder, sleeve, waist, hip and length measurements, and note your posture and preferences.',
    benefits: ['Accurate, recorded measurements', 'Posture and comfort preferences noted', 'Useful for repeat orders', "Boys' measurements as they grow"] },
];

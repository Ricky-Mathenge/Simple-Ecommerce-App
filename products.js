import {randomGen} from './utilities.js';

class Product {
    id;
    name;
    price;
    image;
    description;
    category;

    constructor (productDetails) {
        this.id = productDetails.id;
        this.name = productDetails.name;
        this.price = productDetails.price;
        this.image = productDetails.image;
        this.description = productDetails.description;
        this.category = productDetails.category;
    }

}
export const products = [
    {
    id: randomGen(),
    name: 'Mamba Safety Shoes',
    price: 1099,
    image: 'images/Ace-Wolverine-Safety-Shoes-.jpg',
    description: 'The Ace Wolverine Safety Boots are engineered for professionals working in high-impact, rugged, and unpredictable environments. Whether youre in construction, field inspection, logistics, road maintenance, or heavy machinery operation, these boots deliver high-performance protection and endurance under pressure. <br/> Crafted with a steel toe cap, abrasion-resistant leather upper, and a deep-grip rubber sole, the Ace Wolverine Safety Boots are designed to reduce slip risks, absorb shocks, and protect against falling debris or sharp tools. Built with superior ankle support and a cushioned insole, they provide reliable safety without sacrificing comfort — even on 10+ hour shifts', 
    category: 'Safety Footwear'
    },{
    id: randomGen(),
    name: 'Ace Wolverine Safety Shoes',
    price: 1399,
    image: 'images/Security-Guard-Boots.jpg',
    description: 'The Ace Wolverine Safety Boots are engineered for professionals working in high-impact, rugged, and unpredictable environments. Whether youre in construction, field inspection, logistics, road maintenance, or heavy machinery operation, these boots deliver high-performance protection and endurance under pressure. <br/> Crafted with a steel toe cap, abrasion-resistant leather upper, and a deep-grip rubber sole, the Ace Wolverine Safety Boots are designed to reduce slip risks, absorb shocks, and protect against falling debris or sharp tools. Built with superior ankle support and a cushioned insole, they provide reliable safety without sacrificing comfort — even on 10+ hour shifts',
    category: 'Safety Footwear'
    },{
    id: randomGen(),
    name: 'Cold Room Boots',
    price: 50599,
    image: 'images/Cold-Room-Boots.jpg',
    description: 'The Ace Wolverine Safety Boots are engineered for professionals working in high-impact, rugged, and unpredictable environments. Whether youre in construction, field inspection, logistics, road maintenance, or heavy machinery operation, these boots deliver high-performance protection and endurance under pressure.', 
    category: 'Safety Footwear'
    },{
    id: randomGen(),
    name: 'Security Guard Boots',
    price: 1090,
    image: 'images/Security-Guard-Boots.jpg',
    description: 'The Ace Wolverine Safety Boots are engineered for professionals working in high-impact, rugged, and unpredictable environments. Whether youre in construction, field inspection, logistics, road maintenance, or heavy machinery operation, these boots deliver high-performance protection and endurance under pressure.',
    category: 'Safety Footwear'
    },{
    id: randomGen(),
    name: 'Men Manager Shoes',
    price: 5050,
    image: 'images/Men-safety-jogger-manager-shoes-2.jpg',
    description: 'The Ace Wolverine Safety Boots are engineered for professionals working in high-impact, rugged, and unpredictable environments. Whether youre in construction, field inspection, logistics, road maintenance, or heavy machinery operation, these boots deliver high-performance protection and endurance under pressure.',
    category: 'Safety Footwear'
    },
    // Safety Helmets
    {
    id: randomGen(),
    name: 'Yellow Vaultex Helmet',
    price: 3350,
    image: 'images/Yellow-Vaultex-Helmet.jpg',
    description: 'Made from premium-grade ABS or HDPE, it offers robust protection, high impact resistance, and superior chemical durability—making it a dependable choice for technicians, electricians, construction workers, and engineers. Its wide temperature resistance and anti-static properties ensure safety and functionality in even the harshest environments. With a large frontal space for industrial logos, it also supports corporate branding, enhancing a team’s professional appearance.',
    category: 'Safety Helmets'
    },{
    id: randomGen(),
    name: 'Green Vaultex Helmet',
    price: 2340,
    image: 'images/Green-Vaultex-Helmet.jpg',
    description: 'Made from premium-grade ABS or HDPE, it offers robust protection, high impact resistance, and superior chemical durability—making it a dependable choice for technicians, electricians, construction workers, and engineers. Its wide temperature resistance and anti-static properties ensure safety and functionality in even the harshest environments. With a large frontal space for industrial logos, it also supports corporate branding, enhancing a team’s professional appearance.',
    category: 'Safety Helmets'
    },{
    id: randomGen(),
    name: 'Red Vaultex Helmet',
    price: 2000,
    image: 'images/Red-Vaultex-Helmet.jpg',
    description: 'Made from premium-grade ABS or HDPE, it offers robust protection, high impact resistance, and superior chemical durability—making it a dependable choice for technicians, electricians, construction workers, and engineers. Its wide temperature resistance and anti-static properties ensure safety and functionality in even the harshest environments. With a large frontal space for industrial logos, it also supports corporate branding, enhancing a team’s professional appearance.',
    category: 'Safety Helmets'
    },{
    id: randomGen(),
    name: 'Blue Vaultex Helmet',
    price: 4688,
    image: 'images/SAFEKEN-NOV-PLAIN-ESHOTS.jpg',
    description: 'Made from premium-grade ABS or HDPE, it offers robust protection, high impact resistance, and superior chemical durability—making it a dependable choice for technicians, electricians, construction workers, and engineers. Its wide temperature resistance and anti-static properties ensure safety and functionality in even the harshest environments. With a large frontal space for industrial logos, it also supports corporate branding, enhancing a team’s professional appearance.',
    category: 'Safety Helmets'
    },{
    id: randomGen(),
    name: 'white Vaultex Helmet',
    price: 2500,
    image: 'images/Vaultex-White-Helmet.jpg',
    description: 'Made from premium-grade ABS or HDPE, it offers robust protection, high impact resistance, and superior chemical durability—making it a dependable choice for technicians, electricians, construction workers, and engineers. Its wide temperature resistance and anti-static properties ensure safety and functionality in even the harshest environments. With a large frontal space for industrial logos, it also supports corporate branding, enhancing a team’s professional appearance.',
    category: 'Safety Helmets'
    }
].map((productDetails) => {
    return new Product(productDetails);
});


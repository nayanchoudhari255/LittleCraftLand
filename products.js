/* =====================================================
   products.js  –  SAARE PRODUCTS YAHAN HAIN
   -----------------------------------------------------
   PRODUCT KI PHOTO LAGANE KE LIYE:
   1. Photo ko "images" folder me daalo (jaise images/unicorn.jpg)
   2. Neeche us product me image:"images/unicorn.jpg" likho
   (image khali "" chhodoge to emoji wala placeholder dikhega)

   NAYA PRODUCT ADD KARNE KE LIYE:
   Kisi ek product ka poora { ... }, block copy karo, list ke end me paste karo
   (last product ke baad comma , lagana mat bhoolna) aur values badal do.
     id     = unique chhota naam, sirf small letters (jaise "bunny")
     soldout:true likhoge to "Sold out" dikhega (optional)

   PHOTO TIPS: size 800 x 600 px (4:3), JPG/WebP, 200KB se kam.
   ===================================================== */
let PRODUCTS=[
 {id:"unicorn",name:"Paint Your Own Unicorn Kit",price:349,emoji:"🦄",bg:"#f7c5d5",image:"images/unicorn.jpg",desc:"A magical white unicorn ready for rainbow colors.",age:"Age: 4+ (placeholder)",items:["1 white unicorn shape","6 paint colors","2 brushes"]},
 {id:"dinosaur",name:"Paint Your Own Dinosaur Kit",price:349,emoji:"🦖",bg:"#cdeccf",image:"images/dinosaur.jpg",desc:"A friendly dino to paint in any color imaginable.",age:"Age: 4+ (placeholder)",items:["1 white dinosaur shape","6 paint colors","2 brushes"]},
 {id:"car",name:"Paint Your Own Car Kit",price:349,emoji:"🚗",bg:"#ffe3b8",image:"images/car.jpg",desc:"A zippy little car waiting for racing stripes and bright colors.",age:"Age: 4+ (placeholder)",items:["1 white car shape","6 paint colors","2 brushes"]},
 {id:"Dolphin",name:"Paint Your Own Dolphin Kit",price:349,emoji:"🐬",bg:"#bfe3f5",image:"images/dolphin.jpg",desc:"A playful dolphin that loves ocean blues.",age:"Age: 4+ (placeholder)",items:["1 white dolphin shape","6 paint colors","2 brushes"]},
 {id:"christmas",name:"Paint Your Own Christmas Kit",price:299,emoji:"🎄",bg:"#d8efd9",image:"images/christmas.jpg",desc:"A festive Christmas craft to paint, decorate and hang up.",age:"Age: 4+ (placeholder)",items:["1 white Christmas shape","6 paint colors","2 brushes"]},
 {id:"animals",name:"Paint Your Own Animals Kit",price:349,emoji:"🦁",bg:"#fff0b8",image:"images/animals.jpg",desc:"Cute animal shapes to paint in every color your child can imagine.",age:"Age: 4+ (placeholder)",items:["white animal shapes (add how many)","6 paint colors","2 brushes"]}
 /* ↓ NAYA PRODUCT yahan paste karo (upar wale product ke baad comma , lagakar) ↓ */
];
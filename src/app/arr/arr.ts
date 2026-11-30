import { Component } from '@angular/core';

  type Product = {
    id: number;
    name: string;
    price: number;
  }

  const products: Product[] = [
    {id: 1, name:"ggg",price:3},
    {id: 2, name:"fff",price:90},
    {id: 3, name:"hjfh",price:89},
    {id: 4, name:"hashu",price:67},
    {id: 5, name:"kk",price:9}
  ]

@Component({
  selector: 'app-arr',
  imports: [],
  templateUrl: './arr.html',
  styleUrl: './arr.scss',
})



export class Arr {
  ngOnInit(): void {
    products.forEach((element) => {
      console.log(element.name);
    });

    const names = products.map(r=>r.name)
    console.log(names);

    console.log(products.filter(p=>p.price>=3));

    console.log(products.find(y=>y.name === "ggg"));

    console.log(products.some(o=>o.price>2));

    console.log(products.every(i=>i.price<10));

  console.log(   products.reduce((sum, product) => {
  return sum + product.price;
}, 0));

console.log(products.sort((x,y)=>x.price-y.price));

console.log(products.includes({ id: 1, name: 'כיהיחהעחהחר', price: 3 }));






    
    
    
    
    
    
  }
   text = "hello world  ";
   firstName = "tova";
   lastName = "ben-david";

   rt(firstName: string, lastName: string) {
    return firstName[0]+ lastName[0];
   }

   howManyWords(text: string) {
    return text.split(" ").length;
   }

   isEmpty(text: string) {
    return text.trim().length === 0;
   }

   is6(text: string) {
    return text.length >= 6;
   }

   isBigLetter(text: string) {
    const bigLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let i = 0; i < text.length; i++) {
      if (bigLetters.includes(text[i])) {
        return true;
      }
    }
    return false;
   }

   startWithA(text: string) {
    return text.startsWith("A");
   }

   endWithPdfOrDocx(text: string) {
    return text.endsWith(".pdf") || text.endsWith(".docx");
   }

   clean(text: string) {
    return text.trim().toLowerCase();
   }

   validateEmail(email: string) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
   }

   firstBigOtherSmall(text: string) {
    return text[0].toUpperCase() + text.slice(1).toLowerCase();}
}




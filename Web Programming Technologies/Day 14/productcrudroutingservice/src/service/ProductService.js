import {Product} from '../Product'
class ProductService{
    constructor(){
        this.prodarr=[new Product(10,"chair",23,3500,'2024-11-11','2025-11-11','on'),
         new Product(11,"Table",35,5000,'2023-11-11','2034-11-11','on'),
         new Product(10,"shelf",56,1500,'2024-11-11','2025-11-11','on')  
        ];
    }
   getAllProducts(){
      return this.prodarr
   }
}

export default new ProductService();
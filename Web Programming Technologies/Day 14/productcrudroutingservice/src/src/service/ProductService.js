import {Product} from '../Product'
class ProductService{
    constructor(){
        this.prodarr=[new Product(10,"chair",23,3500,'2024-11-11','2025-11-11','on'),
         new Product(11,"Table",35,5000,'2023-11-11','2034-11-11','on'),
         new Product(12,"shelf",56,1500,'2024-11-11','2025-11-11','on')  
        ];
    }
   getAllProducts(){
      return this.prodarr
   }
   addProduct(prod){
    let p=new Product(prod.pid,prod.pname,prod.qty,prod.price,prod.mfgdate,prod.expdate,prod.instock)
      this.prodarr.push(p);
      console.log(this.prodarr)
   }

   updateProduct(prod){
    let p=new Product(prod.pid,prod.pname,prod.qty,prod.price,prod.mfgdate,prod.expdate,prod.instock)
    let pos=this.prodarr.findIndex(p=>p.pid===prod.pid);
    //replace old object with new object
    if(pos!=-1){
      this.prodarr.splice(pos,1,p);
      console.log(this.prodarr)
    }
    
   }
   deleteproduct(pid){
     //find position to delete the product
      let pos=this.prodarr.findIndex(p=>p.pid===pid);
    //replace old object with new object
    if(pos!=-1){
      this.prodarr.splice(pos,1);
      console.log(this.prodarr)
    }  
    }
   
}

export default new ProductService();
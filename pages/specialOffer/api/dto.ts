export class GetAllProducts{
    id:null|string = null;
    title:null|string=null;
    price:null|number=null;
    description:null|string=null;
    category:null|string = null;
    image:null|string=null;
    rating:{
        rate:null|string;
        count:null|number;
    }={rate:null,count:null}

}
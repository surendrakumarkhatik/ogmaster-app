
export interface Product
{
    _id?: string;
    name?: string;
    description?: string;
    additionalInfo?: string;
    code?: string;
    initialen?: boolean;
    initialenPrice?: number;
    variations?: [{
    size?: string,
    price?: number,
    costs?: number,
  }],
    quantity?: number;
    category?: Array<any>;
    total?: number;
    costs?: number;
    isExcel?:boolean;
    shownweb?:boolean;
    isShipperProduct?:boolean;
    productImageURL?:string;
    productImageDest?:string;
  
    
}
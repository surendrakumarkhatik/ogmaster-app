import { Member } from "../mitglieder/mitglieder.types";
import { Product } from "../products/products.types";

export interface Order {
  tax: number;
  subTotal: number;
     _id?: string;
     orderID?: number,
  name?: string,
  noReplacement?: boolean,
  isShippingHandlingCharge?: boolean,
  isInitials?: boolean,
  description?: string,
  orderType?: string,
  state?: string,
  member?:Member,
  paymentStatus?: string,
  memberInfo?: {
    name?: string,
    fname?: string,
    email?: string,
    mobile?: string,
    teams?: [{
      name?: string,
    }],
    street?: string,
    postcode?: string,
    city?: string,
    country?: string,
    differentShippingAddress?: boolean,
    shippingAddress? : {}
  },
  club?: any,
  products?: [{
    initialenPrice: number;
    product?: Product,
    quantity?: number,
    variant?: any,
    total?: number,
    ordered?:boolean,
    status?:string,
    paid?: string,
    print?: string,
    druckkosten?: number
  }],
  total?: number,
  shipperProductPrice?: number,
  isEmailOpen?: boolean,
  emailSentDate?: Date,
  isEmailSent?: boolean,
  paid?: boolean,
  remarks?: string,
  status?: string, 
  type?: string,
  history?: {
    pickup?: {
      isEmailOpen?:boolean,
      emailSentDate?: Date,
      isEmailSent?: boolean,
    },
    receipt: {
      isEmailOpen?:boolean,
      emailSentDate?: Date,
      isEmailSent?: boolean,
    },
    ruckstand: {
      isEmailOpen?:boolean,
      emailSentDate?: Date,
      isEmailSent?: boolean,
    },
    erinnerungAboholung: {
      isEmailOpen?:boolean,
      emailSentDate?: Date,
      isEmailSent?: boolean,
    },
    diewarewurde: {
      isEmailOpen?:boolean,
      emailSentDate?: Date,
      isEmailSent?: boolean,
    }
  },

}


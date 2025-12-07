export class FiltersMyBookingsDto {
  MyBookingsFilterType: "Current" | "Past" = "Current";
  GovernorateId: string | null = null;
  HousingCapacityId: string | null = null;
  AvailableFrom: string | null = null;
  AvailableTo: string | null = null;
}

export class GetAllMyBookings {
  count: number = 0;
  entites: MyBookig[] = [];
}

export class MyBookig {
  bookingId: string = "";
  bookingNumber: string = "";
  isFavoriteForMe: boolean = false;
  propertyId: string = "";
  propertyName: string = "";
  governorateId: string = "";
  governorateName: string = "";
  regionId: string = "";
  regionName: string = "";
  nightlyPrice: number = 0;
  averageRating: number = 0;
  imagesRes: {
    mediaUrl: string;
    isCoverImage: boolean;
    displayOrder: number;
  }[] = [];
  hostId: string = "";
  hostName: string = "";
  description: string = "";
  checkInDate: string = "";
  checkOutDate: string = "";
}

export class GetBookingById {
  id: string = "";
  bookingNumber: string = "";
  governorateId: string = "";
  governorateName: string = "";
  regionId: string = "";
  regionName: string = "";
  propertyId: string = "";
  propertyName: string = "";
  detailedAddress: string = "";
  nightlyPrice: number = 0;
  checkInDate: string = "";
  checkOutDate: string = "";
  checkInTime: string = "";
  checkOutTime: string = "";
  lengthOfStay: number = 0;
  allDaysPrice: number = 0;
  serviceFees: number = 0;
  additionPricesRes: {
    propertyPropertyAdditionId: string;
    propertyAdditionId: string;
    propertyAdditionName: string;
    price: number;
  }[] = [];
  totalAdditionsDiscount: number = 0;
  paidAmount: number = 0;
  totalAmount: number = 0;
  paymentStatus: "Paid" | "UnPaid" = "UnPaid";
  paymentType: "Cash" | "Bank" = "Cash";
  cardNumber: string = "";
  cardExpiryDate: string = "";
  postalCode: string = "";
  paymentGovernorateId: string = "";
  paymentGovernorateName: string = "";
  cvv: string = "";
  seekerId: string = "";
  seekerName: string = "";
  seekerEmail: string = "";
  seekerGovernorateId: string = "";
  seekerPhoneNumber: string = "";
  seekerGovernorateName: string = "";
  seekerBirthDate: string = "";
  seekerAddress: string = "";
  hostId: string = "";
  hostName: string = "";
  hostPhoneNumber: string = "";
  hostEmail: string = "";
  hostGovernorateId: string = "";
  hostGovernorateName: string = "";
  hostAddress: string = "";
  offerId: string = "";
  offerType: "PriceDiscount" | "ExtraServices" | "StayLong" | "Exceptional" =
    "PriceDiscount";
  offerStartDate: string = "";
  offerEndDate: string = "";
  discountPercentage: number = 0;
  fixedDiscountAmount: number = 0;
  offerFreeDaysCount: number = 0;
  offerServicesRes: {
    offerAdditionId: string;
    additionId: string;
    additionName: string;
  }[] = [];
  bookingStatus: "Upcoming" | "Active" | "Completed" | "Cancelled" = "Upcoming";
  notes: string = "";
  ratingId: string = "";
  ratingNumber: string = "";
  overallRating: number = 0;
  propertyRatingValue: number = 0;
  hostRating: number = 0;
  comment: string = "";
  hostResponse: string = "";
  reviewStatus: "Reviewed" | "NotReviewed" = "Reviewed";
  isReplied: boolean = false;
  insuranceAmount: number = 0;
  isCanCancelBooking: boolean = false;
  hasCancellationFee: boolean = false;
  freeCancellationHours: number = 0;
  cancellationRate: number = 0;
  changingRate: number = 0;
  isCanChangeBooking: boolean = false;
  hasModificationFee: boolean = false;
  isYasserInsuranceEnabled: boolean = false;
  dateChangeFee: number = 0;
  cancellationFees: number = 0;
}

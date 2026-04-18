export class Order {
  id!: string;
  userId!: string;
  customerName!: string;
  description!: string;
  totalAmount!: number;
  status!: string;
  createdAt!: Date;
  updatedAt!: Date;
}

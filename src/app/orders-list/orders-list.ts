import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
selector: 'app-orders-list',
standalone: true,
imports: [CommonModule],
templateUrl: './orders-list.html',
styleUrls: ['./orders-list.css']
})
export class OrdersListComponent {
orders = [
{
product: 'Airpods Pro Max 2024',
type: 'Electric Product',
customer: 'Muhammad Fateh',
role: 'Pro Customer',
id: '#01766703570',
date: 'Jan 01, 2024',
amount: '$10,120.00',
payment: 'Paid by Mastercard',
status: 'Accepted',
image: '01.jpg',
avatar: 'P01.jpg'
},
{
product: 'Healthy Beauty Cream',
type: 'Beauty Product',
customer: 'Kazi Mukarram',
role: 'New Customer',
id: '#01766707087',
date: 'Feb 24, 2024',
amount: '$5,180.00',
payment: 'Cash on Delivery',
status: 'Accepted',
image: '02.jpg',
avatar: 'P02.jpg'
},
{
product: 'Apple Watch Series 4 New',
type: 'Electric Product',
customer: 'Anderson Mark',
role: 'Star Customer',
id: '#01766701234',
date: 'Mar 05, 2024',
amount: '$13,145.00',
payment: 'Paid by VisaCard',
status: 'Pending',
image: '03.jpg',
avatar: 'P03.jpg'
},
{
product: 'iPhone 16 Pro Max Plus',
type: 'Electric Product',
customer: 'John Kales',
role: 'Pro Customer',
id: '#01766727267',
date: 'Mar 01, 2024',
amount: '$50,760.00',
payment: 'Paid by Mastercard',
status: 'Completed',
image: '04.jpg',
avatar: 'P04.jpg'
},
{
product: 'Small Hi-Speed Fan',
type: 'Electric Product',
customer: 'Saleh Ahmed',
role: 'Pro Customer',
id: '#01766713223',
date: 'Apr 01, 2024',
amount: '$10,120.00',
payment: 'Paid by Mastercard',
status: 'Rejected',
image: '05.jpg',
avatar: 'P05.jpg'
},
{
product: 'MI Watch Pro X231 Max',
type: 'Electric Product',
customer: 'Muhammad Salim',
role: 'New Customer',
id: '#01766712398',
date: 'May 25, 2024',
amount: '$18,190.00',
payment: 'Cash on Delivery',
status: 'Accepted',
image: '06.jpg',
avatar: 'P06.jpg'
},
{
product: 'Nike New Model Shoes',
type: 'Shoes Product',
customer: 'Saad Makki',
role: 'Star Customer',
id: '#01766712078',
date: 'May 20, 2024',
amount: '$13,760.00',
payment: 'Paid by Mastercard',
status: 'Accepted',
image: '07.jpg',
avatar: 'P07.jpg'
},

];
}
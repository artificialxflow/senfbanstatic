/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Business {
  id: string;
  name: string;
  category: string;
  rating: number;
  phone: string;
  address: string;
  description: string;
  emoji: string;
  verified: boolean;
  city: string;
  establishedYear: number;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
  textColor: string;
  bgColor: string;
  count: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  code: string;
  lastUpdated: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'admin';
  text: string;
  time: string;
  senderName: string;
}

export interface UserSession {
  name: string;
  phone: string;
  role: 'admin' | 'guest';
  isLoggedIn: boolean;
}

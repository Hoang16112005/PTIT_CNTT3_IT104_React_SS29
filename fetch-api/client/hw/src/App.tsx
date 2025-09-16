import axios from 'axios';
import React from 'react'





export default function App() {
  //bài 1, 2
  async function getAllProduct() {
    const res = await axios.get('http://localhost:8000/product');
    console.log('giá trị trả về', res);
  }
  getAllProduct()
  return (
    <div>
      Danh sách sản phẩm
    </div>
  )
}

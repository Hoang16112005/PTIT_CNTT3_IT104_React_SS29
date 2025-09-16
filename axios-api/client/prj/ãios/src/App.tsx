import axios from "axios";
import { useEffect, useState } from "react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

interface Student {
  id: number,
  name: string,
  email: string,
  address: string,
  phone: string,
  status: boolean,
  create_at: number
}


export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("");
  const [year, setYear] = useState("");

  // modal state
  const [showModal, setShowModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  //hàm lấy tấy cả sinh viên
  const getAllProduct = async () => {
    try {
      const res = await fetch("http://localhost:8000/students");
      const data = await res.json();
      setStudents(data);
      console.log("Danh sách sinh viên:", data); //Ex03, Ex04================================
    } catch (error) {
      console.error("Lỗi khi fetch product:", error);
    }
  };

  useEffect(() => {
    getAllProduct();
  }, [])

  //hàm lấy sinh viên theo id
  const getStudentById = async (id: number) => {
    try {
      const res = await axios.get(`http://localhost:8000/students/${id}`);
      console.log("Thông tin sinh viên: ", res.data);
    } catch (error) {
      alert("Không tìm thấy sinh viên")
    }
  }
  // getStudentById(1); //Ex05=============================================

  //Hàm thêm mới sinh viên
  const createStudent = async () => { //ex06=======================================
    const newStudent = {
      name,
      email,
      address,
      phone,
      status,
      create_at: Number(year)
    }
    try {
      const res = await axios.post("http://localhost:8000/students", newStudent);
      console.log("Thêm thành công:", res.data);
      setStudents([...students, res.data]);
    } catch (error) {
      console.error("Lỗi khi thêm sinh viên:", error);
    }
  }

  const handleName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value)
  }
  const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
  }
  const handleAddress = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress(e.target.value)
  }
  const handlePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value)
  }
  const handleStatus = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStatus(e.target.value)
  }
  const handleYear = (e: React.ChangeEvent<HTMLInputElement>) => {
    setYear(e.target.value)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    createStudent()
  }

  //Hàm xóa sinh viên //Ex08

  const confirmDeleteStudent = (id: number) => {
    setConfirmDelete(id);
    setShowModal(true);
  };

  const handleDelete = async () => {
    if (confirmDelete !== null) {
      try {
        await axios.delete(`http://localhost:8000/students/${confirmDelete}`);
        setStudents(students.filter((e) => e.id !== confirmDelete));
        setShowModal(false);
        setConfirmDelete(null);
      } catch (error) {
        console.error("Lỗi khi xóa sinh viên:", error);
      }
    }
  }


  return (
    <div>
      <h1>Danh sách sinh viên</h1>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder="Tên học sinh" onChange={handleName} /><br />
        <input type="text" placeholder="Email học sinh" onChange={handleEmail} /><br />
        <input type="text" placeholder="Địa chỉ học sinh" onChange={handleAddress} /><br />
        <input type="text" placeholder="Số điện thoại học sinh" onChange={handlePhone} /><br />
        <input type="text" placeholder="Trạng thái học sinh(true or false)" onChange={handleStatus} /><br />
        <input type="text" placeholder="Năm tạo học sinh" onChange={handleYear} /><br />
        <button>Thêm</button>
      </form>
      <h2>Bảng danh sách sinh viên</h2> {/* /Ex07=======================================/ */}
      <table border={1}>
        <thead>
          <tr>
            <th>Tên sinh viên</th>
            <th>Email</th>
            <th>Địa chỉ</th>
            <th>Số điện thoại</th>
            <th>Lựa chọn</th>
          </tr>
        </thead>
        <tbody>
          {students.map((item: any, index: number) => {
            return (
              <tr key={index + 1}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.address}</td>
                <td>{item.phone}</td>
                <td>
                  <button onClick={() => confirmDeleteStudent(item.id)}>Xóa</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {/* //Modal xóa */}
      <div
        className="modal show"
        
      >
        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Xóa học sinh</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <p>Bạn có chắc chắn muốn xóa học sinh này?</p>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary"onClick={() => setShowModal(false)}>Close</Button>
            <Button variant="danger" onClick={handleDelete}>Xóa</Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  )
}
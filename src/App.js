import React, { useState } from "react";

// Bài 1: To-do List
function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };
  const removeTask = (idx) => {
    setTasks(tasks.filter((_, i) => i !== idx));
  };
  return (
    <div>
      <b>Bài 1: To-do List:</b> Có một input và nút “Thêm”. Khi nhập nội dung và nhấn Thêm, item mới sẽ được hiển thị trong danh sách. Mỗi item có nút Xóa để xóa khỏi danh sách.<br />
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Nhập công việc"
      />
      <button onClick={addTask}>Thêm</button>
      <ul>
        {tasks.map((t, idx) => (
          <li key={idx}>
            {t} <button onClick={() => removeTask(idx)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Bài 2: Bộ chọn màu
function ColorPicker() {
  const [color, setColor] = useState("white");
  return (
    <div style={{ marginTop: 20 }}>
      <b>Bài 2: Bộ chọn màu:</b> Có 3 nút: Đỏ, Xanh, Vàng. Khi nhấn vào nút nào thì hiển thị một ô vuông với màu tương ứng. Tạo component ColorBox nhận props color để hiển thị ô màu.<br />
      <h2>Bài 2: Color Picker</h2>
      <button onClick={() => setColor("red")}>Đỏ</button>
      <button onClick={() => setColor("blue")}>Xanh</button>
      <button onClick={() => setColor("yellow")}>Vàng</button>
      <div
        style={{
          width: "100px",
          height: "100px",
          backgroundColor: color,
          border: "1px solid #333",
          marginTop: 10,
        }}
      ></div>
    </div>
  );
}

// Bài 3: Giỏ hàng
function CartApp() {
  const products = [
    { name: "Sách", price: 100000 },
    { name: "Bút", price: 50000 },
    { name: "Vở", price: 70000 },
  ];
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  return (
    <div style={{ marginTop: 20 }}>
      <b>Bài 3: Chọn sản phẩm & giỏ hàng:</b> Có danh sách sản phẩm (VD: Tên, giá). Mỗi sản phẩm có nút Thêm vào giỏ. Khi bấm, giỏ hàng (hiển thị bên dưới) sẽ chứa danh sách các sản phẩm đã chọn. Hiển thị tổng giá tiền trong giỏ.<br />
      <h2>Bài 3: Giỏ hàng</h2>
      <b>Sản phẩm</b>
      <ul style={{ listStyle: "none", paddingLeft: 0 }}>
        {products.map((p, idx) => (
          <li key={idx}>
            {p.name} - {p.price}₫{" "}
            <button onClick={() => addToCart(p)}>Thêm vào giỏ</button>
          </li>
        ))}
      </ul>
      <b>Giỏ hàng:</b>
      <ul>
        {cart.map((item, idx) => (
          <li key={idx}>
            {item.name} - {item.price}₫
          </li>
        ))}
      </ul>
      <div><b>Tổng tiền:</b> {total}₫</div>
    </div>
  );
}

// Bài 4: Like/Dislike Post
function Post({ text }) {
  const [like, setLike] = useState(0);
  const [dislike, setDislike] = useState(0);
  return (
    <div style={{ border: "1px solid #ccc", marginBottom: 10, padding: 10 }}>
      <div>{text}</div>
      <button onClick={() => setLike(like + 1)} style={{ marginRight: 5 }}>
        👍 {like}
      </button>
      <button onClick={() => setDislike(dislike + 1)}>
        👎 {dislike}
      </button>
    </div>
  );
}

// Bài 5: Quiz App đơn giản
const quizData = [
  {
    question: "ReactJS dùng để làm gì?",
    answers: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
    correct: 1,
  },
  {
    question: "State dùng để làm gì trong React?",
    answers: [
      "Lưu trữ dữ liệu động",
      "Hiển thị giao diện",
      "Kết nối API",
      "Tạo component",
    ],
    correct: 0,
  },
  {
    question: "Props dùng để làm gì?",
    answers: [
      "Truyền dữ liệu giữa các component",
      "Quản lý trạng thái",
      "Xử lý sự kiện",
      "Render HTML",
    ],
    correct: 0,
  },
];

function QuizApp() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [results, setResults] = useState([]);
  const handleAnswer = (idx) => {
    setSelected(idx);
    setResults([
      ...results,
      idx === quizData[current].correct ? true : false,
    ]);
    setTimeout(() => {
      setSelected(null);
      setCurrent(current + 1);
    }, 800);
  };
  const correctCount = results.filter((r) => r).length;
  if (current >= quizData.length) {
    return (
      <div>
        <h2>Bài 5: Quiz App</h2>
        <div>Bạn trả lời đúng {correctCount}/{quizData.length} câu.</div>
      </div>
    );
  }
  return (
    <div>
      <h2>Bài 5: Quiz App</h2>
      <div>{quizData[current].question}</div>
      {quizData[current].answers.map((ans, idx) => (
        <button
          key={idx}
          onClick={() => handleAnswer(idx)}
          disabled={selected !== null}
          style={{
            margin: "5px",
            background:
              selected === idx
                ? idx === quizData[current].correct
                  ? "#c8e6c9"
                  : "#ffcdd2"
                : "",
          }}
        >
          {ans}
        </button>
      ))}
      {selected !== null && (
        <div>
          {selected === quizData[current].correct ? "Đúng!" : "Sai!"}
        </div>
      )}
    </div>
  );
}

function App() {
  // Bài 4: Like/Dislike Post
  const posts = [
    "Học ReactJS có khó không?",
    "Props và State là gì?",
    "Lập trình web có vui không?",
  ];

  return (
    <div style={{ padding: "20px", maxWidth: 900 }}>
      <TodoList />
      <ColorPicker />
      <CartApp />

      <b>Bài 4: Like/Dislike Post:</b> Có component Post hiển thị một đoạn text và 2 nút: Like và Dislike. Khi nhấn Like → tăng số lượt like. Khi nhấn Dislike → tăng số lượt dislike. App có thể render 2–3 post khác nhau.<br />
      <h2>Bài 4: Like/Dislike Post</h2>
      {posts.map((text, idx) => (
        <Post key={idx} text={text} />
      ))}

      <b>Bài 5: Quiz App đơn giản:</b> Có 3 câu hỏi trắc nghiệm (mỗi câu có 4 đáp án). Khi chọn đáp án, hiển thị ngay đúng/sai. Sau khi trả lời hết, hiển thị tổng số câu đúng.<br />
      <QuizApp />
    </div>
  );
}

export default App;
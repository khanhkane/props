import React, { useState } from "react";
import UserInfo from "./UserInfo";

function App() {
  const [inputName, setInputName] = useState("");
  const [inputAge, setInputAge] = useState("");
  const [savedName, setSavedName] = useState("");
  const [savedAge, setSavedAge] = useState("");
  const [users, setUsers] = useState([]);

  const handleSave = () => {
    if (inputName.trim() && inputAge.trim()) {
      // Lưu cho phần hiển thị UserInfo
      setSavedName(inputName);
      setSavedAge(inputAge);

      // Thêm vào danh sách
      setUsers([...users, { name: inputName, age: inputAge }]);

      // Reset ô nhập
      setInputName("");
      setInputAge("");
    }
  };

  const handleDelete = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return React.createElement(
    "div",
    { style: { fontFamily: "sans-serif", padding: "10px" } },

    // Tiêu đề
    React.createElement("h2", null, "Bài 1 + Bài 2: Quản lý thông tin người dùng"),

    // Input nhập tên
    React.createElement("input", {
      type: "text",
      placeholder: "Nhập tên...",
      value: inputName,
      onChange: (e) => setInputName(e.target.value),
      style: { marginRight: "10px" }
    }),

    // Input nhập tuổi
    React.createElement("input", {
      type: "number",
      placeholder: "Nhập tuổi...",
      value: inputAge,
      onChange: (e) => setInputAge(e.target.value),
      style: { marginRight: "10px" }
    }),

    // Nút lưu
    React.createElement(
      "button",
      { onClick: handleSave },
      "Lưu"
    ),

    // Hiển thị thông tin vừa lưu
    savedName && savedAge
      ? React.createElement(UserInfo, { name: savedName, age: savedAge })
      : null,

    // Danh sách người dùng
    React.createElement(
      "div",
      { style: { marginTop: "20px" } },
      React.createElement("h3", null, "Danh sách người dùng"),
      React.createElement(
        "ul",
        null,
        users.map((user, index) =>
          React.createElement(
            "li",
            { key: index, style: { marginBottom: "5px" } },
            `${user.name} - ${user.age} tuổi `,
            React.createElement(
              "button",
              { onClick: () => handleDelete(index) },
              "Xóa"
            )
          )
        )
      )
    )
  );
}

export default App;

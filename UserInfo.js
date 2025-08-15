import React from "react";

function UserInfo(props) {
  return React.createElement(
    "div",
    null,
    React.createElement("p", null, "Họ tên: " + props.name),
    React.createElement("p", null, "Tuổi: " + props.age)
  );
}

export default UserInfo;

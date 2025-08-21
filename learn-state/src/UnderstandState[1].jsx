import React, { useState } from "react";

const UnderstandState = () => {
  const [orderStatus, setOrderStatus] = useState("Active");
  const [itemName, setItemName] = useState("Pizza");
  const [prepareTime, setPrepareTime] = useState("51 Min");

  const [orderDetails, setOrderDetails] = useState({
    orderStatus: "Block",
    itemName: "Pizza",
    prepareTime: "40 Min",
  });
  const [allOrderList, setAllOrderList] = useState([
    {
      orderStatus: "Block",
      itemName: "Pizza",
      prepareTime: "40 Min",
    },
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrderDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSave = () => {
    setAllOrderList((prev) => [...prev, orderDetails]);
    setOrderDetails({
      orderStatus: "",
      itemName: "",
      prepareTime: "",
    });
  };

  const lunch = ["Rajma", "Kadi", "Chawal"];
  const dinner = ["Paneer", "Bhindi"];
  const combine = [...lunch, ...dinner];
  console.log(combine);

  return (
    <div>
      {/* <h4>{orderStatus} State</h4>
      <h4>{orderDetails.orderStatus} Object</h4> */}
      <input
        type="text"
        name="orderStatus"
        // onChange={(e) => setOrderStatus(e.target.value)}
        onChange={handleChange}
        value={orderDetails.orderStatus}
      />
      {/* <h4>{itemName} State</h4>
      <h4>{orderDetails.itemName} Object</h4> */}

      <input
        type="text"
        name="itemName"
        // onChange={(e) => setItemName(e.target.value)}
        onChange={handleChange}
        value={orderDetails.itemName}
      />
      {/* <h4>{prepareTime}</h4> */}

      <input
        type="text"
        name="prepareTime"
        // onChange={(e) => setPrepareTime(e.target.value)}
        onChange={handleChange}
        value={orderDetails.prepareTime}
      />
      <button onClick={onSave}>Save</button>
      {allOrderList.map((data, index) => {
        return (
          <div key={index}>
            <h4>{index + 1}</h4>
            <div>{data.orderStatus}</div>
            <div>{data.itemName}</div>
            <div>{data.prepareTime}</div>
          </div>
        );
      })}
    </div>
  );
};

export default UnderstandState;

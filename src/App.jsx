import { useState } from "react";

function App(){
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    service: "A",
    slot: "Today Morning - 10am",

  });

  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  function handleChange(e){
    setFormData({...formData, [e.target.name] : e.target.value});
    setError("");
  }

  function validatePhone (phone) {
    return /^[0-9]{10}$/.test(phone);
  };

  function handleSubmit(e){
    e.preventDefault();

    if(!formData.name || !formData.phone){
      setError("Name and Phone are required");
      return;
    }

    if(!validatePhone(formData.phone)){
      setError("Phone number must be exatcty 10 digits");
      return;
    }

    setError("");

    setOrders([...orders, formData]);

    setFormData({
      name: "",
      phone: "",
      address: "",
      service: "A",
      slot: "Today Morning - 10am",
    });
  };
  if (orders.some((order) => order.phone === formData.phone)) {
    setError("Order with this phone already exists");
    return;
  }

  const isFormValid = formData.name && validatePhone(formData.phone);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800 p-6">
      <div className=" max-w-4xl mx-auto bg-indigo-100/50 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-indigo-300/20">
        <h1 className="text-2xl font-bold mb-4">Create order</h1>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            type="text"
            name="name"
            placeholder="Customer Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="p-2 border rounded"
          >
            <option value="A">
              Service A
            </option>
            <option value="B">
              Service B
            </option>
          </select>

          <select
            name="slot"
            value={formData.slot}
            onChange={handleChange}
            className="p-2 border rounded"
          >
            <option>Today Morning - 10am</option>
            <option>Today Afternoon - 2pm</option>
            <option>Today Evening - 6pm</option>
            <option>Tomorrow Morning - 10am</option>
            <option>Tomorrow Afternoon - 2pm</option>
            <option>Tomorrow Evening - 6pm</option>
          </select>

          {error && <p className="text-center text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={!isFormValid}
            className={`p-2 rounded text-black 
          ${isFormValid ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"}`}
          >
            Create Order
          </button>
        </form>

        <div className="mt-8 bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-gray-200">
          <h2 className="text-xl text-black font-semibold mt-6 mb-2">Order List</h2>

          {orders.length === 0 ? (
            <p className="text-gray-700">No orders yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border mt-2">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="p-2 border">Name</th>
                    <th className="p-2 border">Phone</th>
                    <th className="p-2 border">Address</th>
                    <th className="p-2 border">Service</th>
                    <th className="p-2 border">Slot</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, index) => (
                    <tr key={index} className="bg-white shadow-sm rounded-lg hover:shadow-md transition">
                      <td className="p-2 border">{order.name}</td>
                      <td className="p-2 border">{order.phone}</td>
                      <td className="p-2 border">{order.address}</td>
                      <td className="p-2 border">{order.service}</td>
                      <td className="p-2 border">{order.slot}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default App;
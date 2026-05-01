import { useState } from "react";

export default function Login({ goHome }) {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const maskPhone = (num) => {
    if (num.length < 4) return num;
    return "+91 " + num.replace(/\d(?=\d{4})/g, "*");
  };

  const maskEmail = (mail) => {
    if (!mail.includes("@")) return mail;
    const [name, domain] = mail.split("@");
    return name[0] + "****@" + domain;
  };

  const handleLogin = () => {
    if (!phone || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    setShow(true);

    // redirect after 1.5 sec
    setTimeout(() => {
      goHome();
    }, 1500);
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-96">

        <h2 className="text-2xl font-bold mb-4 text-center">
          Login to your account
        </h2>

        <input
          type="text"
          placeholder="Mobile Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-yellow-500 hover:bg-yellow-600 py-2 rounded"
        >
          Login
        </button>

        {show && (
          <div className="mt-5 p-3 bg-gray-100 rounded text-sm">
            <p><strong>📱 Phone:</strong> {maskPhone(phone)}</p>
            <p><strong>📧 Email:</strong> {maskEmail(email)}</p>
            <p className="text-green-600 mt-2">Login Successful ✅</p>
          </div>
        )}

      </div>
    </div>
  );
}
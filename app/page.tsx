"use client";
import React, { useState, useRef } from "react";

import { useRouter } from "next/navigation";


import { FaPlane, FaHotel, FaBus, FaUtensils, FaWhatsapp, FaEnvelope } from "react-icons/fa";




// ------------------ Packages Data ------------------

const hajjPackages = [
  { title: "Economy Hajj", price: 40, days: "10 Days", features: ["Flight Tickets", "Hotel Stay", "Guided Tours"], image: "https://images.unsplash.com/photo-1601291600911-2a420f68c92a?auto=format&fit=crop&w=800&q=80" },
  { title: "Deluxe Hajj", price: 50, days: "12 Days", features: ["Flight Tickets", "4★ Hotel Stay", "Private Transport", "Guided Tours"], image: "https://images.unsplash.com/photo-1574173986085-f167b0c92f2e?auto=format&fit=crop&w=800&q=80" },
  { title: "VIP Hajj", price: 60, days: "14 Days", features: ["Business Class Flight", "5★+ Hotel Stay", "Private Guide", "Luxury Meals"], image: "https://images.unsplash.com/photo-1576736240894-88d3d11892d0?auto=format&fit=crop&w=800&q=80" }
];

const umrahPackages = [
  { title: "Economy Umrah", price: 70, days: "7 Days", features: ["Flight Tickets", "Hotel Stay", "Guided Tours"], image: "https://images.unsplash.com/photo-1581582588401-7f4b5f3d6a7f?auto=format&fit=crop&w=800&q=80" },
  { title: "Deluxe Umrah", price: 80, days: "10 Days", features: ["Flight Tickets", "4★ Hotel Stay", "Private Transport", "Guided Tours"], image: "https://images.unsplash.com/photo-1602497716868-6f08f027e798?auto=format&fit=crop&w=800&q=80" },
  { title: "Ramadan Umrah", price: 90, days: "15 Days", features: ["Flight Tickets", "5★ Hotel Stay", "Special Ramadan Meals", "Private Transport", "Guided Tours"], image: "https://images.unsplash.com/photo-1601116983184-c4aaf7f226a2?auto=format&fit=crop&w=800&q=80" }
];


// ------------------ Home Component ------------------
export default function Home() {

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [selectedPrice, setSelectedPrice] = useState(0);
  const router = useRouter();

  const [bookingName, setBookingName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async () => {
    const data = {
      name: bookingName,
      phone: phone,
      package: selectedPackage,
    };

    await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    alert("Booking Submitted ✅");
  };

  const handlePayment = (amount: number, packageName: string) => {

    if (!bookingName || !email || !phone) {
      alert("Please fill Name, Email and Phone first");
      return;
    }

    const generateBookingId = () => {
      return "HZ" + Math.floor(100000 + Math.random() * 900000);
    };

    const booking = {
      id: generateBookingId(),
      name: bookingName,
      email: email,
      phone: phone,
      package: packageName,
      amount: amount,
      date: new Date().toLocaleDateString()
    };

    const existingBookings =
      JSON.parse(localStorage.getItem("bookings") || "[]");

    existingBookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(existingBookings));

    alert(`Booking Confirmed 🎉
Booking ID: ${booking.id}`);

    setShowBookingForm(false);



    alert(
      `Payment Successful!

Booking ID: ${generateBookingId}
Name: ${bookingName}
Package: ${packageName}
Amount: ₹${amount}`
    );

  };


  const [showHajj, setShowHajj] = useState(false);
  const [showUmrah, setShowUmrah] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");

  const [review, setReview] = useState("");

  const reviewRef = useRef<HTMLTextAreaElement | null>(null);




  const addReview = () => {
    if (!name || !review) return;

    setName("");
    setReview("");
    setShowBookingForm(false);

    const handlePayment = (amount: number, packageName: string) => {

      if (!bookingName || !email || !phone) {
        alert("Please fill all details");
        return;
      }


    };
    const handleSubmit = async () => {
      const data = {
        name: bookingName,
        phone: phone,
        package: selectedPackage,
      };

      await fetch("/api/bookings", {
        method: "POST",
        body: JSON.stringify(data),
      });

      alert("Booking Submitted ✅");
    };


  };



  return (
    <div>

      <main className="min-h-screen bg-gray-100">

        {/* ---------- Navbar ---------- */}
        <header className="fixed w-full z-50 bg-white/50 backdrop-blur-md shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            <div className="text-2xl font-bold text-yellow-600">Hajj & Umrah</div>
            <nav className="hidden md:flex gap-8 font-medium ">
              <a href="#home" className="hover:text-yellow-500">Home</a>
              <a href="#packages" className="hover:text-yellow-500">Packages</a>
              <a href="#why" className="hover:text-yellow-500">Why Choose Us</a>
              <a href="#gallery" className="hover:text-yellow-500">Gallery</a>
              <a href="#contact" className="hover:text-yellow-500">Contact</a>
            </nav>
            <button className="md:hidden text-2xl" onClick={() => setMobileMenu(!mobileMenu)}>☰</button>
          </div>
          {mobileMenu && (
            <div className="md:hidden bg-black/80 backdrop-blur-md shadow-md px-6 py-4 flex flex-col gap-4">
              <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
              <a href="#packages" onClick={() => setMobileMenu(false)}>Packages</a>
              <a href="#why" onClick={() => setMobileMenu(false)}>Why Choose Us</a>
              <a href="#gallery" onClick={() => setMobileMenu(false)}>Gallery</a>
              <a href="#contact" onClick={() => setMobileMenu(false)}>Contact</a>
            </div>
          )}
        </header>

        {/* ---------- Hero Section ---------- */}
        <section
          id="home"
          className="h-screen flex flex-col items-center justify-center text-white text-center bg-cover bg-center"
          style={{ backgroundImage: "url('https://t4.ftcdn.net/jpg/18/69/04/49/240_F_1869044967_IfNZUUCxgwuUwJqjKd0cyBADJxhGILtu.jpg')" }}
        >
          <h1 className="text-5xl font-bold drop-shadow-lg">Hajj & Umrah Packages</h1>
          <p className="mt-4 text-lg drop-shadow-md">Your trusted travel partner for spiritual journeys</p>

          <button

            className="mt-6 bg-yellow-500 text-black px-6 py-3 rounded-lg shadow-lg hover:scale-105 transform transition">
            Booking is open
          </button>
          <a href="https://wa.me/919084809460" target="_blank" className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-4 rounded-full shadow-lg hover:scale-110 transform transition">
            <FaWhatsapp className="inline mr-2" /> Chat on WhatsApp
          </a>
        </section>

        {/* ---------- Packages Section ---------- */}
        <section
          id="packages"
          className="py-20 text-center relative bg-cover bg-center"
          style={{ backgroundImage: "url('https://th.bing.com/th/id/OIP.C056agnGLaphihMJRnho6AHaFj?w=284&h=213&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3')" }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-12 text-black drop-shadow-lg">Choose Your Package</h2>
            <div className="flex flex-col md:flex-row justify-center gap-10 px-6">
              <div className="bg-white/80 p-12 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition" onClick={() => setShowHajj(!showHajj)}>
                <h3 className="text-3xl  text-black font-bold mb-2">Hajj Packages</h3>
                <p className="text-gray-700">3+ Packages Available</p>
              </div>
              <div className="bg-white/80 p-12 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition" onClick={() => setShowUmrah(!showUmrah)}>
                <h3 className="text-3xl text-black font-bold mb-2">Umrah Packages</h3>
                <p className="text-gray-700">3+ Packages Available</p>
              </div>
            </div>

            {/* Hajj Packages */}
            {showHajj && (
              <div className="mt-12 grid sm:grid-cols-1 md:grid-cols-3 gap-10 px-6 md:px-20">


                {hajjPackages.map((pkg, i) => (
                  <div key={i} className="bg-white/70 backdrop-blur-md p-4 rounded-2xl shadow-lg border hover:scale-105 transition duration-300">

                    <img src={"https://th.bing.com/th/id/OIP.vnsmQzwGriZAblsgmZbjDQHaEo?w=300&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"} alt={pkg.title} className="rounded-xl mb-4 w-full h-48 object-cover" />

                    <h3 className="text-2xl  font-bold text-gray-800 mb-2">{pkg.title}</h3>
                    <p className="text-gray-900 mb-4" >{pkg.days}</p>
                    <p className="text-gray-700 mb-4">₹{pkg.price}</p>
                    <button
                      onClick={() => {
                        setSelectedPackage(pkg.title);
                        setSelectedPrice(pkg.price);
                        setShowBookingForm(true);
                      }}
                      className="bg-green-600 text-white px-6 py-2 rounded mt-4"
                    >
                      Book Now
                    </button>


                    <ul className="text-gray-600 mb-6 text-left space-y-2">
                      {pkg.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2">
                          {f.includes("Flight") && <FaPlane className="text-yellow-500" />}
                          {f.includes("Hotel") && <FaHotel className="text-yellow-500" />}
                          {f.includes("Transport") && <FaBus className="text-yellow-500" />}
                          {f.includes("Meal") && <FaUtensils className="text-yellow-500" />}
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                  </div>
                ))}
              </div>
            )}

            {/* Umrah Packages */}
            {showUmrah && (
              <div className="mt-12 grid sm:grid-cols-1 md:grid-cols-3 gap-10 px-6 md:px-20">

                {hajjPackages.map((pkg, i) => (
                  <div key={i} className="bg-white/70 backdrop-blur-md p-4 rounded-2xl shadow-lg border hover:scale-105 transition duration-300">

                    <img src={"https://th.bing.com/th/id/OIP.mcdGgTrI8szPv2tmAACBAAHaE3?w=297&h=195&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"} alt={pkg.title} className="rounded-xl mb-4 w-full h-48 object-cover" />
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{pkg.title}</h3>
                    <p className="text-gray-900 mb-4" >{pkg.days}</p>
                    <p className="text-gray-700 mb-4">₹{pkg.price}</p>
                    <button
                      onClick={() => {
                        setSelectedPackage(pkg.title);
                        setSelectedPrice(pkg.price);
                        setShowBookingForm(true);
                      }}
                      className="bg-green-600 text-white px-6 py-2 rounded mt-4"
                    >
                      Book Now
                    </button>
                    <ul className="text-gray-600 mb-6 text-left space-y-2">
                      {pkg.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2">
                          {f.includes("Flight") && <FaPlane className="text-yellow-500" />}
                          {f.includes("Hotel") && <FaHotel className="text-yellow-500" />}
                          {f.includes("Transport") && <FaBus className="text-yellow-500" />}
                          {f.includes("Meal") && <FaUtensils className="text-yellow-500" />}
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                  </div>
                ))}
              </div>
            )}
          </div>
        </section>


        {/* why */}

        <section
          id="why"
          className="py-20 text-center relative bg-cover bg-center"
          style={{
            backgroundImage: "url('data:image/jpeg;base64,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')"
          }}
        >
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/40"></div>

          <div className="relative z-10">
            <h2 className="text-4xl text-white font-bold mb-12 drop-shadow-lg">Why Choose Us</h2>
            <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 px-6">
              <div className="p-8 bg-white/80 rounded-2xl shadow-lg">
                <h3 className="text-2xl text-gray-900 font-bold mb-2">Trusted Travel Agency</h3>
                <p className="text-gray-700">Years of experience arranging safe and comfortable spiritual journeys.</p>
              </div>
              <div className="p-8 bg-white/80 rounded-2xl shadow-lg">
                <h3 className="text-2xl text-gray-900 font-bold mb-2">Professional Guides</h3>
                <p className="text-gray-700">Certified guides ensure a smooth and enriching pilgrimage experience.</p>
              </div>
              <div className="p-8 bg-white/80 rounded-2xl shadow-lg">
                <h3 className="text-2xl text-gray-900 font-bold mb-2">Custom Packages</h3>
                <p className="text-gray-700">Flexible packages tailored to your needs and budget.</p>
              </div>
            </div>
          </div>
        </section>


        {/* ---------- Gallery ---------- */}
        <section
          id="gallery"
          className="py-20 text-center relative bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1470&q=80')",
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          <div className="relative z-10">

          </div>

          <h2 className="text-4xl text-black font-bold mb-12">Gallery</h2>
          <div className="max-w-6xl mx-auto grid sm:grid-cols-1 md:grid-cols-3 gap-6 px-6">
            <img src="data:image/jpeg;base64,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" alt="Gallery 1" className="rounded-xl shadow-lg" />
            <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTExMWFhUXGBgbGRgYGBgZGhcYGBcdHRgdGxodHiggGBolGxgXITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGhAQGy4lHyYtLS0vLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAIMBggMBIgACEQEDEQH/xAAbAAACAgMBAAAAAAAAAAAAAAAEBQMGAAECB//EAD8QAAIBAgQDBQUGBAUFAQEAAAECEQADBBIhMQVBUQYTImFxMoGRobEUQlLB0fAjYuHxBxUkM5IWcoKywkNT/8QAGQEAAwEBAQAAAAAAAAAAAAAAAQIDAAQF/8QAKxEAAgIBAwQBBAICAwAAAAAAAAECEQMSITEEE0FRIhQyYaFxgVKxM0JD/9oADAMBAAIRAxEAPwAvPTDhmG7zQGCTpqP7/KkYxAqy9neE99bLiJzFdYnQA8+WtU6mVQtC418twDiOHa3cKt/eaFzURx9TbvMh5Bf/AFB/Olvfiq4pXFNiyVMKzVmahe/Fb78daoKFZ63moXvR1rO+FAIWGplisIi2VcXAxMSJEiRP1pILo6084nhGTDo5OjFPmhNc+WbjKKXljwimnYtzVmahTdHWuVxKkwGBPSen9jV9hKC81bzUH9qX8Q+IrpbwOoM1jUFZq1mocXK13orUYJLVmeh+8rA/oPXShRqGdm3OXXcfiUc+h/fxNT45Itgz0+9NMeCYi0EQM9uQrggtqPEYnXp9fOtdorqNaRbbIx0kBp/P9/GvOUl3LvyW0uiuF65L1CWrRavSSI0GWhJo61lggmlVt/OjLDKajPYZDH7MDqp2rHsmAZFQoU61NKbTXK7vkdUH4ZryrC3WA6AmBQ93BvmDKYNat4hU0Brs40daCfszRqyL6XA63BPpIjpFTYzEX7jKzHxJ7JGkedQDEANM61OeIDagqBRHeW+15b/ew67aCI6R7z8aYWeI4hbhclGzCIggabRrpz+NLLt1WOpNa75IGu1G0jUMl4hfN3vcyjSMuuWPjv51lnGXbdxnADF9+nlz5UoZkECT8aKt4+BWCdXzeLNqBm3oOxwps3i9mpvtQJzTUiY+edKtjVQt4pg2tqzD3UFYOYa79KeX8StwQaFFpJkb1gkODOIt62tOusaVa8Lx64tsBrcsBGbNv0JEUhs3wNjUrYwNz2rb+zbHWIxFx9HYmNpNZg2nTpUD4lTXGFvKskGpOLe9jJ0Hrd1YVKLyDc6xpS7vVBzTvXNy4JBJpe2xtQf3oA8W1drcnVTFLXurzNa75OtUhHS7Fk7Q8u8cuFSvh2iQNaQ8QuQg9a6F1BrNcXzbI1OlGatcgjsbGJrK5GTrWUTWV2yJAGVZncdPypzwAuBNsEGTEaHcEjMBMa86qWDx5DiBmBiOR1HOCdOfnIq69mb/AHSC4ENxyzGS5CgNplAAMwRHvoZ5/HdnQlT2QBx24XunvUfMFAk5iNp3HvpWtq3IBnUgRmP16U37a8WGZWgI7wGXMDIiBGgPKqh9rbN4rcrpMqf6waphlcVuLNb8D7EcPticwcDlDDbn69fyqOzwe24kFlgkGdTIAjeOvSheIYnIR/FLlRMEDwwwnYbT9BR/DbxKFiQS2Vjy9pAdvLaecU+t+GDQR4rhHdoW7wmBJ00+s0kv4qB4SCdNyQNT8edWDi+IlHAPKqc7MRuTEHlyINHVL2bTH0OsNeIgkiZHmB8SAatnE+JO+HyEsVGWAyBQoHnpGnQ1RcMGe53cqJJEk6CDzr0vtLbw74OLV23nVZMmNAuvvmK5s0p6luPFRrg87x1kZ/FdCgpHUggkzv6D41pChul2dgIgEAEc/wCb+b5UDxO+xWVJmQN45/1oOWz3CCZ7uBrzy103ZKkh/wAOwQKBVviQV3VwPu6epyn/AJUwsYVQvjvLoAJhtYAGx2kzznWlnZxmKAtMyvMdTG9EYliFeZ9oRt1pXNp7DKKY9wXBDdtXLqMpVI1zaee/lQZ4cdYZD0ht52G2h3p/2VdBgboObMQ3M9NI980pKNAKiDKzJPs5tffExU+/P2MscdwW1wq6QD4dY+9yP/jUCgK5DsBlOoLb9QNATp+VWC0wCKBtlA+A0qtX3m9cBP3vyFU7smhe3Ee4c2ZEXAZ/mHSevmfjR6i0FZi2gG2daTYVFzKMg9kGfF09d664m4+zOVSGKyJDCDKxIOx12Ncel2UFuMbIC7OoE7T1Ow678ulR22na4p94/WguGcCxGOv9yCqsFzMToo16L18qUPYuW2e2R4w2XLP3hp16/Wu5ZnwR7abHjcSVSQWJI6A/v3+dG8J4krMRM+6kOJfxxoc2mpB+7HTqAf3NdBghXKANQNB5a8qTJllsZY1uWnC4sG6QaNxSvbvKLilVb2Z5/wBaov29kvhl9oGdtNKZ8c7aX8Vds22tBFRwZBJnSOmg1NefLu2qW17ltMf0PsdjQuJRJ3qS7if9Uqcoqn9o3f7TZYAnVdRRXExf+1I6BisCdKrUv2JS/Ra7+IAvhZERXS8QQs4BEqKp+OweKa8HUMRHwovgPBL63LjODDCm0Sv+xPiW7s4VxSMQ0b/WhuI4oWAFYgnNBpTwjg1+zauIpKklspBgiaAu9lb7iHuTBmSdSaisWTXd7UUbhRccFbF58isAYnrQHE8Z3LXLbkZl5jYgiaSW+z19SGF0ow2IMEVPc7OsynNdLM27HUnSjoz67v41wC8dEvDeKA22M1NwfiIKOZ1FBWuzhCFQ4rvB9nioI7wGa0cU01+AynB2NeAYrv3NtSJ315Cm17D92jMziQdh+9+dVvhnA2slmW7DHYjlWYfgbh3d7pZm3J69amunzao/LZBc4b7GsLxpDcfxCK1w3iqnvJPWKCt9koJ/iV2eywAIFyJ3q0cMlW/Aspwdh3C+JK6MZmCa3Z4mHtErprQfDez5tKwW5M9RUmF4JlXKbnOg4TUaTNqg3Y1wj94qrMEkCTU/aG2LOVc0yPfQNzhxIWLkRUeL4azjV5PU6mpvHmvZ7VQylCjvGYsFFE66VLbvRAMGRS7EcEcgAMNKlt8NvK4OhAHWqRjkuxG4UMMKkltoFcWyDm2gVmEw7KTmmDSjimGuIW7tWIPTrWSne69gekO7zzrKRJdvwP4TVuuLt5jouBD9huwDkcA6gwQDpGmtXnsjhGNoWnVhozDTfx8uR25daU2MdcUZe7U7x4liZ13brrWzxS4XtnNkllUhWInXoD0Jr0ctSjQqtsh7b8LuDFKEVtUWDEa5m+FIb/CsXaWe7leeUzGvQecHavReOW0WAxdyQdczSPQySKrl7D3Y8N5yRGh0BHrlMmj081oWzBPkqljDYm6hi2xAjkOWkDTUwZ8oorhXEXQ901oliSIgKZ0gRsABOkVY8P8AaBpmj1AP5Dz+FdIl2czFS0c0/R/nXRq9L9ExDxPHEFk7tiY6eEgxsfQx60nxOBuqqnIwzDTU7T96BpMT769Gu3SRlKqR6Ry1MSYpVxDhwfLItQJ/3FDHLGmU6ZfPfYVnq9G2K1w7Cmc4ZBlbxatIBk5jA0Hz8quXFbJNh1bwDQFpOgkTvp5e+osDZtjJ4rSplCnuxoSJMhQTqZM+6rPxbEYa/ZKLecdDlPIg/h8vma5MqlqXBSEqXB5cODuo8RUiTEOuq8j7/fUD4G5mjQoUP3k9rNpOumhq4LhO77tHANv7xfXwqrQxKkNoW6xpQ2E4YLTye7dCACssSVJnUMddJnb56dClIm2kxLwm2EmeRUGVJGs1vEMrqwUgkakKNYGpPwmjsTwtyl0oEJLIQFPXMT4dYAkaedRrg7rOhyhW7pg2kDOQw166sPhRpyBqok7P9vLVlPs5tBkaQ7GZ12gdB+/Pu9jLRAgtEgiFO0zzjSJqr2Ox10QRdtkGdfFpEyTptIj3ii73DLtoWWUs4kZwojIMwOgbKZKz4SOW+uhlirgEMjt2WS9xO2JUuJXQjXQj+1IMTeK3rk/i3939KZYXD2muubh8LsxAIiAWPtjbNGWIP5Qv7QMbdz+G5uZ3MBQTlBPM6iZJEeVBxaSZTXFssWEDE24XdM2kc1WD6amtY13GBL3E8WS2WgbNmXNEabnlSbCcaHe2JUg/ZQCNN/DI+tR4njatg1BQsTbGmhBbvbZOnmQa5tD1G1bj3/DG7OKvXWbu0yBPEQCWkaQfSq5xzDlMZeNxpbvGYka6Eyp0EQZFOuxuIVCWugKuhCggFcrHNmBMAGZpJ2pxy3MTddEYo76MGVgQYAEgnT9KotpMO18gbMGKtB0EjU/p5VZbeHsGMyqYHr0+etVXD3ren+nfUeeoB/7dQDTm1xa2jKzK8RpMeu+3Kqt3wJKl5LALOHWPAJPlRBFlSB3YzHbTWky9oMNmDspn/wAa64p2itusorCdJ026Ukm0gQhrkkPLrgEAWpJ8tq6u3nDBRbmefIVVrnazJbyAHMdFOmnX5V3w/tOUXoSRBNDUVfTbNotsPMRUio58oqmY3tjcV8pEN5RqDtQjdrLhnVvURFM5pEFjkX1rTROaoGsCdbuh86oV3j93LrmE7a71HhcVdusUUEsNYJ5e+keeKVjLBIvVw2gIa586XcS4haAhD60mxWGPdi4DlEwwO41id+VK+OWTZdAGzAif7+VRXVRnsin01btlsw3FMOLeXWTUdrimHRSuuY+tD38LhsRbFy3cyso1HUxsQdtelBcXwODy2u7uEXtMwJJnTWQdtYiKnj6py2UX6/gaeCK8jq1xyyq5SDJrY49ZAIjWl1/B4FkUq57xYDDMdfUH6iiuJWsGcMYKi4Bptmnl5+VK+ua20vmuArpovyEHtNaAUFNfrRg4taJzZRoJjnttFJ8IcOiB0/3YgcyOseZHP3Ut4jfBurckhW8JjqBpr1I+lVj1EpeKKY+lhTbLJheJ2XcnKADp51q5jcMQyMIMkehqvYrG2RdUnRiPF+E/hbpPI00fhlm+O/ZmtbZyIhgBoddjAjSl+ocY21+g5Oni6a2DDjcKbeQt6da6uXsOyAC5BHOaRYrgFkzds34tgeIEzrzhjty60XgeAWbloNbunfxGZPmOg16Un1sHWz324JfTP2FcTxKZFyP4h0Ncjiq5RDGajv8AZlQi5Lp38ROpOmkDYGagbsq8DJd33YgH0gDas+txqVS2Zvpm0NzxBQgPea1tuJgLOYVT+P8ACLuHthy+cEwSBAB5Ea7UBhziMoc22Nv8UGJq8OphOOqL2EfTtOi7/wCdjyrKoDcTedhWU2p+wdk9JTA3Inw5o103PzIFLsVeyNluYeSozBhG86ZYPXy/KnOH4hJdT3mZSQCE8JIknXmDlgebCoBiTcQk2mzjYPADAkaRBiNTPkKrLJa2CoewXFccL5S/eLHPJE7SNRqdRMUK2JX7uJu5omCbYA0nkkx5HpR2Mto4tk2CGE5lz6HVTqV3kk6eXnXYwyrezraGoDQxdgDMxlLQREUsXNKkjPSbw2PWc7eItvquX3AAAe4UaeJD7qqOo1E+tLmwLA3AioFZDlhBmDZtw0SPcaUXeF4nu8PbDMEtsx0YjQlSQdPF97frVE5eYi7eywYnEhlyvbRlPLKWHvHT1qJbKaeC2p5fwRoPKkDWcUr34Zo//OVQ5fGOUfgn4UwwGFxJyF2TLl8QykMxk/zQumX9KaLV8Ga/JNibFtbb5SDlBMAA6+lCcIxAZRpMtGq6D110pwcLcynKRm/mmPkZoHGY++l2zbi2o0LHK59ptfFzAjn5UmWK5oaDfAwul51ynzFx1/IiugpM+Ez0ksT1I0qujH4spc/iQbjJoqWxp4iRqddQtSRimeTdcDJl0IXKTbjSBpDz7qPdfhA7ftjqynssEAJMDRZJ6SD5jnzrLyRMgaaHkZ57bjf5VWxlVlV7l0vbkkF5J1JMw20fIUZw7FYe2uVQQPQmT1J5nSnjlt3wLKFfkJxVqzaXxFFEay/hbNEaTE+uuhpbeu4W2DLIcijbMYLaDUTJAPOabXcbZZSCAynQggGfKKr1/h9g58gPjygzLCEAAESOg1mi5PwwKK8k+Jx1pSSC8qizlV+Z08jMjXpXFvFKxYW1YmQCSVAkgExLba1HhuHS5a4VJgDRMpgbAnMZGg+FHnBgDT4df3FCTnV2D4+hniLCZdGXQj7ynTLHnrUN2wO4uaBiSIEjXb01qHgeAU4mwrJmU3EBUmQQeRBq48O7KkYxmeyvcZrkCUK5TOUZJn5Vywi29SC2jx7H32tOQbdtRBjMVEwRpvHMn3URg8QXWAFygycuuszv+VWbCcDbEOQl6wniKqjlyzHn4VEBdQAT51MnCcRZwjKLOGhMSEPgOcMI0BGnd+Xr1rojH/IDfoQC2qicp59TuZPxOtJuMKujBjHT+nLer9icJcucU+zXEtKBla4bSuttbaoGY6iBppvuaXcXt4W/w3iGJt2bSkYq2tsqqgohNoQCPZkGSNJLGd6aX4MqPP8AF4kmCN/rT62kKoO4An1O9Nz2et3cFwgWktpfv3rym6V1bKz5c7ASwAWNfKmWJ7F3IuP9pw8Wny3PE38OOZ09NBrrUpwkVxziuSjsA18jkv1NSYlf4ioNgJ+NWDBdgcUMZcw5uWsxt9+rgtldCco5aGdPdXHC+z4OIuKcZhZBRQQ5YMxX2VhSTBkE7A0ull1kS8lfS5abFEXdgoC77gDpRPDsVa/jWcuYknLMTHIdR1q6cF7P93Y4pbvC0l63ctfxHiLYY5pVokAoQdNdYpZx7g32a5be4UYsilbiah1Oxkif2KLwKT3Od5drEeMxLGylop4kIM+lC4LEsbufP3bgR6j3706OKUttvzqpdtMQCyheXSmXTQW1E+/Is+C4RduZg1yUcyddz6U2HZfOApfTrXklnid5fZuuPeaOsdqMWu15vfBqqxxXCJ65M9gwvZC2kEEkjnWv+jJcvmOvppXmmF/xDxqffVvVf0pth/8AFnEj2raH0JFFQrgFst69iXBBLAwd45UPd7N3EdizKUjnvVL4h/iZjLnslUHkJPzqu4zj+Ju+3ec++PpRr2a2esWigRbQUTAg9TzM7mTSziKs+ewEOYbRoAw1XyH6GkvYDiDPbe1GZ0MqeZVpkSehk/8Al5Va+ItdDWjuzeEx1GxI3209wrgyp6mn4PTwyTimvP8AsCwuHsPaAiG6x4lOxnnodx5GneGQvbyXFAVhBE6joRHQiaiw+DW0WMeO4czMeZ09wGnKpgxI+n6nypE90UkrT/IqxvAlTQHT1o7g2CFm2wXWWLEz5AAfvrU9/CF1jOc3KfkPSueFYe6iBbkZpM9Pcee1dU9Dha5OTHGUZ78AXF8HdvEgXCEgeHlMbxSPiN/EWV7t7xy/cG3lvuaur3Mh1EiJoG5greIMncbU8MMGk2jmyZZa2itXrWKewttnXJpAjXTaTROEGItWRZYqbe2g8UTtM7VYv8rAiTMUj4jxJVuFOQrSwYv8fz/YO7N+SP8A6fU65d6yj146I2NaqmmIuqXsbWbrg6EHyI0/KpreNKghlUzzzRHPbWk2OvG2mZmBEEzHICluB4wTrMjQyVHsnbzGlJHLGty+ltWXLDcWtNk8BgHX2TuddjOw6Ud/mNk3/aATNuQVGWf5o5VWsPdDCcykE6QQOQ01j199Sm2ejfP67U8ckPZNosmExSFbsMpMCNQY8VDYtlNtVmCM2o1Plp7qQNHr7pP51IvkSPefptVfi1sLQJ/mRyM7h0ylQVZTJzTEdQMuvqKIXjKqqsWWHBK+gYqeWmoO9SSYiTUd60GEMiNHVf1B865njyey+qPolxnGTbcW3hXMeE6HxRGnnIrV+8zaOVHkVn6xQWLw1tnDOviOxhJ0HU67R8Kmt4cC932d5LFmUyVJaZkZQNz15UrjkCnEn4fhbSnNlUNtmCxp5UzW5b6j4UiwOFdA83luShC5h7LaQx9rz361u0l5bdzvApuQvdZTCkk+LMPSOlbuTXKNpj7DuMYexdWGy5h7LZQSvpI2qrYjBXB/t3LZ8ma6NOWimPlTPhwuZHN5QWHiBVSZAAGUSI1JJny3rLOOVldvZyBSQQAfEwAiCSdSPSKHcT+42n0DcP4VeIBuuBGyoAR/yYT5wI33o+7wlW3j3CPppNaw/EMysysCqZcx6ZjCzIG50qS1jy2xBA3Igx6wdKZTgDTIR8VwD2ZcGUnkQuQcpZm284pfw/i471F7xTLAALcZ9S0crcee9WfE44ZSWdcshSRBEnYaA7gH4UAHsd5aOUMWIKnKDEORMnUag0JONGqQ9wd9bV23dLEhGDFZEkDlrTXD8ZS3fbFEMVOdsgy5vEDA9detV/iWKGYoJ9mfLQx8dR8K0cR/DVf5f0/rUYtqqEoI7O9uESyqi1eJW6WJtMoFwMxPjkSYHIaGBJqyN3t7DMRaZWv4vvLaNGY2yAc2hiImvPWw5YSSYgCJ5m2QTHrNQYdUS33ecRM5cxnYDbNoPlrXXcgbeC6drMbhUu49w6nEXVSyQJlbORe9MjroumulVXgvFcNYsX8LesG5hr2VyqtDK6kQRO58K7x7IoO3iLZkLyG4ETGkdeXyqHE2w0mJnzo6ZPc1pFkw/aSwbuDFqybdjCFiiZgXJb2iTtPv5nrWsR2jXu8baFt5xN3Op8MKA+aG139Jqi2C6nXlTe74lDASRuBzFRcmy+iK3LX/ANYqMWt82LuRcH9n+4ZbNOYQ3s+uvlSvsL2nt2cPdtlLis17vM9pgjMBACOSCQunLXU7c1uEYzzHka6fCpJ8IBmZGk+vWhbuxtMaosXE+11m6ceotuPtJsETl8JtqoObXnl0iag7RY63ilsIFZRZtJbMxqVHKOVVrA4Uq5LiQTuNR/SjntbjNGv51fE25NnPmioxSRJdtKsACq92uwiZFJ8Jnemz3DzPpSDtpiWyIDrrVpLYgivHh/Rga5PDX8qiw+IA3FY2I10JqHyKbG2wLj7tRnDt+E0xtYjSc+vSuLfEXJAkUNUjaYglrBO2ymi04WfvMBUq40zDNA8qF+2AMT7XrRuTNSLd2DwyC+crEkDWvQ1tD2922HOB5eteaf4dPnxDTpptXpmYWzI2pM2K4KXkrgy6ZV4MNknUjT61tU1/fuqe1fB1rAomfjXJSOzc2qRXK3KjxGJHWhAzuHyKxyidATA6mni72Qk9lbC8NiVOYETrU32S0dtDSPBsqkkkjyrLeOIuEcjtXpxxKKo8yUrdjPFcJLezcNVXi/Zm/MpDHzp82IYCS0V1axtzkdKzxgspX+WY/wDAPlWVeP8AOG/DWUug1ijHXM1iTEgrEGegOoMEeYpNxc3A6C0bY8IJViAW/wCQCxHnNHMf9KP/AB+lLMR4gviB8IAOus6DodfzrhS0nd9ypE44vdRYu4Q5ZnNbmJiJkSu3nU1ntLYbKA72iBGonmTqV9aAUMtjwtldWKyDDKJmN5GvLWpcdi2HdllV80Fg6Z40gwSNOu4o1F+CdSRZbfEVun+HetuNNCQWEAToR1B+NTXHIuZWQBM8ZwTAQtGbeBA61XMJhLAxCjuEzDxAyxX2hl8BJBMQZH9icNhLaY3Kl5l0k2QCE1T7pzQNYaI9Km16DvQ9t2rmsCeX7FRv3gjUz0iJOnQMR/Wjsa6qUJMABpPTaieEOuIti4j5lOx+RHkZBorNNeTUKM+glRPrI90gVu5jANkT5z9YqLDzddkXQrHLQz6DSl2Jwc3FuFjKqVAA/Ey8/dTPNJ+SyhEx+MQYfJ5Zvlqf3pRNnieuxCxsjGZn+U7eUcqWYiwEPNp6xt5CKiFsFgZIMg6ieflTxySrkWUIllw+PXYMR5MAfmRPzogXCd8rD0IHzmfhSM4S+jFkZdeQaPkf0orFYx1YkWjlgbrrPPUann8aDy/hMnXph/dW/EDZUBonKBrlMiSMmxqbhODtZ2tqCgvDK+YmD79Y+POgrPFrQClgdZkTsZ0BDA8qcYI2WXMhAAIExoCT/KY+VI5w8xNckctwrD2wRltlMwMxnBOoBlj5/Ost3LIKKoUz+ECF12MCP70YcIbgyq2aeQMnY8iB50sucOVTlY+JekIdI1hfP3Ue5joybYTetW+8Oixl/CN5ru3YSR4V2PIUACZ318QnnoR+/hRF1mCiNxH7+VcyewUR8RwASwt2FbM0FAPEuw1HIfvnSvDcOsmSqIdek/WaaPxK5GVvEOhJ09J0odMVnkQBGu0H45jO3QV2QzJ8itHP2O2B7Cx/2iosSqomltf+K0b9mIBJkz1M/DoKy4wyQYHv/KrrL6ElErqWFaTlWd9ht8KKwTIhgopHoK1hMP4mYbekTS+/dZXIIgVzdRCUJqa4OrppqUdDLLYNqYyKQf5R+lGXOGowBQLI8ht6c6rFjFxTTBcTjShGcZqmPKDXAVhsLkcjIhHPQD5EUNi8IiX4NvwmG0A9knUD4EU/sYhbkSdeRotgAJIEjaarj+DIZfkgHtLw/Cv3Zs2cvh18GQHaNwJPnXmP+JODZbaHKoUHlE1f+3nF8TiEtrai0EkswMlpEQJGgryLtLinKBHZmIO5P5VbHemmcrK1WVrNWTRAbrdaBrKwTc1qsrJrGLJ2Ju5breLKY0NX7Ao773dPOK8x4DcyuSRV84Zec2pC6dapBJ8gdlhW73baMCOdFvigRP7NKOD/AMWFAm4dABz/AKedX7gHZ9bIDtDXPks/h8/OubL0qu4nVi6lpVIV8N7Nm5DXZVeS7MfX8I+fpVrwlhbYCooAHID9zXYqN7sV0YsUYLYhkySm9yp9qOAFW7xI7ttx+Bv0PL4dKQphlUbyRXo7MrqVYSGEH0qicR4FeQGeuhGx/fQ61VEaBLVsalxM11hryjYxUVnEl2NsoRA35Gt2sACJGnrRAbbiKSfEvxrKHPBbJ1gfKsrGI73C3FlbQylhl1mJganYmq3/ABbQGe1cXIplivhGVSRqdOVX27fy7ajqoJ19I+ddrc01Ukeo/WoS6eDOmOaUTzrAXlPf3W3NzTfTOo09dYruwT9jNwklgPDtCgMRp1kBd+tXnF4axc/3LU7eWxncHrrSY8FsHNZTNkhgPEPDnZWMacp59K5cuHQr/gtDLq2IOHWizJdbLLRoOhUGTpM8qh4icmLz66yBrzW1J0O2h5Vxwu6e/W3JKouUyMvjRgpPWCB1oHj+J/1bLsFP/tZj6x8aVRdUa1ZZuIY0G2ZOyN9BRHYbiYW0wyBQG2BJB8I11P06VWsdcm3vXfA7oXPB5ifgag14M+B/wXGhMQ0/eA98a/lUuF1aDEc5APOkLXwt4TMzpEQCAd/dI+FPOH+0aKjfAZS07ibiBhojn8elR2n/AH0M0tvcSNxrkgAI7Aeik/OuuHYvvATEEOR8Koo0M3ZcrWIVun9RRFllnTT0MfSqtw/Hq2YKfZOukanWaMw+JOY6+7pp05UjjRKixlVO4DeoB/rXB4faMjJE75SRP1pWmMMiDprP5fnRD47KJ1O21LpBY04dgDacPZvXFI2B8Q2jY+XlXWMTMSzEZ21ZlGUseeupj9KE/wAx8MTB2/L9+lbxF+hXgZJ8kmBUZo/7uc9N+tMiEEhuo2MH73OqtYx/iB9f/mp8fjTEzuR+f61LS9waRrj7axKsfflP5A0swXtH3UC2NJ51Pwx5dvd9apBUMlQ5+0KynLrDEE+Y0NLcQ4zHSdR/67fvrUHZXFg2mE652n3/ANpreLuZCxXUk6D3V1YVvuRkFJYnVdOo2oDH4bMInUdfKiLeJuLqYA5gUy4Jw5cVcDwQo9r9PWu6UVJUycZOLtCTsx2dvYmWbwWQYzEasf5R+dXXC9lMMo1UsepY/lVgW0FUKoAAEADkKjmkw9PCPgfL1E5eaFbdm0GtolT0Oopdiwyq9u4CDlOvu3FWlHqHi2AF62V2aDlPQx9KOXCnuhYZmtpHjfEr14KXV5ExHrSrFcCYg3LkGeXrViThxR3VgVKsQVO0j970ZhrKM0EEkU2gW6KFc4AmaMp1FBYvs0FUnOQeQr0/iGCYAwoAI0PSqo3Drns3DIPOhKNIK3Kc3AbgKzs2xqDE8JupMoY68q9EwXD8wAdpVDp1NNscltiEVeWulBRTM+TyC1gLjGMpqx8M7OqB/FnMdhrVrw6ILn8QaA7gcuVMHvJeLC1rkplEBXLfDUtjaTz0pzwwBhlCnKPnR9vCSjN94g6VF2fxanNby5WQ89NOtMtgNl27JcKs2rQuIPHcEsx3H8vkB9asKmqn2SxpLXLZ9mZQ+f3h8gfjVpU0GjI1caorlv4V3cPKssmVisuAnA0qXMGGUrIO461EG61Na0GY0wGVC8gtX7loDRYM+TAET561HcuqRKietPuJcG75Tctwt0kSSTlYbGd/lVYINlilwQwMafKOorWLQO2/s/Wt1OQKyhbG0ldHFFQHKr6CJPhDejNANQWu0F1xFtEzToC2Y6amfZERzE+hqPD9lmOrufPQL82k/KpVwmEtH/eAcD7hLuBz28I05laj3R6Dn45bnu7ji2/NSfZ8IPtaDLrv189K74UgDlQZAAE7z7JJPmYpT25tWbOGssgYu105iTMjKYgk66BdNBoKk7CuGTMqhQWbQaAeIabD5VPK1OHyGjaexmI4cMO5xBZizOJ6eJiYAjT15VXePtcks0AsSQMurKqiSNPOIJ5c6eWeKvcd7dwd5aBbxBGtspVoXUgq0Pl2IJ12pzdQPkRcuWDmUwTqAF0Ou/P60yimzamjzxrlxkPtZSAd+oBMjlrUnB8YLOYaNLSYnTTaY3pth+yl9TfdW8clUJ8KlWAzH72kEiPKosf2fv2lIBZyMhACgzM59Bq0ALyG9B4wqZxc4pN0EiADOhmdCPKrf2cxIuhmAIgx8h+tUrvVM2nZBcG+dGWNdRCyZHWQPOrz2E4Hf7klVVxcfwkOpGbKJUkEjSGMifjUZY6VjSyWefY3EFXYbZmPnuT+tS4TE90zoVOjsDHMgwSJ5GKYWeFqMQ+YlioeUOmVgfCSASCp1I1105U1432dtu2dWW1mLEg7Fg3KTpI3j1o18tI+raxDwe6qNcLMBmKxPkDPkKkwb/6tiNih1Gx8cjWgsZZFu6EZ1CmBKgtqZAjyzAgyZGtd9ydCjKZDHwnXwasPUdPKmeNiqSY14jxB0vWgp0YqCOoZiDR3FccLaZiM0HaY5E/lVZN0kqWMlYInWOY+vzqfH483EyED1HoRsfXrU9O41Ft4XfFwI2sFZ89Y+dGdoMX3KM4E5F26mY+FJey94EIg3VRyiiO2eNRQ6MCfCCQOkz86m4b3YIvegCxiZg+R/wDmjsfc8K+6qvh+KRoU05a6wY0+Qo7iHF5VYWBpuddvLSs4OyqGQu004S3if98zVUs8UB3BHpBp5wriaS/tE9I8z7qDTQGLuDX2Rt4BP/zTa6r3PCp5+1VdwgKKcxPh3Gh5cvdTTCcRZQco8OysD7q64Y6OaUh52ZwTAstxs1xjpPr9K9N4TgVs2wi+89Tzqn/4e8LuHNiL8FpKpG0cz+Xxq8Oa6H6JIiv3R1qHvxWmyrvqTyoG61xzAOUeVPEDGaYgVIeqmaSNh42LE+ZNbt4lk3p6ADdseGh8t4aTCv6/dP5fCqyb3dvlXUxvV/F1byNbce0I/rXmvEMHdsO6GQwPhJ2YciOtI0+Ar8nD4u+9022IFsCorl2bbNIgGOtds3iGc+Mb+lccPw9nO5HssdV5T6UGmFHZtK4VluZesRqaOWzcTLA7wHn5UrD2jc7q2hOUztpHr600/wA2tqYJyEcjW4NYVcyLq6gSfKg7l9BehVC6axzFRYxBegO+kg7+dT4q2iZWiT+mlawqglscLRDFfCTE+v8Aes4jh7PtRDMOXT960swHaBLl04c2zptMcqfo6MYy7daIOBTgcS9gSimJkTzjz869CwmIDorjZgD8aqvFSFskiNB+VSf4f4249l0uiCjkr5o2vxDT8RQ8hUWWdzXVhormsWt4ATlJM8q5v6kDlvU1nUVyV8QpkwM6LBVn5Us4/gEv2yQpDqJE7kcx59f70XfeWgbD61JZucqwKPPP8sP/APVqyrm/AbBJPj35EfpWqwKPCxiXuOod2aTzJP8AarfgeFWVtO4tIWBugMwzEBSY9qegrKyvPR0Mj7UKO5taA+DmAeS/rXPZC2FUhRAk/MrW6ynf2miIMJjbgU2wxyG5ckb/AP6k6Ttr0q4462CiAgEZk312YEfSsrKvH7v6FfAB2gvtZQ92xEqeZMeE7TOXYbVVMNjrjPaYsScq68/aO55+vKsrKWX3GQ/4BcN4oLsXAUYnOA2sjadt+VNOHOyXQEZlBLaBmA0ZlECdPCqjTpWqyhP7RXyip9lcW9xr2dsxAXUwW1DbtuR6mmP+Ig8No/hS6R5HvbAn4MR763WVy/8Asi3/AEKZhL7G3dadSBOggkjcjYnU6+dW3A8Ptd0jd2s96yzA2I19N996ysrsJldwWJZruRzmUXGgMA2WNoJ1X3Uuu3SMwB0AeOe1wAa9Y51lZWfBvJb+wTEsxP4Pzrvtu5OJcHbKvziaysrjr5l4lTuKMzeQHzpx2f8AEWzax1rKyqyEj5JO0NhU7oqoUtmmNJiKDsOYYSdWAPLSayspUOi44DDqbIkTIjXXQAAfKjMNh0FuMoielZWV1HMeh9m2nDW/Q/Wj7p0NZWUTCtNWJPSiANBW6yqoVnIFauoCNq3WVQRAeAPyJAoLtyg+zo8eJbiQeYloPyrdZQYxTuJWhkuNHi61DwS0CiyAZj61usqcho8D0WgglQAar/ELYdyWANZWVl9rJZOY/wAgmH0uMOQiPLSi8UxyzJnKOdbrKlAp5FfBbpN5GnU7n31ZOJmHAGx3rKyrMD5YJxpipABIHST+GnXYm4c4E7yPdE1uspXyejj/AOFlzbetmsrKxwhNnlUjbj31lZWiBi/BmZPmanTet1lMYwmsrKysA//Z" alt="Gallery 2" className="rounded-xl shadow-lg" />
            <img src="data:image/jpeg;base64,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" alt="Gallery 3" className="rounded-xl shadow-lg" />
          </div>
        </section>

        {/* ---------- Customer Reviews ---------- */}
        <section id="reviews" className="py-20 bg-gray-100 text-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1470&q=80')",
          }}>
          <h2 className="text-4xl font-bold mb-12 text-black">Customer Reviews</h2>

          {/* Review Form */}
          <div className="max-w-xl mx-auto mb-12 bg-red p-8 rounded-2xl shadow-lg">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  reviewRef.current?.focus();
                }
              }}
              className="w-full border p-3 rounded-lg mb-4 text-black"
            />
            <textarea
              ref={reviewRef}
              placeholder="Write your review..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="w-full border p-3 rounded-lg mb-4 text-black"
            />
            <button
              onClick={addReview}
              className="bg-yellow-500 text-black px-6 py-3 rounded-lg shadow hover:scale-105 transition"
            >
              Submit Review
            </button>
          </div>


        </section>

        {/* ---------- Contact / Footer ---------- */}
        <section id="contact" className="py-20 text-center relative bg-cover bg-center"
          style={{
            backgroundImage:
              "url('data:image/jpeg;base64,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')",
          }}
        >

          <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
          <p className="mb-8 text-gray-300">Reach out via WhatsApp or Email for bookings and queries</p>
          <div className="flex flex-col md:flex-row justify-center gap-6 mb-10">
            <a href="https://wa.me/919084809460" target="_blank" className="flex items-center gap-2 bg-green-500 px-8 py-4 rounded-lg shadow-lg hover:scale-105 transition transform">
              <FaWhatsapp className="text-white" /> WhatsApp
            </a>
            <a href="mailto:info@hajj-umrah.com" className="flex items-center gap-2 bg-yellow-500 px-8 py-4 rounded-lg shadow-lg hover:scale-105 transition transform">
              <FaEnvelope className="text-white" /> Email
            </a>
            <a href="https://wa.me/919084809460" target="_blank" className="flex items-center gap-2 bg-blue-500 px-8 py-4 rounded-lg shadow-lg hover:scale-105 transition transform">
              <FaWhatsapp className="text-white" /> Phone no.91908480946
            </a>
          </div>
          <p className="text-gray-400">&copy; 2026 Hajj & Umrah Travel Agency.</p>
        </section>
      </main>

      {showBookingForm && (


        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

          <div className="bg-white p-8 rounded-xl w-96 relative z-50">

            <button
              onClick={() => setShowBookingForm(false)}
              className="absolute top-2 right-3 text-red-600 text-xl"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold mb-4 text-black">
              Book {selectedPackage}
            </h2>

            <input
              type="text"
              placeholder="Your Name"
              value={bookingName}
              onChange={(e) => setBookingName(e.target.value)}
              className="w-full border p-2 mb-3 rounded text-black"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-2 mb-3 rounded text-black"
            />

            <input
              type="tel"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border p-2 mb-3 rounded text-black"
            />

            <button
              onClick={async () => {
                console.log("button clicked");
                
                await handleSubmit();
                handlePayment(selectedPrice, selectedPackage);
              }}
              className="bg-green-600 text-white px-4 py-2 rounded w-full"
            >
              Pay ₹{selectedPrice}
            </button>
          </div>

        </div>




      )}
    </div>

  );


}
export default function Admin() {
  const bookings = [
    { name: "Suhail", phone: "9876543210", package: "Umrah Package" },
    { name: "Ali", phone: "9123456780", package: "Hajj Package" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <table className="border w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Name</th>
            <th className="p-2">Phone</th>
            <th className="p-2">Package</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b, i) => (
            <tr key={i} className="text-center">
              <td className="p-2">{b.name}</td>
              <td className="p-2">{b.phone}</td>
              <td className="p-2">{b.package}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
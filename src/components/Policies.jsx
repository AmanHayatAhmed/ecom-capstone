const policies = [
  { title: "Free Shipping", text: "On all orders above ₹499" },
  { title: "Free Returns", text: "Return within 7 days, no questions" },
  { title: "24/7 Support", text: "We are always here to help" },
];

function Policies() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 text-center">
      {policies.map((item) => (
        <div key={item.title} className="border rounded-lg p-6">
          <h3 className="font-semibold">{item.title}</h3>
          <p className="text-sm text-gray-600">{item.text}</p>
        </div>
      ))}
    </section>
  );
}

export default Policies;
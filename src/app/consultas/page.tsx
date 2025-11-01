// src/app/consultas/page.tsx
import Card from "@/components/Card";
import appointmentsData from "@/data/appointments.json";

export default function Consultas() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-green-800 mb-6 text-center">Consultas</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {appointmentsData.map((item) => (
          <Card key={item.id} title={item.title} description={item.description} link={item.link} />
        ))}
      </div>
    </div>
  );
}

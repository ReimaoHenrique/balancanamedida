// src/components/PlaceholderPage.tsx
interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage = ({ title }: PlaceholderPageProps) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-green-800 mb-6 text-center">{title}</h2>
      <p className="text-center text-gray-600">Esta página está em construção.</p>
    </div>
  );
};

export default PlaceholderPage;

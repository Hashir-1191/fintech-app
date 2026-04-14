export default function OnboardingSlide({ title, description }) {
  return (
    <div className="text-center space-y-4">

      <div className="w-40 h-40 mx-auto bg-indigo-100 rounded-2xl flex items-center justify-center">
        💳
      </div>

      <h2 className="text-xl font-semibold">{title}</h2>

      <p className="text-gray-500 text-sm px-4">
        {description}
      </p>
    </div>
  );
}
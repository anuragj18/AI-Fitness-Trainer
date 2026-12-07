function FeatureCard({ icon, title, description }) {
  return (
    <div className="authkit-card p-6 rounded-2xl transition hover:-translate-y-1">
      <div className="text-4xl text-[#C8DAF6]">{icon}</div>

      <h2 className="font-display text-2xl font-bold mt-4 text-[#EEF2F8]">
        {title}
      </h2>

      <p className="text-[#98A3B8] mt-3">
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;

import { useState } from "react";
import { TrendingUp, Save } from "lucide-react";

const ProgressForm = ({ onSave, loading }) => {
    const [formData, setFormData] = useState({
        weight: "",
        height: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        setFormData({
            weight: "",
            height: ""
        });
    };

    const inputClass = "w-full rounded-xl px-4 py-3 text-sm sm:text-base outline-none transition";

    return (
        <div className="authkit-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl authkit-icon-tile flex items-center justify-center">
                    <TrendingUp size={18} className="text-[#C8DAF6]" />
                </div>

                <h2 className="font-display text-lg sm:text-xl font-bold text-[#EEF2F8]">
                    Add Today&apos;s Progress
                </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="number"
                    name="weight"
                    placeholder="Weight (kg)"
                    value={formData.weight}
                    onChange={handleChange}
                    className={inputClass}
                    required
                />

                <input
                    type="number"
                    name="height"
                    placeholder="Height (cm)"
                    value={formData.height}
                    onChange={handleChange}
                    className={inputClass}
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="btn-authkit-primary w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold disabled:opacity-50"
                >
                    <Save size={16} />
                    {loading ? "Saving..." : "Save Progress"}
                </button>
            </form>
        </div>
    );
};

export default ProgressForm;

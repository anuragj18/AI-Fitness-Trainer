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

    const inputStyle = {
        backgroundColor: "#F4F7F2",
        border: "1px solid #DCE6D7",
        color: "#1B221F"
    };

    const focusHandlers = {
        onFocus: (e) => (e.target.style.borderColor = "#16423C"),
        onBlur: (e) => (e.target.style.borderColor = "#DCE6D7")
    };

    return (

        <div
            className="rounded-2xl shadow-sm p-5 sm:p-6"
            style={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E9E1" }}
        >

            <div className="flex items-center gap-2 mb-5">

                <div

                    className="w-9 h-9 rounded-xl flex items-center justify-center"

                    style={{ backgroundColor: "#EFF4EC" }}

                >

                    <TrendingUp size={18} style={{ color: "#16423C" }} />

                </div>

                <h2

                    className="font-display text-lg sm:text-xl font-bold"

                    style={{ color: "#16423C" }}

                >

                    Add Today's Progress

                </h2>

            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-4"
            >

                <input
                    type="number"
                    name="weight"
                    placeholder="Weight (kg)"
                    value={formData.weight}
                    onChange={handleChange}
                    className={inputClass}
                    style={inputStyle}
                    {...focusHandlers}
                    required
                />

                <input
                    type="number"
                    name="height"
                    placeholder="Height (cm)"
                    value={formData.height}
                    onChange={handleChange}
                    className={inputClass}
                    style={inputStyle}
                    {...focusHandlers}
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
                    style={{ backgroundColor: "#16423C" }}
                >
                    <Save size={16} />
                    {loading ? "Saving..." : "Save Progress"}
                </button>

            </form>

        </div>

    );

};

export default ProgressForm;
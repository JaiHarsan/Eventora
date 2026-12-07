
import { useState } from "react";
import { Input } from "@/component/ui/input";
import { Label } from "@/component/ui/label";
import { Button } from "@/component/ui/button";

function Settings() {
    const [name, setName] = useState("Student User");
    const [email, setEmail] = useState("student@eventora.com");
    const [saved, setSaved] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSaved(true);
    };

    return (
        <div className="space-y-6">

            <div>
                <h2 className="text-2xl font-bold text-slate-900">
                    Settings
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                    Update your basic profile preferences.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="max-w-md space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >

                {saved && (
                    <p className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-700">
                        Settings saved successfully!
                    </p>
                )}

                <div>
                    <Label htmlFor="name" className="text-slate-700">
                        Name
                    </Label>

                    <Input
                        id="name"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            setSaved(false);
                        }}
                        className="mt-2 border-slate-300 focus-visible:ring-blue-500"
                    />
                </div>

                <div>
                    <Label htmlFor="email" className="text-slate-700">
                        Email
                    </Label>

                    <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setSaved(false);
                        }}
                        className="mt-2 border-slate-300 focus-visible:ring-blue-500"
                    />
                </div>

                <Button
                    type="submit"
                    className="bg-blue-600 text-white hover:bg-blue-700"
                >
                    Save Changes
                </Button>

            </form>
        </div>
    );
}

export default Settings;

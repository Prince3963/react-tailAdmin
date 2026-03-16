import { useState } from "react";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Select from "../form/Select";
import { toast } from "react-toastify";
import PageBreadcrumb from "../common/PageBreadCrumb";
import { ApiServices } from "../api/ApiServices";

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [emergencyMobileNumber, setemErgencyMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [gender, setGender] = useState("1");

  const Roles = [
    { id: 1, name: "Admin" },
    { id: 2, name: "Partner" },
    { id: 3, name: "Employee" },
  ];

  const Gender = [
    { id: 1, name: "Male" },
    { id: 2, name: "Female" },
    { id: 3, name: "Others" }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const RegistrationFields = {
      username: firstname + lastname,
      firstName: firstname,
      lastName: lastname,
      email: email,
      passwordHash: password,
      mobileNumber:mobileNumber,
      emergencyMobileNumber:emergencyMobileNumber,
      role: Number(role),
      gender: Number(gender),
    };

    try {
      await ApiServices.post("/Users/AddUser", RegistrationFields);

      toast.success("Registration success");

      setFirstname("");
      setLastname("");
      setEmail(""); 
      setPassword("");
      setRole("");
      setMobileNumber("");
      setemErgencyMobileNumber("");
      setGender("");  
    } catch (error: any) {
      toast.success(error.response.data || "Registration Failed");
      toast.error("Error occured...");
    }
  };

  const roleOptions = Roles.map((r) => ({
    value: String(r.id),
    label: r.name,
  }));

  const genderOptions = Gender.map((g) => ({
    value: String(g.id),
    label: g.name,
  }))

  return (
    <>
      <div className="mb-5 w-full sm:mb-8">
        <PageBreadcrumb
          items={[{ label: "Home", path: "/" }, { label: "Registeration" }]}
        />
        <h1 className="mb-2 w-full font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
          Register User
        </h1>
        <p className="text-sm w-full text-gray-500 dark:text-gray-400">
          Register your user
        </p>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 m-2">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* First Name */}
              <div>
                <Label htmlFor="firstname">
                  First Name<span className="text-error-500">*</span>
                </Label>
                <Input
                  id="firstname"
                  name="firstname"
                  type="text"
                  value={firstname}
                  onChange={(e) => setFirstname(e.target.value)}
                  placeholder="Enter your first name"
                />
              </div>

              {/* Last Name */}
              <div>
                <Label htmlFor="lastname">
                  Last Name<span className="text-error-500">*</span>
                </Label>
                <Input
                  id="lastname"
                  name="lastname"
                  type="text"
                  value={lastname}
                  onChange={(e) => setLastname(e.target.value)}
                  placeholder="Enter your last name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Email */}
              <div>
                <Label htmlFor="email">
                  Email<span className="text-error-500">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              {/* Password */}
              <div>
                <Label htmlFor="password">
                  Password<span className="text-error-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={showPassword ? "text" : "password"}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                  >
                    {showPassword ? (
                      <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    ) : (
                      <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Mobile Number */}
              <div>
                <Label htmlFor="mobileNumber">
                  Mobile Number<span className="text-error-500">*</span>
                </Label>
                <Input
                  id="mobileNumber"
                  name="mobileNumber"
                  type="text"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="Enter your first name"
                />
              </div>

              {/* Emergency Mobile Number */}
              <div>
                <Label htmlFor="emergencyMobileNumber">
                  Emergency Mobile Number<span className="text-error-500">*</span>
                </Label>
                <Input
                  id="emergencyMobileNumber"
                  name="emergencyMobileNumber"
                  type="text"
                  value={emergencyMobileNumber}
                  onChange={(e) => setemErgencyMobileNumber(e.target.value)}
                  placeholder="Enter your last name"
                />
              </div>
            </div>

            {/* Gender */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="role">
                  Gender<span className="text-error-500">*</span>
                </Label>

                <Select
                  options={genderOptions}
                  onChange={(value) => setGender(value)}
                  className="cursor-pointer"
                />
              </div>

              {/* Role */}
              <div>
                <Label htmlFor="role">
                  Role<span className="text-error-500">*</span>
                </Label>

                <Select
                  options={roleOptions}
                  onChange={(value) => setRole(value)}
                  className="cursor-pointer"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
              >
                Sign Up
              </button>

              <button
                type="button"
                className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-red-500 shadow-theme-xs hover:bg-red-600"
              >
                Clear
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

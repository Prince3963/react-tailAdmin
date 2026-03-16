import { useState } from "react";
import { useNavigate } from "react-router"; // FIX: correct package
import PageBreadcrumb from "../common/PageBreadCrumb";
import Label from "../form/Label";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import ConfirmModel from "../common/ConfirmModel";

function AddProject() {
  // Modal warning state
  const [warning, setWarning] = useState(false);

  // Main form state (all form values stored here)
  const [formData, setFormData] = useState({
    Name: "",
    Description: "",
    ClientName: "",
    ProjectValue: "",
    StartDate: "",
    EndDate: "",
    TechnologyStack: "",
    ManagerName: "",
    ManagerEmail: "",
    ManagerContact: "",
    LeaveApplyWay: "",
    ClientManagerName: "",
    ClientManagerEmail: "",
    ClientManagerContact: "",
    MobileNumberUsed: "",
    IsToolUsed: false,
  }); 

  const navigate = useNavigate();

  // Generic change handler for all inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Toggle tool usage
  const toggleTools = () => {
    setFormData((prev) => ({
      ...prev,
      IsToolUsed: !prev.IsToolUsed,
    }));
  };

  // Validation: check if any required field is empty
  const isIncomplete = () =>
    !formData.Name ||
    !formData.Description ||
    !formData.ClientName ||
    !formData.ProjectValue ||
    !formData.StartDate ||
    !formData.EndDate ||
    !formData.TechnologyStack ||
    !formData.ManagerName ||
    !formData.ManagerEmail ||
    !formData.ManagerContact ||
    !formData.LeaveApplyWay ||
    !formData.ClientManagerName ||
    !formData.ClientManagerEmail ||
    !formData.ClientManagerContact ||
    !formData.MobileNumberUsed;

  // If user confirms leaving
  const confirmLeavePage = () => {
    setWarning(false);
    navigate("/project");
  };

  // If user cancels leaving
  const cancelLeavePage = () => {
    setWarning(false);
  };

  // Click "View Projects"
  const handleViewProject = () => {
    if (isIncomplete()) {
      setWarning(true);
      return;
    }

    navigate("/project");
  };

  return (
    <div>
      {/* Header */}
      <div className="m-2 flex justify-between">
        <PageBreadcrumb
          items={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/project" },
            { label: "Add Project" },
          ]}
        />

        <Button onClick={handleViewProject}>View Projects</Button>
      </div>

      {/* Form Container */}
      <div className="min-h-screen mx-auto w-full max-w-7xl space-y-6 rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-8">
        {/* Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5 w-full">
            <Label>Project Name *</Label>

            <Input
              type="text"
              name="Name"
              value={formData.Name}
              onChange={handleChange} 
              placeholder="Enter project name"
            />
          </div>

          <div className="space-y-5 w-full">
            <Label>Description *</Label>

            <Input
              type="text"
              name="Description"
              value={formData.Description}
              onChange={handleChange} 
              placeholder="Enter description"
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5 w-full">
            <Label>Client Name *</Label>

            <Input
              type="text"
              name="ClientName"
              value={formData.ClientName}
              onChange={handleChange}
              placeholder="Enter client name"
            />
          </div>

          <div className="space-y-5 w-full">
            <Label>Project Value *</Label>

            <Input
              type="text"
              name="ProjectValue"
              value={formData.ProjectValue}
              onChange={handleChange}
              placeholder="Enter project value"
            />
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5 w-full">
            <Label>Start Date *</Label>

            <Input
              type="datetime-local"
              name="StartDate"
              value={formData.StartDate}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-5 w-full">
            <Label>End Date *</Label>

            <Input
              type="datetime-local"
              name="EndDate"
              value={formData.EndDate}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Row 4 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5 w-full">
            <Label>
              Technology <span className="text-error-500">*</span>
            </Label>
            <Input
              type="text"
              value={formData.TechnologyStack}
              onChange={handleChange}
              placeholder="Enter technology name"/>
          </div>

          <div className="space-y-5 w-full">
            <Label>
              Manager name <span className="text-error-500">*</span>
            </Label>
            <Input
              type="text"
              value={formData.ManagerName}
              onChange={handleChange}
              placeholder="Enter manager name"/>
          </div>
        </div>

        {/* Row 5 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5 w-full">
            <Label>
              Manager email <span className="text-error-500">*</span>
            </Label>
            <Input
              type="text"
              value={formData.ManagerEmail}
              onChange={handleChange}
              placeholder="Enter manager email"/>
          </div>

          <div className="space-y-5 w-full">
            <Label>
              Manager contact <span className="text-error-500">*</span>
            </Label>
            <Input
              type="text"
              value={formData.ManagerContact}
              onChange={handleChange}
              placeholder="Enter manager email"/>
          </div>
        </div>

        {/* Row 6 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5 w-full">
            <Label>
              Leave apply way <span className="text-error-500">*</span>
            </Label>
            <Input
              type="text"
              value={formData.LeaveApplyWay}
              onChange={handleChange}
              placeholder="Enter leave apply way"
            />
          </div>

          <div className="space-y-5 w-full">
            <Label>
              Client manager name <span className="text-error-500">*</span>
            </Label>
            <Input
              type="text"
              value={formData.ClientManagerName}
              onChange={handleChange}
              placeholder="Enter client manager name"
            />
          </div>
        </div>

        {/* Row 7 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5 w-full">
            <Label>
              Client manager email <span className="text-error-500">*</span>
            </Label>
            <Input
              type="text"
              value={formData.ClientManagerEmail}
              onChange={handleChange}
              placeholder="Enter client manager email"
            />
          </div>

          <div className="space-y-5 w-full">
            <Label>
              Client manager contact <span className="text-error-500">*</span>
            </Label>
            <Input
              type="text"
              value={formData.ClientManagerContact}
              onChange={handleChange}
              placeholder="Enter client manager contact"
            />
          </div>
        </div>

        {/* Row 8 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5 w-full">
            <Label>
              Used Mobile number <span className="text-error-500">*</span>
            </Label>
            <Input
              type="text"
              value={formData.MobileNumberUsed}
              onChange={handleChange}
              placeholder="Enter used mobile number"
            />
          </div>

          {/* Tools Toggle */}
          <div className="flex items-center gap-4">
            <Button
              onClick={toggleTools}
              className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                formData.IsToolUsed ? "bg-blue-600" : "bg-gray-500"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white ${
                  formData.IsToolUsed ? "translate-x-5" : "translate-x-1"
                }`}
              />
            </Button>

            <span className="text-sm font-semibold">
              {formData.IsToolUsed ? "Yes" : "No"}
            </span>
          </div>

          {/* Save Button */}
        </div>
          <div className="flex justify-center">
            <Button className="font-bold m-2">Save</Button>
          </div>
      </div>

      {/* Warning Modal */}
      <ConfirmModel
        isOpen={warning}
        title="Unsaved Changes"
        message="Some fields are empty. Are you sure you want to leave this page?"
        type="warning"
        onConfirm={confirmLeavePage}
        onCancel={cancelLeavePage}
      />
    </div>
  );
}

export default AddProject;

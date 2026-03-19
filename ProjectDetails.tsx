import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { ApiServices } from "../api/ApiServices";
import { Project } from "./Model/ProjectModel";
import PageBreadcrumb from "../common/PageBreadCrumb";
import Label from "../form/Label";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Select from "../form/Select";

function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState<Project | null>(null);

  const ProjectStatusMap: Record<number, string> = {
    1: "Active",
    2: "Completed",
    3: "On Hold",
    4: "Cancelled",
  };

  useEffect(() => {
    if (id) fetchProject();
  }, [id]);

  useEffect(() => {
    if (project) {
      setFormData(project);
    }
  }, [project]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    if (!formData) return;

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]:
        name === "isSmooth"
          ? value === "true"
          : name === "projectValue" || name === "status"
            ? Number(value)
            : value,
    });
  };

  
  const fetchProject = async () => {
    try {
      const data = await ApiServices.get<Project>(`/Projects/Id?id=${id}`);
      setProject(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      const payload = { ...formData };
      await ApiServices.put<Project>(
        `/Projects/UpdateProject?id=${id}`,
        payload,
      );
      setProject(formData);
      setIsEditMode(false);
    } catch (err) {
      console.error(err);
    }
  };

  const statusOptions = [
    { value: "1", label: "Active" },
    { value: "2", label: "Completed" },
    { value: "3", label: "On Hold" },
    { value: "4", label: "Cancelled" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="m-2 flex justify-between">
        <PageBreadcrumb
          items={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/project" },
            { label: "Project Details" },
          ]}
        />
        <Button onClick={() => setIsEditMode(!isEditMode)}>
          {isEditMode ? "Cancel" : "Edit Project"}
        </Button>
      </div>

      {/* Container */}
      <div className="min-h-screen mx-auto w-full max-w-7xl space-y-6 rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-8">
        {!project ? (
          <div className="text-center text-gray-400">Loading...</div>
        ) : (
          <>
            {/* Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label>Project Name</Label>
                {isEditMode ? (
                  <Input
                    name="name"
                    value={formData?.name || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.name}
                  </div>
                )}
              </div>

              <div>
                <Label>Client Name</Label>
                {isEditMode ? (
                  <Input
                    name="clientName"
                    value={formData?.clientName || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.clientName}
                  </div>
                )}
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label>Description</Label>
                {isEditMode ? (
                  <Input
                    name="description"
                    value={formData?.description || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.description}
                  </div>
                )}
              </div>

              <div>
                <Label>Project Value</Label>
                {isEditMode ? (
                  <Input
                    name="projectValue"
                    value={formData?.projectValue || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    ${project.projectValue}
                  </div>
                )}
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label>Technology Stack</Label>
                {isEditMode ? (
                  <Input
                    name="technologyStack"
                    value={formData?.technologyStack || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.technologyStack}
                  </div>
                )}
              </div>

              <div>
                <Label>Manager Name</Label>
                {isEditMode ? (
                  <Input
                    name="managerName"
                    value={formData?.managerName || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.managerName}
                  </div>
                )}
              </div>
            </div>

            {/* Row 4 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label>Start Date</Label>
                {isEditMode ? (
                  <Input
                    name="startDate"
                    value={formData?.startDate?.split("T")[0] || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {new Date(project.startDate).toLocaleDateString()}
                  </div>
                )}
              </div>

              <div>
                <Label>End Date</Label>
                {isEditMode ? (
                  <Input
                    name="endDate"
                    value={formData?.endDate || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {new Date(project.endDate).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>

            {/* Row 5 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label>Status</Label>
                {isEditMode ? (
                  <Select
                    options={statusOptions}
                    defaultValue={formData?.status?.toString() || ""}
                    onChange={(value) =>
                      setFormData({
                        ...formData!,
                        status: Number(value),
                      })
                    }
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {ProjectStatusMap[project.status] || "Unknown"}
                  </div>
                )}
              </div>

              <div>
                <Label>Is Smooth</Label>{" "}
                {isEditMode ? (
                  <Select
                    options={[
                      { value: "true", label: "Smooth" },
                      { value: "false", label: "Issue" },
                    ]}
                    defaultValue={formData?.isSmooth ? "true" : "false"}
                    onChange={(value) =>
                      setFormData({
                        ...formData!,
                        isSmooth: value === "true",
                      })
                    }
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {" "}
                    {project.isSmooth ? "Smooth" : "Issue"}{" "}
                  </div>
                )}
              </div>
            </div>

            {/* Row 6 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label>Manager Email</Label>
                {isEditMode ? (
                  <Input
                    name="managerEmail"
                    value={formData?.managerEmail || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.managerEmail}
                  </div>
                )}
              </div>

              <div>
                <Label>Manager Contact</Label>
                {isEditMode ? (
                  <Input
                    name="managerContact"
                    value={formData?.managerContact || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.managerContact}
                  </div>
                )}
              </div>
            </div>

            {/* Row 7 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label>Client Manager Name</Label>
                {isEditMode ? (
                  <Input
                    name="clientManagerName"
                    value={formData?.clientManagerName || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.clientManagerName}
                  </div>
                )}
              </div>

              <div>
                <Label>Client Manager Email</Label>
                {isEditMode ? (
                  <Input
                    name="clientManagerEmail"
                    value={formData?.clientManagerEmail || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.clientManagerEmail}
                  </div>
                )}
              </div>
            </div>

            {/* Row 8 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label>Client Manager Contact</Label>
                {isEditMode ? (
                  <Input
                    name="clientManagerContact"
                    value={formData?.clientManagerContact || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.clientManagerContact}
                  </div>
                )}
              </div>

              <div>
                <Label>Leave Apply Way</Label>
                {isEditMode ? (
                  <Input
                    name="leaveApplyWay"
                    value={formData?.leaveApplyWay || ""}
                    onChange={handleChange}
                    className="p-2 border text-gray-400 font-bold rounded-lg w-full"
                  />
                ) : (
                  <div className="p-2 border rounded-lg text-gray-400 font-bold">
                    {project.leaveApplyWay}
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            {isEditMode && (
              <div className="flex justify-center pt-6 gap-4">
                <Button onClick={handleUpdate}>Save</Button>
                <Button
                  onClick={() => {
                    setIsEditMode(false);
                    setFormData(project);
                  }}
                >
                  Cancel
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default ProjectDetails;

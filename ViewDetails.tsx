import { useLocation, useNavigate } from "react-router";
import Label from "../form/Label";
import Button from "../ui/button/Button";
import PageBreadcrumb from "../common/PageBreadCrumb";

interface Project {
    Id: number;
    Name: string;
    Description: string;
    ClientName: string;
    ProjectValue: number;
    Status: string;
    TechnologyStack: string;
    ManagerName: string;
    StartDate: string;
    EndDate: string;
    IsSmooth: boolean;
    ManagerEmail: string;
    ManagerContact: string;
    LeaveApplyWay: string;
    ClientManagerName: string;
    ClientManagerEmail: string;
    ClientManagerContact: string;
}
 
export default function ViewDetails() {
    const location = useLocation();
    const navigate = useNavigate();

    const project = location.state as Project | null;

    if(!project) {
        return <div className="p-6">No Project Data Found</div>;
    }

    return (
        <div>
            <div className="flex justify-between m-2">

                <PageBreadcrumb 
                    items={[
                        {label: "Home", path: "/"},
                        {label: "Project", path: "/project"},
                        {label: "View Details"}
                    ]}
                />
                <Button className="px-6 py-2">
                    Save
                </Button>
            </div>

            <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-6 py-8 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">

                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-8">
                    Project Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div>
                        <Label className="text-gray-500 text-sm">Client Name</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.ClientName}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Project Name</Label>
                        <p className="font-medium  text-gray-800 rounded outline-1 p-2 dark:text-white">{project.Name}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Description</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.Description}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Project Value</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">${project.ProjectValue}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Technology</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.TechnologyStack}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Manager Name</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.ManagerName}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Start Date</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.StartDate}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">End Date</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.EndDate}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Manager Email</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.ManagerEmail}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Manager Contact</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.ManagerContact}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Status</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.Status}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Is Smooth</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">
                            {project.IsSmooth ? "Smooth" : "Issue"}
                        </p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Leave Apply Way</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.LeaveApplyWay}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Client Manager Name</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.ClientManagerName}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Client Manager Email</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.ClientManagerEmail}</p>
                    </div>

                    <div>
                        <Label className="text-gray-500 text-sm">Client Manager Contact</Label>
                        <p className="font-medium text-gray-800 rounded outline-1 p-2 dark:text-white">{project.ClientManagerContact}</p>
                    </div>
                </div>

                <div className="mt-10 justify-center flex">
                    <Button onClick={() => navigate(-1)} className="px-6 py-2">
                        Back
                    </Button>
                </div>
            </div>
        </div>
    );
}
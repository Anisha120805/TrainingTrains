import { useEffect, useState } from "react";

import {
  Users,
  BookOpen,
  Briefcase,
  GraduationCap,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import {
  getEnquiries,
  updateEnquiryStatus,
} from "../services/firestoreService";

import DashboardCard from "../components/DashboardCard";

const Admin = () => {
  const {
    currentUser,
    isAdmin,
    loadingAuth,
  } = useAuth();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEnquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getEnquiries();

      setEnquiries(data);
    } catch (error) {
      console.error(error);

      setError(
        "Unable to load enquiries. Please check your admin permissions and connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!loadingAuth && isAdmin) {
      loadEnquiries();
    } else if (!loadingAuth) {
      setLoading(false);
    }
  }, [loadingAuth, isAdmin]);

  const handleStatusChange = async (id, status) => {
    try {
      await updateEnquiryStatus(id, status);

      setEnquiries((previous) =>
        previous.map((item) =>
          item.id === id
            ? { ...item, status }
            : item
        )
      );
    } catch (error) {
      alert(
        "Unable to update enquiry status."
      );
    }
  };

  if (loadingAuth) {
    return (
      <section className="loading-page">
        Loading authentication...
      </section>
    );
  }

  if (!currentUser || !isAdmin) {
    return (
      <section className="access-denied">
        <ShieldAlert size={60} />

        <h1>Access Denied</h1>

        <p>
          You do not have administrator permission to
          access this page.
        </p>
      </section>
    );
  }

  return (
    <section className="admin-page">
      <div className="admin-header">
        <div>
          <span>ADMINISTRATION</span>

          <h1>TrainingTrains Dashboard</h1>

          <p>
            Logged in as{" "}
            <strong>{currentUser.email}</strong>
          </p>
        </div>

        <button
          className="secondary-btn"
          onClick={loadEnquiries}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="dashboard-grid">
        <DashboardCard
          title="Total Enquiries"
          value={enquiries.length}
          icon={<Users />}
        />

        <DashboardCard
          title="Total Courses"
          value="6"
          icon={<BookOpen />}
        />

        <DashboardCard
          title="Total Services"
          value="8"
          icon={<Briefcase />}
        />

        <DashboardCard
          title="Total Programs"
          value="25+"
          icon={<GraduationCap />}
        />
      </div>

      <div className="admin-table-card">
        <div className="table-header">
          <div>
            <h2>Student Enquiries</h2>

            <p>
              Latest enquiries submitted through the
              website.
            </p>
          </div>
        </div>

        {loading && (
          <div className="table-loading">
            Loading enquiries...
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!loading &&
          !error &&
          enquiries.length === 0 && (
            <div className="empty-state">
              No enquiries found.
            </div>
          )}

        {!loading &&
          !error &&
          enquiries.length > 0 && (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Course</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {enquiries.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>

                      <td>{item.email}</td>

                      <td>{item.phone}</td>

                      <td>{item.course}</td>

                      <td>
                        {item.message || "-"}
                      </td>

                      <td>
                        <select
                          value={
                            item.status || "New"
                          }
                          onChange={(e) =>
                            handleStatusChange(
                              item.id,
                              e.target.value
                            )
                          }
                        >
                          <option value="New">
                            New
                          </option>

                          <option value="Contacted">
                            Contacted
                          </option>

                          <option value="In Progress">
                            In Progress
                          </option>

                          <option value="Completed">
                            Completed
                          </option>
                        </select>
                      </td>

                      <td>
                        {item.createdAt?.toDate
                          ? item.createdAt
                              .toDate()
                              .toLocaleDateString()
                          : "Pending"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </div>
    </section>
  );
};

export default Admin;
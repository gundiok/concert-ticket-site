import { data, redirect } from "react-router";

export const checkInAction = async ({ params }) => {
  const orderNumber = params.orderNumber;
  const token = localStorage.getItem("adminToken");
  if (!token) {
    return redirect(`/admin?redirectTo=/checkin/${orderNumber}`);
  }

  const response = await fetch(`/api/admin/checkin/${orderNumber}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401) {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    return redirect(`/admin?redirectTo=/checkin/${orderNumber}`);
  }

  if (response.status === 409) {
    return null;
  }

  if (!response.ok) {
    const error = await response.json();
    const errorMessage =
      error.message ?? "Something went wrong, please scan again";

    throw data({ message: errorMessage }, { status: response.status });
  }

  return response.json();
};

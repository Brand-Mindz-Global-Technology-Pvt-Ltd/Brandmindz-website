"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye } from "lucide-react";
import { AdminPage } from "../AdminClient";
import { enquiryApi, type Enquiry } from "@/lib/admin-api";
import { selectedService } from "@/lib/enquiry-service";

function field(item: Enquiry, ...keys: string[]) {
  const value = keys.map((key) => item[key]).find((candidate) => typeof candidate === "string" && candidate.trim());
  return typeof value === "string" ? value : "-";
}

function sourceField(item: Enquiry) {
  const source = field(item, "source");
  if (source !== "-") return source;
  return item.message?.includes("Tirunelveli Service Popup") ? "Tirunelveli Service Popup" : "-";
}

export default function EnquiriesPage() {
  const [items, setItems] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void enquiryApi.list().then((result) => setItems(result.data || [])).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <AdminPage>
      <div className="admin-header"><h1 className="admin-title">Enquiries</h1></div>
      <div className="admin-card">
        <table className="admin-table admin-enquiries-table">
          <thead>
            <tr>
              <th>Name</th><th>Company Name</th><th>Email</th><th>Phone</th><th>Selected Service</th>
              <th>Source</th><th>Location</th><th>Date</th><th />
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={9}>Loading...</td></tr> : items.length === 0 ? <tr><td colSpan={9}>No enquiries found</td></tr> : items.map((item) => (
              <tr key={item.enq_id}>
                <td>{item.name}</td>
                <td>{item.company_name || "-"}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td>{selectedService(item)}</td>
                <td>{sourceField(item)}</td>
                <td>{item.location}</td>
                <td>{item.created_at}</td>
                <td><Link href={`/admin/enquiries/${item.enq_id}`} className="admin-icon-btn" aria-label={`View enquiry ${item.enq_id}`}><Eye size={16} /></Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminPage>
  );
}

"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPage } from "../../AdminClient";
import { enquiryApi, type Enquiry } from "@/lib/admin-api";
import { selectedService } from "@/lib/enquiry-service";
export default function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [item, setItem] = useState<Enquiry>();
  const [id, setId] = useState("");
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    void params.then(({ id: value }) => {
      setId(value);
      return enquiryApi.byId(value).then((result) => setItem(result.data?.[0]));
    });
  }, [params]);
  if (!item) return <AdminPage><p>Loading...</p></AdminPage>;
  const change = (key: string, value: string) => setItem({ ...item, [key]: value });
  const keys = ["name", "email", "phone", "company_name", "designation", "location", "source", "sourcePage", "source_page", "message"];
  return (
    <AdminPage>
      <div className="admin-header">
        <h1 className="admin-title">Enquiry Details</h1>
        <button className="admin-btn" onClick={async () => {
          if (editing) await enquiryApi.update({ ...item, enq_id: Number(id) });
          setEditing(!editing);
        }}>{editing ? "Save" : "Edit"}</button>
      </div>
      <div className="admin-card admin-form">
        <div><span>Selected Service</span><p>{selectedService(item)}</p></div>
        {keys.map((key) => (
          <label key={key}>
            {key === "company_name" ? "Company Name" : key.replaceAll("_", " ")}
            {editing ? (key === "message" ? (
              <textarea value={String(item[key] || "")} onChange={(event) => change(key, event.target.value)} />
            ) : (
              <input value={String(item[key] || "")} onChange={(event) => change(key, event.target.value)} />
            )) : <p>{String(item[key] || "-")}</p>}
          </label>
        ))}
        <button onClick={() => router.back()}>Back</button>
      </div>
    </AdminPage>
  );
}

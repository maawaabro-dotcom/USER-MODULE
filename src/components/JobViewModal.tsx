// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
// import { toast } from "react-toastify";
// import type { RootState } from "../store";
// import { GetgetCandidateOTRAS } from "../services/apiHelpers";
// import { setOtrCandidateId } from "../store/slice/OtruserData";

// interface JobViewModalProps {
//   open: boolean;
//   onClose: () => void;
//   job: any;
// }

// const JobViewModal: React.FC<JobViewModalProps> = ({ open, onClose, job }) => {
//   const navigate = useNavigate();
// const dispatch = useDispatch();
//   const [data, setData] = useState<any>(null);
//   const [loading] = useState<boolean>(false);
//  const otrId = localStorage.getItem("otrNumber");
//   // ✅ Get user candidateId from Redux
//   const candidateId = useSelector((state: RootState) => state.user.candidateId);
//  console.log(candidateId)

//   // 🚫 Don't render if modal is closed
//   if (!open) return null;

 
//   useEffect(() => {
//     const fetchCandidateDetails = async () => {
//       try {
//         const response = await GetgetCandidateOTRAS({ candidateId });
//         console.log("✅ Candidate OTRAS data:", response.data);
//         setData(response.data);
//         localStorage.setItem("otrCondidateId",response?.data?.id);
//         dispatch(setOtrCandidateId({ otrCondidateId:response?.data?.id }));
//       } catch (err: any) {
//         console.error("❌ Failed to fetch OTRAS data:", err);
//         toast.error("Failed to load OTRAS details. Please try again.");
//       } finally {
//         // setLoading(false);
//       }
//     };

//     if (candidateId) fetchCandidateDetails();
//   }, [candidateId]);

//   /* -------------------------------------------------------------------------- */
//   /* 🚀 Apply Button Handler                                                    */
//   /* -------------------------------------------------------------------------- */
//   const handleApply = () => {
//     onClose();

//     // ✅ Check if OTRAS ID exists
//     if (otrId !== null) {
//       toast.success("✅ Redirecting to Job Application Form...");
//       navigate("/jobApplicationForm", { state: { otrasId: data.otrasId, job } });
//     } else {
//       // ❌ User hasn’t done OTR
//       toast.info(
//         "📝 Please complete your One-Time Registration (OTR) before applying. You only need to do this once."
//       );
//       navigate("/otr");
//     }
//   };

//   /* -------------------------------------------------------------------------- */
//   /* 💅 UI Layout                                                              */
//   /* -------------------------------------------------------------------------- */
//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
//       onClick={onClose}
//     >
//       <div
//         className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh]"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Header */}
//         <div className="bg-[#1a237e] text-white rounded-t-2xl px-6 py-4">
//           <h2 className="text-xl font-semibold text-center">{job.jobCategory}</h2>
//         </div>

//         {/* Body */}
//         <div className="p-6">
//           <h3 className="text-lg font-bold text-gray-800 mb-1">{job.jobTitle}</h3>
//           <p className="text-sm text-gray-600 mb-4">{job.description}</p>

//           <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm mb-4">
//             <p><strong>Post Date:</strong> {job.postDate}</p>
//             <p><strong>Last Date:</strong> {job.lastDate}</p>
//             {job.importantDates && <p><strong>Important Dates:</strong> {job.importantDates}</p>}
//             {job.ageLimit && <p><strong>Age Limit:</strong> {job.ageLimit}</p>}
//           </div>

//           <p className="text-sm mb-2">
//             <strong>Qualification:</strong> {job.qualification}
//           </p>

//           {job.additionalDetails && (
//             <p className="text-sm text-gray-700 mb-4 leading-relaxed">
//               <strong>Additional Details:</strong> {job.additionalDetails}
//             </p>
//           )}

//           {/* Vacancy Details */}
//           {Array.isArray(job.vacancyDetails) && job.vacancyDetails.length > 0 && (
//             <div className="overflow-x-auto mt-6">
//               <h4 className="font-semibold mb-2 text-gray-800">Vacancy Details</h4>
//               <table className="min-w-full border text-sm rounded-md overflow-hidden">
//                 <thead className="bg-gray-100 border-b">
//                   <tr className="text-gray-700 text-left">
//                     <th className="border px-3 py-2">Post Name</th>
//                     <th className="border px-3 py-2">Total</th>
//                     <th className="border px-3 py-2">Age</th>
//                     <th className="border px-3 py-2">Category</th>
//                     <th className="border px-3 py-2">Qualification</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {job.vacancyDetails.map((v: any, idx: number) => (
//                     <tr key={idx} className="hover:bg-gray-50 transition-colors">
//                       <td className="border px-3 py-2">{v.postName}</td>
//                       <td className="border px-3 py-2">{v.total}</td>
//                       <td className="border px-3 py-2">{v.age}</td>
//                       <td className="border px-3 py-2">
//                         {v.religions?.map((r: any) => r.religionName).join(", ")}
//                       </td>
//                       <td className="border px-3 py-2">{v.qualification}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}

//           {/* Buttons */}
//           <div className="flex justify-end gap-4 mt-8">
//             {job.uploadFile && (
//               <a
//                 href={job.uploadFile}
//                 download
//                 target="_blank"
//                 rel="noreferrer"
//                 className="bg-pink-500 text-white text-sm px-5 py-2 rounded-md flex items-center gap-2 hover:bg-pink-600 transition-all"
//               >
//                 <FaDownload /> Download Notification
//               </a>
//             )}

//             <button
//               onClick={handleApply}
//               disabled={loading}
//               className={`text-sm px-5 py-2 rounded-md flex items-center gap-2 transition-all ${
//                 loading
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-[#1a237e] text-white hover:bg-[#303f9f]"
//               }`}
//             >
//               <FaExternalLinkAlt /> {loading ? "Checking OTR..." : "Apply Now"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default JobViewModal;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import type { RootState } from "../store";
import { GetgetCandidateOTRAS } from "../services/apiHelpers";
import { setOtrCandidateId } from "../store/slice/OtruserData";

interface JobViewModalProps {
  open: boolean;
  onClose: () => void;
  job: any;
}

const JobViewModal: React.FC<JobViewModalProps> = ({ open, onClose, job }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [otrId, setOtrId] = useState<string | null>(null);
  
  const candidateId = useSelector((state: RootState) => state.user.candidateId);

  // 🎯 Consolidated OTR Fetching Logic
  useEffect(() => {
    const fetchCandidateOTR = async () => {
      if (!candidateId) {
        console.log("[OTR] No candidateId available");
        return;
      }

      setLoading(true);
      try {
        console.log("[OTR] Fetching profile by candidateId:", candidateId);
        
        // First try: Get profile by candidateId
        const response = await GetgetCandidateOTRAS({ candidateId });
        console.log("[OTR] Profile response:", response.data);

        if (response.data?.otrasId) {
          // ✅ Store OTR consistently
          const otrValue = response.data.otrasId;
          localStorage.setItem("otrNumber", otrValue);
          setOtrId(otrValue);
          dispatch(setOtrCandidateId({ otrCondidateId: otrValue }));
          setData(response.data);
          console.log("[OTR] OTR found via candidateId:", otrValue);
          return;
        }

        // Second try: Check if we have OTR in localStorage from previous session
        const storedOtr = localStorage.getItem("otrNumber");
        if (storedOtr && storedOtr !== "undefined" && storedOtr !== "null") {
          console.log("[OTR] Using stored OTR:", storedOtr);
          setOtrId(storedOtr);
          return;
        }

        // Final fallback: No OTR available
        console.warn("[OTR] No OTR available for candidate");
        setOtrId(null);
        localStorage.removeItem("otrNumber"); // Clean up invalid data

      } catch (error: any) {
        console.error("[OTR] Failed to fetch OTR:", error);
        
        // Check for stored OTR as last resort
        const fallbackOtr = localStorage.getItem("otrNumber");
        if (fallbackOtr && fallbackOtr !== "undefined" && fallbackOtr !== "null") {
          setOtrId(fallbackOtr);
          console.log("[OTR] Using fallback OTR from storage:", fallbackOtr);
        } else {
          setOtrId(null);
        }
        
        toast.error("Unable to fetch OTR details. Please complete OTR registration.");
      } finally {
        setLoading(false);
      }
    };

    if (open && candidateId) {
      fetchCandidateOTR();
    }
  }, [open, candidateId, dispatch]);

  const handleApply = () => {
    onClose();

    // ✅ Consistent OTR check using the state value
    if (otrId) {
      console.log("[OTR] Redirecting with OTR:", otrId);
      toast.success("✅ Redirecting to Job Application Form...");
      navigate("/jobApplicationForm", { 
        state: { 
          otrasId: otrId, 
          job,
          candidateData: data 
        } 
      });
    } else {
      console.log("[OTR] No OTR found, redirecting to OTR page");
      toast.info("📝 Please complete your One-Time Registration (OTR) before applying.");
      navigate("/otr");
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#1a237e] text-white rounded-t-2xl px-6 py-4">
          <h2 className="text-xl font-semibold text-center">{job.jobCategory}</h2>
        </div>

        {/* Body */}
        <div className="p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-1">{job.jobTitle}</h3>
          <p className="text-sm text-gray-600 mb-4">{job.description}</p>

          {/* OTR Status Display */}
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-700">
              OTR Status: <span className={otrId ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                {otrId ? `✅ ${otrId}` : "❌ Not Registered"}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm mb-4">
            <p><strong>Post Date:</strong> {job.postDate}</p>
            <p><strong>Last Date:</strong> {job.lastDate}</p>
            {job.importantDates && <p><strong>Important Dates:</strong> {job.importantDates}</p>}
            {job.ageLimit && <p><strong>Age Limit:</strong> {job.ageLimit}</p>}
          </div>

          <p className="text-sm mb-2">
            <strong>Qualification:</strong> {job.qualification}
          </p>

          {job.additionalDetails && (
            <p className="text-sm text-gray-700 mb-4 leading-relaxed">
              <strong>Additional Details:</strong> {job.additionalDetails}
            </p>
          )}

          {/* Vacancy Details */}
          {Array.isArray(job.vacancyDetails) && job.vacancyDetails.length > 0 && (
            <div className="overflow-x-auto mt-6">
              <h4 className="font-semibold mb-2 text-gray-800">Vacancy Details</h4>
              <table className="min-w-full border text-sm rounded-md overflow-hidden">
                <thead className="bg-gray-100 border-b">
                  <tr className="text-gray-700 text-left">
                    <th className="border px-3 py-2">Post Name</th>
                    <th className="border px-3 py-2">Total</th>
                    <th className="border px-3 py-2">Age</th>
                    <th className="border px-3 py-2">Category</th>
                    <th className="border px-3 py-2">Qualification</th>
                  </tr>
                </thead>
                <tbody>
                  {job.vacancyDetails.map((v: any, idx: number) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="border px-3 py-2">{v.postName}</td>
                      <td className="border px-3 py-2">{v.total}</td>
                      <td className="border px-3 py-2">{v.age}</td>
                      <td className="border px-3 py-2">
                        {v.religions?.map((r: any) => r.religionName).join(", ")}
                      </td>
                      <td className="border px-3 py-2">{v.qualification}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-8">
            {job.uploadFile && (
              <a
                href={job.uploadFile}
                download
                target="_blank"
                rel="noreferrer"
                className="bg-pink-500 text-white text-sm px-5 py-2 rounded-md flex items-center gap-2 hover:bg-pink-600 transition-all"
              >
                <FaDownload /> Download Notification
              </a>
            )}

            <button
              onClick={handleApply}
              disabled={loading}
              className={`text-sm px-5 py-2 rounded-md flex items-center gap-2 transition-all ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#1a237e] text-white hover:bg-[#303f9f]"
              }`}
            >
              <FaExternalLinkAlt /> {loading ? "Checking OTR..." : "Apply Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobViewModal;
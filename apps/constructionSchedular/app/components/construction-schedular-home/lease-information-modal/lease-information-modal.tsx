import React, { useEffect, useMemo, useCallback, useState } from "react";
import { Dialog } from "primereact/dialog";
import {
  Calendar,
  Clock8,
  ChevronLeft,
  ChevronRight,
  Users,
} from "lucide-react";
import { useLeaseInformation } from "../../../services/construction-schedular-form";
import { formatDate, getAxiosErrorMessage } from "@libs/utils";
import { LeaseInformationSkeleton } from "./lease-information-modal-skeleton";
import toast from "react-hot-toast";

const ProjectSvg = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 14 14"
    fill="none"
  >
    <path
      d="M7.60019 1.3001H9.84019C11.0163 1.3001 11.6044 1.3001 12.0536 1.52898C12.4487 1.73032 12.77 2.05158 12.9713 2.44672C13.2002 2.89593 13.2002 3.48399 13.2002 4.6601V9.8401C13.2002 11.0162 13.2002 11.6043 12.9713 12.0535C12.77 12.4486 12.4487 12.7699 12.0536 12.9712C11.6044 13.2001 11.0163 13.2001 9.8402 13.2001H4.66019C3.48408 13.2001 2.89603 13.2001 2.44681 12.9712C2.05167 12.7699 1.73042 12.4486 1.52908 12.0535C1.30019 11.6043 1.30019 11.0162 1.30019 9.8401V7.6001M6.20019 10.4001H10.4002M4.80019 7.6001H10.4002M1.21527 1.21517C0.395169 2.03527 0.395169 3.36492 1.21527 4.18502C2.03537 5.00512 3.36502 5.00512 4.18512 4.18502C5.00522 3.36492 5.00522 2.03527 4.18512 1.21517C3.36502 0.395072 2.03537 0.395072 1.21527 1.21517Z"
      stroke="#64748B"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LocationMarkerSvg = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 17 17"
    fill="none"
  >
    <path
      d="M13.3001 10.0004C14.5961 10.5721 15.4001 11.3687 15.4001 12.2499C15.4001 13.9896 12.2661 15.3999 8.4001 15.3999C4.5341 15.3999 1.4001 13.9896 1.4001 12.2499C1.4001 11.3687 2.20414 10.5721 3.5001 10.0004M4.2001 5.5999C4.2001 8.4445 7.3501 9.7999 8.4001 11.8999C9.4501 9.7999 12.6001 8.4445 12.6001 5.5999C12.6001 3.28031 10.7197 1.3999 8.4001 1.3999C6.0805 1.3999 4.2001 3.28031 4.2001 5.5999ZM7.7001 5.5999C7.7001 5.9865 8.0135 6.2999 8.4001 6.2999C8.7867 6.2999 9.1001 5.9865 9.1001 5.5999C9.1001 5.2133 8.7867 4.8999 8.4001 4.8999C8.0135 4.8999 7.7001 5.2133 7.7001 5.5999Z"
      stroke="#64748B"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function LeaseInformationModal({
  visible,
  onHide,
}: {
  visible: boolean;
  onHide: () => void;
}) {
  const estimationNumber =
    Number(
      new URLSearchParams(window.location.search).get("estimationNumber"),
    ) || 66;

  const [currentIndex, setCurrentIndex] = useState(0);

  const { data, isLoading, isError, error } = useLeaseInformation(
    estimationNumber,
    visible,
  );

  useEffect(() => {
    if (visible) {
      setCurrentIndex(0);
    }
  }, [visible, data?.length]);

  const handleLeftClick = () => {
    if (currentIndex === 0) return;
    setCurrentIndex((prev) => prev - 1);
  };

  const handleRightClick = () => {
    if (currentIndex === data?.length - 1) return;
    setCurrentIndex((prev) => prev + 1);
  };

  useEffect(() => {
    if (isError) {
      toast.error(getAxiosErrorMessage(error));
    }
  }, [isError, error]);

  const topMeta = useMemo(
    () => [
      {
        label: "Project Status",
        value: data?.[currentIndex]?.leaseInformation?.projectStatus || "--",
        icon: <ProjectSvg />,
      },
      {
        label: "Project Type",
        value: data?.[currentIndex]?.leaseInformation?.projectType || "--",
        icon: <LocationMarkerSvg />,
      },
      {
        label: "Lease Type",
        value: data?.[currentIndex]?.leaseInformation?.leaseType || "--",
        icon: <Calendar size={16} />,
      },
      {
        label: "Gross Leasable Area",
        value:
          data?.[currentIndex]?.leaseInformation?.grossLeasableArea || "--",
        icon: <Calendar size={16} />,
      },
    ],
    [data, currentIndex],
  );

  const contactInfo = useMemo(
    () => [
      {
        title: "Attorney",
        value: data?.[currentIndex]?.contactInformation?.attorney || "--",
      },
      {
        title: "Paralegal",
        value: data?.[currentIndex]?.contactInformation?.paralegal || "--",
      },
      {
        title: "Representative",
        value: data?.[currentIndex]?.contactInformation?.representative || "--",
      },
    ],
    [currentIndex, data],
  );

  const timeline = useMemo(
    () => [
      {
        title: "Contact Sheet Distributed",
        value:
          formatDate(
            data?.[currentIndex]?.projectTimeline?.contactSheetDistributed,
          ) || "--",
      },
      {
        title: "In House",
        value:
          formatDate(data?.[currentIndex]?.projectTimeline?.inHouse) || "--",
      },
      {
        title: "Construction Comments Received",
        value:
          formatDate(
            data?.[currentIndex]?.projectTimeline?.constructionCommentsReceived,
          ) || "--",
      },
      {
        title: "Red Line Out",
        value:
          formatDate(data?.[currentIndex]?.projectTimeline?.redLineOut) || "--",
      },
      {
        title: "Red Line Received",
        value:
          formatDate(data?.[currentIndex]?.projectTimeline?.redLineReceived) ||
          "--",
      },
      {
        title: "GNC Signed",
        value:
          formatDate(data?.[currentIndex]?.projectTimeline?.gncsSigned) || "--",
      },
      {
        title: "Fully Signed",
        value:
          formatDate(data?.[currentIndex]?.projectTimeline?.fullySigned) ||
          "--",
      },
      {
        title: "Lease Extract Sent",
        value:
          formatDate(data?.[currentIndex]?.projectTimeline?.leaseExtractSent) ||
          "--",
      },
      {
        title: "Rent Start",
        value:
          formatDate(data?.[currentIndex]?.projectTimeline?.rentStart) || "--",
      },
    ],
    [data, currentIndex],
  );

  const renderContent = useCallback(() => {
    if (isLoading) return <LeaseInformationSkeleton />;

    return (
      <div className="space-y-6 p-4">
        {/* TOP META */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {topMeta.map((item) => (
            <div
              key={item.label}
              className="border border-[#E2E8F0] rounded-lg p-4 bg-white flex flex-col gap-4"
            >
              <p className="text-xs uppercase text-[#64748B] font-semibold flex items-center gap-3">
                {item.icon} {item.label}
              </p>
              <p className="text-[#344054] text-base mt-1 font-normal text-wrap break-words">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* CONTACT INFORMATION */}
        <div className="border border-[#E2E8F0] rounded-lg p-4 bg-white">
          <h3 className="flex items-center gap-2 mb-4 text-base font-semibold text-[#101828]">
            <Users size={20} /> Contact Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {contactInfo.map((c) => (
              <div key={c.title}>
                <p className="text-[#0F172A] text-base font-medium mb-1.5">
                  {c.title}
                </p>
                <p className="text-[#344054] text-base font-normal">
                  {c.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PROJECT TIMELINE */}
        <div className="border border-[#E2E8F0] rounded-lg p-4 bg-white">
          <h3 className="text-base font-semibold text-[#101828] flex items-center gap-2 mb-4">
            <Clock8 size={20} /> Project Timeline
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 [&>div:not(:nth-last-child(-n+3))]:border-b [&>div]:border-[#E2E8F0] [&>div]:py-4">
            {timeline.map((t) => (
              <div key={t.title}>
                <p className="text-[#0F172A] text-base font-medium mb-1.5">
                  {t.title}
                </p>
                <p className="text-[#344054] text-base font-normal">
                  {t.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PENALTY + COMMENTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-4">
            <p className="font-semibold text-base text-[#0F172A] mb-2">
              Penalty
            </p>
            <p className="bg-[#F8FAFC] p-2 min-h-32 rounded-lg break-words whitespace-normal">
              {data?.[currentIndex]?.penalty}
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-4">
            <p className="font-semibold text-base text-[#0F172A] mb-2">
              Comments
            </p>
            <p className="bg-[#F8FAFC] min-h-32 p-2 rounded-lg break-words whitespace-normal">
              {data?.[currentIndex]?.comments}
            </p>
          </div>
        </div>
      </div>
    );
  }, [isLoading, topMeta, contactInfo, timeline, data, currentIndex]);

  return (
    <Dialog
      header={
        <div className="flex items-center gap-2 pl-4">
          <button
            className="p-1 hover:bg-gray-100 rounded cursor-pointer disabled:cursor-default disabled:opacity-50 disabled:hover:bg-transparent"
            onClick={handleLeftClick}
            disabled={currentIndex === 0}
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-sm text-[#344054] font-medium">
            {isLoading
              ? "-- / --"
              : `${currentIndex + 1 || 0} / ${data?.length}`}
          </span>
          <button
            className="p-1 hover:bg-gray-100 rounded cursor-pointer disabled:cursor-default disabled:opacity-50 disabled:hover:bg-transparent"
            onClick={handleRightClick}
            disabled={currentIndex === data?.length - 1}
          >
            <ChevronRight size={20} />
          </button>
          <h2 className="text-lg font-semibold text-[#101828]">
            Lease Information
          </h2>
        </div>
      }
      visible={visible}
      draggable={false}
      onHide={onHide}
      className="w-full max-w-5xl"
    >
      {renderContent()}
    </Dialog>
  );
}

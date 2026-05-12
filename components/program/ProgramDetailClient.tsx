"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Layers, List, FileText, CreditCard } from "lucide-react";
import { ProductProps } from "@assets/props/PropsProduct";
import ProgramNotFound from "@components/layout/ProgramNotFound";

interface ProgramDetailClientProps {
  data: ProductProps;
  relatedPrograms: ProductProps[];
}

export default function ProgramDetailClient({
  data,
  relatedPrograms,
}: ProgramDetailClientProps) {
  const [activeTab, setActiveTab] = useState("tong-quan");

  return (
    <div className="d:container mx-auto px-4">
      <div className="row gx-60 flex flex-col xl:flex-row gap-12">
        {/* --- LEFT CONTENT (Nội dung chính) --- */}
        <div className="w-full xl:w-3/4">
          {/* Description */}
          <div
            className="text-gray-600 text-lg leading-relaxed mb-10 ck-content"
            dangerouslySetInnerHTML={{
              __html: data?.detail ? data.detail : "",
            }}
          ></div>

          {/* Tab Content Area */}
          <div className="bg-white rounded-lg min-h-[300px]">
            <div className={`transition-opacity duration-300 `}>
              <h3 className="text-2xl font-bold text-[#0D2C54] mb-4 border-b pb-2">
                Tổng quan
              </h3>
              {data?.describe ? (
                <>
                  {" "}
                  <div
                    dangerouslySetInnerHTML={{
                      __html: data?.describe ? data.describe : "",
                    }}
                    className="text-gray-600 leading-relaxed text-lg whitespace-pre-line ck-content"
                  ></div>
                </>
              ) : (
                <>
                  <ProgramNotFound />
                </>
              )}
            </div>

            <div
              className={`transition-opacity duration-300 ${activeTab === "danh-sach-truong" ? "block opacity-100" : "hidden opacity-0"}`}
            >
              <h3 className="text-2xl font-bold text-[#0D2C54] mb-4 border-b pb-2">
                Danh sách trường
              </h3>
              <div className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
                {/* {data.content.schools} */}
              </div>
            </div>

            <div
              className={`transition-opacity duration-300 ${activeTab === "dieu-kien" ? "block opacity-100" : "hidden opacity-0"}`}
            >
              <h3 className="text-2xl font-bold text-[#0D2C54] mb-4 border-b pb-2">
                Điều kiện - Hồ sơ - Chi phí
              </h3>
              <div className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
                {/* {data.content.conditions} */}
              </div>
            </div>

            <div
              className={`transition-opacity duration-300 ${activeTab === "visa" ? "block opacity-100" : "hidden opacity-0"}`}
            >
              <h3 className="text-2xl font-bold text-[#0D2C54] mb-4 border-b pb-2">
                Visa du học
              </h3>
              <div className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
                {/* {data.content.visa} */}
              </div>
            </div>
          </div>
        </div>

        {/* --- RIGHT SIDEBAR (Thanh bên) --- */}
        <div className="w-full xl:w-1/4 space-y-10">
          {/* Widget 1: Thông tin (Navigation) */}
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
            <h3 className="text-xl font-bold text-[#0D2C54] mb-6 relative inline-block">
              Thông tin
              <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-[#D32F2F]"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => setActiveTab("tong-quan")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 text-sm font-bold ${activeTab === "tong-quan" ? "bg-[#D32F2F] text-white shadow-md" : "bg-white text-gray-600 hover:bg-gray-100"}`}
                >
                  <Layers size={18} /> Tổng quan
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("danh-sach-truong")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 text-sm font-bold ${activeTab === "danh-sach-truong" ? "bg-[#D32F2F] text-white shadow-md" : "bg-white text-gray-600 hover:bg-gray-100"}`}
                >
                  <List size={18} /> Danh sách trường
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("dieu-kien")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 text-sm font-bold ${activeTab === "dieu-kien" ? "bg-[#D32F2F] text-white shadow-md" : "bg-white text-gray-600 hover:bg-gray-100"}`}
                >
                  <FileText size={18} /> Điều kiện - hồ sơ - chi phí
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("visa")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 text-sm font-bold ${activeTab === "visa" ? "bg-[#D32F2F] text-white shadow-md" : "bg-white text-gray-600 hover:bg-gray-100"}`}
                >
                  <CreditCard size={18} /> Visa du học
                </button>
              </li>
            </ul>
          </div>

          {/* Widget 2: Chương trình du học (Recent Posts) */}
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
            <h3 className="text-xl font-bold text-[#0D2C54] mb-6 relative inline-block">
              Chương trình du học
              <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-[#D32F2F]"></span>
            </h3>
            <div className="space-y-6">
              {relatedPrograms.map((item, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="w-24 h-20 shrink-0 rounded-lg overflow-hidden relative">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0D2C54] text-sm leading-snug group-hover:text-[#D32F2F] transition-colors line-clamp-2">
                      <Link href={`/chuong-trinh-du-hoc/${item.url}`}>
                        {item.title}
                      </Link>
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

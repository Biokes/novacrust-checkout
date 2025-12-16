"use client";

import { Copy, Info } from "lucide-react";
import {toast} from "sonner";
import { SendPaymentProps } from "../libs/types";


export default function SendPaymentInstructions({ address, ethAmount, onBack, handleCopy}: SendPaymentProps) {
    return (
        <>
            <div className="w-full flex justify-start items-center gap-8">
                <button
                    className="p-2 hover:bg-gray-100 rounded-full transition"
                    onClick={onBack}
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M19 12H5M5 12L12 19M5 12L12 5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
                <h2 className="text-[0.9rem] w-4/5  lg:text-[15px] font-semibold text-[#013941] text-center">
                    Send ETH to the address below
                </h2>
            </div>


            <div className="w-full max-w-[250px] bg-[#E6FBF2] rounded-full px-3 py-2 flex items-center justify-between gap-2">
                <span className="pl-2 text-[0.9rem] sm:text-[0.9rem] font-medium text-center text-[#013941] truncate">{address}</span>
                <button
                    onClick={()=>handleCopy(address)}
                    className="flex-shrink-0 p-2 hover:bg-[#CCF6E5] rounded-lg transition"
                    aria-label="Copy address"
                >
                    <Copy size={15} className="text-[#013941]" />
                </button>
            </div>

            <div className="w-full space-y-2 bg-[#f7f7f7] p-3 rounded-lg">
                <div className="flex justify-between items-center">
                    <p className="text-[0.75rem] text-gray-600 mb-2">Amount to send</p>
                    <article className="flex gap-1 items-center h-[15px]">
                        <span className="text-[0.75rem] font-semibold text-gray-900">{ethAmount}</span>
                        <div className='p-1 rounded-[50%] hover:bg-gray-200 cursor-pointer'>
                            <Copy size={10} className="text-[#013941]" onClick={() => {
                                navigator.clipboard.writeText(ethAmount)
                                toast.success("Text copied to clipboard")
                            }} />
                        </div>
                    </article>
                </div>
                <div className="flex justify-between items-center">
                    <p className="text-[0.75rem] text-gray-600 mb-2">Network</p>
                    <span className="text-[0.75rem] font-semibold text-gray-900">ETH</span>
                </div>
                <div className="flex justify-between items-center">
                    <p className="text-[0.75rem] text-gray-600 mb-2">Wallet</p>
                    <span className="text-[0.75rem] font-semibold text-gray-900">Other</span>

                </div>
            </div>

            <div className="w-full mb-15 flex gap-3">
                <Info size={20} className="text-[#013941] flex-shrink-0 mt-0.5" />
                <p className="text-[0.75rem] text-[#013941] text-start">
                    Only send {"{USDT}"} to this address. Ensure the sender is on the {"{CELO}"} network otherwise you might lose your deposit
                </p>
            </div>
            <button className="w-full h-12 rounded-xl bg-[#013941] text-white font-semibold hover:bg-[#0a2a32] transition">
                I have sent it
            </button>
        </>
    );
}

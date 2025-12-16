"use client";

import Image from "next/image";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { CHAINS, CURRENCY, TABS, WALLETS } from "@/components/libs/utils";
import { ChangeEvent, useState } from "react";
import { MakePaymentProps } from "../libs/types";


export default function MakePayment({
    tab,
    amount,
    payToken,
    search,
    recieptAmount,
    receiveFiat,
    payFrom,
    payTo,
    setAmount,
    setPayToken,
    setSearch,
    setRecieptAmount,
    setReceiveFiat,
    setPayFrom,
    setPayTo,
    refresh
}: MakePaymentProps) {
    const [walletSearch] = useState<string>('')
    return (
        <>
            <div className="flex rounded-full bg-gray-100 w-full max-w-[270px] md:max-w-[400px] mb-4">
                {TABS.map((text, index) => (
                    <button
                        key={text}
                        className={`w-1/3 flex-1 text-[0.6rem] md:text-[0.75rem] text-nowrap cursor-pointer font-medium py-2 rounded-full transition 
                      ${tab === index ? "bg-[#013941] text-white" : "hover:bg-gray-300 text-muted-foreground"}`}
                    >
                        {text}
                    </button>
                ))}
            </div>

            <div className="sm:px-[20px] px-[12px] py-[15px_10px] sm:py-[15px_10px] w-full bg-white border-1 rounded-[30px] border-gray-200 overflow-hidden">
                <p className="text-sm font-medium text-[#828282]">You pay</p>
                <div className="flex items-center gap-2 p-2 rounded-[20px] w-full bg-white">
                    <input
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="flex-1 text-lg outline-none font-semibold text-muted-foreground"
                        placeholder="1.00" />
                    <Select value={payToken}
                        onValueChange={(value) => {
                            if (value && !!value.trim()) { 
                                setPayToken(value);
                                setSearch("");
                            }
                        }}
                    >
                        <SelectTrigger className="gap-2 rounded-[20px] bg-gray-100 border-0 text-[#013941] cursor-pointer">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent portal={false} position="item-aligned" className="w-full p-1 rounded-lg space-y-1 bg-white border-[1px] border-gray-100">
                            <SelectGroup>
                                <SelectLabel>
                                    <div className="flex items-center gap-2 px-2 py-1 border-[1px] border-gray-100 rounded-2xl">
                                        <Image src="/MagnifyingGlass.svg" alt="search" width={16} height={16} />
                                        <input
                                            placeholder="Search"
                                            className="w-full bg-transparent outline-none text-sm"
                                            onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value.toLowerCase())} />
                                    </div>
                                </SelectLabel>
                                {CHAINS.filter((c) => !search || c.label.toLowerCase().includes(search)).map((c) => (
                                    <SelectItem
                                        key={c.value}
                                        value={c.value}
                                        className="w-full rounded-lg bg-white hover:bg-gray-100 mx-1 my-1 px-2 cursor-pointer"
                                    >
                                        <div className="flex items-center gap-2 font-[500]">
                                            <Image src={c.img} alt={c.label} width={18} height={18} />
                                            {c.label}
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="sm:px-[20px] px-[14px] py-[15px_10px] sm:py-[15px_10px] w-full bg-white border-1 rounded-[30px] border-gray-200 overflow-hidden">
                <p className="text-sm px-[8px] font-medium text-[#828282]">You receive</p>
                <div className="flex items-center gap-2 p-2 rounded-[20px] w-full bg-white cursor-pointer">
                    <input
                        value={recieptAmount}
                        onChange={(e) => setRecieptAmount(e.target.value)}
                        className="flex-1 text-lg outline-none font-semibold text-muted-foreground"
                        placeholder="1.00"
                        type="tel" />
                    <Select value={receiveFiat} onValueChange={setReceiveFiat}>
                        <SelectTrigger className="gap-2 rounded-[20px] bg-gray-100 border-0 text-[#013941] cursor-pointer">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent portal={false} position="item-aligned" className="w-full p-1 rounded-lg space-y-1 bg-white border-[1px] border-gray-100">
                            <SelectGroup>
                                {CURRENCY.map((c) => (
                                    <SelectItem
                                        key={c.value}
                                        value={c.value}
                                        className="w-full rounded-lg bg-white hover:bg-gray-100 mx-1 my-1 px-2 cursor-pointer"
                                    >
                                        <div className="flex items-center gap-2 font-[500]">
                                            <Image src={c.img} alt={c.label} width={18} height={18} />
                                            {c.label}
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className=" w-full bg-white flex flex-col gap-2">
                <p className="text-sm font-medium text-[#828282]">Pay from</p>
                <Select value={payFrom} onValueChange={setPayFrom}>
                    <SelectTrigger className="w-full h-14 rounded-[20px] p-2 outline-0 bg-white border-[1px] border-gray-100 text-muted-foreground cursor-pointer">
                        <SelectValue placeholder="Select wallet" />
                    </SelectTrigger>
                    <SelectContent portal={false} position="item-aligned" className="w-full p-2 rounded-lg border-[1px] border-gray-100 space-y-1 bg-white">
                        <SelectGroup>
                            {WALLETS.filter((w) => !walletSearch || w.label.toLowerCase().includes(walletSearch)).map((w) => (
                                <SelectItem
                                    key={w.value}
                                    value={w.value}
                                    className="w-full rounded-lg bg-white hover:bg-gray-100 mx-1 my-1 px-2 cursor-pointer"
                                >
                                    <div className="flex items-center gap-3 font-[500]">
                                        <Image src={w.img} alt={w.label} width={22} height={22} />
                                        {w.label}
                                    </div>
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>

            <div className="py-[10px] sm:py-[15px_10px] w-full bg-white flex flex-col gap-2">
                <p className="px-1 text-sm font-medium text-[#828282]">Pay to</p>
                <Select value={payTo} onValueChange={setPayTo}>
                    <SelectTrigger className="w-full h-14 rounded-[20px] bg-white border-[1px] border-gray-100 text-muted-foreground cursor-pointer">
                        <SelectValue placeholder="Select destination" />
                    </SelectTrigger>
                    <SelectContent portal={false} position="item-aligned" className="w-full p-2 rounded-lg border-[1px] border-gray-100 space-y-1 bg-white">
                        <SelectGroup>
                            {WALLETS.map((w) => (
                                <SelectItem
                                    key={w.value}
                                    value={w.value}
                                    className="w-full rounded-lg bg-white hover:bg-gray-200 mx-1 my-1 px-2 cursor-pointer"
                                >
                                    <div className="flex items-center gap-3 font-[500]">
                                        <Image src={w.img} alt={w.label} width={22} height={22} />
                                        {w.label}
                                    </div>
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>

            <button
                className="w-full h-12 rounded-xl bg-[#013941] text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!payFrom || !payTo}
                onClick={refresh}
            >
                Convert now
            </button>
        </>
    )
}


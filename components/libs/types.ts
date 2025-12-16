import { Dispatch, SetStateAction } from "react";

export type MakePaymentProps = {
    tab: number;
    amount: string;
    payToken: string;
    search: string;
    recieptAmount: string;
    receiveFiat: string;
    payTo: string;
    payFrom: string;
    setAmount: Dispatch<SetStateAction<string>>;
    setPayToken: Dispatch<SetStateAction<string>>;
    setSearch: Dispatch<SetStateAction<string>>;
    setRecieptAmount: Dispatch<SetStateAction<string>>;
    setReceiveFiat: Dispatch<SetStateAction<string>>;
    setPayFrom: Dispatch<SetStateAction<string>>;
    setPayTo: Dispatch<SetStateAction<string>>;
    refresh: () => void;
};
export type SendPaymentProps = {
    address: string;
    ethAmount: string;
    onBack: () => void;
    handleCopy: (value: string) => void;
};
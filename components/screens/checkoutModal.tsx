"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import MakePayment from "./makePayment";
import SendPaymentInstructions from "./sendPayment";


export default function CheckoutModal() {
  const [screen, setScreen] = useState<1 | 2>(1);
  const [tab] = useState(0);

  const [amount, setAmount] = useState("1.00");
  const [recieptAmount, setRecieptAmount] = useState("1.00");
  const [payToken, setPayToken] = useState("ETH");
  const [receiveFiat, setReceiveFiat] = useState("NGN");
  const [search, setSearch] = useState("");
  const [payFrom, setPayFrom] = useState("");
  const [payTo, setPayTo] = useState("");

  const [copied, setCopied] = useState(false);

  const address = "4LiV4YjbxsL6739MKghUd";
  const ethAmount = "100 ETH";

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (copied) toast.success("Text copied to clipboard");
  }, [copied]);

  return (
    <div className="min-h-screen bg-black/70 flex items-center justify-center p-4">
      <Dialog open>
        <DialogContent
          showCloseButton={false}
          className="bg-white w-full lg:w-[542px] max-w-[532px] rounded-2xl p-5 sm:p-8 flex flex-col gap-4 justify-center items-center"
        >
          <DialogTitle className="sr-only">
            {screen === 1 ? "Payment Checkout" : "Send ETH Instructions"}
          </DialogTitle>

          {screen === 1 ? (
            <MakePayment
              tab={tab}
              amount={amount}
              setAmount={setAmount}
              payToken={payToken}
              setPayToken={setPayToken}
              search={search}
              setSearch={setSearch}
              recieptAmount={recieptAmount}
              setRecieptAmount={setRecieptAmount}
              receiveFiat={receiveFiat}
              setReceiveFiat={setReceiveFiat}
              payFrom={payFrom}
              setPayFrom={setPayFrom}
              payTo={payTo}
              setPayTo={setPayTo}
              refresh={() => setScreen(2)}
            />
          ) : (
            <SendPaymentInstructions
              address={address}
              ethAmount={ethAmount}
              onBack={() => setScreen(1)}
              handleCopy={()=>handleCopy(address)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

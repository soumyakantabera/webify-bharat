"use client";

import { useState } from "react";
import { Rolling } from "@/components/site/Rolling";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const MAX_ORDERS = 1000;

/** Rounds up to a clean axis top with four equal steps. */
function niceTop(v: number) {
  const step = v / 4;
  const mag = 10 ** Math.floor(Math.log10(step));
  return ([1, 2, 2.5, 5, 10].find((m) => m * mag >= step) ?? 10) * mag * 4;
}
const short = (n: number) => (n >= 100000 ? `₹${n / 100000}L` : n >= 1000 ? `₹${n / 1000}K` : `₹${n}`);

/** Monthly app commission against a flat plan, with the visitor's own numbers. */
export function CostChart({ plan, monthly, setup }: { plan: string; monthly: number; setup: string }) {
  const [orders, setOrders] = useState(300);
  const [value, setValue] = useState(400);
  const [rate, setRate] = useState(20);
  const perOrder = value * (rate / 100);
  const fee = orders * perOrder;
  const top = niceTop(Math.max(MAX_ORDERS * perOrder, monthly * 1.6));
  const even = monthly / perOrder;
  const y = (v: number) => 100 - (v / top) * 100;
  const x = (o: number) => (o / MAX_ORDERS) * 100;
  const endY = y(MAX_ORDERS * perOrder);
  const planY = y(monthly);

  const inputs = [
    { label: "Orders a month from regulars", v: orders, set: setOrders, min: 10, max: MAX_ORDERS, step: 10, show: orders.toLocaleString("en-IN") },
    { label: "Average order", v: value, set: setValue, min: 100, max: 2000, step: 50, show: inr(value) },
    { label: "Commission the app charges you", v: rate, set: setRate, min: 5, max: 35, step: 1, show: `${rate}%` },
  ];

  return (
    <div className="nx-cost slab is-split h-brick">
      <div className="slab-side nx-cost-in">
        {inputs.map((i) => (
          <label key={i.label}>
            <span>{i.label}<output>{i.show}</output></span>
            <input type="range" min={i.min} max={i.max} step={i.step} value={i.v} onChange={(e) => i.set(Number(e.target.value))} aria-valuetext={i.show} />
          </label>
        ))}
        <div className="nx-cost-out" aria-live="polite">
          <p>The app takes<span className="big"><Rolling value={Math.round(fee)} money /></span>a month</p>
          <p>{fee > monthly ? <>The {plan} plan is {inr(monthly)}, whatever you sell.</> : <>That is less than the {plan} plan at {inr(monthly)}. Stay on the app for now.</>}</p>
        </div>
      </div>
      <figure className="nx-plot slab-well">
        <figcaption>Cost a month, by number of orders</figcaption>
        <div className="nx-plot-area">
          {[0, 1, 2, 3, 4].map((t) => <span key={t} className="tick" style={{ top: `${100 - t * 25}%` }}>{short((top / 4) * t)}</span>)}
          <div className="nx-plot-in">
            {[0, 1, 2, 3, 4].map((t) => <i key={t} className="grid" style={{ top: `${100 - t * 25}%` }} />)}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {even < MAX_ORDERS ? <path d={`M${x(even)} ${planY}L100 ${endY}V${planY}Z`} fill="#FF9C88" opacity="0.16" /> : null}
              <path d={`M0 ${planY}H100`} stroke="#fff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d={`M0 100L100 ${endY}`} stroke="#FF9C88" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            </svg>
            <i className="stem" style={{ left: `${x(orders)}%`, top: `${y(fee)}%` }} />
            <i className="pt" style={{ left: `${x(orders)}%`, top: `${y(fee)}%` }} title={`${orders} orders: ${inr(fee)}`} />
            {even < MAX_ORDERS * 0.97 ? <i className="pt is-even" style={{ left: `${x(even)}%`, top: `${planY}%` }} title={`Costs are equal at ${Math.ceil(even)} orders`} /> : null}
          </div>
          {[0, 250, 500, 750, 1000].map((o) => <span key={o} className="xtick" style={{ left: `calc(52px + (100% - 52px) * ${o / MAX_ORDERS})` }}>{o.toLocaleString("en-IN")}</span>)}
        </div>
        <ul className="vz-key">
          <li><i className="ln c-brick" />App commission</li>
          <li><i className="ln c-blue" />{plan} plan, flat</li>
          <li><i className="r-navy" />Equal at {even <= MAX_ORDERS ? `${Math.ceil(even).toLocaleString("en-IN")} orders` : "over 1,000 orders"}</li>
        </ul>
        <p className="nx-plot-note">Starting numbers are an example; use the rate in your own contract. Setup is {setup} once. Payment gateway fees apply on your own channel too.</p>
      </figure>
    </div>
  );
}

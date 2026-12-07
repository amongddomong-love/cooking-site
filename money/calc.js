// 생활 금융 계산기 순수 계산 모듈 (2026-12-07)
const MoneyCalc = (() => {
  function calcLoan(principal, annualRate, totalMonths, graceMonths = 0) {
    const P = Number(principal) || 0;
    const M = Math.max(1, Math.floor(Number(totalMonths) || 0));
    const G = Math.min(M - 1, Math.max(0, Math.floor(Number(graceMonths) || 0)));
    const N = M - G;
    const r = (Number(annualRate) || 0) / 100 / 12;
    const buildEqualPI = () => {
      const schedule = []; let bal = P; let totalInt = 0;
      const pmt = r === 0 ? P / N : (P * r * Math.pow(1 + r, N)) / (Math.pow(1 + r, N) - 1);
      for (let m = 1; m <= M; m++) {
        const interest = Math.round(bal * r); let prinPaid = 0; let pay = interest;
        if (m > G) { if (m === M) { prinPaid = bal; pay = prinPaid + interest; } else { pay = Math.round(pmt); prinPaid = Math.min(bal, Math.max(0, pay - interest)); } bal = Math.max(0, bal - prinPaid); }
        totalInt += interest; schedule.push({ month: m, payment: pay, principal: prinPaid, interest, balance: bal });
      }
      return { key: "equal_pi", name: "원리금균등", monthlyLabel: "월 납입액", monthlyMain: schedule[G]?.payment || 0, totalInterest: totalInt, totalPayment: P + totalInt, schedule };
    };
    const buildEqualP = () => {
      const schedule = []; let bal = P; let totalInt = 0; const basePrin = Math.round(P / N);
      for (let m = 1; m <= M; m++) {
        const interest = Math.round(bal * r); let prinPaid = 0;
        if (m > G) { prinPaid = m === M ? bal : Math.min(bal, basePrin); bal = Math.max(0, bal - prinPaid); }
        const pay = prinPaid + interest; totalInt += interest; schedule.push({ month: m, payment: pay, principal: prinPaid, interest, balance: bal });
      }
      return { key: "equal_p", name: "원금균등", monthlyLabel: "첫 상환월", monthlyMain: schedule[G]?.payment || 0, totalInterest: totalInt, totalPayment: P + totalInt, schedule };
    };
    const buildBullet = () => {
      const schedule = []; let bal = P; let totalInt = 0;
      for (let m = 1; m <= M; m++) { const interest = Math.round(bal * r); const prinPaid = m === M ? bal : 0; if (m === M) bal = 0; const pay = prinPaid + interest; totalInt += interest; schedule.push({ month: m, payment: pay, principal: prinPaid, interest, balance: bal }); }
      return { key: "bullet", name: "만기일시", monthlyLabel: "월 이자", monthlyMain: schedule[0]?.interest || 0, totalInterest: totalInt, totalPayment: P + totalInt, schedule };
    };
    return { equal_pi: buildEqualPI(), equal_p: buildEqualP(), bullet: buildBullet() };
  }
  function calcDeposit(type, amount, annualRate, months, compound, taxRate) {
    const A = Number(amount) || 0; const M = Math.max(1, Math.floor(Number(months) || 0)); const R = (Number(annualRate) || 0) / 100; const r = R / 12; const t = (Number(taxRate) || 0) / 100;
    let principal = 0; let grossInterest = 0;
    if (type === "deposit") { principal = A; grossInterest = compound === "monthly" ? A * (Math.pow(1 + r, M) - 1) : A * R * (M / 12); }
    else { principal = A * M; grossInterest = compound === "monthly" ? (r === 0 ? 0 : A * (1 + r) * ((Math.pow(1 + r, M) - 1) / r) - principal) : A * R * ((M * (M + 1)) / 24); }
    grossInterest = Math.round(grossInterest); const tax = Math.round(grossInterest * t); const netInterest = grossInterest - tax;
    return { principal, grossInterest, tax, netInterest, totalNet: principal + netInterest };
  }
  function calcPrepay(balance, annualRate, remainMonths, prepayAmount, feeRate, method = "equal_pi") {
    const B = Number(balance) || 0; const M = Math.max(1, Math.floor(Number(remainMonths) || 0)); const prepay = Math.min(B, Math.max(0, Number(prepayAmount) || 0)); const fee = Math.round(prepay * ((Number(feeRate) || 0) / 100));
    const keepRes = calcLoan(B, annualRate, M, 0)[method]; const newBal = Math.max(0, B - prepay); const newRes = newBal > 0 ? calcLoan(newBal, annualRate, M, 0)[method] : { totalInterest: 0, schedule: [] };
    const savedInterest = keepRes.totalInterest - newRes.totalInterest; const netSaving = savedInterest - fee;
    let breakEvenMonth = null;
    if (fee === 0) breakEvenMonth = 0;
    else { let cumDiff = 0; for (let i = 0; i < keepRes.schedule.length; i++) { cumDiff += keepRes.schedule[i].interest - (newRes.schedule[i]?.interest || 0); if (cumDiff >= fee) { breakEvenMonth = i + 1; break; } } }
    return { keepInterest: keepRes.totalInterest, newInterest: newRes.totalInterest, fee, afterTotalCost: newRes.totalInterest + fee, savedInterest, netSaving, breakEvenMonth };
  }
  function calcFx(baseRate, unit, spreadRate, preferRate, direction, amount) {
    const rate = Number(baseRate) || 0; const u = Number(unit) || 1; const sp = Number(spreadRate) || 0; const pref = Math.min(100, Math.max(0, Number(preferRate) || 0)); const amt = Number(amount) || 0;
    const effSpread = sp * (1 - pref / 100);
    if (direction === "krw_to_fx") { const appliedRate = rate * (1 + effSpread / 100); const fxAmount = appliedRate > 0 ? (amt / appliedRate) * u : 0; const baseValueKrw = (fxAmount / u) * rate; return { appliedRate, resultAmount: fxAmount, feeKrw: Math.max(0, Math.round(amt - baseValueKrw)), effSpread }; }
    else { const appliedRate = rate * (1 - effSpread / 100); const krwAmount = (amt / u) * appliedRate; const baseValueKrw = (amt / u) * rate; return { appliedRate, resultAmount: Math.round(krwAmount), feeKrw: Math.max(0, Math.round(baseValueKrw - krwAmount)), effSpread }; }
  }
  return { calcLoan, calcDeposit, calcPrepay, calcFx };
})();

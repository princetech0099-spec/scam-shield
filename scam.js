const messageBox = document.getElementById("message");
const button = document.getElementById("checkBtn");
const result = document.getElementById("result");

const rules = [
  { words: ["otp"], points: 3, reason: "OTP maang raha hai" },
  { words: ["http://", "https://"], points: 2, reason: "Message mein link hai" },
  { words: ["kyc"], points: 2, reason: "KYC ka bahana" },
  { words: ["block", "urgent"], points: 1, reason: "Daraane ya jaldi karne ko bol raha hai" },
  { words: ["lottery", "processing fee"], points: 2, reason: "Lottery ya fee ka lalach, click mat karein" }
];

button.addEventListener("click", function () {
  const text = messageBox.value.toLowerCase();

  if (text.trim() === "") {
    result.textContent = "Pehle message paste karo.";
    result.className = "";
    return;
  }

  let score = 0;
  let reasons = [];

  for (const rule of rules) {
    if (rule.words.some(word => text.includes(word))) {
      score += rule.points;
      reasons.push(rule.reason);
    }
  }
    const safeLines = ["na batayein", "share na karein", "do not share"];
  const hasSafeLine = safeLines.some(line => text.includes(line));

  if (hasSafeLine && score === 3 && text.includes("otp")) {
    score = 1;
    reasons = ["OTP message hai, OTP kisi ko mat batana"];
  }

  let status = "Koi warning sign nahi mila";
  if (score >= 5) status = "Scam ka high risk";
  else if (score >= 2) status = "Suspicious";
  else if (score === 1) status = "Thoda savdhaan rahein";

  result.textContent = status + " (score " + score + "): " + reasons.join(", ");

  if (score >= 5) result.className = "red";
  else if (score >= 1) result.className = "orange";
  else result.className = "green";
});
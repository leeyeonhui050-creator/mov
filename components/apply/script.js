const form = document.getElementById("applicationForm");
const serviceSelect = document.getElementById("service");
const requestedService = new URLSearchParams(window.location.search).get("service");

const serviceLabels = {
  color: "퍼스널컬러",
  skeleton: "골격진단",
  styling: "맞춤코디",
  perfume: "나만의 향수 만들기"
};

if (requestedService && serviceLabels[requestedService]) {
  serviceSelect.value = serviceLabels[requestedService];
}

const phoneInput = document.getElementById("phone");
const message = document.getElementById("formMessage");

function formatPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 3) return digits;
  if (digits.length <= 7) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  }

  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function showMessage(text, type = "") {
  message.textContent = text;
  message.className = `form-message ${type ? `is-${type}` : ""}`;
}

phoneInput.addEventListener("input", () => {
  phoneInput.value = formatPhone(phoneInput.value);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showMessage("");

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const phoneDigits = phoneInput.value.replace(/\D/g, "");
  if (!/^010\d{8}$/.test(phoneDigits)) {
    showMessage("연락처는 010으로 시작하는 휴대전화 번호 11자리로 입력해주세요.", "error");
    phoneInput.focus();
    return;
  }

  const submitButton = form.querySelector(".submit-button");
  submitButton.disabled = true;
  submitButton.textContent = "SUBMITTING...";

  const selectedService = serviceSelect.value;
  const isPerfume = selectedService === "나만의 향수 만들기";

  const payload = {
    service: selectedService,
    name: document.getElementById("name").value.trim(),
    gender: document.getElementById("gender").value,
    age: document.getElementById("age").value,
    address: document.getElementById("address").value.trim(),
    available: document.getElementById("available").value.trim(),
    phone: phoneDigits,
    desired: isPerfume ? "향수 체험 신청" : document.getElementById("perfumeInterest").value,
    perfumeExperience: isPerfume ? "향수 체험 추가 희망" : document.getElementById("perfumeInterest").value,
    highSchoolSenior: document.getElementById("highSchoolSenior").value,
    desiredRegion: document.getElementById("desiredRegion").value,
    admissionResult: document.getElementById("admissionResult").value,
    job: "",
    callTime: "",
    instagram: "",
    reason: ""
  };

  try {
    const response = await fetch("/api/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const result = await response.json();
    if (!response.ok || result.success !== true) {
      throw new Error(result.message || "신청 정보 저장에 실패했습니다.");
    }

    showMessage("신청이 정상적으로 접수되었습니다. 감사합니다.", "success");
    form.reset();
    serviceSelect.value = "";
    phoneInput.value = "";

    setTimeout(() => {
      window.location.href = "../../index.html";
    }, 2500);
  } catch (error) {
    console.error("MOV application submit error:", error);
    showMessage(
      `신청 저장에 실패했습니다. 입력 내용은 유지됩니다. (${error.message})`,
      "error"
    );
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "APPLICATION SUBMIT ↗";
  }
});

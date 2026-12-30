const GOOGLE_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwOu6SBgYnY7QyhRVcMcE96hAN7F_IdIWcFx7NASAhXexdZIJh9Ev79lrtwRcac3gZBJQ/exec";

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
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;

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

  const phoneDigits = phoneInput.value.replace(/\D/g, "");

  if (!/^010\d{8}$/.test(phoneDigits)) {
    showMessage(
      "연락처는 010으로 시작하는 휴대전화 번호 11자리로 입력해주세요.",
      "error"
    );
    phoneInput.focus();
    return;
  }

  if (!form.checkValidity()) {
    form.reportValidity();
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
    desired: isPerfume
      ? "향수 체험 신청"
      : document.getElementById("perfumeInterest").value,
    highSchoolSenior: document.getElementById("highSchoolSenior").value,
    desiredRegion: document.getElementById("desiredRegion").value,
    admissionResult: document.getElementById("admissionResult").value,
    job: "",
    callTime: "",
    instagram: "",
    reason: ""
  };

  try {
    // Apps Script 웹 앱으로 JSON 본문을 전송한다.
    // no-cors 응답은 읽을 수 없으므로 서버의 실제 저장 성공을 보증하지 않는다.
    await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    });

    form.reset();
    showMessage(
      "신청 정보 전송을 요청했습니다. 접수 확인 후 연락드리겠습니다.",
      "success"
    );

    setTimeout(() => {
      window.location.href = "../../index.html";
    }, 2500);

  } catch (error) {
    console.error(error);
    showMessage(
      "전송 중 문제가 발생했습니다. 입력 내용을 확인한 뒤 다시 시도해주세요.",
      "error"
    );
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "APPLICATION SUBMIT ↗";
  }
});

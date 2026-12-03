document.addEventListener("DOMContentLoaded", () => {
  // 1. 모바일 메뉴 토글
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isHidden = mobileNav.hasAttribute("hidden");
      if (isHidden) {
        mobileNav.removeAttribute("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "true");
      } else {
        mobileNav.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. 주요 업무 탭 전환
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;

      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      tabPanels.forEach((panel) => {
        if (panel.id === `tab-${target}`) {
          panel.classList.add("active");
          panel.removeAttribute("hidden");
        } else {
          panel.classList.remove("active");
          panel.setAttribute("hidden", "");
        }
      });
    });
  });

  // 3. 간편 요금 계산기
  const rateForm = document.getElementById("rateForm");
  const rateResult = document.getElementById("rateResult");
  const rateValue = document.getElementById("rateValue");
  const rateNote = document.getElementById("rateNote");

  const rateTable = {
    regular: {
      light: { price: "430원", note: "규격 일반우편 25g 이하 기준" },
      medium: { price: "520원", note: "규격 일반우편 50g 이하 기준" },
      heavy: { price: "620원", note: "비규격/중량 우편 100g 이하 기준" },
      extra: { price: "840원", note: "비규격/중량 우편 250g 이하 기준" },
    },
    registered: {
      light: { price: "2,530원", note: "일반등기 25g 이하 기본요금(배달증명 별도)" },
      medium: { price: "2,620원", note: "일반등기 50g 이하 기본요금" },
      heavy: { price: "2,720원", note: "일반등기 100g 이하 기본요금" },
      extra: { price: "2,940원", note: "일반등기 250g 이하 기본요금" },
    },
    parcel: {
      light: { price: "4,000원", note: "창구 소포 2kg 이하 (크기 80cm 이하)" },
      medium: { price: "4,500원", note: "창구 소포 5kg 이하 (크기 100cm 이하)" },
      heavy: { price: "5,500원", note: "창구 소포 10kg 이하 (크기 120cm 이하)" },
      extra: { price: "7,000원", note: "창구 소포 20kg 이하 (크기 160cm 이하)" },
    },
    ems: {
      light: { price: "22,000원~", note: "EMS 아시아 주요국 서류/경량 기준" },
      medium: { price: "28,500원~", note: "EMS 아시아 주요국 500g~1kg 구간 기준" },
      heavy: { price: "41,000원~", note: "EMS 권역 및 부피무게에 따라 상이" },
      extra: { price: "68,000원~", note: "EMS 고중량 구간 (정확한 요금은 창구 확인)" },
    },
  };

  if (rateForm) {
    rateForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const service = document.getElementById("serviceType").value;
      const weight = document.getElementById("weightSelect").value;
      const info = rateTable[service][weight];

      rateValue.textContent = info.price;
      rateNote.textContent = info.note;
      rateResult.removeAttribute("hidden");
    });
  }

  // 4. 등기·택배 배송조회 데모
  const trackForm = document.getElementById("trackForm");
  const trackingInput = document.getElementById("trackingNumber");
  const sampleTrackBtn = document.getElementById("sampleTrackBtn");
  const trackResult = document.getElementById("trackResult");
  const trackIdDisplay = document.getElementById("trackIdDisplay");
  const trackTimeline = document.getElementById("trackTimeline");

  if (sampleTrackBtn && trackingInput) {
    sampleTrackBtn.addEventListener("click", () => {
      trackingInput.value = "6801234567890";
    });
  }

  if (trackForm) {
    trackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = trackingInput.value.trim();
      if (!code) return;

      trackIdDisplay.textContent = `등기번호 ${code}`;
      const steps = [
        { time: "어제 14:20 · 서울중앙우체국", desc: "우편물 접수 완료" },
        { time: "어제 22:10 · 동서울물류센터", desc: "집중국 발송 및 운송 중" },
        { time: "오늘 08:45 · 관할 배달우체국", desc: "배달 준비 (집배원 인수)" },
        { time: "오늘 11:30 · 수취인 주소지", desc: "배달 완료 (문 앞 전달)" },
      ];

      trackTimeline.innerHTML = steps
        .map(
          (step) => `
          <li>
            <span class="track-time">${step.time}</span>
            <strong>${step.desc}</strong>
          </li>
        `
        )
        .join("");

      trackResult.removeAttribute("hidden");
    });
  }

  // 5. FAQ 아코디언
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector(".faq-icon");
      const isExpanded = btn.getAttribute("aria-expanded") === "true";

      btn.setAttribute("aria-expanded", String(!isExpanded));
      if (isExpanded) {
        answer.setAttribute("hidden", "");
        icon.textContent = "+";
      } else {
        answer.removeAttribute("hidden");
        icon.textContent = "−";
      }
    });
  });
});

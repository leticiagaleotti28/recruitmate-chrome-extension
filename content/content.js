
console.log("RecruitMate ativo nesta página");

function getJobData() {
  let jobTitle = "";
  let companyName = "";

  const linkedinTitle = document.querySelector("h1");
  const linkedinCompany = document.querySelector(".jobs-unified-top-card__company-name");

  if (linkedinTitle) {
    jobTitle = linkedinTitle.innerText;
  }

  if (linkedinCompany) {
    companyName = linkedinCompany.innerText;
  }

  return {
    jobTitle,
    companyName
  };
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "GET_JOB_DATA") {
    const data = getJobData();
    sendResponse(data);
  }
});
